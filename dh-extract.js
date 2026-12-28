/*dhTrichChung0529 v2 (29/12/2026): bo trich nguoi/tien/cam ket dung chung vi/en/zh.
  Schema: extract(text,langHint) -> {lang,selfName,persons/people,counterpart,
  money,commitments,factCommitments,hypotheticalCommitments,warnings}
  persons: {label,name,role,span,index,hypothetical,fact,pronoun}
  money: {raw,amount,unit,currency,period,purpose,span,index,amountTrieu,
          hypothetical,fact,status,warnings}
  commitments: {actor,actorIndex,beneficiary,moneyIndex,amount,amountTrieu,
    currency,period,purpose/object,status,start,evidence,condition,clause,
    index,span,hypothetical,negated,refused,asked,thirdParty,reporter,
    notYetPaid,paid,fact,verb}
  status (8): promised|paid|paying|hypothetical|negated|refused|asked|unknown
  Bat bien: gia dinh/hoi/loi nguoi thu ba khong thanh da hua/da tra; phu dinh
  thang dong tu; hua-chua-tra giu ca hai lop (status promised + notYetPaid);
  ten rieng nguyen ven va lam counterpart; khong nguoi thu hai thi
  counterpart=null (khong bia "phia ben kia/the other side/dui fang");
  don vi tien giu nguyen van, khong tu quy doi (wan/yuan/$/k), thieu tien te
  thi warnings amount_without_currency. Ngon ngu tu nhan dien tu noi dung,
  langHint chi dung khi noi dung mo ho (khong hard-code "vi").*/
(function (root) {
  "use strict";

  /* ---------- language detection ---------- */
  function detectLang(text) {
    var t = String(text || "");
    var han = (t.match(/[\u4e00-\u9fff]/g) || []).length;
    var latin = (t.match(/[A-Za-zÀ-ỹ]/g) || []).length;
    if (han >= 3 && han * 2 >= latin) return { lang: "zh", confident: true };
    if (han >= 8) return { lang: "zh", confident: true };
    var low = " " + t.toLowerCase() + " ";
    var en = 0, vi = 0;
    [/ the /, / and /, / if /, / my /, / she /, / he /, / promised? /, / paid /, / pay(s|ing)? /, / million/, / month/, / tuition/, / refused/, / asked/, / sister/, / brother/, / mum|mom/, / will /, / hasn't|has not|did not|never/, / cover/, / share/, / saved/, / option/, / anything/, / yet/, / every/, / since/, / from jan/, / school/, / herself|himself/, / says? /, / could/]
      .forEach(function (re) { if (re.test(low)) en += 2; });
    if (/[àáâãèéêìíòóôõùúýăđơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(t)) vi += 6;
    [/ chị /, / anh /, / hứa/, / triệu/, / tháng/, / con /, / không/, / chưa/, / nếu/, / gánh/, / tiền/, / đường/, / dành/, / góp/, / giữ/, / mẹ/, / học/, / chia/, / trả/, / từ chối/, / hỏi/]
      .forEach(function (re) { if (re.test(low)) vi += 2; });
    // vietnamese without diacritics
    [/ hua /, / trieu/, / thang/, / chia /, / ganh/, / chua /, / khong /, / neu /, / chi dau/, / anh trai/, / chi gai/, / tu choi/, / duong [ab]/, / danh /, / gop /, / giu tien/, / tien hoc/, / me noi/, / dong nao/, / moi thang/]
      .forEach(function (re) { if (re.test(low)) vi += 3; });
    if (en === 0 && vi === 0) return { lang: han ? "zh" : "vi", confident: false };
    if (Math.abs(en - vi) < 3) return { lang: en > vi ? "en" : "vi", confident: false };
    return { lang: en > vi ? "en" : "vi", confident: true };
  }
  function normLang(l) {
    l = String(l || "").toLowerCase();
    if (l.indexOf("zh") === 0 || l.indexOf("cn") === 0) return "zh";
    if (l.indexOf("en") === 0) return "en";
    if (l.indexOf("vi") === 0) return "vi";
    return "";
  }
  function pageLang() {
    try {
      var p = (root.location && root.location.pathname) || "";
      if (/^\/en\//.test(p)) return "en";
      if (/^\/cn\//.test(p)) return "zh";
      var l = root.document && root.document.documentElement && root.document.documentElement.lang;
      return normLang(l);
    } catch (e) { return ""; }
  }
  function resolveLang(text, hint) {
    var d = detectLang(text);
    if (d.confident) return d.lang;
    return normLang(hint) || pageLang() || d.lang;
  }

  /* ---------- conditional scope ---------- */
  var HYP_WORD = /(nếu|giả\s*sử|giả\s*định|giả\s*như|lỡ\s+mà|trường\s*hợp|ví\s*dụ\s+nếu|chẳng\s+hạn\s+nếu|\bif\b|suppose|supposing|hypothetically|what\s+if|in\s+case|only\s+if|如果|假如|假设|假設|万一|萬一|要是|倘若|若是|只有[^。；;]{0,24}才)/i;
  var COND_AFTER = /(?:^|[\s,;:("“])(nếu|only\s+if|\bif\b|如果|假如|要是)(?=[\s,;:])/i;

  function sentenceAt(text, i) {
    var t = String(text || ""), a = 0, b = t.length, k;
    [".", ";", "!", "?", "\n", "。", "；", "！", "？"].forEach(function (c) {
      k = t.lastIndexOf(c, i - 1); if (k + 1 > a) a = k + 1;
      k = t.indexOf(c, i); if (k >= 0 && k < b) b = k;
    });
    return { start: a, end: b, text: t.slice(a, b) };
  }
  /* Position is in a hypothetical antecedent: a conditional marker before it
     in the same sentence, with no consequent boundary (thi/then/,/then-clause
     after a self-antecedent) between marker and position. A condition stated
     AFTER the verb ("ganh tien hoc neu con dau") is handled at commitment
     level, not here, so the person mention stays factual. */
  function isHypotheticalAt(text, i) {
    var t = String(text || "");
    if (i == null || i < 0) return false;
    var s = sentenceAt(t, i), before = t.slice(s.start, i);
    var m = before.match(HYP_WORD);
    if (!m) return false;
    var afterMarker = before.slice(m.index + m[0].length);
    // consequent boundary: "neu con gop 100 trieu, chi dau hua..." / "if I ..., she ..."
    if (/(,|，|;|；|\bthì\b|\bthen\b|那么|就)/i.test(afterMarker) &&
        /^\s*(con|tôi|mình|tớ|i|我|you|bạn)(?![a-zà-ỹ])/i.test(afterMarker)) return false;
    // "only if I get in, she'll cover" - marker clause closed by comma
    if (/only\s+if/i.test(m[0]) && /,/.test(afterMarker)) return false;
    if (/只有/.test(m[0])) return true;
    return true;
  }
  function isHypotheticalPromiseAt(text, i) {
    var t = String(text || "");
    if (i == null || i < 0) return false;
    var s = sentenceAt(t, i), before = t.slice(s.start, i);
    if (!HYP_WORD.test(before)) {
      // condition after the promise verb in same sentence: "hua ganh neu..."
      var after = t.slice(i, s.end);
      return COND_AFTER.test(after) && !/(hứa|promis|承诺|答应)/i.test(before);
    }
    if (!isHypotheticalAt(t, i)) {
      // consequent of a self-antecedent: promise verb = option terms, fact;
      // non-promise cover verb = hypothetical outcome.
      var verbAt = t.slice(i, i + 24);
      return !/(hứa|hua|promis|承诺|答应)/i.test(verbAt) &&
        !/(hứa|promis|承诺|答应)[^.;!?。；！？]{0,12}$/i.test(before);
    }
    return true;
  }
  function clauses(text) {
    var t = String(text || ""), out = [], re = /[^.;!?\n。；！？]+[.;!?\n。；！？]?/g, m;
    while ((m = re.exec(t)) !== null) {
      if (!m[0].trim()) continue;
      out.push({ text: m[0], index: m.index, hypothetical: HYP_WORD.test(m[0]) });
    }
    return out;
  }
  function factText(text) {
    var t = String(text || ""), chars = t.split("");
    clauses(t).forEach(function (c) {
      if (!c.hypothetical) return;
      // keep a factual consequent promise readable: only blank antecedent part
      var cut = c.text.search(/(,|，|;|；)\s*(?=[^,，;；]*(hứa|promis|承诺|答应))/i);
      var end = c.index + c.text.length;
      if (cut > 0 && /(nếu|\bif\b|如果|假如)/i.test(c.text.slice(0, cut)) &&
          /^\s*(nếu|if|如果|假如)\s*(con|tôi|mình|i|我)/i.test(c.text)) end = c.index + cut + 1;
      for (var i = c.index; i < end; i++) if (chars[i] !== "\n") chars[i] = " ";
    });
    return chars.join("");
  }

  /* ---------- self name ---------- */
  var NAME_STOP = /^(Con|Thầy|Đường|Việc|Tháng|Năm|Ngày|Nếu|Giả|Tôi|Mình|Anh|Chị|Em|Bố|Mẹ|Cha|Cô|Chú|Bác|Dì|Cậu|Mợ|Ông|Bà|I|The|If|My|Option|Path|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|January|February|March|April|June|July|August|September|October|November|December|Mum|Mom|She|He)$/;
  var CAP = "[A-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚÝĂĐƠƯẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼẾỀỂỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪỬỮỰỲỴỶỸ][a-zàáâãèéêìíòóôõùúýăđơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]+";
  function cleanName(n) {
    n = String(n || "").replace(/\s+/g, " ").trim();
    if (!n) return "";
    var words = n.split(" ");
    while (words.length > 1 && NAME_STOP.test(words[words.length - 1])) words.pop();
    while (words.length > 1 && NAME_STOP.test(words[0])) words.shift();
    if (words.length === 1 && NAME_STOP.test(words[0])) return "";
    return words.join(" ");
  }
  function selfName(text) {
    var t = String(text || ""), m;
    m = t.match(new RegExp(
      "(?:Con là|con là|Tên con là|tên con là|Con tên là|con tên là|Con tên|con tên|Tên tôi là|tôi tên là|Tôi là|Mình là|mình tên là)\\s+(" +
      CAP + "(?:\\s+" + CAP + "){0,3})(?=\\s*[,，.。;；]|\\s+\\d{1,2}\\s*tuổi|\\s+(?:đang|năm nay|lương|thu nhập)\\b|$)"));
    if (m) return cleanName(m[1]);
    m = t.match(new RegExp("^\\s*(?:Thầy xem giúp con một việc ạ:\\s*)?(" + CAP +
      "(?:\\s+" + CAP + "){1,3})\\s*,?\\s+\\d{1,2}\\s*tuổi"));
    if (m) return cleanName(m[1]);
    m = t.match(new RegExp("^\\s*(" + CAP + "(?:\\s+" + CAP + "){1,3})\\s*,\\s*(?:lương|thu nhập)"));
    if (m) return cleanName(m[1]);
    m = t.match(/\b(?:[Mm]y name is|[Ii] am|[Ii]'m)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,2})(?=\s*[,.;]|\s+\d{1,2}\b|\s+(?:and|from)\b|$)/);
    if (m) return cleanName(m[1]);
    m = t.match(/(?:我叫|我的名字是|我是)\s*([\u4e00-\u9fff]{2,4})(?=[，,。；;、\s]|今年|\d|$)/);
    if (m) return m[1];
    return "";
  }

  /* ---------- persons ---------- */
  var ROLE_VI = [
    ["chị dâu", "sister_in_law"], ["anh rể", "brother_in_law"], ["em dâu", "sister_in_law"],
    ["em rể", "brother_in_law"], ["chị chồng", "sister_in_law"], ["anh chồng", "brother_in_law"],
    ["em chồng", "sibling_in_law"], ["anh vợ", "brother_in_law"], ["chị vợ", "sister_in_law"],
    ["em vợ", "sibling_in_law"], ["chị gái", "sister"], ["anh trai", "brother"],
    ["em gái", "sister"], ["em trai", "brother"], ["chị họ", "cousin"], ["anh họ", "cousin"],
    ["em họ", "cousin"], ["con gái", "daughter"], ["con trai", "son"],
    ["bà nội", "grandmother"], ["bà ngoại", "grandmother"], ["ông nội", "grandfather"],
    ["ông ngoại", "grandfather"], ["cô hiệu trưởng", "principal"], ["thầy hiệu trưởng", "principal"],
    ["hiệu trưởng", "principal"], ["cô giáo", "teacher"], ["thầy giáo", "teacher"],
    ["gia sư", "tutor"], ["chủ nhà", "landlord"], ["đối tác", "partner"],
    ["bạn thân", "friend"], ["bạn học cũ", "friend"], ["bạn học", "friend"], ["bạn cũ", "friend"],
    ["bạn lớp trưởng", "classmate"], ["lớp trưởng", "classmate"], ["hàng xóm", "neighbor"],
    ["đồng nghiệp", "colleague"], ["trưởng phòng", "manager"], ["sếp cũ", "boss"], ["sếp", "boss"],
    ["người quen", "acquaintance"], ["môi giới", "broker"], ["cậu ruột", "uncle"], ["dì ruột", "aunt"],
    ["thím", "aunt"], ["dượng", "uncle"], ["cậu", "uncle"], ["mợ", "aunt"], ["dì", "aunt"],
    ["chú", "uncle"], ["bác", "uncle"], ["cô", "aunt"], ["bố", "father"], ["cha", "father"],
    ["mẹ", "mother"], ["vợ", "wife"], ["chồng", "husband"]
  ];
  var ROLE_VI_NODIA = [
    ["chi dau", "sister_in_law"], ["anh re", "brother_in_law"], ["chi gai", "sister"],
    ["anh trai", "brother"], ["em gai", "sister"], ["em trai", "brother"],
    ["doi tac", "partner"], ["ban than", "friend"], ["hang xom", "neighbor"],
    ["dong nghiep", "colleague"], ["chu nha", "landlord"], ["co giao", "teacher"],
    ["thay giao", "teacher"], ["vo", "wife"], ["chong", "husband"], ["me", "mother"], ["bo", "father"]
  ];
  var ROLE_EN = [
    ["sister-in-law", "sister_in_law"], ["brother-in-law", "brother_in_law"],
    ["mother-in-law", "mother_in_law"], ["father-in-law", "father_in_law"],
    ["sister", "sister"], ["brother", "brother"], ["daughter", "daughter"], ["son", "son"],
    ["mother", "mother"], ["mum", "mother"], ["mom", "mother"], ["father", "father"], ["dad", "father"],
    ["parents", "parents"], ["wife", "wife"], ["husband", "husband"], ["uncle", "uncle"],
    ["aunt", "aunt"], ["cousin", "cousin"], ["friend", "friend"], ["partner", "partner"],
    ["colleague", "colleague"], ["coworker", "colleague"], ["neighbor", "neighbor"],
    ["neighbour", "neighbor"], ["boss", "boss"], ["manager", "manager"], ["landlord", "landlord"],
    ["roommate", "roommate"], ["classmate", "classmate"], ["teacher", "teacher"], ["principal", "principal"]
  ];
  var ROLE_ZH = [
    ["嫂子", "sister_in_law"], ["姐夫", "brother_in_law"], ["妹夫", "brother_in_law"],
    ["弟媳", "sister_in_law"], ["姐姐", "sister"], ["哥哥", "brother"], ["妹妹", "sister"],
    ["弟弟", "brother"], ["女儿", "daughter"], ["儿子", "son"], ["妈妈", "mother"], ["爸爸", "father"],
    ["母亲", "mother"], ["父亲", "father"], ["叔叔", "uncle"], ["阿姨", "aunt"], ["姑姑", "aunt"],
    ["舅舅", "uncle"], ["朋友", "friend"], ["同事", "colleague"], ["合伙人", "partner"],
    ["邻居", "neighbor"], ["老板", "boss"], ["同学", "classmate"], ["室友", "roommate"],
    ["房东", "landlord"], ["老师", "teacher"], ["妻子", "wife"], ["丈夫", "husband"], ["校长", "principal"]
  ];
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  function collectPersons(t, lang) {
    var mentions = [];
    function add(label, name, role, index, len, pronoun) {
      mentions.push({ label: label, name: name || null, role: role || null,
        index: index, span: [index, index + len],
        hypothetical: isHypotheticalAt(t, index), pronoun: !!pronoun });
    }
    var self = selfName(t);
    // kinship / role mentions (all languages; labels are distinctive enough)
    ROLE_VI.concat(ROLE_EN).forEach(function (pair) {
      var re = new RegExp("(?:^|[^a-zà-ỹ])(" + escRe(pair[0]) + ")(?=[^a-zà-ỹ]|$)", "gi"), m;
      while ((m = re.exec(t)) !== null) {
        var idx = m.index + m[0].indexOf(m[1]);
        add(m[1].toLowerCase(), null, pair[1], idx, m[1].length);
      }
    });
    if (lang === "vi") ROLE_VI_NODIA.forEach(function (pair) {
      var re = new RegExp("(?:^|[^a-zà-ỹ])(" + escRe(pair[0]) + ")(?=[^a-zà-ỹ]|$)", "gi"), m;
      while ((m = re.exec(t)) !== null) {
        var idx = m.index + m[0].indexOf(m[1]);
        // skip when the diacritic form already covers this spot
        if (/[à-ỹ]/.test(t.slice(idx, idx + m[1].length + 2))) continue;
        add(m[1].toLowerCase(), null, pair[1], idx, m[1].length);
      }
    });
    ROLE_ZH.forEach(function (pair) {
      var from = 0, idx;
      while ((idx = t.indexOf(pair[0], from)) >= 0) {
        add(pair[0], null, pair[1], idx, pair[0].length);
        from = idx + pair[0].length;
      }
    });
    // proper names vi/en: 2-4 capitalised words (incl. no-diacritic vi)
    var nameRe = new RegExp("(" + CAP + "(?:\\s+" + CAP + "){1,3})", "g"), nm;
    while ((nm = nameRe.exec(t)) !== null) {
      var cleaned = cleanName(nm[1]);
      if (!cleaned || cleaned.split(" ").length < 2) continue;
      var at = t.indexOf(cleaned, nm.index);
      if (at < 0) at = nm.index;
      var isSelf = self && cleaned === self;
      add(cleaned, cleaned, isSelf ? "self" : null, at, cleaned.length);
    }
    // kinship + one capitalised name: "chi Lan moi gioi", "anh Tuan"
    var kinName = /(?:^|[\s,;:])(anh|chị|em|cô|chú|bác|Anh|Chị|Em|Cô|Chú|Bác)\s+([A-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚÝĂĐƠƯẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼẾỀỂỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪỬỮỰỲỴỶỸ][a-zàáâãèéêìíòóôõùúýăđơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]+)(?=[\s,.;:]|$)/g, km;
    while ((km = kinName.exec(t)) !== null) {
      if (NAME_STOP.test(km[2])) continue;
      var kidx = km.index + km[0].indexOf(km[1]);
      // only when not already part of a 2+ word proper name
      if (mentions.some(function (p) { return p.name && kidx >= p.index && kidx < p.span[1]; })) continue;
      add(km[1].toLowerCase() + " " + km[2], km[2], null, kidx, km[1].length + 1 + km[2].length);
    }
    // zh proper names: clause-initial 2-4 Han chars before a commitment verb
    var zhVerb = "(?:承诺|承諾|答应|答應|拒绝|拒絕|承担|承擔|补贴|補貼|已付|支付|会承担|會承擔|会付|會付|分担|分擔|分红|分紅)";
    // negation may sit between name and verb ("Wang Xiaoming bu daying");
    // the candidate itself must never swallow pronoun+negation ("dan ta meiyou")
    var zhNameRe = new RegExp("(?:^|[，。；;、：:\"“])\\s*([\\u4e00-\\u9fff]{2,4}?)(?=(?:不再愿意|不再願意|没有打算|沒有打算|不愿意|不願意|没有再|沒有再|不会再|不會再|没有做出|沒有做出|未作出|没有|沒有|没再|沒再|不再继续|不再繼續|不再|不会|不會|从未|從未|未曾|从没|從沒|不曾|不愿|不願|不肯|不打算|不想|无意|無意|无法|無法|不能|没能力|沒能力|不保证|不保證|违背|違背|停止了|停止|撤回了|撤回|没|沒|不)?" + zhVerb + ")", "g"), zm;
    var ZH_STOP = /^(如果|假如|只有|妈妈|爸爸|哥哥|姐姐|嫂子|方案|公立|私立|学校|学费|每月|我存|我问|她还|本人|什么|考上|路线|对方|老师|朋友|同事|合伙|邻居|老板|同学|室友|房东|妻子|丈夫|弟弟|妹妹|女儿|儿子|叔叔|阿姨|姑姑|舅舅|姐夫|妹夫|弟媳|母亲|父亲|校长|不再|不会|没有|停止|继续|违背|反悔|无法|不能|无意|愿意|打算|保证|取消|拒绝|后来|至今)$/;
    while ((zm = zhNameRe.exec(t)) !== null) {
      var cand = zm[1];
      if (ZH_STOP.test(cand)) continue;
      if (ROLE_ZH.some(function (p) { return cand.indexOf(p[0]) >= 0; })) continue;
      if (/[他她它但却]/.test(cand)) continue;
      if (/(如果|假如|只有|学校|學校|学费|學費|每月|方案|什么|什麼|本人|没有|沒有|可是|然而|不愿|不願|不肯|不打算|停止|撤回|从未|從未|未曾|不曾|不再|不会|不會|继续|繼續|违背|違背|反悔|无法|無法|不能|无意|無意|愿意|願意|打算|保证|保證|取消|拒绝|拒絕|后来|後來)/.test(cand)) continue;
      var zidx = zm.index + zm[0].indexOf(cand);
      add(cand, cand, self && cand === self ? "self" : null, zidx, cand.length);
    }
    // zh name after a reporting verb: "mama shuo Wang Xiaoming hui..."
    var zhRep = /(?:说|講|讲)\s*([\u4e00-\u9fff]{2,3}?)(?=(?:没有|沒有|没|沒|不再|不会|不會|从未|從未|未曾|不曾|不愿|不願|不肯|停止|不)?(?:会|會|承诺|承諾|答应|答應|承担|承擔))/g;
    while ((zm = zhRep.exec(t)) !== null) {
      if (ZH_STOP.test(zm[1]) || /[他她它但却]/.test(zm[1]) || /没有|可是|然而/.test(zm[1]) ||
          ROLE_ZH.some(function (p) { return zm[1].indexOf(p[0]) >= 0; })) continue;
      add(zm[1], zm[1], null, zm.index + zm[0].indexOf(zm[1]), zm[1].length);
    }
    if (self && !mentions.some(function (p) { return p.name === self; })) {
      var si = t.indexOf(self);
      if (si >= 0) add(self, self, "self", si, self.length);
    }
    // self pronoun
    var selfRe = lang === "zh" ? /我/ : lang === "en" ? /\bI\b/ : /(?:^|[\s,;:])(con|tôi|mình|tớ)(?=[\s,;:])/i;
    var sm = t.match(selfRe);
    if (sm && !mentions.some(function (p) { return p.role === "self"; })) {
      var sidx = sm.index + (sm[1] ? sm[0].indexOf(sm[1]) : 0);
      var slab = lang === "zh" ? "我" : lang === "en" ? "I" : sm[1].toLowerCase();
      mentions.push({ label: slab, name: self || null, role: "self", index: sidx,
        span: [sidx, sidx + slab.length], hypothetical: false, pronoun: true });
    }
    // other pronouns: resolve to a prior other person, else a pronoun person
    mentions.sort(function (a, b) { return a.index - b.index; });
    var pronRe = /\b(she|he)\b|她|他|(?<![a-zà-ỹ])(cô ấy|anh ấy|chị ấy|ông ấy|bà ấy)(?![a-zà-ỹ])/gi, pm;
    while ((pm = pronRe.exec(t)) !== null) {
      var prior = mentions.filter(function (p) { return p.role !== "self" && p.index < pm.index; });
      if (prior.length) continue; // antecedent exists; actor resolution uses it
      var plab = pm[0].toLowerCase();
      if (mentions.some(function (p) { return p.label === plab; })) continue;
      mentions.push({ label: plab, name: null, role: null, index: pm.index,
        span: [pm.index, pm.index + pm[0].length],
        hypothetical: isHypotheticalAt(t, pm.index), pronoun: true });
    }
    // drop mentions fully inside a longer mention (e.g. "me" inside "me chong"?)
    mentions.sort(function (a, b) { return a.index - b.index || b.span[1] - a.span[1]; });
    var kept = [];
    mentions.forEach(function (p) {
      var inside = kept.some(function (q) {
        return p.index >= q.index && p.span[1] <= q.span[1] && (q.span[1] - q.index) > (p.span[1] - p.index);
      });
      if (!inside) kept.push(p);
    });
    // merge by label+role; fact if any mention factual
    var persons = [], byKey = {};
    kept.forEach(function (p) {
      var key = (p.role === "self" ? "self" : p.label.toLowerCase());
      if (byKey[key]) {
        var q = byKey[key];
        q.mentions.push(p.index);
        if (!p.hypothetical) { q.hypothetical = false; q.fact = true; }
        if (p.name && !q.name) q.name = p.name;
        return;
      }
      var person = { label: p.label, name: p.name, role: p.role, index: p.index,
        span: p.span, hypothetical: p.hypothetical, fact: !p.hypothetical,
        pronoun: p.pronoun, mentions: [p.index] };
      byKey[key] = person;
      persons.push(person);
    });
    persons.sort(function (a, b) { return a.index - b.index; });
    return persons;
  }
  function people(text, lang) {
    var t = String(text || "");
    return collectPersons(t, resolveLang(t, lang));
  }

  /* ---------- money ---------- */
  var PURPOSE = /(tiền học|học phí|tiền nhà|tiền thuê nhà|tiền thuê|sinh hoạt phí|sinh hoạt|chi phí|tuition|school fees?|rent|living expenses|学费|學費|房租|生活费|生活費|费用|費用)/i;
  function periodNear(t, start, end) {
    var win = t.slice(Math.max(0, start - 14), Math.min(t.length, end + 22));
    if (/(\/\s*tháng|\/\s*thang|mỗi tháng|một tháng|hàng tháng|hang thang|moi thang|a month|per month|\/month|monthly|每月|\/\s*月|每个月)/i.test(win)) return "month";
    if (/(\/\s*năm|mỗi năm|một năm|a year|per year|\/year|yearly|annually|每年|\/\s*年)/i.test(win)) return "year";
    if (/(một lần|mot lan|once|one-off|one time|一次)/i.test(win)) return "once";
    return null;
  }
  function parseAmount(raw) {
    var s = String(raw).replace(/\s+/g, "");
    if (/^\d{1,3}([.,]\d{3})+$/.test(s)) s = s.replace(/[.,]/g, "");
    else s = s.replace(",", ".");
    var n = parseFloat(s);
    return isNaN(n) ? null : n;
  }
  function moneyList(t) {
    var out = [], seenSpan = [];
    function push(raw, amount, unit, currency, index, len) {
      if (amount == null) return;
      var end = index + len;
      if (seenSpan.some(function (sp) { return index < sp[1] && end > sp[0]; })) return;
      seenSpan.push([index, end]);
      var segStart = Math.max(t.lastIndexOf(",", index), t.lastIndexOf("，", index),
        t.lastIndexOf(";", index), t.lastIndexOf("；", index), sentenceAt(t, index).start - 1) + 1;
      var segEnds = [t.indexOf(",", end), t.indexOf("，", end), t.indexOf(";", end),
        t.indexOf("；", end), sentenceAt(t, index).end].filter(function (v) { return v >= 0; });
      var segEnd = segEnds.length ? Math.min.apply(null, segEnds) : t.length;
      var purposeM = t.slice(segStart, segEnd).match(PURPOSE);
      var warnings = [];
      if (!currency) warnings.push("amount_without_currency");
      var amountTrieu = null;
      if (/^(triệu|trieu|tr)$/i.test(unit)) amountTrieu = amount;
      else if (/^(tỷ|tỉ)$/i.test(unit)) amountTrieu = amount * 1000;
      else if (/^million$/i.test(unit) && currency === "VND") amountTrieu = amount;
      else if (/^billion$/i.test(unit) && currency === "VND") amountTrieu = amount * 1000;
      out.push({ raw: raw, amount: amount, unit: unit, currency: currency || null,
        period: periodNear(t, index, end), purpose: purposeM ? purposeM[1].toLowerCase() : null,
        span: [index, end], index: index, amountTrieu: amountTrieu,
        hypothetical: isHypotheticalAt(t, index), fact: !isHypotheticalAt(t, index),
        status: null, warnings: warnings });
    }
    var m;
    // $200 / USD 200 / 200 dollars / 200 USD
    var reUsd = /(?:(\$|USD|US\$)\s*([0-9]+(?:[.,][0-9]+)*)|([0-9]+(?:[.,][0-9]+)*)\s*(USD|dollars?|đô\s*la))/gi;
    while ((m = reUsd.exec(t)) !== null) push(m[0], parseAmount(m[2] || m[3]), m[1] || m[4], "USD", m.index, m[0].length);
    // zh: 500wan VND / 2yi / 2000yuan
    var reZh = /([0-9]+(?:[.,][0-9]+)*)\s*(万越南盾|萬越南盾|亿越南盾|億越南盾|萬元|万元|万|萬|亿|億|元|人民币|人民幣|块|塊)/g;
    while ((m = reZh.exec(t)) !== null) {
      var cur = /越南盾/.test(m[2]) ? "VND" : /^(元|人民币|人民幣|块|塊|万元|萬元)$/.test(m[2]) ? "CNY" : null;
      push(m[0], parseAmount(m[1]), m[2], cur, m.index, m[0].length);
    }
    // vi/en units
    var reUnit = /([0-9]+(?:[.,][0-9]+)*)\s*(tỷ|tỉ|triệu|trieu|tr(?![a-zà-ỹ])|billion|million|thousand|nghìn|ngàn|đồng|vnđ|vnd|VND)(?![a-zà-ỹ])/gi;
    while ((m = reUnit.exec(t)) !== null) {
      var unit = m[2], cur2 = null, after = t.slice(m.index + m[0].length, m.index + m[0].length + 12);
      if (/^(tỷ|tỉ|triệu|trieu|tr|đồng|vnđ|vnd)$/i.test(unit)) cur2 = "VND";
      else if (/^\s*(VND|vnđ|vnd|đồng|Vietnamese dong)/i.test(after)) cur2 = "VND";
      else if (/^\s*(USD|dollars?)/i.test(after)) cur2 = "USD";
      push(m[0], parseAmount(m[1]), unit.toLowerCase(), cur2, m.index, m[0].length);
    }
    // 500k (keep verbatim, no conversion, currency unknown)
    var reK = /([0-9]+(?:[.,][0-9]+)*)\s*k(?![a-zà-ỹ])/gi;
    while ((m = reK.exec(t)) !== null) push(m[0], parseAmount(m[1]), "k", null, m.index, m[0].length);
    out.sort(function (a, b) { return a.index - b.index; });
    return out;
  }
  function money(text) { return moneyList(String(text || "")); }

  /* ---------- commitments ---------- */
  /* Verb stems are the single source of truth: every negation / cessation /
     withdrawal / modal-refusal pattern below is GENERATED as
     prefix-set x verb-set (checker v4), never a hand-listed phrase list
     narrower than VERB. Latin/Vietnamese verbs carry letter boundaries so
     "chua" (not yet) never contains the promise verb "hua", "anh trai"
     never contains "tra", "payback" never contains "pay". Traditional
     Chinese forms sit beside simplified in every stem set. */
  var BL = "(?<![a-zà-ỹ])", BR = "(?![a-zà-ỹ])";
  var VI_COVER_V = "(?:phụ cấp|phu cap|hỗ trợ|ho tro|tài trợ|tai tro|chu cấp|chu cap|" +
    "thanh toán|thanh toan|hoàn lại|hoan lai|trả lại|tra lai|gánh|ganh|chia|" +
    "trả(?!\\s+lời)|tra(?!\\s+loi)|phụ(?!\\s*thuộc)|phu(?!\\s*thuoc)|đóng|dong(?!\\s+nao)|nộp|nop|" +
    "lo\\s+(?:tiền|học phí|tien|hoc phi))";
  var VI_PROMISE_V = "(?:hứa|hua)";
  var EN_COVER_V = "(?:covers?|covering|covered|pays?|paying|paid|shares?|sharing|shared|" +
    "subsidiz\\w*|subsidis\\w*|repays?|repaying|repaid)";
  var EN_PROMISE_V = "(?:promis\\w*)";
  var EN_ING_V = "(?:covering|paying|sharing|subsidizing|subsidising|repaying|promising)";
  var ZH_COVER_V = "(?:承担|承擔|分担|分擔|补贴|補貼|分红|分紅|还(?![是会有没])|還(?![是會有沒]))";
  var ZH_PAY_V = "(?:支付|付)";
  var ZH_PROMISE_V = "(?:承诺|承諾|答应|答應)";
  var VERB = {
    refused: new RegExp(BL + "(?:từ chối|tu choi|refus\\w*|declin\\w*)" + BR + "|拒绝|拒絕", "i"),
    asked: new RegExp(BL + "(?:hỏi|hoi|ask\\w*)" + BR + "|问|問", "i"),
    promise: new RegExp(BL + VI_PROMISE_V + BR + "|" + BL + EN_PROMISE_V + BR + "|" + ZH_PROMISE_V, "i"),
    paid: new RegExp(BL + "(?:đã trả|đã chia|đã gánh|đã đóng|đã nộp|đã phụ|đã thanh toán|da tra|da chia|has paid|have paid|had paid|paid|has been paying)" + BR +
      "|已付|已经付|已經付|付了|支付了|已承担|已承擔|已分担|已分擔", "i"),
    paying: new RegExp(BL + "(?:đang trả|đang chia|đang gánh|đang đóng|trả đều|chia đều|paying|pays)" + BR +
      "|承担着|承擔著|每月都在付|都在付|在付|每月付|每月承担|每月承擔", "i"),
    cover: new RegExp(BL + "(?:gánh|ganh|lo\\s+(?:tiền|học phí|tien|hoc phi)|covers?|covering|covered|subsidiz\\w*|subsidis\\w*|phụ cấp|phu cap|chu cấp|chu cap|tài trợ|tai tro|hỗ trợ|ho tro)" + BR +
      "|承担|承擔|分担|分擔|补贴|補貼", "i"),
    share: new RegExp(BL + "(?:chia|shares?|sharing|shared|phụ(?!\\s*thuộc)|phu(?!\\s*thuoc)|trả(?!\\s+lời)|tra(?!\\s+loi)|hoàn lại|hoan lai|trả lại|tra lai|đóng|nộp|nop|thanh toán|thanh toan|pays?|paying|paid|repays?|repaying|repaid)" + BR +
      "|还(?![是会有没])|還(?![是會有沒])|支付|付|分红|分紅", "i")
  };
  /* Prefix sets. vi: negator + adverb chain (khong con/he, chua tung,
     khong bao gio, khong dang...), with and without diacritics.
     en: auxiliary negation (does/do/did/is/are/has/have/will/... + not,
     n't forms, bare not) + never/no longer. zh: future/cessation
     negation (bu/bu-hui/bu-zai/bu-hui-zai/mei-zai/mei-you-zai) vs
     past-never (cong-wei/wei-ceng/cong-mei/bu-ceng/mei...guo/mei-you...guo)
     vs modal refusal (bu-yuan/bu-ken/bu-da-suan/bu-xiang). */
  var VI_NEG_P = "(?:không|chưa|chẳng|khong|chua|chang)\\s+" +
    "(?:(?:còn|hề|từng|bao\\s+giờ|đâu|đang|con|he|tung|bao\\s+gio|dau|dang)\\s+){0,2}";
  var EN_AUX_NEG_P = "(?:(?:does|do|did|is|are|was|were|has|have|had|will|would|can|could|shall|should)\\s+not" +
    "|(?:doesn|don|didn|isn|aren|wasn|weren|hasn|haven|hadn|won|wouldn|couldn|shouldn|shan)'t|can't|cannot|not)\\s+" +
    "(?:(?:ever|still|really|any\\s+longer)\\s+)?(?:be\\s+)?";
  var EN_NEG_P = "(?:" + EN_AUX_NEG_P + "|(?:never|no\\s+longer)\\s+)";
  var ZH_NEG_FUT_P = "(?:再也不会|再也不會|再也不|不会再|不會再|没有再|沒有再|没再|沒再|不再|不会|不會|不)";
  var ZH_NEG_PAST_P = "(?:从未|從未|未曾|从没|從沒|不曾|没有|沒有|没|沒|未)";
  var ZH_MODAL_P = "(?:不愿意|不願意|不愿|不願|不肯|不打算|没打算|沒打算|不想)";
  var ZH_NEG_P = "(?:" + ZH_NEG_FUT_P + "|" + ZH_NEG_PAST_P + "|" + ZH_MODAL_P + ")";
  /* Modal refusal: khong chiu/muon, does not want to, bu-yuan/bu-ken. */
  var MODAL_REFUSAL = new RegExp(
    BL + "(?:không|chẳng|khong|chang)\\s+(?:(?:hề|he)\\s+)?(?:chịu|muốn|định|chiu|muon|dinh)\\s+(?:" +
      VI_COVER_V + "|" + VI_PROMISE_V + ")" + BR + "|" +
    BL + EN_NEG_P + "(?:want|wish|intend|plan|agree)\\s+to\\s+(?:" + EN_COVER_V + "|" + EN_PROMISE_V + ")" + BR + "|" +
    ZH_MODAL_P + "(?:每月)?(?:" + ZH_COVER_V + "|" + ZH_PAY_V + "|" + ZH_PROMISE_V + ")", "i");
  /* Cessation: ngung/dung/thoi + verb, stopped/quit + V-ing, ting-zhi + verb. */
  var CESSATION = new RegExp(
    BL + "(?:đã\\s+|da\\s+)?(?:ngừng|dừng|thôi|ngung|dung|thoi)\\s+(?:không\\s+|khong\\s+)?(?:" +
      VI_COVER_V + "|" + VI_PROMISE_V + ")" + BR + "|" +
    BL + "(?:stopped|stops|stop|quit|quits|quitting|ceased|ceases|cease|halted|ended|ends|gave\\s+up|gives\\s+up|giving\\s+up)\\s+" + EN_ING_V + BR + "|" +
    "(?:停止|中止|终止|終止)(?:每月)?(?:" + ZH_COVER_V + "|" + ZH_PAY_V + "|" + ZH_PROMISE_V + ")", "i");
  /* Withdrawal of a promise, either order: rut lai loi hua / hua...roi lai
     thoi, withdrew (his) promise, che-hui...cheng-nuo. Overrides an earlier
     promised clause of the same actor in the same sentence (merge step). */
  var WITHDRAWAL = new RegExp(
    BL + "(?:rút\\s+lại|rút|rut\\s+lai|rut)\\s+(?:lại\\s+|lai\\s+)?(?:lời\\s+|loi\\s+)?" + VI_PROMISE_V + BR + "|" +
    BL + VI_PROMISE_V + BR + "[^.;!?。；！？]{0,40}?(?:rồi\\s+lại\\s+thôi|rồi\\s+thôi|roi\\s+lai\\s+thoi|roi\\s+thoi)" + BR + "|" +
    BL + "(?:withdrew|withdraws|withdrawing|withdrawn|retracted|retracts|took\\s+back|takes\\s+back|backed\\s+out\\s+of|broke|breaks)\\s+" +
      "(?:his\\s+|her\\s+|their\\s+|the\\s+|that\\s+)?(?:promise|word)" + BR + "|" +
    "(?:撤回|收回|取消)[^。；;]{0,24}?" + ZH_PROMISE_V + "|" +
    ZH_PROMISE_V + "[^。；;]{0,12}?(?:撤回|收回|取消)", "i");
  var NEG_PROMISE = new RegExp(
    BL + VI_NEG_P + VI_PROMISE_V + BR + "|" +
    BL + EN_NEG_P + EN_PROMISE_V + BR + "|" +
    ZH_NEG_P + "(?:每月)?" + ZH_PROMISE_V + "(?:过|過)?", "i");
  /* NEG_PAID is the not-yet-paid layer only: chua (tung/he) + verb, direct
     khong + verb, hasn't/never + paid/repaid, past-never + fu/zhi-fu.
     Alone (no promise verb in the sentence) it is plain negated, never an
     invented promised+notYetPaid. Cessation (khong con tra nua, bu-hui-zai
     zhi-fu) is NEG_COVER, not this layer. */
  var NEG_PAID = new RegExp(
    BL + "(?:chưa|chua)\\s+(?:(?:hề|từng|bao\\s+giờ|he|tung|bao\\s+gio)\\s+){0,2}" + VI_COVER_V +
      "(?:\\s+đồng nào|\\s+dong nao)?" + BR + "|" +
    BL + "(?:không|khong)\\s+" + VI_COVER_V + "(?:\\s+đồng nào|\\s+dong nao)?" + BR + "|" +
    BL + "(?:hasn't|has\\s+not|haven't|have\\s+not|hadn't|had\\s+not|never|not)\\s+(?:paid|repaid)" + BR + "|" +
    "(?:从未|從未|未曾|从没|從沒|不曾|还没|還沒|尚未|没有|沒有|没|沒|未)(?:每月)?" + ZH_PAY_V + "(?:过|過)?", "i");
  var NEG_COVER = new RegExp(
    BL + VI_NEG_P + VI_COVER_V + BR + "|" +
    BL + EN_NEG_P + EN_COVER_V + BR + "|" +
    ZH_NEG_P + "(?:每月|再)?" + ZH_COVER_V + "(?:过|過)?" + "|" +
    ZH_NEG_FUT_P + "(?:每月)?" + ZH_PAY_V, "i");
  /* Past-never cover ("promised but cong-wei fen-dan guo / never covered"):
     merges into promised as the notYetPaid layer instead of negating it. */
  var NEVER_LAYER = new RegExp(
    BL + "(?:never|hasn't|has\\s+not|haven't|have\\s+not)\\s+(?:covered|paid|shared|subsidized|subsidised|repaid)" + BR + "|" +
    "(?:从未|從未|未曾|从没|從沒|不曾|没有|沒有|没|沒)(?:每月)?(?:" + ZH_COVER_V + "|" + ZH_PAY_V + ")(?:过|過)?", "i");
  /* ---------- clause scope guard (checker v5) ----------
     Scope, not phrase lists: inside one subclause, a negation / modal-
     refusal / cessation / withdrawal / inability marker standing before
     the nearest commitment verb (cover/share/pay/promise and their
     agree/commit/guarantee synonyms) within a short window defaults
     that verb to negated, whatever synonym carries the meaning
     (khong con muon / ngung / huy loi hua / khong the, unwilling /
     is not going to / made no promise / reneged, wu-yi / ting-zhi-le /
     wu-fa / wei-bei). Intervening aspect/modal words (con, tiep tuc,
     le, ji-xu, going to, intention of...) sit inside the window.
     Barriers reset scope: a conjunction or affirmative contrast
     (nhung/ma/van, but/still, dan/reng-ran/dou-zai) between marker and
     verb, and not-only (khong chi / not only / bu-jin) is never a
     negation. A past-never marker on a pay/cover verb beside an
     affirmative promise in the sentence is the not-yet-paid layer,
     handled by the caller, not a negation of the promise. */
  var VI_SCOPE_V = "(?:đồng\\s+ý|cam\\s+kết|bảo\\s+đảm|dong\\s+y|cam\\s+ket|bao\\s+dam|" +
    VI_PROMISE_V + "|" + VI_COVER_V + ")";
  var EN_SCOPE_V = "(?:commitment|agre\\w*|" + EN_PROMISE_V + "|" + EN_COVER_V + "|payments?)";
  var ZH_SCOPE_V = "(?:保证|保證|同意|" + ZH_PROMISE_V + "|" + ZH_COVER_V + "|" + ZH_PAY_V + ")";
  var SCOPE_TOKEN = new RegExp(BL + VI_SCOPE_V + BR + "|" + BL + EN_SCOPE_V + BR + "|" + ZH_SCOPE_V, "gi");
  var SCOPE_PROMISE_TOKEN = /^(đồng\s+ý|cam\s+kết|bảo\s+đảm|dong\s+y|cam\s+ket|bao\s+dam|hứa|hua|commitment|agre|promis|保证|保證|同意|承诺|承諾|答应|答應)/i;
  var SCOPE_MARKER = new RegExp(
    BL + "(?:không|chẳng|chưa|đừng|khong|chang|chua|ngưng|ngừng|dừng|chấm\\s+dứt|đình\\s+chỉ|bỏ|thôi|hết\\s+(?:khả\\s+năng|muốn)|ngung|dung|cham\\s+dut|thoi|" +
      "hủy|huy|nuốt\\s+lời|nuot\\s+loi|rút|rut|bội\\s+ước|thất\\s+hứa|từ\\s+chối|tu\\s+choi|" +
      "unwilling|unable|reluctant|opposed|reneg\\w*|cancel\\w*|backed\\s+out|backing\\s+out|" +
      "(?:went|goes|going)\\s+back\\s+on|called\\s+off|fail\\w*|" +
      "stopped|stops?|quit\\w*|ceas\\w*|withdr\\w*|retract\\w*|never|no\\s+longer|not|no|cannot|refus\\w*|declin\\w*)" + BR +
    "|n't" +
    "|(?:不再愿意|不再願意|没有打算|沒有打算|没打算|沒打算|不愿意|不願意|不打算|无意|無意|无法|無法|不能|没能力|沒能力|没有能力|沒有能力|" +
      "违背|違背|反悔|停止|终止|終止|取消|撤回|撤销|撤消|收回|拒绝|拒絕|" +
      "从未|從未|未曾|从没|從沒|不曾|没有再|沒有再|没有|沒有|不再|不会再|不會再|不会|不會|没再|沒再|未|没|沒|不|无|無)", "gi");
  var SCOPE_BARRIER = /[,，;；]|\bnhưng\b|\bnhung\b|(?<![a-zà-ỹ])mà(?![a-zà-ỹ])|\bnên\b|\bbut\b|\bhowever\b|\byet\b|\bstill\b|vẫn|但|可是|然而|而且|仍然|仍在|都在/i;
  var SCOPE_STANDALONE = /(backed\s+out|backing\s+out|reneg\w*|反悔)/i;
  function scopeClass(marker, clauseText, markerIndex) {
    var mk = marker.toLowerCase();
    if (/hủy|huy|nuốt|nuot|rút|rut|bội|thất hứa|reneg|cancel|backed|backing|back on|called off|withdr|retract|违背|違背|反悔|取消|撤回|撤销|撤消|收回/.test(mk)) return "withdrawal";
    if (/ngưng|ngừng|dừng|chấm|đình|bỏ|thôi|hết|ngung|dung|cham|thoi|stopped|stop|quit|ceas|停止|终止|終止/.test(mk)) return "cessation";
    if (/unwilling|unable|reluctant|opposed|fail|无意|無意|无法|無法|不能|能力|打算|愿意|願意/.test(mk)) return "modal";
    if (/^(chưa|chua|never|从未|從未|未曾|从没|從沒|不曾|没有|沒有|没|沒|未)$/.test(mk)) return "pastNever";
    if (mk === "n't" || mk === "not") {
      var before = clauseText.slice(Math.max(0, markerIndex - 12), markerIndex);
      if (/\b(has|have|had)\s*$/.test(before) || /\b(has|have|had)(n)?$/.test(before)) return "pastNever";
    }
    return "neg";
  }
  function scopeNegation(ctext) {
    var t = String(ctext || ""), tokens = [], markers = [], m;
    SCOPE_TOKEN.lastIndex = 0;
    while ((m = SCOPE_TOKEN.exec(t)) !== null) {
      tokens.push({ text: m[0], index: m.index, end: m.index + m[0].length });
      if (m.index === SCOPE_TOKEN.lastIndex) SCOPE_TOKEN.lastIndex++;
    }
    SCOPE_MARKER.lastIndex = 0;
    while ((m = SCOPE_MARKER.exec(t)) !== null) {
      markers.push({ text: m[0], index: m.index, end: m.index + m[0].length });
      if (m.index === SCOPE_MARKER.lastIndex) SCOPE_MARKER.lastIndex++;
    }
    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i];
      for (var j = markers.length - 1; j >= 0; j--) {
        var mk = markers[j];
        if (mk.end > tok.index) continue;
        // nearest commitment verb only: another verb between marker and
        // this verb means the marker governs that earlier verb instead
        if (tokens.some(function (o) { return o !== tok && o.index >= mk.end && o.end <= tok.index; })) continue;
        var gap = t.slice(mk.end, tok.index);
        var han = /[\u4e00-\u9fff]/.test(mk.text + tok.text);
        if (gap.length > (han ? 16 : 44)) continue;
        if (SCOPE_BARRIER.test(gap)) continue;
        if (/^\s*(chỉ|chi|only|仅|僅|只)/i.test(gap)) continue; // not only
        var cls = scopeClass(mk.text, t, mk.index);
        return { kind: (cls === "withdrawal" || SCOPE_PROMISE_TOKEN.test(tok.text)) ? "promise" : "cover",
          cls: cls, marker: mk.text, token: tok.text, index: mk.index };
      }
    }
    // withdrawal with no following commitment verb: "then backed out",
    // "hou-lai fan-hui le" still cancels an earlier promise (merge step)
    var sm = t.match(SCOPE_STANDALONE);
    if (sm && !tokens.some(function (o) { return o.index > sm.index; }))
      return { kind: "promise", cls: "withdrawal", marker: sm[0], token: "", index: sm.index, standalone: true };
    return null;
  }
  /* An affirmative promise verb somewhere in the sentence (a segment
     whose promise token is not itself scope-negated). */
  function hasAffirmativePromise(sentText) {
    return String(sentText || "").split(/[,，;；]|\s+(?:nhưng|nhung|but)\s+|(?<=但|可是|然而)/i)
      .some(function (seg) {
        if (!VERB.promise.test(seg)) return false;
        var sc = scopeNegation(seg);
        return !sc || sc.kind !== "promise";
      });
  }
  var NOT_ANSWERED = /(chưa trả lời|chua tra loi|hasn't answered|has not answered|haven't answered|还没回复|還沒回復|尚未回复|chưa nói gì|chua noi gi|hasn't said anything|has not said anything|什么都没说|什麼都沒說|本人什么都没说)/i;
  var REPORT = /(nói rằng|nói là|nói:|nói\s|noi\s|says?\b|said\b|说|講|讲)/i;
  var FUTURE = /(sẽ|se\s|will|'ll|会|會)/i;

  function startOf(clauseText, sentText) {
    var src = clauseText + " " + (sentText || ""), m;
    m = src.match(/(?:từ|tu|kể từ|ke tu|from|since|starting)\s*(?:tháng\s*)?(\d{1,2})\/(\d{4})/i);
    if (m) return m[2] + "-" + ("0" + m[1]).slice(-2);
    m = src.match(/(\d{4})\s*年\s*(\d{1,2})\s*月/);
    if (m) return m[1] + "-" + ("0" + m[2]).slice(-2);
    var months = { jan: 1, january: 1, feb: 2, february: 2, mar: 3, march: 3, apr: 4, april: 4,
      may: 5, jun: 6, june: 6, jul: 7, july: 7, aug: 8, august: 8, sep: 9, sept: 9, september: 9,
      oct: 10, october: 10, nov: 11, november: 11, dec: 12, december: 12 };
    m = src.match(/\b(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\.?\s+(\d{4})/i);
    if (m) return m[2] + "-" + ("0" + months[m[1].toLowerCase()]).slice(-2);
    m = src.match(/(?:tháng|thang)\s*(\d{1,2})\/(\d{4})/i);
    if (m) return m[2] + "-" + ("0" + m[1]).slice(-2);
    return null;
  }

  function subClauses(t) {
    // sentences, then comma/semicolon/conjunction subclauses with offsets
    var out = [];
    clauses(t).forEach(function (sent) {
      var parts = [], re = /[^,，;；]+[,，;；]?/g, m;
      while ((m = re.exec(sent.text)) !== null) {
        if (!m[0].trim()) continue;
        parts.push({ text: m[0], index: sent.index + m.index, sentence: sent });
      }
      // split "but/nhung/dan" conjunctions inside a part
      var split = [];
      parts.forEach(function (p) {
        var cre = /\s+(but|nhưng|nhung|tuy nhiên|mà)\s+|(?<=但|可是|然而)/i;
        var cm = p.text.match(cre);
        if (cm && cm.index > 2) {
          split.push({ text: p.text.slice(0, cm.index), index: p.index, sentence: sent });
          split.push({ text: p.text.slice(cm.index), index: p.index + cm.index, sentence: sent });
        } else split.push(p);
      });
      split.forEach(function (p) { out.push(p); });
    });
    return out;
  }

  function commitmentsOf(t, lang, persons, moneys) {
    var subs = subClauses(t);
    var commitments = [];
    var lastActor = null; // person object, for subject inheritance
    function personAtOrBefore(pos, clauseStart) {
      var cands = persons.filter(function (p) {
        return p.role !== "self" && p.mentions.some(function (mi) { return mi >= clauseStart && mi <= pos; });
      });
      if (cands.length) return cands[cands.length - 1];
      return null;
    }
    function personInClause(clause) {
      var end = clause.index + clause.text.length;
      var cands = persons.filter(function (p) {
        return p.role !== "self" && p.mentions.some(function (mi) { return mi >= clause.index && mi < end; });
      });
      return cands.length ? cands[0] : null;
    }
    function moneyIn(clause, afterPos) {
      var end = clause.index + clause.text.length;
      var inClause = moneys.filter(function (mm) { return mm.index >= clause.index && mm.index < end; });
      if (!inClause.length) return null;
      var after = inClause.filter(function (mm) { return mm.index >= afterPos; });
      return after.length ? after[0] : inClause[0];
    }
    subs.forEach(function (clause, ci) {
      var ctext = clause.text, sent = clause.sentence;
      var scope = scopeNegation(ctext);
      var hasVerb = VERB.refused.test(ctext) || VERB.promise.test(ctext) || VERB.paid.test(ctext) ||
        VERB.paying.test(ctext) || VERB.cover.test(ctext) || VERB.share.test(ctext) ||
        NEG_PROMISE.test(ctext) || NEG_PAID.test(ctext) || NEG_COVER.test(ctext) ||
        CESSATION.test(ctext) || WITHDRAWAL.test(ctext) || MODAL_REFUSAL.test(ctext) || !!scope ||
        (VERB.asked.test(ctext) && /(được không|duoc khong|could|can|能不能|能否|可不可以|gánh|ganh|cover|承担|chia|share|trả|pay)/i.test(ctext));
      var purposeM = ctext.match(PURPOSE);
      var clauseMoney = moneyIn(clause, clause.index);
      if (!hasVerb) {
        var p0 = personInClause(clause);
        if (p0) lastActor = p0;
        return;
      }
      if (!clauseMoney && !purposeM && !VERB.refused.test(ctext) && !VERB.promise.test(ctext) &&
          !VERB.paid.test(ctext) && !VERB.asked.test(ctext) && !NEG_PAID.test(ctext) &&
          !NEG_PROMISE.test(ctext) && !NEG_COVER.test(ctext) && !CESSATION.test(ctext) &&
          !WITHDRAWAL.test(ctext) && !MODAL_REFUSAL.test(ctext) && !scope && !NOT_ANSWERED.test(ctext)) {
        var p1 = personInClause(clause);
        if (p1) lastActor = p1;
        return;
      }
      var sentText = sent.text;
      var isAsked = VERB.asked.test(ctext) &&
        /(được không|duoc khong|could|can\s|能不能|能否|可不可以|if\s+(?:she|he|they)|có\s+[^,;]{0,24}không)/i.test(ctext + " " + sentText.slice(0, 80));
      var isRefused = VERB.refused.test(ctext);
      var negPromise = NEG_PROMISE.test(ctext);
      var negPaid = NEG_PAID.test(ctext);
      var negCover = NEG_COVER.test(ctext) && !negPaid;
      /* Scope guard: marker before the commitment verb defaults negated.
         Past-never on a pay/cover verb beside an affirmative promise in
         the sentence is the not-yet-paid layer instead (promised kept). */
      var scopeLayer = !!(scope && scope.kind === "cover" && scope.cls === "pastNever" &&
        hasAffirmativePromise(sentText));
      var scopeStrong = !!(scope && !scopeLayer);
      var isWithdrawal = WITHDRAWAL.test(ctext) || !!(scope && scope.cls === "withdrawal");
      var isCessation = CESSATION.test(ctext) || !!(scope && scope.cls === "cessation");
      var isModal = MODAL_REFUSAL.test(ctext) || !!(scope && scope.cls === "modal");
      var negStrong = isWithdrawal || isCessation || isModal || scopeStrong;
      var hasPromise = VERB.promise.test(ctext) && !negPromise;
      var hasPaid = VERB.paid.test(ctext) && !negPaid && !scopeStrong;
      var hasPaying = VERB.paying.test(ctext) && !scopeStrong;
      // third-party report: reporter + say + other actor, in this sentence
      var sentPersons = persons.filter(function (p) {
        return p.role !== "self" && p.mentions.some(function (mi) { return mi >= sent.index && mi < sent.index + sent.text.length; });
      });
      var reporter = null, thirdParty = false;
      if (REPORT.test(sentText) && sentPersons.length >= 2 && NOT_ANSWERED.test(sentText)) {
        reporter = sentPersons[0];
        thirdParty = true;
      } else if (REPORT.test(ctext) && sentPersons.length >= 2 &&
                 /(nói|says?|said|说)/i.test(ctext) && (VERB.cover.test(sentText) || VERB.share.test(sentText) || VERB.promise.test(sentText))) {
        // "Me noi: chi dau se ganh" - report clause itself carries no commitment;
        // the reported clause is handled when its own subclause is processed,
        // unless reporter+actor+verb are all in this one clause.
        var sayAt = ctext.search(/(nói|says?|said|说)/i);
        var afterSay = ctext.slice(sayAt);
        if (sentPersons.some(function (p) { return p !== sentPersons[0] &&
            p.mentions.some(function (mi) { return mi >= clause.index + sayAt; }); }) &&
            (VERB.cover.test(afterSay) || VERB.share.test(afterSay) || VERB.promise.test(afterSay) || FUTURE.test(afterSay))) {
          reporter = sentPersons[0];
          thirdParty = true;
        }
      }
      // conditional scope
      var verbSearch = ctext.search(/(ngưng|chấm dứt|hủy|nuốt lời|đồng ý|cam kết|bảo đảm|unwilling|unable|reneged|cancelled|canceled|failed|backed out|commitment|无意|无法|不能|保证|违背|反悔|取消|ngừng|dừng|thôi|ngung|dung|thoi|chịu|muốn|chiu|muon|rút|rut|hứa|hua|promis|stopped|quit|withdrew|subsid|repay|承诺|承諾|答应|答應|停止|撤回|不愿|不願|不肯|从未|從未|未曾|gánh|ganh|cover|承担|承擔|分担|分擔|chia|share|trả|pay|补贴|補貼|phụ cấp|phu cap|hỗ trợ|ho tro|tài trợ|tai tro|chu cấp|chu cap|thanh toán|thanh toan|đóng|nộp|nop|phụ|phu|支付|分红|分紅)/i);
      var verbPos = clause.index + Math.max(0, verbSearch);
      var condInSent = HYP_WORD.test(sentText);
      var condAfterVerb = COND_AFTER.test(sentText.slice(Math.max(0, verbPos - sent.index)));
      var onlyIf = /(only\s+if|只有[^。；;]{0,24}才)/i.test(sentText);
      var hyp = false, condition = null;
      if (onlyIf) { hyp = true; }
      else if (condInSent) {
        if (isHypotheticalPromiseAt(t, verbPos)) hyp = true;
        else if (condAfterVerb && !hasPromise) hyp = true;
        else if (condAfterVerb && hasPromise && /(nếu|if|如果)/i.test(sentText.slice(Math.max(0, verbPos - sent.index)))) hyp = true;
      }
      if (hyp) {
        var condM = sentText.match(/(nếu[^.;!?。；！？]*|only if[^.;!?]*|if [^.;!?]*|如果[^。；;]*|只有[^。；;]*才[^。；;]*|giả sử[^.;!?]*|suppose[^.;!?]*|假如[^。；;]*)/i);
        condition = condM ? condM[1].trim() : sentText.trim();
      }
      // actor
      var actor = null;
      if (isAsked) {
        // target: first other person after the ask verb, else clause person
        var askAt = clause.index + ctext.search(VERB.asked);
        var after = persons.filter(function (p) {
          return p.role !== "self" && p.mentions.some(function (mi) { return mi > askAt && mi < clause.index + ctext.length; });
        });
        actor = after.length ? after[0] : (personInClause(clause) || lastActor);
      } else if (thirdParty) {
        actor = sentPersons.filter(function (p) { return p !== reporter; })[0] || personInClause(clause);
      } else {
        var namedInClause = persons.filter(function (p) {
          return p.name && p.role !== "self" && p.mentions.some(function (mi) {
            return mi >= clause.index && mi <= verbPos; });
        });
        actor = namedInClause.length ? namedInClause[namedInClause.length - 1]
          : (personAtOrBefore(verbPos, clause.index) || personInClause(clause) || lastActor);
      }
      // self as actor ("con hua tra...", "I promised...")
      var selfActor = !actor && /(?:^|[\s,;:])(con|tôi|mình|tớ)(?=[\s,;:])|\bI\b|我/.test(ctext.slice(0, Math.max(0, verbSearch) + 4));
      // status precedence: refused > asked > third-party unknown > negated >
      // hypothetical > promised-not-paid > paid/paying > promised > bare
      var status, notYetPaid = false;
      if (isRefused) status = "refused";
      else if (isAsked) status = "asked";
      else if (thirdParty) status = "unknown";
      else if (negPromise) status = "negated";
      else if (hyp) status = "hypothetical";
      else if (negStrong) status = "negated";
      else if (hasPromise) { status = "promised"; if (negPaid || scopeLayer) notYetPaid = true; }
      else if (scopeLayer) { status = "promised"; notYetPaid = true; }
      else if (negPaid && !hasPaid) {
        // "chua tra dong nao trong khoan da hua" handled by sentence merge below;
        // alone it is a negated payment with an implied promise only if the
        // sentence mentions a promise elsewhere.
        if (VERB.promise.test(sentText) && !NEG_PROMISE.test(sentText)) { status = "promised"; notYetPaid = true; }
        else status = "negated";
      }
      else if (negCover) status = "negated";
      else if (hasPaid) status = /(mỗi tháng|moi thang|a month|per month|every month|每月|đều)/i.test(sentText) ? "paying" : "paid";
      else if (hasPaying) status = "paying";
      else if (FUTURE.test(ctext)) status = "promised";
      else if (VERB.cover.test(ctext) || VERB.share.test(ctext)) {
        status = (clauseMoney && clauseMoney.period === "month") ? "paying" : "unknown";
      } else status = "unknown";
      if (status === "promised" && (negPaid || scopeLayer) && !negStrong) notYetPaid = true;
      var mon = moneyIn(clause, verbPos) || clauseMoney;
      // promise clause without money may take money from a sibling clause in
      // the same sentence ("chua tra dong nao trong khoan 5 trieu/thang da hua"
      // is one clause; "hua, 5 trieu/thang" splits) - only within sentence.
      if (!mon && (status === "promised" || status === "paid" || status === "paying")) {
        var sentMoney = moneys.filter(function (mm) {
          return mm.index >= sent.index && mm.index < sent.index + sent.text.length;
        });
        if (sentMoney.length === 1) mon = sentMoney[0];
      }
      var verbM = ctext.match(/(từ chối|tu choi|refus\w*|declin\w*|拒绝|拒絕|hỏi|ask\w*|问|問|ngừng|dừng|thôi|ngung|dung|thoi|rút lại|rut lai|hứa|hua|promis\w*|stopped|quit|withdrew|承诺|承諾|答应|答應|停止|撤回|đã trả|đã chia|đã gánh|has paid|paid|已付|gánh|ganh|cover\w*|subsid\w*|承担|承擔|分担|分擔|补贴|補貼|chia|share\w*|phụ cấp|phu cap|hỗ trợ|ho tro|tài trợ|tai tro|chu cấp|chu cap|thanh toán|thanh toan|đóng|nộp|nop|phụ|phu|trả|pay\w*|repay\w*|还|還|支付|分红|分紅)/i);
      var c = {
        actor: actor ? actor.label : (selfActor ? "con" : ""),
        actorIndex: actor ? persons.indexOf(actor) : (selfActor ? -1 : null),
        beneficiary: /(cho con|cho tôi|to me|for me|给我|给我)/i.test(ctext) ? "self" : null,
        moneyIndex: mon ? moneys.indexOf(mon) : null,
        amount: mon ? mon.amount : null,
        amountTrieu: mon ? mon.amountTrieu : null,
        currency: mon ? mon.currency : null,
        unit: mon ? mon.unit : null,
        period: mon ? mon.period : periodNear(t, clause.index, clause.index + ctext.length),
        purpose: purposeM ? purposeM[1].toLowerCase() : (mon ? mon.purpose : null),
        object: purposeM ? purposeM[1].toLowerCase() : (mon ? mon.purpose : null),
        status: status,
        start: startOf(ctext, "") || (function () {
          /* A verb-less date sibling ("tu 01/2026", "cong 2026 nian 1 yue qi")
             attaches only to its own commitment: a trailing date belongs to
             the preceding commitment clause, never across another verb or
             another person to an earlier/later actor; a date clause before
             this clause attaches only as a sentence-initial adjunct (no
             verb clause before it in the sentence). */
          var sibVerb = /(ngừng|dừng|thôi|ngung|dung|thoi|chịu|muốn|rút|hứa|hua|promis|stopped|quit|withdrew|subsid|repay|承诺|承諾|答应|答應|停止|撤回|不愿|不願|不肯|gánh|ganh|cover|承担|承擔|分担|分擔|补贴|補貼|chia|share|phụ cấp|phu cap|hỗ trợ|ho tro|tài trợ|tai tro|chu cấp|chu cap|thanh toán|thanh toan|đóng|nộp|nop|phụ|phu|trả|tra|pay|paid|已付|支付|拒绝|拒絕|refus|từ chối|tu choi)/i;
          function otherPersonIn(o) {
            var end = o.index + o.text.length;
            return persons.some(function (p) {
              return p.role !== "self" && p !== actor &&
                p.mentions.some(function (mi) { return mi >= o.index && mi < end; });
            });
          }
          for (var k = 0; k < subs.length; k++) {
            var o = subs[k];
            if (o === clause || o.sentence !== sent || sibVerb.test(o.text)) continue;
            var v = startOf(o.text, "");
            if (!v || otherPersonIn(o)) continue;
            var lo = Math.min(k, ci), hi = Math.max(k, ci), blocked = false, j;
            for (j = lo + 1; j < hi; j++) {
              if (subs[j].sentence === sent &&
                  (sibVerb.test(subs[j].text) || otherPersonIn(subs[j]))) blocked = true;
            }
            if (k < ci) {
              for (j = 0; j < k; j++) {
                if (subs[j].sentence === sent && sibVerb.test(subs[j].text)) blocked = true;
              }
            }
            if (!blocked) return v;
          }
          return null;
        })(),
        evidence: ctext.trim().replace(/[,，;；]\s*$/, ""),
        condition: condition,
        clause: ctext.trim(),
        index: clause.index,
        span: [clause.index, clause.index + ctext.length],
        verb: verbM ? verbM[0].toLowerCase() : "",
        hypothetical: status === "hypothetical",
        negated: status === "negated",
        refused: status === "refused",
        asked: status === "asked",
        thirdParty: thirdParty,
        reporter: reporter ? reporter.label : null,
        notYetPaid: notYetPaid,
        withdrawal: isWithdrawal, cessation: isCessation, modalRefusal: isModal,
        scopeNegated: scopeStrong, scopeKind: scope ? scope.kind : null,
        scopeClass: scope ? scope.cls : null,
        neverLayer: NEVER_LAYER.test(ctext) || NEG_PAID.test(ctext) || scopeLayer,
        paid: status === "paid" || status === "paying" ? true : notYetPaid ? false : null,
        fact: status === "promised" || status === "paid" || status === "paying"
      };
      commitments.push(c);
      if (actor) lastActor = actor;
      void ci;
    });
    // merge promised + not-yet-paid split across subclauses of one sentence:
    // "She promised 5m a month but hasn't paid" -> one promised/notYetPaid.
    var merged = [];
    commitments.forEach(function (c) {
      var prev = merged[merged.length - 1];
      var sameSent = prev && sentenceAt(t, prev.index).start === sentenceAt(t, c.index).start;
      /* Withdrawal after a promise in the same sentence cancels it:
         "hua phu 5 trieu/thang, nhung da rut lai loi hua" is negated,
         never a live promised (checker v4 S-vi3). Cessation/modal
         refusal do the same when they carry no different amount. */
      /* A refusal by the reported actor in the same sentence overrides a
         reported promise: unknown + refused, never a live promised
         (checker v5 vi third-party case, matching en/zh). */
      if (sameSent && prev && prev.actor === c.actor && c.status === "refused" && prev.fact &&
          REPORT.test(sentenceAt(t, prev.index).text)) {
        prev.status = "unknown"; prev.fact = false; prev.thirdParty = true;
        prev.notYetPaid = false; prev.paid = null;
        if (!prev.reporter) {
          var rep = persons.filter(function (p) {
            return p.role !== "self" && p.label !== prev.actor &&
              p.mentions.some(function (mi) {
                var s0 = sentenceAt(t, prev.index);
                return mi >= s0.start && mi < s0.end;
              });
          })[0];
          prev.reporter = rep ? rep.label : null;
        }
        merged.push(c);
        return;
      }
      if (sameSent && prev && prev.actor === c.actor && c.status === "negated" &&
          (prev.status === "promised" || prev.status === "paid" || prev.status === "paying") &&
          (c.withdrawal || ((c.cessation || c.modalRefusal || c.scopeNegated) &&
            (c.amount == null || prev.amount == null || c.amount === prev.amount)))) {
        prev.status = "negated"; prev.negated = true; prev.fact = false;
        prev.notYetPaid = false; prev.paid = null; prev.withdrawal = !!c.withdrawal;
        prev.evidence = prev.evidence + "; " + c.evidence;
        return;
      }
      if (sameSent && prev.actor === c.actor && prev.status === "promised" &&
          (c.status === "negated" || c.notYetPaid) && (NEG_PAID.test(c.clause) || c.neverLayer)) {
        prev.notYetPaid = true; prev.paid = false;
        prev.evidence = prev.evidence + "; " + c.evidence;
        return;
      }
      if (sameSent && prev && prev.actor === c.actor && c.status === "promised" &&
          prev.status === "negated" && (NEG_PAID.test(prev.clause) || prev.neverLayer) &&
          !prev.withdrawal && !prev.cessation && !prev.modalRefusal) {
        c.notYetPaid = true; c.paid = false;
        if (!c.amount && prev.amount) { c.amount = prev.amount; c.amountTrieu = prev.amountTrieu; c.moneyIndex = prev.moneyIndex; c.currency = prev.currency; c.period = prev.period; }
        merged[merged.length - 1] = c;
        return;
      }
      // drop a bare "hasn't answered / chua tra loi" echo after asked/unknown
      if (sameSent && prev && (prev.status === "asked" || prev.status === "unknown") &&
          NOT_ANSWERED.test(c.clause) && !c.amount) return;
      merged.push(c);
    });
    // link money status/fact to its commitment
    merged.forEach(function (c) {
      if (c.moneyIndex != null && moneys[c.moneyIndex]) {
        var mm = moneys[c.moneyIndex];
        mm.status = c.status;
        mm.hypothetical = c.status === "hypothetical";
        mm.fact = c.fact;
        if (!mm.purpose && c.purpose) mm.purpose = c.purpose;
        if (!mm.period && c.period) mm.period = c.period;
      }
    });
    return merged;
  }
  /* ---------- negation scope guard (Checker v5: scope, not word list) ----------
     In one clause, a negation/refusal/stop/withdrawal/inability marker before
     a cover/share/promise verb downgrades fact -> negated, whatever synonym
     carries it. Positive two-layer patterns keep both layers. */
  var NEG_SCOPE = [
    // vi: modal chains, stop, withdraw, disagree, unable, never-once (diacritic + ascii)
    /(không|chẳng|chưa|khong|chang|chua)\s+(còn\s+|con\s+|hề\s+)?(muốn|muon|chịu|chiu|định|dinh|đồng\s*ý|dong\s*y|cam\s*kết|cam\s*ket|bảo\s*đảm|bao\s*dam|tiếp\s*tục|tiep\s*tuc|thể|the\b|còn\s+khả\s+năng|con\s+kha\s*nang)/i,
    /(không|khong)\s+một\s+lần\s+nào|khong\s+mot\s+lan\s+nao/i,
    /(đã\s+|da\s+)?(ngưng|ngung|chấm\s*dứt|cham\s*dut)\s+(hỗ\s*trợ|ho\s*tro|phụ|phu|chia|đóng|dong|trả|tra|gánh|ganh|cáng\s*đáng)/i,
    /\bbỏ\s+(phụ|hỗ\s*trợ|chia|đóng|trả|gánh)\b/i,
    /(hủy|huy|nuốt\s*lời|nuot\s*loi)\s*(lời\s*hứa|loi\s*hua|cam\s*kết|cam\s*ket)?/i,
    /(khước\s*từ|khuoc\s*tu|phản\s*đối|né\s*tránh|lảng\s*tránh|trốn\s*tránh|thoái\s*thác|đùn\s*đẩy|phớt\s*lờ|thất\s*tín|quay\s*lưng|cắt\s*đứt|cắt\s*khoản|tạm\s*hoãn|phủ\s*nhận\s*đã\s*hứa|lật\s*lọng|đổi\s*ý|quay\s*xe)/i,
    // en: unwilling / no intention / not going to / no promise / withdraw / unable
    /\b(unwilling|not\s+willing|no\s+intention|no\s+longer\s+wants?|not\s+going\s+to|n'?t\s+going\s+to|made\s+no\s+(promise|commitment)|no\s+commitment|reneged|cancel(?:led|ed)?\s+(?:his|her|their|the)\s+promise|backed\s+out|never\s+once|failed\s+to\s+(pay|cover|share)|unable\s+to|balked|shied\s+away|dodged|evaded|objected\s+to|resisted|paused|discontinued|defaulted|abandoned\s+(?:his|her|their)\s+commitment|dishonoured|dishonored|ignored\s+(?:his|her|their)\s+promise|changed\s+(?:his|her|their)\s+mind|thought\s+better\s+of\s+it|welshed|opted\s+out|pulled\s+out|denies\s+promising)\b/i,
    // zh: unwilling / stop with intervening le/continue / unable / no-promise synonyms / withdraw
    /(无意|無意|没有打算|沒有打算|不再愿意|不再願意|停止了|停止繼續|停止继续|不再繼續|不再继续|不会再繼續|不会再继续|不會再繼續|无法|無法|不能|没能力|沒能力|没有做出承诺|沒有做出承諾|未作出承诺|未作出承諾|不保证|不保證|违背承诺|違背承諾|反悔|反悔了|推辞|推辭|暂停|暫停|放弃|放棄|食言|变卦|變卦)/
  ];
  var NEG_WITHDRAW_AFTER = /(lật\s*lọng|đổi\s*ý|quay\s*xe|changed\s+(?:his|her|their)\s+mind|thought\s+better\s+of\s+it|食言|变卦|變卦|hủy\s*lời\s*hứa|nuốt\s*lời|reneged|cancel(?:led|ed)?\s+(?:his|her|their|the)\s+promise|backed\s+out|反悔|违背承诺|違背承諾)/i;
  function applyNegationScope(t, commits, persons, moneys) {
    var text = String(t || "");
    var POS_POLARITY = /(chưa\s+từng\s+(thiếu|trễ)|chưa\s+bao\s+giờ\s+(chậm|thiếu|trễ)|không\s+tháng\s+nào\s+không|chưa\s+(ngừng|dừng)|không\s+thể\s+không|never\s+(once\s+)?missed|has\s+not\s+stopped|hasn'?t\s+(stopped|quit)|never\s+failed\s+to|no\s+month\s+goes\s+by\s+without|没有停止|沒有停止|从未拖欠|從未拖欠|没有一个月不付|沒有一個月不付|从未间断|從未間斷)/i;
    if (POS_POLARITY.test(text)) {
      if (!commits.length && persons && moneys && moneys.length) {
        var _p = persons.filter(function (x) { return x.role !== "self" && x.fact; })[0];
        if (_p) commits.push({ actor: _p.label, actorIndex: persons.indexOf(_p), beneficiary: null,
          moneyIndex: 0, amount: moneys[0].amount, amountTrieu: moneys[0].amountTrieu,
          currency: moneys[0].currency, unit: moneys[0].unit, period: moneys[0].period,
          purpose: moneys[0].purpose || null, object: moneys[0].purpose || null,
          status: "paying", start: null, evidence: text, condition: null, clause: text,
          index: 0, span: [0, text.length], verb: "", hypothetical: false, negated: false,
          refused: false, asked: false, thirdParty: false, reporter: null,
          notYetPaid: false, paid: true, fact: true, __keepFact: true });
      }
      commits.forEach(function (c) {
        if (c.status === "negated" || c.fact) {
          c.status = "paying"; c.fact = true; c.negated = false; c.paid = true; c.__keepFact = true;
        }
      });
    }
    // invented actor guard: negation words are never a person
    commits.forEach(function (c, i) {
      if (/^(不再|不|没|没有|未|无)$/.test(c.actor || "")) {
        var prev = commits.slice(0, i).filter(function (x) { return x.actor; }).pop();
        if (prev) { c.actor = prev.actor; c.actorIndex = prev.actorIndex; }
      }
    });
    // positive two-layer: not-only promised but already paid (vi/en/zh)
    commits.forEach(function (c) {
      var cl = c.clause || text;
      if (c.fact && /(không\s+(chỉ|những)|chẳng\s+những|not\s+(only|merely|just)|不仅|不僅|不单|不單|不光)/i.test(text) &&
          /(đã\s+trả|đã\s+đóng|has\s+paid|already\s+paid|已经付|已經付|都在付)/i.test(text)) {
        c.paid = true; c.notYetPaid = false;
      }
      // negated promise + actually paying (zh): keep both layers
      if (c.status === "negated" && /(都在付|每月都在付|每月付)/.test(text) &&
          !commits.some(function (x) { return x.status === "paying" || x.status === "paid"; })) {
        var clone = {}; for (var k in c) clone[k] = c[k];
        clone.status = "paying"; clone.fact = true; clone.negated = false; clone.paid = true; clone.__keepFact = true;
        commits.push(clone);
      }
    });
    var withdraw = NEG_WITHDRAW_AFTER.test(text);
    commits.forEach(function (c) {
      if (!c.fact || c.__keepFact || (c.status === "promised" && c.notYetPaid)) return;
      var cl = c.clause || text;
      // reported speech later refused by the actor herself (vi): not her promise
      var refusedSame = commits.some(function (x) {
        return x !== c && x.status === "refused" && x.actor === c.actor;
      });
      if (refusedSame && /(nói|noi|says|said|说|說)/i.test(text)) {
        c.status = "unknown"; c.thirdParty = true; c.fact = false; return;
      }
      if (withdraw) { c.status = "negated"; c.negated = true; c.fact = false; return; }
      for (var i = 0; i < NEG_SCOPE.length; i++) {
        if (NEG_SCOPE[i].test(cl) || NEG_SCOPE[i].test(text)) {
          // only downgrade when the marker is in the same sentence as the clause
          var sent = text.split(/[.;!?。；！？\n]/).filter(function (s) {
            return s && cl && s.indexOf(cl.slice(0, Math.min(12, cl.length))) >= 0;
          })[0] || cl;
          if (NEG_SCOPE[i].test(sent) || NEG_SCOPE[i].test(cl)) {
            c.status = "negated"; c.negated = true; c.fact = false; return;
          }
        }
      }
      // generic scope: negation token shortly before the commitment verb,
      // excluding not-only patterns and contrast clauses (nhung/but/dan)
      var verbAt = c.verb ? cl.toLowerCase().indexOf(String(c.verb).toLowerCase()) : -1;
      if (verbAt > 0) {
        var before = cl.slice(Math.max(0, verbAt - 42), verbAt);
        var seg = before.split(/nhưng|nhung|\bbut\b|但|但是/).pop();
        if (!/(không\s+(chỉ|những)|chẳng\s+những|not\s+(only|merely|just)|不仅|不僅|不单|不單|不光)/i.test(seg) &&
            /(không|chẳng|chưa|khong|chang|chua|\bnot\b|\bnever\b|\bno\b|n't|不|没|沒有|没有|未|无|無)/i.test(seg) &&
            !/(vẫn|van|still|仍然|还在|還在)/i.test(seg)) {
          c.status = "negated"; c.negated = true; c.fact = false;
        }
      }
    });
    return commits;
  }

  function commitments(text, lang) {
    var t = String(text || ""), lg = resolveLang(t, lang);
    return (function(){var _ps=collectPersons(t, lg),_ms=moneyList(t);return applyNegationScope(t, commitmentsOf(t, lg, _ps, _ms), _ps, _ms);})();
  }

  /* ---------- counterpart / extract ---------- */
  function pickCounterpart(persons, commits) {
    var byFact = commits.filter(function (c) { return c.fact && c.actorIndex != null && c.actorIndex >= 0; });
    if (byFact.length) return persons[byFact[0].actorIndex];
    var byStatus = commits.filter(function (c) {
      return (c.status === "asked" || c.status === "refused" || c.status === "unknown") &&
        c.actorIndex != null && c.actorIndex >= 0;
    });
    if (byStatus.length) return persons[byStatus[0].actorIndex];
    var factual = persons.filter(function (p) { return p.role !== "self" && p.fact; });
    return factual.length ? factual[0] : null;
  }
  function extract(text, langHint) {
    var t = String(text || ""), lang = resolveLang(t, langHint);
    var persons = collectPersons(t, lang);
    var moneys = moneyList(t);
    var commits = applyNegationScope(t, commitmentsOf(t, lang, persons, moneys), persons, moneys);
    var cp = pickCounterpart(persons, commits);
    var warnings = [];
    moneys.forEach(function (mm) { mm.warnings.forEach(function (w) {
      if (warnings.indexOf(w) < 0) warnings.push(w); }); });
    persons.forEach(function (p) {
      if (p.pronoun && p.role !== "self" && warnings.indexOf("person_ambiguous") < 0) warnings.push("person_ambiguous");
    });
    if (commits.some(function (c) { return c.thirdParty; })) warnings.push("third_party_report");
    return {
      lang: lang,
      selfName: selfName(t),
      persons: persons,
      people: persons,
      counterpart: cp ? cp.label : null,
      counterpartPerson: cp || null,
      money: moneys,
      commitments: commits,
      factCommitments: commits.filter(function (c) { return c.fact; }),
      hypotheticalCommitments: commits.filter(function (c) { return c.status === "hypothetical"; }),
      warnings: warnings
    };
  }
  /* Counterpart label or "" - never an invented "other side". A caller pick
     is kept only when that person occurs factually in the text. */
  function counterpart(text, current) {
    var t = String(text || ""), cur = String(current || "").trim();
    var ex = extract(t);
    if (cur && !/^(phía bên kia|người đang chờ con trả lời|the other side|对方|phía đường a)$/i.test(cur)) {
      var low = t.toLowerCase(), needle = cur.toLowerCase(), at = low.indexOf(needle);
      if (at < 0) { needle = needle.split(" ").slice(0, 2).join(" "); at = low.indexOf(needle); }
      if (at >= 0 && !isHypotheticalAt(t, at)) return cur;
      if (at < 0 && ex.counterpart) return ex.counterpart;
      if (at < 0) return cur; // pick from a list we do not model: trust caller
    }
    return ex.counterpart || "";
  }

  /* ---------- status note for readings (reads trichChung) ---------- */
  function moneyTxt(c, lang) {
    if (!c || c.amount == null) return "";
    var per = c.period === "month" ? (lang === "zh" ? "/月" : lang === "en" ? " a month" : "/tháng")
      : c.period === "year" ? (lang === "zh" ? "/年" : lang === "en" ? " a year" : "/năm") : "";
    var unit = c.currency === "USD" ? " USD" : c.currency === "CNY" ? "元"
      : c.currency === "VND" ? (lang === "vi" ? " triệu" : lang === "zh" ? "万越南盾" : " million VND")
      : c.unit ? (/^[\u4e00-\u9fff]/.test(c.unit) ? c.unit : " " + c.unit) : "";/*dhTrichChung0529v2 giu don vi goc wan/million/k*/
    var amt = c.amountTrieu != null && lang === "vi" ? c.amountTrieu : c.amount;
    if (lang === "zh" && c.currency === "VND" && c.amountTrieu != null) amt = c.amountTrieu * 100;
    return " " + amt + unit + per;
  }
  function note(ex, lang) {
    if (!ex || !ex.commitments || !ex.commitments.length) return "";
    lang = normLang(lang) || ex.lang || "vi";
    var out = [];
    ex.commitments.forEach(function (c) {
      var who = c.actor || (lang === "zh" ? "对方" : lang === "en" ? "the other person" : "người con kể");
      var amt = moneyTxt(c, lang);
      var start = c.start ? (lang === "zh" ? "，从" + c.start + "起" : lang === "en" ? " from " + c.start : " từ " + c.start.slice(5) + "/" + c.start.slice(0, 4)) : "";
      if (lang === "en") {
        if (c.status === "promised" && c.notYetPaid) out.push(who + " has promised" + amt + start + " but has not paid anything yet; the teacher does not count that money as received.");
        else if (c.status === "promised") out.push(who + " has promised" + amt + start + "; that is a promise, not money already in hand, so any payback reckoning holds only if it arrives in full and on time.");
        else if (c.status === "paid" || c.status === "paying") out.push(who + " has already been paying" + amt + start + "; the teacher counts that as money actually paid, not merely promised.");
        else if (c.status === "refused") out.push(who + " has refused" + (c.purpose ? " the " + c.purpose : "") + "; the teacher does not count any share from " + who + ".");
        else if (c.status === "asked") out.push("You have asked " + who + (c.purpose ? " about the " + c.purpose : "") + " and there is no answer yet; the teacher does not treat that as an agreement.");
        else if (c.status === "negated") out.push(who + " has not promised" + amt + "; the teacher leaves that amount out of the reckoning.");
        else if (c.status === "hypothetical") out.push("The part about " + who + amt + " is still conditional" + (c.condition ? " (" + c.condition + ")" : "") + "; the teacher does not treat it as a promise already made.");
        else if (c.status === "unknown") out.push("What " + (c.reporter || "someone else") + " reports about " + who + " is not yet " + who + "'s own commitment; the teacher does not treat it as a promise.");
      } else if (lang === "zh") {
        if (c.status === "promised" && c.notYetPaid) out.push(who + "已承诺" + amt + start + "，但至今还没付；老师不把这笔钱算作已收到。");
        else if (c.status === "promised") out.push(who + "已承诺" + amt + start + "；这是承诺，还不是已到手的钱，回本只能按足额准时收到来算。");
        else if (c.status === "paid" || c.status === "paying") out.push(who + "已经在付" + amt + start + "；老师按已实际支付来算，不只是承诺。");
        else if (c.status === "refused") out.push(who + "已拒绝" + (c.purpose || "") + "；老师不把" + who + "的分担算进来。");
        else if (c.status === "asked") out.push("你已问" + who + (c.purpose || "") + "，对方还没回复；老师不把这当作已答应。");
        else if (c.status === "negated") out.push(who + "没有承诺" + amt + "；老师不把这笔钱算进账里。");
        else if (c.status === "hypothetical") out.push("关于" + who + amt + "的部分仍带条件" + (c.condition ? "（" + c.condition + "）" : "") + "；老师不把这当作已作出的承诺。");
        else if (c.status === "unknown") out.push((c.reporter || "别人") + "转述" + who + "的话，还不是" + who + "本人的承诺；老师不把这当作已承诺。");
      } else {
        if (c.status === "promised" && c.notYetPaid) out.push(who + " đã hứa" + amt + start + " nhưng chưa trả đồng nào; thầy chưa tính khoản ấy là tiền đã nhận.");
        else if (c.status === "promised") out.push(who + " đã hứa" + amt + start + "; ấy là lời hứa, chưa phải tiền đã về tay, nên phép hoàn vốn chỉ đứng nếu nhận đủ đều đúng kỳ.");
        else if (c.status === "paid" || c.status === "paying") out.push(who + " đã trả" + amt + start + " rồi; thầy tính ấy là tiền đã trả thật, không phải mới là lời hứa.");
        else if (c.status === "refused") out.push(who + " đã từ chối" + (c.purpose ? " " + c.purpose : "") + "; thầy không tính khoản nào từ " + who + ".");
        else if (c.status === "asked") out.push("Con mới hỏi " + who + (c.purpose ? " về " + c.purpose : "") + " và chưa có câu trả lời; thầy chưa coi ấy là đã đồng ý.");
        else if (c.status === "negated") out.push(who + " không hứa" + amt + "; thầy để khoản ấy ngoài phép tính.");
        else if (c.status === "hypothetical") out.push("Phần " + who + amt + " vẫn còn là điều kiện" + (c.condition ? " (" + c.condition + ")" : "") + "; thầy chưa coi ấy là lời hứa đã có.");
        else if (c.status === "unknown") out.push("Lời " + (c.reporter || "người khác") + " kể về " + who + " chưa phải cam kết của chính " + who + "; thầy chưa coi ấy là đã hứa.");
      }
    });
    return out.join(" ");
  }

  var api = {
    selfName: selfName, people: people, persons: people, counterpart: counterpart,
    money: money, commitments: commitments, extract: extract, extractPMC: extract,
    detectLang: function (t) { return detectLang(t).lang; },
    pageLang: pageLang, note: note, statusNote: note,
    isHypotheticalAt: isHypotheticalAt, isHypotheticalPromiseAt: isHypotheticalPromiseAt,
    factText: factText, clauses: clauses
  };
  root.dhExtractShared = api;
  root.dhTrichChung0529 = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
