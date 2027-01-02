var TRI = {
 1:{vi:"Càn",el:"Kim",lines:[1,1,1],en:"Qian",elEn:"Metal",cn:"乾",elCn:"金"},
 2:{vi:"Đoài",el:"Kim",lines:[1,1,0],en:"Dui",elEn:"Metal",cn:"兌",elCn:"金"},
 3:{vi:"Ly",el:"Hoả",lines:[1,0,1],en:"Li",elEn:"Fire",cn:"離",elCn:"火"},
 4:{vi:"Chấn",el:"Mộc",lines:[1,0,0],en:"Zhen",elEn:"Wood",cn:"震",elCn:"木"},
 5:{vi:"Tốn",el:"Mộc",lines:[0,1,1],en:"Xun",elEn:"Wood",cn:"巽",elCn:"木"},
 6:{vi:"Khảm",el:"Thuỷ",lines:[0,1,0],en:"Kan",elEn:"Water",cn:"坎",elCn:"水"},
 7:{vi:"Cấn",el:"Thổ",lines:[0,0,1],en:"Gen",elEn:"Earth",cn:"艮",elCn:"土"},
 8:{vi:"Khôn",el:"Thổ",lines:[0,0,0],en:"Kun",elEn:"Earth",cn:"坤",elCn:"土"}
};
var LINES_TO_NUM = {};
Object.keys(TRI).forEach(function (k) { LINES_TO_NUM[TRI[k].lines.join("")] = Number(k); });
/* (thuong,ha) -> [so Van Vuong, ten que] - cung bang HEX cua cast.py */
var HEX = {
 "1,1":[1,"Càn Vi Thiên"],"1,2":[10,"Thiên Trạch Lý"],"1,3":[13,"Thiên Hoả Đồng Nhân"],"1,4":[25,"Thiên Lôi Vô Vọng"],"1,5":[44,"Thiên Phong Cấu"],"1,6":[6,"Thiên Thuỷ Tụng"],"1,7":[33,"Thiên Sơn Độn"],"1,8":[12,"Thiên Địa Bỉ"],
 "2,1":[43,"Trạch Thiên Quải"],"2,2":[58,"Đoài Vi Trạch"],"2,3":[49,"Trạch Hoả Cách"],"2,4":[17,"Trạch Lôi Tuỳ"],"2,5":[28,"Trạch Phong Đại Quá"],"2,6":[47,"Trạch Thuỷ Khốn"],"2,7":[31,"Trạch Sơn Hàm"],"2,8":[45,"Trạch Địa Tuỵ"],
 "3,1":[14,"Hoả Thiên Đại Hữu"],"3,2":[38,"Hoả Trạch Khuê"],"3,3":[30,"Ly Vi Hoả"],"3,4":[21,"Hoả Lôi Phệ Hạp"],"3,5":[50,"Hoả Phong Đỉnh"],"3,6":[64,"Hoả Thuỷ Vị Tế"],"3,7":[56,"Hoả Sơn Lữ"],"3,8":[35,"Hoả Địa Tấn"],
 "4,1":[34,"Lôi Thiên Đại Tráng"],"4,2":[54,"Lôi Trạch Quy Muội"],"4,3":[55,"Lôi Hoả Phong"],"4,4":[51,"Chấn Vi Lôi"],"4,5":[32,"Lôi Phong Hằng"],"4,6":[40,"Lôi Thuỷ Giải"],"4,7":[62,"Lôi Sơn Tiểu Quá"],"4,8":[16,"Lôi Địa Dự"],
 "5,1":[9,"Phong Thiên Tiểu Súc"],"5,2":[61,"Phong Trạch Trung Phu"],"5,3":[37,"Phong Hoả Gia Nhân"],"5,4":[42,"Phong Lôi Ích"],"5,5":[57,"Tốn Vi Phong"],"5,6":[59,"Phong Thuỷ Hoán"],"5,7":[53,"Phong Sơn Tiệm"],"5,8":[20,"Phong Địa Quan"],
 "6,1":[5,"Thuỷ Thiên Nhu"],"6,2":[60,"Thuỷ Trạch Tiết"],"6,3":[63,"Thuỷ Hoả Ký Tế"],"6,4":[3,"Thuỷ Lôi Truân"],"6,5":[48,"Thuỷ Phong Tỉnh"],"6,6":[29,"Khảm Vi Thuỷ"],"6,7":[39,"Thuỷ Sơn Kiển"],"6,8":[8,"Thuỷ Địa Tỷ"],
 "7,1":[26,"Sơn Thiên Đại Súc"],"7,2":[41,"Sơn Trạch Tổn"],"7,3":[22,"Sơn Hoả Bí"],"7,4":[27,"Sơn Lôi Di"],"7,5":[18,"Sơn Phong Cổ"],"7,6":[4,"Sơn Thuỷ Mông"],"7,7":[52,"Cấn Vi Sơn"],"7,8":[23,"Sơn Địa Bác"],
 "8,1":[11,"Địa Thiên Thái"],"8,2":[19,"Địa Trạch Lâm"],"8,3":[36,"Địa Hoả Minh Di"],"8,4":[24,"Địa Lôi Phục"],"8,5":[46,"Địa Phong Thăng"],"8,6":[7,"Địa Thuỷ Sư"],"8,7":[15,"Địa Sơn Khiêm"],"8,8":[2,"Khôn Vi Địa"]
};
var SINH = {"Mộc":"Hoả","Hoả":"Thổ","Thổ":"Kim","Kim":"Thuỷ","Thuỷ":"Mộc"};
var KHAC = {"Mộc":"Thổ","Thổ":"Thuỷ","Thuỷ":"Hoả","Hoả":"Kim","Kim":"Mộc"};
var LUC = {
 TA:{vi:"TA — bản thân con",en:"TA — yourself",cn:"TA — 本人",
     plainVi:"chính con, nguồn lực của con",plainEn:"yourself and your own resources",plainCn:"你自己和你自己的资源"},
 H:{vi:"Huynh Đệ",en:"Siblings / peers",cn:"兄弟",
    plainVi:"người ngang hàng, bạn bè, phần chia dễ tranh",plainEn:"peers and shared portions that can be contested",plainCn:"同辈、朋友，容易争分的部分"},
 P:{vi:"Phụ Mẫu",en:"Parents / support",cn:"父母",
    plainVi:"người nâng đỡ, giấy tờ, nhà cửa, chỗ dựa",plainEn:"supporters, documents, home and backing",plainCn:"扶持你的人、文件、住所和靠山"},
 C:{vi:"Tử Tôn",en:"Children / output",cn:"子孙",
    plainVi:"đầu ra, con cái, lối thoát, phần con bỏ sức ra",plainEn:"output, children, a way out, what you put effort into",plainCn:"产出、子女、出路，你投入精力的部分"},
 Q:{vi:"Quan Quỷ",en:"Authority / pressure",cn:"官鬼",
    plainVi:"áp lực, việc phải gánh, người có quyền quyết",plainEn:"pressure, burdens and people with decision power",plainCn:"压力、要承担的事、有决定权的人"},
 T:{vi:"Thê Tài",en:"Wealth / partner",cn:"妻财",
    plainVi:"tiền, hàng hoá, thu nhập, người bạn đời",plainEn:"money, goods, income and partner",plainCn:"钱财、货物、收入和伴侣"}
};
function triOf(n) { var r = ((n % 8) + 8) % 8; return r === 0 ? 8 : r; }
function lucCode(elem, taElem) {
  if (elem === taElem) return "H";
  if (SINH[elem] === taElem) return "P";
  if (SINH[taElem] === elem) return "C";
  if (KHAC[taElem] === elem) return "T";
  return "Q";
}
function hexOf(u, l) { var h = HEX[u + "," + l]; return {num:h[0], nameVi:h[1], upper:u, lower:l}; }
function hoBien(u, l, moving) {
  var lines = TRI[l].lines.concat(TRI[u].lines); /* hao 1..6 */
  var hoLower = LINES_TO_NUM[lines.slice(1,4).join("")]; /* hao 2,3,4 */
  var hoUpper = LINES_TO_NUM[lines.slice(2,5).join("")]; /* hao 3,4,5 */
  var bien = lines.slice(); bien[moving - 1] = bien[moving - 1] ^ 1;
  return {lines:lines, hoUpper:hoUpper, hoLower:hoLower,
          bienUpper:LINES_TO_NUM[bien.slice(3,6).join("")],
          bienLower:LINES_TO_NUM[bien.slice(0,3).join("")]};
}
function donSeq(u, l, moving) {
  var seq = [[u, l, moving]], cp = u, ct = l, cd = moving, guard = 0;
  while (guard++ < 40) {
    cp = (cp + 4) % 8 || 8; ct = (ct + 6) % 8 || 8; cd = (cd + 4) % 6 || 6;
    seq.push([cp, ct, cd]);
    if (cp === u && ct === l && (cd >= 4) === (moving >= 4)) return seq;
  }
  throw new Error("don_seq khong dong vong");
}
function castBang(P, T, opts) {
  opts = opts || {};
  P = Number(P); T = Number(T);
  if (!isFinite(P) || !isFinite(T) || P <= 0 || T <= 0) return null;
  var upper = opts.upper ? triOf(opts.upper) : triOf(P);
  var lower = opts.lower ? triOf(opts.lower) : triOf(T);
  var moving = opts.moving ? (Number(opts.moving) % 6 || 6) : ((P + T) % 6 || 6);
  var taTri = moving <= 3 ? upper : lower;
  var suTri = moving <= 3 ? lower : upper;
  var taSide = moving <= 3 ? "upper" : "lower"; /* phia TA co dinh theo Tien de */
  var taElem = TRI[taTri].el;
  function codeOf(tri) { return tri === taTri ? "TA" : lucCode(TRI[tri].el, taElem); }
  function cell(u, l) {
    var h = hexOf(u, l);
    return {num:h.num, nameVi:h.nameVi, upper:u, lower:l,
            upperCode:codeOf(u), lowerCode:codeOf(l)};
  }
  var seq = donSeq(upper, lower, moving);
  var firstTriOfCode = {}, kts = [], ketLuan = [], chuSu = [];
  seq.forEach(function (s, i) {
    var u = s[0], l = s[1], d = s[2], hb = hoBien(u, l, d);
    /* cot ket luan cast.py bang_ket_luan: quai tinh phia Bien */
    var conclTri = d >= 4 ? hb.bienLower : hb.bienUpper;
    var concl = codeOf(conclTri);
    if (!(concl in firstTriOfCode)) firstTriOfCode[concl] = conclTri;
    var label = (concl !== "TA" && firstTriOfCode[concl] !== conclTri) ? concl + "′" : concl;
    var menhTaTri = taSide === "upper" ? hb.hoUpper : hb.hoLower;
    var menhSuTri = taSide === "upper" ? hb.hoLower : hb.hoUpper;
    ketLuan.push(concl); chuSu.push(label);
    kts.push({
      idx:i + 1, upper:u, lower:l, moving:d,
      chanh:cell(u, l), ho:cell(hb.hoUpper, hb.hoLower), bien:cell(hb.bienUpper, hb.bienLower),
      chuSu:label, chuSuCode:concl, chuSuTri:conclTri, ketLuan:concl,
      menhTa:{tri:menhTaTri, code:codeOf(menhTaTri)},
      menhSu:{tri:menhSuTri, code:codeOf(menhSuTri)},
      duplicateOf:(seq.length === 13 && i === 12) ? 1 : null
    });
  });
  var frames = seq.length;
  var distinct = frames === 13 ? 12 : frames; /* khung 13 trung khung 1 */
  var counts = {};
  kts.slice(0, distinct).forEach(function (k) { counts[k.chuSuCode] = (counts[k.chuSuCode] || 0) + 1; });
  var hb0 = hoBien(upper, lower, moving);
  var bienSuTri = moving <= 3 ? hb0.bienLower : hb0.bienUpper;
  /* SU trung hanh TA (ke ca trung han quai TA o que thuan) la Huynh De,
     khong phai TA: TA chi la phia tinh cua con. Cot ket luan/chu su giu
     nguyen bang goc (quai TA xuat hien thi ghi TA). */
  function suRole(tri) { return TRI[tri].el === taElem ? "H" : codeOf(tri); }
  return {
    version:"lienHoaDonPage20261224",mode:opts.mode||"don",basisNote:opts.basisNote||null, P:P, T:T,
    rawP:String(P), rawT:String(T), /*lienHoaSoDai2158: chi tong P/T, khong day goc*/
    longExplain:opts.longExplain ? {type:opts.longExplain.type,pTotal:P,tTotal:T} : null,
    upper:upper, lower:lower, moving:moving,
    taTri:taTri, suTri:suTri, taSide:taSide, taElem:taElem,
    suCode:suRole(suTri), bienSuCode:suRole(bienSuTri),
    frames:frames, distinct:distinct, counts:counts,
    ketLuan:ketLuan, chuSu:chuSu, kts:kts
  };
}
function digitSum(s) { return s.split("").reduce(function (a, c) { return a + Number(c); }, 0); }
function sumExpr(s) { return s.split("").join("+") + "=" + digitSum(s); }
/* So dai mot day: tach doi (nua dau ngan hon 1 neu le), cong chu so tung nua. */
function normalizeLong(digits) {
  var d = String(digits == null ? "" : digits).replace(/[^0-9]/g, "");
  if (d.length < 2) return null;
  var half = Math.floor(d.length / 2), a = d.slice(0, half), b = d.slice(half);
  return {P:digitSum(a), T:digitSum(b), digits:d, firstHalf:a, secondHalf:b,
          explain:{type:"longSingle", pTotal:digitSum(a), tTotal:digitSum(b)}}; /*lienHoaSoDai2158*/
}
/* Hai o nhap: mot o dai >4 chu so + o kia trong -> tach doi theo skill.
   Ca hai o co so va o nao dai >4 -> cong chu so trong o do (ghi ro phep cong),
   khong bo so nao cua khach. So thuong <=4 chu so giu nguyen.
   Dau phan cach (khoang trang, cham, gach ngang, ngoac) chi la dinh dang,
   bo di truoc khi tinh, chu so giu nguyen thu tu. NGOAI LE so thap phan:
   mot dau cham/phay duy nhat dang 12.5 / 12,5 / 12. / .5 la so thap phan
   theo handler cu (numErr: /^[0-9]+[.,][0-9]*$/), giu nguyen ca dau de
   handler cu bao dung loi thap phan, capture khong rut gon, khong dung bang.
   Cham nhom nhieu lan (0900.000.000 kiemKhach1043RiengTu) moi la dau phan cach so dai.
   So dai +84 (ke ca (+84), khoang trang/gach/cham nhom) duoc nhan: chi bo
   dau + va dau phan cach, giu tron chu so ke ca 84, ghi ro trong bang.
   Dau + khac, +84 ngan (tong <=4 chu so), dau tru dan dau: giu nguyen de
   handler cu bao loi nhu truoc. */
var LH_MAX_DIGITS = 24;
function isDecimalForm(v) {
  /* Bo khoang trang roi moi xet: 12 . 5 cung la thap phan, giu nguyen bao loi cu.
     Nhieu dau cham nhom (0900.000.000) khong khop dang nay. */
  return /^(?:[0-9]+[.,][0-9]*|[.,][0-9]+)$/
    .test(String(v == null ? "" : v).trim().replace(/\s+/g, ""));
}
function cleanNum(v) {
  var s = String(v == null ? "" : v).trim();
  if (isDecimalForm(s)) return s;
  if (/^\(?\+\s*84\)?(?:[\s.\-()]*[0-9])+$/.test(s)) {
    var d = s.replace(/[^0-9]/g, "");
    return d.length > 4 ? d : s;
  }
  if (s.indexOf("+") >= 0 || s.charAt(0) === "-") return s;
  return s.replace(/[\s.\-()]/g, "");
}
/* Luat cau hoi du dai cua handler cu, khop nguyen van ca 3 tieng:
   q.trim().split(/\s+/).filter(Boolean).length >= 4. Tieng Trung khong
   khoang trang la 1 tu theo handler cu, capture cung coi la chua du dai. */
function questionLongEnough(q) {
  return String(q == null ? "" : q).trim().split(/\s+/).filter(Boolean).length >= 4;
}
function normalizeInputs(a, b) {
  var rawA = String(a == null ? "" : a).trim(), rawB = String(b == null ? "" : b).trim();
  a = cleanNum(a); b = cleanNum(b);
  var da = /^[0-9]+$/.test(a), db = /^[0-9]+$/.test(b);
  if (a.length > LH_MAX_DIGITS || b.length > LH_MAX_DIGITS) return null;
  if (da && !b && a.length > 4) { var r1 = normalizeLong(a); return r1 && r1.P > 0 && r1.T > 0 ? {P:r1.P, T:r1.T, rawP:String(r1.P), rawT:String(r1.T), longExplain:r1.explain} : null; }
  if (db && !a && b.length > 4) { var r2 = normalizeLong(b); return r2 && r2.P > 0 && r2.T > 0 ? {P:r2.P, T:r2.T, rawP:String(r2.P), rawT:String(r2.T), longExplain:r2.explain} : null; }
  if (!da || !db) return null;
  var explain = null, P, T;
  if (a.length > 4 || b.length > 4) {
    P = a.length > 4 ? digitSum(a) : parseInt(a, 10);
    T = b.length > 4 ? digitSum(b) : parseInt(b, 10);
    explain = {type:"longEach", pTotal:P, tTotal:T}; /*lienHoaSoDai2158*/
  } else { P = parseInt(a, 10); T = parseInt(b, 10); }
  if (!(P > 0) || !(T > 0)) return null;
  return {P:P, T:T, rawP:String(P), rawT:String(T), longExplain:explain};
}
/* Phan loai o nhap truoc khi capture dung vao: loi nao engine tu bao ro
   (zeroHalf/tooLong) thi khong de handler cu bao sai/im lang bo so dai;
   loi con lai de handler cu bao nhu truoc. */
function classifyInputs(a, b) {
  var ca = cleanNum(a), cb = cleanNum(b);
  if (!ca && !cb) return {kind:"empty"};
  if ((/^[0-9]+$/.test(ca) && ca.length > LH_MAX_DIGITS) ||
      (/^[0-9]+$/.test(cb) && cb.length > LH_MAX_DIGITS)) return {kind:"tooLong"};
  var norm = normalizeInputs(a, b);
  if (norm) return {kind:"ok", norm:norm};
  var single = (/^[0-9]+$/.test(ca) && !cb && ca.length > 4) ? ca :
               (/^[0-9]+$/.test(cb) && !ca && cb.length > 4) ? cb : null;
  if (single) {
    var r = normalizeLong(single);
    if (r && (r.P === 0 || r.T === 0)) return {kind:"zeroHalf", digits:single, P:r.P, T:r.T};
  }
  return {kind:"invalid"};
}
/* Bang dung lai tu ban ghi da giu: chi khi method dung Lien Hoa va nums hop le.
   Restore cheo method (Mai Hoa) thi tra null, khong dung bang/extra. */
function bangFromSaved(s) {
  if (!s || s.method !== "Liên Hoa") return null;
  if (!Array.isArray(s.nums) || s.nums.length !== 2) return null;
  var P = Number(s.nums[0]), T = Number(s.nums[1]);
  if (!/^[0-9]{1,12}$/.test(String(s.nums[0])) || !/^[0-9]{1,12}$/.test(String(s.nums[1]))) return null;
  return castBang(P, T);
}
/* Render theo trang thai cua trang (box.dataset.state1738 do show() dat),
   khong khop chuoi tieu de: result -> bang, error -> luan du phong + bang,
   waiting/khung hoang -> khong hien. Restore hop le co fuBox la result.
   Bit khung hoang: state crisis thi khong hien du co crisis hay restored
   hay khong; restored chi dung bang khi chua co state hoac state result,
   khong lo bang len waiting/error/crisis/trang thai la. */
function renderMode(state, crisis, restored) {
  if (crisis || state === "crisis") return null;
  if (state === "error") return "fallback";
  if (state === "result") return "table";
  if (!state && restored) return "table";
  return null;
}
function triName(tri, lang) {
  var t = TRI[tri];
  if (lang === "en") return t.en + " " + t.elEn;
  if (lang === "cn") return t.cn + t.elCn;
  return t.vi + " " + t.el;
}
function hexName(cell, lang) {
  if (lang === "en") return cell.num + ". " + TRI[cell.upper].en + " over " + TRI[cell.lower].en;
  if (lang === "cn") return cell.num + ". " + TRI[cell.upper].cn + "上" + TRI[cell.lower].cn + "下";
  return cell.num + ". " + cell.nameVi;
}
function lucName(code, lang) { return LUC[code][lang === "en" ? "en" : lang === "cn" ? "cn" : "vi"]; }
function plainOf(code, lang) { return LUC[code][lang === "en" ? "plainEn" : lang === "cn" ? "plainCn" : "plainVi"]; }
function esc(s) { return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
function explainText(bang, lang) { /*lienHoaSoDai2158*/
  var e = bang.longExplain; if (!e) return "";
  if (e.type === "longSingle") {
    if (lang === "en") return "The long number was split in two halves and each half summed: P = " + bang.P + ", T = " + bang.T + ". The original digit sequence is not kept or shown.";
    if (lang === "cn") return "长数字已分成两半逐位相加：P = " + bang.P + "，T = " + bang.T + "。原始数字串不保存、不显示。";
    return "Số dài đã tách đôi cộng chữ số từng nửa: P = " + bang.P + ", T = " + bang.T + ". Dãy số gốc không được giữ lại hay hiển thị.";
  }
  if (lang === "en") return "Long box summed digit by digit: P = " + bang.P + ", T = " + bang.T + ". The original digit sequence is not kept or shown.";
  if (lang === "cn") return "长数字格逐位相加：P = " + bang.P + "，T = " + bang.T + "。原始数字串不保存、不显示。";
  return "Ô số dài cộng từng chữ số: P = " + bang.P + ", T = " + bang.T + ". Dãy số gốc không được giữ lại hay hiển thị.";
}
var STR = {
 vi:{title:"Bảng căn cứ Liên Hoa Độn",basis:"Căn cứ",frame:"Khung / Chủ sự",chanh:"Chánh",ho:"Hổ",bien:"Biến",
     menh:"Mệnh cung",ket:"Kết luận",moving:"hào động",upper:"thượng",lower:"hạ",
     taSide:"phía con (TA)",suSide:"phía việc (SỰ)",suLabel:"SỰ",dup:"trùng khung 1 — đóng vòng, không tính dữ kiện mới",
     frames:function(f,d){return f+" khung Không Thời Sự, "+d+" khung phân biệt"+(f===13?" (khung 13 trùng khung 1)":"");},
     legend:"Mã lục thân theo TA cố định: TA bản thân con · H Huynh Đệ · P Phụ Mẫu · C Tử Tôn · Q Quan Quỷ · T Thê Tài. Dấu ′ là quái thứ hai cùng một lục thân."},
 en:{title:"Lien Hoa basis table",basis:"Basis",frame:"Frame / Presiding",chanh:"Main (Chánh)",ho:"Hidden (Hổ)",bien:"Changed (Biến)",
     menh:"Destiny palace (Mệnh cung)",ket:"Conclusion",moving:"moving line",upper:"upper",lower:"lower",
     taSide:"your side (TA)",suSide:"the matter side",suLabel:"the matter",dup:"same as frame 1 — closes the cycle, not new data",
     frames:function(f,d){return f+" frames, "+d+" distinct"+(f===13?" (frame 13 repeats frame 1)":"");},
     legend:"Codes by fixed TA: TA yourself · H peers · P support/documents · C output/children · Q authority/pressure · T money/partner. ′ marks the second trigram of the same relation."},
 cn:{title:"莲花遁依据表",basis:"依据",frame:"框架 / 主事",chanh:"正卦",ho:"互卦",bien:"变卦",
     menh:"命宫",ket:"结论",moving:"动爻",upper:"上",lower:"下",
     taSide:"你这一方（TA）",suSide:"事情这一方",suLabel:"事情",dup:"与第1框架相同 — 闭环，不算新数据",
     frames:function(f,d){return f+" 个框架，"+d+" 个不同"+(f===13?"（第13框架重复第1框架）":"");},
     legend:"按固定 TA 的六亲代码：TA 本人 · H 兄弟 · P 父母 · C 子孙 · Q 官鬼 · T 妻财。′ 表示同一六亲的第二个卦。"}
};
function cellHtml(cell, lang, extra) {
  var s = STR[lang];
  return "<b>" + esc(hexName(cell, lang)) + "</b><br>" +
    s.upper + " " + esc(triName(cell.upper, lang)) + " (" + cell.upperCode + ") / " +
    s.lower + " " + esc(triName(cell.lower, lang)) + " (" + cell.lowerCode + ")" +
    (extra ? "<br>" + extra : "");
}
/* lienHoaAnhQuaiKien0849: tam ban quai kien hai cot nhu anh mau thay gui
   08:49 24/12/2026 - khung danh so, so thuong/ha/dong ben trai, luoi
   Chanh-Ho-Bien hai hang, vach hao, ma TA/P/T/Q/C/H do, Menh cung TA
   to goc den, ngoac chu su do, mui ten tha quai tren/duoi. Ve bang SVG
   goc theo du lieu bang (khong chep thuong hieu/code mau), tai duoc PNG.
   Luan hien ben duoi tam anh. */
var LH_PLATE_STR = {
 vi:{plate:"BẢN QUÁI KIỆN LIÊN HOA",sub:"Đồng Hành Tâm Linh",moving:"ĐỘNG HÀO",dl:"Tải ảnh bản quái kiện",fit:"Xem vừa màn hình",zoom:"Phóng lớn bản quái kiện",note:"Tấm bản quái kiện của con: ba cột Chánh, Hổ, Biến; ô Hổ tô góc đen là Mệnh cung phía con; mã đỏ trong ngoặc là phía làm chủ giai đoạn ấy. Phần luận ở bên dưới."},
 en:{plate:"LIEN HOA FRAME PLATE",sub:"Calm Heart Guidance",moving:"MOVING LINE",dl:"Download the frame plate image",fit:"Fit to screen",zoom:"Enlarge the frame plate",note:"Your frame plate: the three columns are Main, Hidden and Changed; the corner-marked Hidden cell is your destiny palace; the red code in the brace presides over that stage. The reading follows below."},
 cn:{plate:"莲花遁框架图",sub:"同行心灵",moving:"动爻",dl:"下载框架图",fit:"适应屏幕",zoom:"放大框架图",note:"你的框架图：三列为正卦、互卦、变卦；互卦中标黑角的是你的命宫；括号里的红字主导该阶段。解读在下方。"}};
function lhTriLines(x, y, tri) {
  var lines = TRI[tri].lines, out = "";
  for (var i = 2; i >= 0; i--) {
    var yy = y + (2 - i) * 7;
    if (lines[i]) out += '<rect x="' + x + '" y="' + yy + '" width="34" height="4" fill="#111"/>';
    else out += '<rect x="' + x + '" y="' + yy + '" width="15" height="4" fill="#111"/><rect x="' + (x + 19) + '" y="' + yy + '" width="15" height="4" fill="#111"/>';
  }
  return out;
}
function lhFrameSvg(bang, k, x, y) {
  var gx = x + 58, gw = 218, cw = gw / 3, rh = 30;
  var cells = [[k.chanh.upper, k.chanh.upperCode], [k.ho.upper, k.ho.upperCode], [k.bien.upper, k.bien.upperCode],
               [k.chanh.lower, k.chanh.lowerCode], [k.ho.lower, k.ho.lowerCode], [k.bien.lower, k.bien.lowerCode]];
  var taRow = bang.taSide === "upper" ? 0 : 1;
  var out = '<circle cx="' + (x + 14) + '" cy="' + (y + 30) + '" r="13" fill="#111"/>' +
    '<text x="' + (x + 14) + '" y="' + (y + 36) + '" font-size="15" font-weight="bold" fill="#fff" text-anchor="middle">' + k.idx + '</text>' +
    '<text x="' + (x + 42) + '" y="' + (y + 20) + '" font-size="15" text-anchor="middle">' + k.upper + '</text>' +
    '<text x="' + (x + 42) + '" y="' + (y + 50) + '" font-size="15" text-anchor="middle">' + k.lower + '</text>' +
    '<text x="' + (x + 42) + '" y="' + (y + 76) + '" font-size="15" text-anchor="middle">' + k.moving + '</text>' +
    '<line x1="' + (x + 54) + '" y1="' + y + '" x2="' + (x + 54) + '" y2="' + (y + 82) + '" stroke="#111"/>' +
    '<path d="M' + (gx + 18) + ' ' + (y - 8) + ' Q ' + (gx + gw / 2) + ' ' + (y - 26) + ' ' + (gx + gw - 14) + ' ' + (y - 8) + '" fill="none" stroke="#111" stroke-width="1.4"/>' +
    '<path d="M' + (gx + gw - 22) + ' ' + (y - 15) + ' L' + (gx + gw - 13) + ' ' + (y - 7) + ' L' + (gx + gw - 24) + ' ' + (y - 4) + '" fill="none" stroke="#111" stroke-width="1.4"/>' +
    '<path d="M' + (gx + 18) + ' ' + (y + 70) + ' Q ' + (gx + gw / 2) + ' ' + (y + 88) + ' ' + (gx + gw - 14) + ' ' + (y + 70) + '" fill="none" stroke="#111" stroke-width="1.4"/>' +
    '<path d="M' + (gx + gw - 22) + ' ' + (y + 63) + ' L' + (gx + gw - 13) + ' ' + (y + 71) + ' L' + (gx + gw - 24) + ' ' + (y + 74) + '" fill="none" stroke="#111" stroke-width="1.4"/>';
  for (var r = 0; r < 2; r++) for (var c = 0; c < 3; c++) {
    var cx = gx + c * cw, cy = y + r * rh, cell = cells[r * 3 + c];
    out += '<rect x="' + cx + '" y="' + cy + '" width="' + cw + '" height="' + rh + '" fill="#fff" stroke="#111"/>';
    if (c === 1 && r === taRow) {
      out += '<path d="M' + cx + ' ' + cy + ' h13 l-13 9 z M' + (cx + cw) + ' ' + cy + ' h-13 l13 9 z M' + cx + ' ' + (cy + rh) + ' h13 l-13 -9 z M' + (cx + cw) + ' ' + (cy + rh) + ' h-13 l13 -9 z" fill="#111"/>';
    }
    out += lhTriLines(cx + 7, cy + 6, cell[0]) +
      '<text x="' + (cx + 47) + '" y="' + (cy + 21) + '" font-size="16" font-weight="bold" fill="#d40000">' + esc(cell[1]) + '</text>';
  }
  out += '<path d="M' + (gx + gw + 6) + ' ' + y + ' q10 15 0 30 q-6 0 -6 0 q6 0 6 0 q10 15 0 30" fill="none" stroke="#111"/>' +
    '<text x="' + (gx + gw + 22) + '" y="' + (y + 37) + '" font-size="17" font-weight="bold" fill="#d40000">' + esc(k.chuSu) + '</text>';
  return out;
}
function plateSvg(bang, lang) {
  var p = LH_PLATE_STR[lang] || LH_PLATE_STR.vi;
  var n = bang.kts.length, left = Math.ceil(n / 2), rows = left;
  var W = 780, H = 118 + rows * 104 + 16;
  var name = hexName(bang.kts[0].chanh, lang).replace(/^\d+\.\s*/, "").toUpperCase();
  var out = '<svg id="lhPlateSvg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="' + esc(p.plate) + '" style="max-width:none;display:block;background:#fff;font-family:Lora,\'Be Vietnam Pro\',\'Noto Serif SC\',\'Noto Serif\',serif">' +
    '<rect width="' + W + '" height="' + H + '" fill="#fff"/>' +
    '<rect width="' + W + '" height="64" fill="#111"/>' +
    '<text x="' + (W / 2) + '" y="30" font-size="25" letter-spacing="1" fill="#fff" text-anchor="middle">' + esc(p.plate) + '</text>' +
    '<text x="' + (W / 2) + '" y="54" font-size="15" letter-spacing="1" fill="#fff" text-anchor="middle">' + esc(p.sub.toUpperCase()) + '</text>' +
    '<text x="' + (W / 2) + '" y="92" font-size="21" font-weight="bold" text-anchor="middle">' + esc(name) + '</text>' +
    '<text x="' + (W / 2) + '" y="112" font-size="13" letter-spacing="0.5" text-anchor="middle">' + esc(p.moving) + ' ' + bang.moving + '</text>';
  var colLab = lang === "en" ? ["Main","Hidden","Changed"] : lang === "cn" ? ["正卦","互卦","变卦"] : ["Chánh","Hổ","Biến"];
  for (var colI = 0; colI < 2; colI++) for (var labI = 0; labI < 3; labI++)
    out += '<text x="' + (18 + colI * 392 + 58 + labI * (218 / 3) + 36) + '" y="130" font-size="12" fill="#555" text-anchor="middle">' + colLab[labI] + '</text>';
  bang.kts.forEach(function (k, i) {
    var col = i < left ? 0 : 1, row = i < left ? i : i - left;
    out += lhFrameSvg(bang, k, 18 + col * 392, 140 + row * 104);
  });
  return out + '</svg>';
}
function plateHtml(bang, lang) {
  var p = LH_PLATE_STR[lang] || LH_PLATE_STR.vi;
  return '<section class="lhPlate" aria-label="' + esc(p.plate) + '">' +
    '<div class="lhPlateWrap lhFit" tabindex="0" role="region" aria-label="' + esc(p.plate) + '">' + plateSvg(bang, lang) + '</div>' +
    '<p>' + esc(p.note) + '</p>' +
    '<button type="button" class="btn lhFitBtn" data-lh-fit aria-pressed="true" data-fit-label="' + esc(p.fit) + '" data-zoom-label="' + esc(p.zoom) + '">' + esc(p.zoom) + '</button>' +
    '<button type="button" class="btn lhDlBtn" data-lh-png>' + esc(p.dl) + '</button></section>';
}
if (typeof document !== "undefined" && !window.__lhFitBound) {
  window.__lhFitBound = true;
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest ? ev.target.closest("[data-lh-fit]") : null;
    if (!b) return;
    var wrap = b.closest(".lhPlate") ? b.closest(".lhPlate").querySelector(".lhPlateWrap") : null;
    if (!wrap) return;
    var fit = wrap.classList.toggle("lhFit");
    b.setAttribute("aria-pressed", fit ? "true" : "false");
    b.textContent = fit ? b.getAttribute("data-zoom-label") : b.getAttribute("data-fit-label");
  });
}
if (typeof document !== "undefined" && !window.__lhPngBound) {
  window.__lhPngBound = true;
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest ? ev.target.closest("[data-lh-png]") : null;
    if (!b) return;
    var svg = document.getElementById("lhPlateSvg"); if (!svg) return;
    var xml = new XMLSerializer().serializeToString(svg);
    var img = new Image();
    img.onload = function () {
      var cv = document.createElement("canvas");
      cv.width = img.width * 2; cv.height = img.height * 2;
      var ctx = cv.getContext("2d");
      ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.drawImage(img, 0, 0, cv.width, cv.height);
      var a = document.createElement("a");
      a.href = cv.toDataURL("image/png");
      a.download = "ban-quai-kien-lien-hoa.png";
      document.body.appendChild(a); a.click(); a.remove();
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml);
  });
}

function bangHtml(bang, lang) {
  lang = STR[lang] ? lang : "vi";
  var s = STR[lang], ex = explainText(bang, lang);
  var rows = bang.kts.map(function (k) {
    return "<tr><th scope=\"row\">" + k.idx + "<br>" + esc(k.chuSu) + " · " +
      esc(triName(k.chuSuTri, lang)) + "<br><span>" + esc(lucName(k.chuSuCode, lang)) + "</span>" +
      (k.duplicateOf ? "<br><span>" + s.dup + "</span>" : "") + "</th>" +
      "<td>" + cellHtml(k.chanh, lang, s.moving + " " + k.moving) + "</td>" +
      "<td>" + cellHtml(k.ho, lang, "") + "</td>" +
      "<td>" + cellHtml(k.bien, lang, "") + "</td>" +
      "<td>" + s.taSide + ": " + esc(triName(k.menhTa.tri, lang)) + " (" + k.menhTa.code + ")<br>" +
      s.suSide + ": " + esc(triName(k.menhSu.tri, lang)) + " (" + k.menhSu.code + ")</td>" +
      "<td><b>" + esc(k.chuSu) + "</b><br>" + esc(lucName(k.ketLuan, lang)) + "</td></tr>";
  }).join("");
  return plateHtml(bang, lang) + "<section class=\"lhBang\" aria-label=\"" + esc(s.title) + "\">" +
    "<h3>" + s.title + "</h3>" +
    "<p>" + s.basis + ": P=" + bang.P + " (" + s.upper + " " + esc(triName(bang.upper, lang)) + "), T=" + bang.T +
    " (" + s.lower + " " + esc(triName(bang.lower, lang)) + "), " + s.moving + " " + bang.moving +
    ". TA = " + esc(triName(bang.taTri, lang)) + ", " + s.suLabel + " = " + esc(triName(bang.suTri, lang)) +
    " (" + bang.suCode + " — " + esc(lucName(bang.suCode, lang)) + "). " + s.frames(bang.frames, bang.distinct) + "." +
    (ex ? "<br>" + esc(ex) : "") + "</p>" +
    "<div class=\"lhWrap\" tabindex=\"0\" role=\"region\" aria-label=\"" + esc(s.title) + "\"><table class=\"lhTable\">" +
    "<thead><tr><th scope=\"col\">" + s.frame + "</th><th scope=\"col\">" + s.chanh + "</th><th scope=\"col\">" + s.ho +
    "</th><th scope=\"col\">" + s.bien + "</th><th scope=\"col\">" + s.menh + "</th><th scope=\"col\">" + s.ket +
    "</th></tr></thead><tbody>" + rows + "</tbody></table></div>" +
    "<p>" + s.legend + "</p></section>";
}
/* Luan tat dinh phia khach khi may chu ban/fallback: chot huong, hai duong,
   moc kiem, viec lam - dua TA-SU + chu su chuoi + Menh cung, khong bia, khong 100%. */
var DIR = {
 vi:{TA:"việc này chủ yếu do chính con quyết và tự gánh, đừng chờ người khác mở đường thay con",
     H:"chỉ nên đi tiếp khi vai trò và phần chia với người ngang hàng được ghi rõ, tránh tranh phần về sau",
     P:"có chỗ dựa và giấy tờ nâng con, nên đi tiếp nhưng phải xác nhận bằng văn bản rõ ràng",
     C:"có đầu ra và lối thoát, nên làm một bước thử nhỏ để thấy kết quả đo được trước khi dồn sức",
     Q:"áp lực và người có quyền quyết đang nặng, nên chậm lại làm rõ điều kiện trước khi cam kết",
     T:"tiền và hàng hoá có cửa, nên thử với một khoản nhỏ có trần mất rõ ràng và số liệu ghi thành văn bản"},
 en:{TA:"this rests mainly on you; do not wait for someone else to open the way",
     H:"go on only when roles and shares with peers are written down, to avoid disputes later",
     P:"support and documents can carry you; go on, but confirm everything in writing",
     C:"there is an output and a way out; take one small test step with a measurable result first",
     Q:"pressure and decision-makers weigh heavily; slow down and clarify conditions before committing",
     T:"money and goods have an opening; test with a small amount, a clear loss limit and written figures"},
 cn:{TA:"这件事主要靠你自己决定和承担，不要等别人替你开路",
     H:"只有与同辈的角色和分成写清楚，才继续，避免以后争分",
     P:"有靠山和文件扶持你，可以继续，但必须用文字确认清楚",
     C:"有产出和出路，先做一小步试验，看到可衡量的结果再投入",
     Q:"压力和有决定权的人很重，先放慢，把条件问清楚再承诺",
     T:"钱财货物有门路，先用小额试验，定清亏损上限，数字写成文字"}
};
var MILE = {
 vi:{TA:"con tự kiểm nguồn lực của mình: tiền, thời gian và sức còn đủ cho bước đầu không",
     H:"người ngang hàng xác nhận phần của họ bằng lời rõ hoặc văn bản, không mập mờ",
     P:"giấy tờ hoặc người nâng đỡ cho con một xác nhận cụ thể, có ngày và nội dung rõ",
     C:"bước thử nhỏ cho ra một kết quả nhìn thấy được, không chỉ là cảm giác",
     Q:"người có quyền quyết nói rõ điều kiện, hạn và điều gì khiến việc bị dừng",
     T:"số tiền, giá và điều kiện thanh toán được ghi rõ, con biết trần mất tối đa"},
 en:{TA:"check your own resources: money, time and strength enough for the first step",
     H:"peers confirm their share clearly, in words or writing, nothing vague",
     P:"documents or a supporter give you a concrete confirmation with date and content",
     C:"the small test produces a visible result, not just a feeling",
     Q:"the decision-maker states conditions, deadline and what would stop the matter",
     T:"amounts, price and payment terms are written down and you know your maximum loss"},
 cn:{TA:"检查你自己的资源：钱、时间和精力够不够走第一步",
     H:"同辈清楚确认他们那一份，口头或文字都不能含糊",
     P:"文件或扶持你的人给出具体确认，有日期和清楚内容",
     C:"小试验产出看得见的结果，不只是感觉",
     Q:"有决定权的人说清条件、期限，以及什么会让事情停下",
     T:"金额、价格和付款条件写清楚，你知道最多会亏多少"}
};
function topCodes(bang) {
  return Object.keys(bang.counts).sort(function (a, b) { return bang.counts[b] - bang.counts[a]; });
}
function fallbackHtml(bang, lang) {
  lang = STR[lang] ? lang : "vi";
  var s = STR[lang], k0 = bang.kts[0], tops = topCodes(bang);
  var chain = bang.chuSu.join(", ");
  var miles = tops.slice(0, 3).map(function (c) {
    return "<li><b>" + c + " (" + esc(lucName(c, lang)) + ", " + bang.counts[c] + "):</b> " + MILE[lang][c] + ".</li>";
  }).join("");
  var menhTa = triName(k0.menhTa.tri, lang) + " (" + k0.menhTa.code + " — " + lucName(k0.menhTa.code, lang) + ")";
  var menhSu = triName(k0.menhSu.tri, lang) + " (" + k0.menhSu.code + " — " + lucName(k0.menhSu.code, lang) + ")";
  if (lang === "en") return "<section class=\"lhLuan\"><h3>The teacher reads from the basis table for you now</h3>" +
    "<p>Your side TA is " + esc(triName(bang.taTri, lang)) + "; the matter side is " + esc(triName(bang.suTri, lang)) +
    ", in the role of " + bang.suCode + " (" + esc(lucName(bang.suCode, lang)) + " — " + esc(plainOf(bang.suCode, lang)) + "). " +
    "The hidden frame puts your destiny palace at " + esc(menhTa) + " and the matter palace at " + esc(menhSu) +
    "; the changed frame turns the matter toward " + bang.bienSuCode + " (" + esc(lucName(bang.bienSuCode, lang)) + "). " +
    "The presiding chain runs " + esc(chain) + " over " + s.frames(bang.frames, bang.distinct) +
    ". This is the basis, not a 100% certainty.</p>" +
    "<p><b>Chosen direction:</b> " + DIR.en[bang.suCode] + ".</p>" +
    "<p><b>Two paths:</b> Path one — if the checks below pass, take the small first step and keep the written record. " +
    "Path two — if any check fails, hold or withdraw, gather the missing fact, and only then decide again; do not cast again for the same matter hoping for a nicer answer.</p>" +
    "<p><b>Checks to pass:</b></p><ul>" + miles + "</ul>" +
    "<p><b>What to do now:</b> write the matter and its deadline in one sentence; ask for the confirmation named in the checks; " +
    "set a loss limit you can bear before spending; and tell the teacher what the first check shows. " +
    "For health, legal or large-money matters, follow qualified professionals — this reading never decides whether to seek care or wait.</p></section>";
  if (lang === "cn") return "<section class=\"lhLuan\"><h3>老师现在按依据表为你解读</h3>" +
    "<p>你这一方 TA 是" + esc(triName(bang.taTri, lang)) + "；事情一方是" + esc(triName(bang.suTri, lang)) +
    "，角色为 " + bang.suCode + "（" + esc(lucName(bang.suCode, lang)) + " — " + esc(plainOf(bang.suCode, lang)) + "）。" +
    "互卦中你的命宫是" + esc(menhTa) + "，事情的命宫是" + esc(menhSu) +
    "；变卦把事情转向 " + bang.bienSuCode + "（" + esc(lucName(bang.bienSuCode, lang)) + "）。" +
    "主事链为 " + esc(chain) + "，共" + s.frames(bang.frames, bang.distinct) + "。这是依据，不是百分之百确定。</p>" +
    "<p><b>选定方向：</b>" + DIR.cn[bang.suCode] + "。</p>" +
    "<p><b>两条路：</b>第一条 — 下面的检查都通过，就走一小步，并保留文字记录。" +
    "第二条 — 任何一项检查不通过，就先停下或退出，补齐缺少的事实再决定；同一件事不要为了好听的答案重起卦。</p>" +
    "<p><b>要通过的检查：</b></p><ul>" + miles + "</ul>" +
    "<p><b>现在做的事：</b>用一句话写清事情和期限；索取检查里说的确认；花钱前定一个你能承受的亏损上限；" +
    "把第一项检查的结果告诉老师。健康、法律或大额金钱的事，请听专业人士的 — 这次解读从不决定要不要就医或等待。</p></section>";
  return "<section class=\"lhLuan\"><h3>Thầy luận từ bảng căn cứ ngay cho con</h3>" +
    "<p>Phía con TA là " + esc(triName(bang.taTri, lang)) + "; phía việc SỰ là " + esc(triName(bang.suTri, lang)) +
    ", mang vai " + bang.suCode + " (" + esc(lucName(bang.suCode, lang)) + " — " + esc(plainOf(bang.suCode, lang)) + "). " +
    "Quẻ Hổ đặt Mệnh cung phía con ở " + esc(menhTa) + ", Mệnh cung phía việc ở " + esc(menhSu) +
    "; quẻ Biến đưa việc về vai " + bang.bienSuCode + " (" + esc(lucName(bang.bienSuCode, lang)) + "). " +
    "Chuỗi chủ sự đi " + esc(chain) + " trong " + s.frames(bang.frames, bang.distinct) +
    ". Đây là căn cứ thầy dùng để luận, không phải lời chắc 100%.</p>" +
    "<p><b>Chốt hướng:</b> " + DIR.vi[bang.suCode] + ".</p>" +
    "<p><b>Hai đường:</b> Đường một — mốc kiểm dưới đây qua được thì con đi bước đầu nhỏ và giữ văn bản. " +
    "Đường hai — mốc nào không qua thì con giữ lại hoặc rút ra, bổ sung dữ kiện còn thiếu rồi mới quyết tiếp; cùng một việc con đừng gieo lại để mong câu trả lời đẹp hơn.</p>" +
    "<p><b>Mốc kiểm:</b></p><ul>" + miles + "</ul>" +
    "<p><b>Việc con làm ngay:</b> ghi việc và hạn quyết trong một câu; xin đúng xác nhận ở mốc kiểm; " +
    "đặt trần mất con chịu được trước khi chi; rồi kể thầy nghe mốc đầu tiên cho thấy điều gì. " +
    "Việc sức khỏe, pháp lý hay tiền lớn con theo người có chuyên môn — quẻ này không quyết định đi khám hay chờ.</p></section>";
}

/* lienHoaDonPage20261224: bon che do lap que tren cung loi bang quai kien.
   don: P phai thuong / T trai ha, hao dong (P+T)mod6.
   tim: thuong/ha/hao dong da biet, lay du 8/8/6.
   thoi: phai=nam+thang+ngay am lich, trai=phai+gio, hao dong=trai mod6.
   maihoa12: ban 12 gio, moi gio i=1..12: phai=nam+thang+ngay, trai=phai+i,
   hao dong=trai mod6, mot khung Chanh-Ho-Bien cho moi gio. */
var CHI = {
 vi:["Tý","Sửu","Dần","Mão","Thìn","Tỵ","Ngọ","Mùi","Thân","Dậu","Tuất","Hợi"],
 en:["Zi (Rat)","Chou (Ox)","Yin (Tiger)","Mao (Rabbit)","Chen (Dragon)","Si (Snake)","Wu (Horse)","Wei (Goat)","Shen (Monkey)","You (Rooster)","Xu (Dog)","Hai (Pig)"],
 cn:["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"]};
var CHI_GIO = {vi:["23–1 giờ","1–3 giờ","3–5 giờ","5–7 giờ","7–9 giờ","9–11 giờ","11–13 giờ","13–15 giờ","15–17 giờ","17–19 giờ","19–21 giờ","21–23 giờ"],
 en:["23:00–01:00","01:00–03:00","03:00–05:00","05:00–07:00","07:00–09:00","09:00–11:00","11:00–13:00","13:00–15:00","15:00–17:00","17:00–19:00","19:00–21:00","21:00–23:00"],
 cn:["23–1时","1–3时","3–5时","5–7时","7–9时","9–11时","11–13时","13–15时","15–17时","17–19时","19–21时","21–23时"]};
function frameSingle(upper, lower, moving) {
  upper = triOf(upper); lower = triOf(lower); moving = Number(moving) % 6 || 6;
  var taTri = moving <= 3 ? upper : lower, suTri = moving <= 3 ? lower : upper;
  var taSide = moving <= 3 ? "upper" : "lower", taElem = TRI[taTri].el;
  function codeOf(tri) { return tri === taTri ? "TA" : lucCode(TRI[tri].el, taElem); }
  function cell(u, l) { var h = hexOf(u, l);
    return {num:h.num, nameVi:h.nameVi, upper:u, lower:l, upperCode:codeOf(u), lowerCode:codeOf(l)}; }
  var hb = hoBien(upper, lower, moving);
  var conclTri = moving >= 4 ? hb.bienLower : hb.bienUpper;
  var bienSuTri = moving <= 3 ? hb.bienLower : hb.bienUpper;
  function suRole(tri) { return TRI[tri].el === taElem ? "H" : codeOf(tri); }
  return {upper:upper, lower:lower, moving:moving, taTri:taTri, suTri:suTri,
    taSide:taSide, taElem:taElem, suCode:suRole(suTri), bienSuCode:suRole(bienSuTri),
    chanh:cell(upper, lower), ho:cell(hb.hoUpper, hb.hoLower),
    bien:cell(hb.bienUpper, hb.bienLower),
    chuSu:codeOf(conclTri), chuSuTri:conclTri,
    menhTa:{tri:taSide === "upper" ? hb.hoUpper : hb.hoLower,
            code:codeOf(taSide === "upper" ? hb.hoUpper : hb.hoLower)},
    menhSu:{tri:taSide === "upper" ? hb.hoLower : hb.hoUpper,
            code:codeOf(taSide === "upper" ? hb.hoLower : hb.hoUpper)}};
}
function maiHoa12(nam, thang, ngay) {
  var sum = Number(nam) + Number(thang) + Number(ngay), frames = [];
  for (var i = 1; i <= 12; i++) {
    var f = frameSingle(sum, sum + i, sum + i);
    f.gio = i; f.phai = sum; f.trai = sum + i; frames.push(f);
  }
  frames.forEach(function (f) { f.chuSu = f.suCode; f.chuSuTri = f.suTri; });
  var counts = {};
  frames.forEach(function (f) { counts[f.chuSu] = (counts[f.chuSu] || 0) + 1; });
  return {version:"lienHoaDonPage20261224", mode:"maihoa12",
          nam:Number(nam), thang:Number(thang), ngay:Number(ngay), sum:sum,
          frames:frames, counts:counts};
}
function castMode(mode, v) {
  v = v || {};
  if (mode === "tim") {
    return castBang(v.upper, v.lower, {mode:"tim", upper:v.upper, lower:v.lower,
      moving:v.moving, rawP:String(v.upper), rawT:String(v.lower),
      basisNote:"tim:" + v.upper + "/" + v.lower + "/" + v.moving});
  }
  if (mode === "thoi") {
    var phai = Number(v.nam) + Number(v.thang) + Number(v.ngay);
    var trai = phai + Number(v.gio);
    return castBang(phai, trai, {mode:"thoi", moving:trai,
      rawP:String(phai), rawT:String(trai),
      basisNote:"thoi:" + v.nam + "+" + v.thang + "+" + v.ngay + "=" + phai +
                ";+" + v.gio + "=" + trai});
  }
  return castBang(v.P, v.T, {mode:"don", rawP:v.rawP, rawT:v.rawT,
                             longExplain:v.longExplain || null});
}
function relationOf(bang) {
  var ta = bang.taElem, su = TRI[bang.suTri].el;
  if (ta === su) return "ty";
  if (SINH[su] === ta) return "suSinhTa";
  if (SINH[ta] === su) return "taSinhSu";
  if (KHAC[ta] === su) return "taKhacSu";
  return "suKhacTa";
}
var REL = {
 vi:{ty:"phía việc cùng hành với con, ngang hàng mà xét, phần chia và vai trò phải rõ",
     suSinhTa:"phía việc sinh cho con, có người hoặc điều kiện nâng con lên",
     taSinhSu:"con sinh cho phía việc, con là người bỏ sức, bỏ vốn hoặc mở đầu ra trước",
     taKhacSu:"con khắc được phía việc, con nắm được phần tiền hoặc phần việc nếu giữ kỷ luật",
     suKhacTa:"phía việc khắc con, áp lực và điều kiện bên kia đang nặng hơn sức con lúc này"},
 en:{ty:"the matter shares your element: peers on equal footing, shares and roles must be explicit",
     suSinhTa:"the matter nourishes you: a person or condition lifts you up",
     taSinhSu:"you nourish the matter: you supply the effort, capital or first output",
     taKhacSu:"you overcome the matter: you can hold the money or the task if you keep discipline",
     suKhacTa:"the matter overcomes you: pressure and the other side's conditions outweigh you for now"},
 cn:{ty:"事情与你同行，势均力敌，分成和角色必须写清",
     suSinhTa:"事情生你，有人或条件扶持你",
     taSinhSu:"你生事情，你先投入精力、资金或产出",
     taKhacSu:"你克事情，只要守纪律，你能握住钱财或事务",
     suKhacTa:"事情克你，对方压力和条件暂时重于你"}};
var ABSENT = {
 vi:{TA:"không khung nào kết về chính con: con chưa nắm trục việc, cần một mốc tự quyết rõ",
     H:"không thấy Huynh Đệ chủ sự: ít tranh phần ngang hàng, nhưng cũng ít người cùng gánh",
     P:"không thấy Phụ Mẫu chủ sự: giấy tờ và người nâng đỡ chưa hiện, con phải tự xin xác nhận",
     C:"không thấy Tử Tôn chủ sự: lối thoát và đầu ra chưa rõ, đừng dồn sức khi chưa thấy đường ra",
     Q:"không thấy Quan Quỷ chủ sự: áp lực quyền uy nhẹ, nhưng cũng thiếu người chốt quyết định",
     T:"không thấy Thê Tài chủ sự: tiền chưa hiện thành cửa rõ, con giữ trần chi chặt"},
 en:{TA:"no frame concludes on you: you do not hold the axis yet; set one clear self-decision point",
     H:"no peer frame presides: little contest over shares, but also few to share the load",
     P:"no support frame presides: documents and backers are not showing; ask for confirmation yourself",
     C:"no output frame presides: the way out is unclear; do not pour in effort before you see it",
     Q:"no authority frame presides: pressure is light, but a decision-maker is also missing",
     T:"no wealth frame presides: money is not an open door yet; keep a tight spending cap"},
 cn:{TA:"没有框架结论落在你身上：你还没握住主轴，需要一个明确的自决点",
     H:"不见兄弟主事：少争分，但也少人分担",
     P:"不见父母主事：文件和扶持者未现，你要自己索取确认",
     C:"不见子孙主事：出路和产出未明，看不见出路前不要投入",
     Q:"不见官鬼主事：权威压力轻，但也缺拍板的人",
     T:"不见妻财主事：钱财尚未成门，守紧支出上限"}};

/* lienHoaCaiTien1001: dong giai doan dau-giua-cuoi + ung trieu.
   Khung gan theo moc khach ke, khong chia deu lich; ung trieu la cong
   truoc khi luan sau: hoan canh khong khop thi noi thang, khong ep. */
function stageTimeline(bang, lang) {
  var frames = bang.kts.slice(0, bang.distinct), n = frames.length;
  var cut1 = Math.ceil(n / 3), cut2 = Math.ceil(2 * n / 3);
  function seg(list) {
    return list.map(function (k) {
      return k.idx + ":" + k.chuSuCode; }).join(", ");
  }
  var taBack = frames.filter(function (k) {
    return k.idx > 1 && k.chuSuCode === "TA"; });
  var taLast = taBack.length ? taBack[taBack.length - 1].idx : 0;
  var S = {
   vi:{gloss:" Mã trong đoạn này: TA là con, P nâng đỡ/giấy tờ, T tiền/bạn đời, Q áp lực/công việc, C đầu ra/lối thoát, H ngang hàng/cạnh tranh.",h:"Diễn biến theo giai đoạn: ", a:"đầu việc khung ", b:"; giữa việc khung ",
       c:"; cuối việc khung ", ta:". Con quay lại làm chủ ở khung ",
       taNone:". Sau khung đầu, con chưa quay lại làm chủ giai đoạn nào",
       ung:". Con đối chiếu hoàn cảnh thật với chặng đầu: khớp thì đi tiếp theo mốc kiểm, chưa khớp thì kể thầy nghe chỗ lệch trước khi quyết, đừng ép quẻ vào việc.",
       note:" Khung gắn theo mốc con kể, không phải chia đều tháng.",
       close:" Khung 13 đóng vòng trùng khung đầu nên không kể riêng."},
   en:{gloss:" Codes here: TA you, P support/documents, T money/partner, Q pressure/work, C output/way out, H peers/competition.",h:"How it unfolds by stage: ", a:"early frames ", b:"; middle frames ",
       c:"; late frames ", ta:". You return to presiding at frame ",
       taNone:". After the first frame, you do not return to presiding",
       ung:". Compare your real circumstances with the early stage: if they match, proceed by the checks; if not, tell the teacher where they differ before deciding — do not force the reading onto the matter.",
       note:" Frames follow the milestones you named, not equal calendar slices.",
       close:" Frame 13 closes the cycle back to frame 1, so it is not counted separately."},
   cn:{gloss:" 本段代码：TA 你本人，P 扶持/文件，T 钱财/伴侣，Q 压力/工作，C 产出/出路，H 同辈/竞争。",h:"按阶段展开：", a:"前期框架", b:"；中期框架", c:"；后期框架",
       ta:"。你重新主事于框架", taNone:"。第一框架之后，你未再主事",
       ung:"。把真实情况与前期对照：吻合就按检查推进，不吻合先告诉老师差异再决定，不要硬套。",
       note:"框架按你说的节点对应，不是按月平均分。",
       close:"框架13与框架1重合闭环，不单独计。"}}[lang] ||
    null;
  if (!S) return "";
  return "<p><b>" + S.h + "</b>" + S.a + esc(seg(frames.slice(0, cut1))) +
    S.b + esc(seg(frames.slice(cut1, cut2))) + S.c + esc(seg(frames.slice(cut2))) +
    (taLast ? S.ta + taLast : S.taNone) + S.ung + S.note +
    (bang.frames > bang.distinct ? S.close : "") + S.gloss + "</p>";
}

/* lienHoaCaiTien1101: phan hoi dung/chua dung mot cham. Rieng tu:
   chi ghi vote + tieng + so khung (cau truc), KHONG cau hoi, KHONG
   so P/T, KHONG noi dung luan; ton trong DNT/GPC nhu mau xem-que. */
function feedbackHtml(bang, lang) {
  var S = {
   vi:{q:"Luận này đúng với hoàn cảnh của con không?",
       note:"Một chạm thôi — thầy chỉ ghi đúng/chưa đúng để cải tiến, không lưu câu hỏi của con.",
       dung:"Đúng với con", sai:"Chưa đúng",
       thanks:"Cảm ơn con, thầy đã ghi nhận để luận sát hơn."},
   en:{q:"Does this reading match your situation?",
       note:"One tap only — we record match/not-match to improve, never your question.",
       dung:"It matches", sai:"Not quite",
       thanks:"Thank you, noted so readings can fit better."},
   cn:{q:"这段解读符合你的情况吗？",
       note:"只需点一下 — 只记录符合/不太符合用于改进，不保存你的问题。",
       dung:"符合", sai:"不太符合",
       thanks:"谢谢你，已记录，帮助解读更贴合。"}}[lang];
  if (!S) return "";
  return '<section class="lhFb" data-lh-fb-box data-frames="' + bang.frames +
    '" data-lang="' + lang + '" aria-label="' + esc(S.q) + '">' +
    "<p><b>" + esc(S.q) + "</b></p>" +
    '<div class="lhFbBtns">' +
    '<button type="button" class="lhFbBtn" data-lh-fb="dung" aria-pressed="false">' +
    esc(S.dung) + "</button>" +
    '<button type="button" class="lhFbBtn" data-lh-fb="sai" aria-pressed="false">' +
    esc(S.sai) + "</button></div>" +
    '<p class="lhFbNote" data-lh-fb-note aria-live="polite">' + esc(S.note) +
    "</p></section>";
}
if (typeof document !== "undefined" && !window.__lhFbBound) {
  window.__lhFbBound = true;
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest ? ev.target.closest("[data-lh-fb]") : null;
    if (!b || b.disabled) return;
    var box = b.closest("[data-lh-fb-box]");
    if (!box || box.getAttribute("data-done") === "1") return;
    box.setAttribute("data-done", "1");
    var vote = b.getAttribute("data-lh-fb");
    var lang = box.getAttribute("data-lang") || "vi";
    var frames = parseInt(box.getAttribute("data-frames"), 10) || 0;
    box.querySelectorAll("[data-lh-fb]").forEach(function (x) {
      x.disabled = true;
      x.setAttribute("aria-pressed", x === b ? "true" : "false");
    });
    var thanks = {vi:"Cảm ơn con, thầy đã ghi nhận để luận sát hơn.",
      en:"Thank you, noted so readings can fit better.",
      cn:"谢谢你，已记录，帮助解读更贴合。"}[lang] || "";
    var note = box.querySelector("[data-lh-fb-note]");
    if (note && thanks) note.textContent = thanks;
    try {
      if (localStorage.getItem("dhtl_guest_nosave") !== "1") {
        var o = JSON.parse(localStorage.getItem("dhtl_lh_feedback") || "{}");
        o[vote] = (o[vote] || 0) + 1;
        localStorage.setItem("dhtl_lh_feedback", JSON.stringify(o));
      }
    } catch (e) {}
    try {
      if (navigator.doNotTrack === "1" || window.doNotTrack === "1" ||
          navigator.globalPrivacyControl) return;
      var body = JSON.stringify({name: "lien_hoa_feedback",
        props: {vote: vote, lang: lang, frames: frames}});
      if (navigator.sendBeacon) {
        navigator.sendBeacon("https://api.lll.vn/event",
          new Blob([body], {type: "text/plain"}));
      } else {
        fetch("https://api.lll.vn/event", {method: "POST",
          headers: {"Content-Type": "application/json"}, body: body,
          keepalive: true}).catch(function () {});
      }
    } catch (e) {}
  });
}
function readingHtml(bang, lang) {
  lang = STR[lang] ? lang : "vi";
  var s = STR[lang], k0 = bang.kts[0], tops = topCodes(bang);
  var chain = bang.chuSu.join(", ");
  var rel = REL[lang][relationOf(bang)];
  var present = ["TA","H","P","C","Q","T"].filter(function (c) { return bang.counts[c]; });
  var absent = ["TA","H","P","C","Q","T"].filter(function (c) { return !bang.counts[c]; });
  var countLine = present.map(function (c) {
    return c + " (" + lucName(c, lang) + ") " + bang.counts[c]; }).join(" · ");
  var absentLine = absent.map(function (c) { return ABSENT[lang][c]; }).join("; ");
  var thuan = [], nghich = [];
  bang.kts.slice(0, bang.distinct).forEach(function (k) {
    (["TA","P","C"].indexOf(k.chuSuCode) >= 0 ? thuan : nghich).push(k.idx);
  });
  var miles = tops.slice(0, 3).map(function (c) {
    return "<li><b>" + c + " (" + esc(lucName(c, lang)) + ", " + bang.counts[c] + "):</b> " +
           MILE[lang][c] + ".</li>"; }).join("");
  var menhTa = triName(k0.menhTa.tri, lang) + " (" + k0.menhTa.code + " — " + lucName(k0.menhTa.code, lang) + ")";
  var menhSu = triName(k0.menhSu.tri, lang) + " (" + k0.menhSu.code + " — " + lucName(k0.menhSu.code, lang) + ")";
  var T = {
   vi:{h:"Thầy luận từ bảng căn cứ ngay cho con",
       open:"Phía con TA là ", mid:"; phía việc SỰ là ", role:", mang vai ",
       rel:". Xét sinh khắc, ", menh:". Quẻ Hổ đặt Mệnh cung phía con ở ",
       menh2:", Mệnh cung phía việc ở ", bien:"; quẻ Biến đưa việc về vai ",
       chain:". Chuỗi chủ sự đi ", frames:" trong ", counts:". Đếm chủ sự: ",
       absent:". Phần chưa hiện: ", stage:". Khung thuận cho con: ",
       stage2:"; khung cần giữ mình: ", none:"không có",
       basis:". Đây là căn cứ thầy dùng để luận, không phải lời chắc 100%.",
       dir:"Chốt hướng:", two:"Hai đường:",
       twoTxt:"Đường một — mốc kiểm dưới đây qua được thì con đi bước đầu nhỏ và giữ văn bản. Đường hai — mốc nào không qua thì con giữ lại hoặc rút ra, bổ sung dữ kiện còn thiếu rồi mới quyết tiếp; cùng một việc con đừng gieo lại để mong câu trả lời đẹp hơn.",
       check:"Mốc kiểm:", now:"Việc con làm ngay:",
       nowTxt:"ghi việc và hạn quyết trong một câu; xin đúng xác nhận ở mốc kiểm; đặt trần mất con chịu được trước khi chi; rồi kể thầy nghe mốc đầu tiên cho thấy điều gì. Việc sức khỏe, pháp lý hay tiền lớn con theo người có chuyên môn — quẻ này không quyết định đi khám hay chờ."},
   en:{h:"The teacher reads from the basis table for you now",
       open:"Your side TA is ", mid:"; the matter side is ", role:", in the role of ",
       rel:". By generation and control, ", menh:". The hidden frame puts your destiny palace at ",
       menh2:" and the matter palace at ", bien:"; the changed frame turns the matter toward ",
       chain:". The presiding chain runs ", frames:" over ", counts:". Presiding count: ",
       absent:". What does not show: ", stage:". Frames favourable to you: ",
       stage2:"; frames to guard yourself: ", none:"none",
       basis:". This is the basis, not a 100% certainty.",
       dir:"Chosen direction:", two:"Two paths:",
       twoTxt:"Path one — if the checks below pass, take the small first step and keep the written record. Path two — if any check fails, hold or withdraw, gather the missing fact, and only then decide again; do not cast again for the same matter hoping for a nicer answer.",
       check:"Checks to pass:", now:"What to do now:",
       nowTxt:"write the matter and its deadline in one sentence; ask for the confirmation named in the checks; set a loss limit you can bear before spending; and tell the teacher what the first check shows. For health, legal or large-money matters, follow qualified professionals — this reading never decides whether to seek care or wait."},
   cn:{h:"老师现在按依据表为你解读",
       open:"你这一方 TA 是", mid:"；事情一方是", role:"，角色为 ",
       rel:"。论生克，", menh:"。互卦中你的命宫是",
       menh2:"，事情的命宫是", bien:"；变卦把事情转向 ",
       chain:"。主事链为 ", frames:"，共", counts:"。主事计数：",
       absent:"。未现的部分：", stage:"。对你顺的框架：",
       stage2:"；要守住自己的框架：", none:"无",
       basis:"。这是依据，不是百分之百确定。",
       dir:"选定方向：", two:"两条路：",
       twoTxt:"第一条 — 下面的检查都通过，就走一小步，并保留文字记录。第二条 — 任何一项检查不通过，就先停下或退出，补齐缺少的事实再决定；同一件事不要为了好听的答案重起卦。",
       check:"要通过的检查：", now:"现在做的事：",
       nowTxt:"用一句话写清事情和期限；索取检查里说的确认；花钱前定一个你能承受的亏损上限；把第一项检查的结果告诉老师。健康、法律或大额金钱的事，请听专业人士的 — 这次解读从不决定要不要就医或等待。"}}[lang];
  return "<section class=\"lhLuan\"><h3>" + T.h + "</h3><p>" +
    T.open + esc(triName(bang.taTri, lang)) + T.mid + esc(triName(bang.suTri, lang)) +
    T.role + bang.suCode + " (" + esc(lucName(bang.suCode, lang)) + " \u2014 " + esc(plainOf(bang.suCode, lang)) + ")" +
    T.rel + rel + T.menh + esc(menhTa) + T.menh2 + esc(menhSu) +
    T.bien + bang.bienSuCode + " (" + esc(lucName(bang.bienSuCode, lang)) + ")" +
    T.chain + esc(chain) + T.frames + s.frames(bang.frames, bang.distinct) +
    T.counts + esc(countLine) + (absentLine ? T.absent + absentLine : "") +
    T.stage + (thuan.join(", ") || T.none) + T.stage2 + (nghich.join(", ") || T.none) +
    T.basis + "</p>" + stageTimeline(bang, lang) + "<p><b>" + T.dir + "</b> " + DIR[lang][bang.suCode] + ".</p>" +
    "<p><b>" + T.two + "</b> " + T.twoTxt + "</p><p><b>" + T.check + "</b></p><ul>" + miles + "</ul>" +
    "<p><b>" + T.now + "</b> " + T.nowTxt + "</p></section>";
}
function maiHoaHtml(mh, lang, focusGio) {
  lang = STR[lang] ? lang : "vi";
  var s = STR[lang];
  var H = {vi:{title:"B\u1ea3n Mai Hoa th\u1eadp nh\u1ecb th\u1eddi \u2014 12 gi\u1edd", hour:"Gi\u1edd", sum:"N\u0103m + th\u00e1ng + ng\u00e0y \u00e2m l\u1ecbch = ",
               focus:"gi\u1edd con \u0111ang h\u1ecfi", legend:s.legend},
           en:{title:"Mai Hoa twelve-hour chart", hour:"Hour", sum:"Lunar year + month + day = ",
               focus:"the hour you ask about", legend:s.legend},
           cn:{title:"\u6885\u82b1\u5341\u4e8c\u65f6\u8fb0\u8868", hour:"\u65f6\u8fb0", sum:"\u519c\u5386\u5e74\uff0b\u6708\uff0b\u65e5\uff1d",
               focus:"\u4f60\u95ee\u7684\u65f6\u8fb0", legend:s.legend}}[lang];
  var rows = mh.frames.map(function (f) {
    var mark = focusGio && f.gio === focusGio;
    return "<tr" + (mark ? " class=\"lhFocus\"" : "") + "><th scope=\"row\">" +
      esc(CHI[lang][f.gio - 1]) + "<br><span>" + esc(CHI_GIO[lang][f.gio - 1]) + "</span>" +
      (mark ? "<br><span>" + H.focus + "</span>" : "") + "<br>" + esc(f.chuSu) + " \u00b7 " +
      esc(triName(f.chuSuTri, lang)) + "</th>" +
      "<td>" + cellHtml(f.chanh, lang, s.moving + " " + f.moving) + "</td>" +
      "<td>" + cellHtml(f.ho, lang, "") + "</td>" +
      "<td>" + cellHtml(f.bien, lang, "") + "</td>" +
      "<td>" + s.taSide + ": " + esc(triName(f.menhTa.tri, lang)) + " (" + f.menhTa.code + ")<br>" +
      s.suSide + ": " + esc(triName(f.menhSu.tri, lang)) + " (" + f.menhSu.code + ")</td>" +
      "<td><b>" + esc(f.chuSu) + "</b><br>" + esc(lucName(f.chuSu, lang)) + "</td></tr>";
  }).join("");
  return "<section class=\"lhBang\" aria-label=\"" + esc(H.title) + "\"><h3>" + H.title + "</h3>" +
    "<p>" + H.sum + mh.sum + ".</p>" +
    "<div class=\"lhWrap\" tabindex=\"0\" role=\"region\" aria-label=\"" + esc(H.title) + "\">" +
    "<table class=\"lhTable\"><thead><tr><th scope=\"col\">" + H.hour + " / " + s.frame +
    "</th><th scope=\"col\">" + s.chanh + "</th><th scope=\"col\">" + s.ho +
    "</th><th scope=\"col\">" + s.bien + "</th><th scope=\"col\">" + s.menh +
    "</th><th scope=\"col\">" + s.ket + "</th></tr></thead><tbody>" + rows +
    "</tbody></table></div><p>" + H.legend + "</p></section>";
}
function maiHoaReadingHtml(mh, lang, focusGio) {
  lang = STR[lang] ? lang : "vi";
  var f = mh.frames[(focusGio || 1) - 1];
  var countLine = Object.keys(mh.counts).sort(function (a, b) {
    return mh.counts[b] - mh.counts[a]; }).map(function (c) {
    return c + " (" + lucName(c, lang) + ") " + mh.counts[c]; }).join(" \u00b7 ");
  var thuan = mh.frames.filter(function (x) {
    return ["TA","P","C"].indexOf(x.chuSu) >= 0; }).map(function (x) {
    return CHI[lang][x.gio - 1]; }).join(", ");
  var T = {vi:{h:"Th\u1ea7y lu\u1eadn b\u1ea3n 12 gi\u1edd cho con",
      a:"Gi\u1edd con h\u1ecfi l\u00e0 gi\u1edd ", b:": ph\u00eda con TA l\u00e0 ", c:", ph\u00eda vi\u1ec7c l\u00e0 ", d:" mang vai ",
      e:". Ch\u1ee7 s\u1ef1 gi\u1edd \u1ea5y l\u00e0 ", f2:" (", g:"). \u0110\u1ebfm ch\u1ee7 s\u1ef1 c\u1ea3 12 gi\u1edd: ",
      h2:". Gi\u1edd thu\u1eadn cho con trong ng\u00e0y: ", i:". \u0110\u00e2y l\u00e0 c\u0103n c\u1ee9 \u0111\u1ec3 con ch\u1ecdn gi\u1edd l\u00e0m vi\u1ec7c, kh\u00f4ng ph\u1ea3i l\u1eddi ch\u1eafc 100%; vi\u1ec7c g\u1ea5p hay vi\u1ec7c s\u1ee9c kh\u1ecfe con theo l\u1ecbch th\u1eadt v\u00e0 ng\u01b0\u1eddi c\u00f3 chuy\u00ean m\u00f4n, \u0111\u1eebng ch\u1edd gi\u1edd \u0111\u1eb9p m\u00e0 l\u1ee1 vi\u1ec7c c\u1ea7n l\u00e0m ngay.",
      dir:"Ch\u1ed1t h\u01b0\u1edbng theo gi\u1edd con h\u1ecfi:"},
    en:{h:"The teacher reads the twelve-hour chart for you",
      a:"The hour you ask about is ", b:": your side TA is ", c:", the matter side is ", d:" in the role of ",
      e:". That hour presides as ", f2:" (", g:"). Presiding count over 12 hours: ",
      h2:". Hours favourable to you today: ", i:". This is a basis for choosing when to act, not a 100% certainty; urgent or health matters follow the real calendar and professionals \u2014 never wait for a fine hour and miss what must be done now.",
      dir:"Direction for the hour you asked:"},
    cn:{h:"\u8001\u5e08\u4e3a\u4f60\u89e3\u8bfb\u5341\u4e8c\u65f6\u8fb0\u8868",
      a:"\u4f60\u95ee\u7684\u662f", b:"\u65f6\uff1a\u4f60\u8fd9\u4e00\u65b9 TA \u662f", c:"\uff0c\u4e8b\u60c5\u4e00\u65b9\u662f", d:"\uff0c\u89d2\u8272\u4e3a ",
      e:"\u3002\u8be5\u65f6\u8fb0\u4e3b\u4e8b\u4e3a ", f2:"\uff08", g:"\uff09\u3002\u5341\u4e8c\u65f6\u8fb0\u4e3b\u4e8b\u8ba1\u6570\uff1a",
      h2:"\u3002\u4eca\u5929\u5bf9\u4f60\u987a\u7684\u65f6\u8fb0\uff1a", i:"\u3002\u8fd9\u662f\u9009\u65f6\u505a\u4e8b\u7684\u4f9d\u636e\uff0c\u4e0d\u662f\u767e\u5206\u4e4b\u767e\u786e\u5b9a\uff1b\u6025\u4e8b\u6216\u5065\u5eb7\u7684\u4e8b\u6309\u771f\u5b9e\u65e5\u5386\u548c\u4e13\u4e1a\u4eba\u58eb\uff0c\u4e0d\u8981\u7b49\u597d\u65f6\u8fb0\u8bef\u4e86\u5fc5\u987b\u9a6c\u4e0a\u505a\u7684\u4e8b\u3002",
      dir:"\u6309\u4f60\u95ee\u7684\u65f6\u8fb0\u5b9a\u65b9\u5411\uff1a"}}[lang];
  return "<section class=\"lhLuan\"><h3>" + T.h + "</h3><p>" + T.a +
    esc(CHI[lang][f.gio - 1]) + T.b + esc(triName(f.taTri, lang)) + T.c +
    esc(triName(f.suTri, lang)) + T.d + f.suCode + " (" + esc(lucName(f.suCode, lang)) + ")" +
    T.e + esc(f.chuSu) + T.f2 + esc(lucName(f.chuSu, lang)) + T.g + countLine +
    T.h2 + esc(thuan || "-") + T.i + "</p><p><b>" + T.dir + "</b> " +
    DIR[lang][f.suCode] + ".</p></section>";
}


/* lienHoaTheoDauDonSau20261224: theo dau chu de ba muc bang chung +
   nut don sau keo quy dao du 12 khung, ghi ro khung keo.
   Port logic deep.py (24/12/2026): chu su > cu Menh > hien dien
   Chanh/Ho/Bien; vang chu su khong phai vang mat; keo qua bang dung
   phai ghi ro la keo quy dao, khong phai du kien cua bang goc. */
var LH_TOPICS = ["TA","T","Q","P","C","H"];
/* Ti le nen vang chu su tren 192 trang thai hai so (deep.py), chi dung
   cho che do don; noi bang phan so thuong, khong hien %. */
var LH_ABSENT_FRAC = {
 5:{H:"9/10",P:"1/2",C:"1/2",Q:"1/2",T:"1/2"},
 9:{H:"7/10",P:"1/4",C:"1/4",Q:"1/4",T:"1/4"},
 13:{H:"8/10",P:"1/5",C:"1/5",Q:"1/5",T:"1/5"}};
function deepFrames(bang) {
  var firstTriOfCode = {}, frames = [];
  function codeOf(tri) { return tri === bang.taTri ? "TA" : lucCode(TRI[tri].el, bang.taElem); }
  function cell(u, l) { var h = hexOf(u, l);
    return {num:h.num, nameVi:h.nameVi, upper:u, lower:l,
            upperCode:codeOf(u), lowerCode:codeOf(l)}; }
  for (var i = 0; i < 12; i++) {
    var u = triOf(bang.upper + 4 * i), l = triOf(bang.lower + 6 * i);
    var d = ((bang.moving - 1 + 4 * i) % 6) + 1;
    var hb = hoBien(u, l, d);
    var conclTri = d >= 4 ? hb.bienLower : hb.bienUpper;
    var concl = codeOf(conclTri);
    if (!(concl in firstTriOfCode)) firstTriOfCode[concl] = conclTri;
    var label = (concl !== "TA" && firstTriOfCode[concl] !== conclTri) ? concl + "′" : concl;
    var menhTaTri = bang.taSide === "upper" ? hb.hoUpper : hb.hoLower;
    var menhSuTri = bang.taSide === "upper" ? hb.hoLower : hb.hoUpper;
    frames.push({idx:i + 1, upper:u, lower:l, moving:d,
      chanh:cell(u, l), ho:cell(hb.hoUpper, hb.hoLower),
      bien:cell(hb.bienUpper, hb.bienLower),
      chuSu:label, chuSuCode:concl, chuSuTri:conclTri, ketLuan:concl,
      menhTa:{tri:menhTaTri, code:codeOf(menhTaTri)},
      menhSu:{tri:menhSuTri, code:codeOf(menhSuTri)},
      pulled:(i + 1) > bang.distinct});
  }
  return frames;
}
function topicTrace(bang, code) {
  var frames = deepFrames(bang), stopped = bang.distinct;
  var hits = {chuSu:[], menhTa:[], menhSu:[], chanh:[], ho:[], bien:[]};
  frames.forEach(function (f) {
    if (f.chuSuCode === code) hits.chuSu.push(f.idx);
    if (f.menhTa.code === code) hits.menhTa.push(f.idx);
    if (f.menhSu.code === code) hits.menhSu.push(f.idx);
    ["chanh","ho","bien"].forEach(function (layer) {
      if (f[layer].upperCode === code || f[layer].lowerCode === code)
        hits[layer].push(f.idx);
    });
  });
  var inStopped = hits.chuSu.filter(function (i) { return i <= stopped; });
  var onlyPulled = hits.chuSu.filter(function (i) { return i > stopped; });
  var presentStopped = ["menhTa","menhSu","chanh","ho","bien"].some(function (k) {
    return hits[k].some(function (i) { return i <= stopped; }); });
  return {code:code, hits:hits, chuSuInStopped:inStopped,
          chuSuOnlyPulled:onlyPulled,
          absentStopped:inStopped.length === 0,
          presentStopped:presentStopped,
          absentOrbit12:hits.chuSu.length === 0};
}
function topicData(bang) {
  var traces = {};
  LH_TOPICS.forEach(function (c) { traces[c] = topicTrace(bang, c); });
  return {version:"lienHoaTheoDauDonSau20261224",
          orbit12ChuSu:deepFrames(bang).map(function (f) { return f.chuSuCode; }),
          stoppedDistinct:bang.distinct, traces:traces};
}
var DEEP_STR = {
 vi:{h:"Theo dấu một chủ đề trong bảng",
     intro:"Con chọn điều con muốn đào sâu. Thầy theo dấu đúng một phía qua cả bảng, tách ba mức bằng chứng, không trộn lẫn: mức một là khung nào phía ấy làm chủ giai đoạn, mức hai là phía ấy nằm ở lõi ẩn Mệnh cung, mức ba là phía ấy chỉ có mặt trong cảnh Chánh, Hổ hoặc Biến.",
     topic:{TA:"Bản thân con",T:"Tiền và bạn đời",Q:"Áp lực và việc phải gánh",
            P:"Giấy tờ và người nâng đỡ",C:"Đầu ra, con cái, lối thoát",
            H:"Người ngang hàng, cạnh tranh"},
     lv1:"Mức một — làm chủ giai đoạn: ", lv2:"Mức hai — lõi ẩn Mệnh cung: ",
     lv2a:"phía con khung ", lv2b:"phía việc khung ",
     lv3:"Mức ba — có mặt trong cảnh: ", chanh:"Chánh khung ", ho:"Hổ khung ",
     bien:"Biến khung ", none:"không có", frame:"khung ",
     strong:"Chủ đề này làm chủ giai đoạn ở khung ",
     strong2:" — đây là dấu mạnh nhất trong bảng, thầy luận trục việc theo đúng các khung ấy trước.",
     pulledOnly:"Trong bảng gốc chủ đề này chưa làm chủ giai đoạn nào; chỉ khi kéo quỹ đạo tới khung ",
     pulledOnly2:" nó mới làm chủ. Phần kéo thêm là để đào sâu, không phải dữ kiện của bảng gốc, con đừng lấy nó làm mốc chắc.",
     present:"Chủ đề này chưa làm chủ giai đoạn nào trong bảng gốc, nhưng vẫn còn dấu ở mức hai hoặc mức ba trên đây: vắng chủ sự không phải vắng mặt. Thầy chỉ luận nó như phần nền, không dựng thành trục chính.",
     presentShort:" Trong bảng gốc chủ đề vẫn còn dấu ở mức hai hoặc mức ba trên đây: vắng chủ sự không phải vắng mặt, thầy luận phần ấy như nền, không dựng thành trục chính.",
     absent:"Chủ đề này thiếu dấu ở cả ba mức trong bảng gốc. Thầy nói thẳng là thiếu dữ kiện về phía này, không nặn luận; con bổ sung dữ kiện thật rồi thầy xét tiếp.",
     base:" Vắng chủ sự là chuyện thường: khoảng ",
     base2:" số bảng cùng dạng cũng vắng phía này, nên riêng việc vắng không phải dấu chắc điều gì sẽ hay sẽ không xảy ra.",
     deepBtn:"Độn sâu — kéo đủ 12 khung", deepBtnOff:"Thu lại bảng gốc",
     deepNote:"Bảng kéo sâu dưới đây đi tiếp quỹ đạo Độn gia đủ 12 khung. Khung ghi “kéo quỹ đạo” nằm ngoài bảng gốc. Mười hai khung không phải mười hai sự kiện riêng: chỉ có bốn cảnh Chánh lặp lại qua ba pha hào động, nên thầy so khung cùng cảnh khác pha để thấy chi tiết đổi phía, chứ không kể thành mười hai việc.",
     pulled:"kéo quỹ đạo", phase:"Cùng một cảnh Chánh ở khung 1, 5, 9 — chủ sự lần lượt là ",
     phase2:". Chi tiết đổi phía theo pha hào động nằm ở đó.",
     fullNote:"Bảng gốc của con đã đủ 12 khung phân biệt, khung 13 đóng vòng trùng khung đầu, nên không còn khung kéo thêm. Mười hai khung là bốn cảnh Chánh lặp qua ba pha hào động, không phải mười hai sự kiện riêng."},
 en:{h:"Follow one theme through the table",
     intro:"Choose what you want to dig into. The teacher follows one side through the whole table in three separate levels of evidence: level one, frames where that side presides over the stage; level two, that side sitting in the hidden destiny palace; level three, that side merely present in the Main, Hidden or Changed scene.",
     topic:{TA:"Yourself",T:"Money and partner",Q:"Pressure and burdens",
            P:"Documents and supporters",C:"Output, children, way out",
            H:"Peers and competition"},
     lv1:"Level one — presides over the stage: ", lv2:"Level two — hidden destiny palace: ",
     lv2a:"your side, frames ", lv2b:"the matter side, frames ",
     lv3:"Level three — present in the scene: ", chanh:"Main frames ", ho:"Hidden frames ",
     bien:"Changed frames ", none:"none", frame:"frame ",
     strong:"This theme presides over the stage at frames ",
     strong2:" — the strongest mark in the table; the teacher reads the axis of the matter by those frames first.",
     pulledOnly:"In the original table this theme presides over no stage; only when the orbit is pulled to frames ",
     pulledOnly2:" does it preside. The pulled part is for digging deeper, not data of the original table — do not take it as a firm milestone.",
     present:"This theme presides over no stage in the original table, yet still leaves marks at level two or three above: absent as presider is not absent altogether. The teacher reads it as background only, not the main axis.",
     presentShort:" In the original table the theme still leaves marks at level two or three above: absent as presider is not absent altogether, and that part is read as background, not the main axis.",
     absent:"This theme leaves no mark at any of the three levels in the original table. The teacher says plainly the data on this side is lacking and will not invent a reading; add real facts and the teacher will look again.",
     base:" Absence as presider is common: about ",
     base2:" of tables of this shape also lack this side, so absence alone is no firm sign of what will or will not happen.",
     deepBtn:"Go deeper — pull the full 12 frames", deepBtnOff:"Back to the original table",
     deepNote:"The deep table below continues the orbit to a full 12 frames. Frames marked “pulled orbit” lie outside the original table. Twelve frames are not twelve separate events: only four Main scenes repeat through three moving-line phases, so the teacher compares the same scene across phases to see details change sides, rather than telling twelve stories.",
     pulled:"pulled orbit", phase:"The same Main scene at frames 1, 5, 9 — presiding in turn: ",
     phase2:". That is where details change sides with the moving-line phase.",
     fullNote:"Your original table already holds 12 distinct frames, frame 13 closing the cycle back to frame 1, so there is nothing further to pull. The twelve frames are four Main scenes repeated through three moving-line phases, not twelve separate events."},
 cn:{h:"在表中追踪一个主题",
     intro:"选你想深挖的那一面。老师在全表中追踪同一方，分三层证据，不混在一起：一层是该方主事的框架，二层是该方居于隐藏的命宫，三层是该方只出现在正卦、互卦或变卦的场景里。",
     topic:{TA:"你自己",T:"钱财和伴侣",Q:"压力和要承担的事",
            P:"文件和扶持者",C:"产出、子女、出路",H:"同辈和竞争"},
     lv1:"一层 — 主事阶段：", lv2:"二层 — 隐藏命宫：",
     lv2a:"你这一方框架 ", lv2b:"事情一方框架 ",
     lv3:"三层 — 出现在场景：", chanh:"正卦框架 ", ho:"互卦框架 ",
     bien:"变卦框架 ", none:"无", frame:"框架 ",
     strong:"这个主题在框架 ",
     strong2:" 主事 — 这是表中最强的记号，老师先按这些框架读事情的主轴。",
     pulledOnly:"原表中这个主题不主事任何阶段；只有把轨道拉到框架 ",
     pulledOnly2:" 它才主事。拉出的部分是为深挖，不是原表的数据，不要当作确定的节点。",
     present:"这个主题在原表中不主事任何阶段，但在上面二层或三层仍有记号：不主事不等于不在场。老师只把它读作背景，不立为主轴。",
     presentShort:" 原表中这个主题在二层或三层仍有记号：不主事不等于不在场，这部分只读作背景，不立为主轴。",
     absent:"这个主题在原表三层都没有记号。老师直说这一方数据不足，不编解读；你补充真实事实，老师再看。",
     base:" 不主事是常事：同类表约 ",
     base2:" 也缺这一方，所以单凭缺席不是事情会或不会发生的确定记号。",
     deepBtn:"深遁 — 拉满12框架", deepBtnOff:"收回原表",
     deepNote:"下面的深表把轨道继续到满12框架。标“拉轨道”的框架在原表之外。十二框架不是十二件独立的事：只有四个正卦场景在三个动爻相位中重复，所以老师比较同一场景的不同相位，看细节如何换边，而不是讲十二个故事。",
     pulled:"拉轨道", phase:"同一正卦场景在框架1、5、9 — 主事依次为 ",
     phase2:"。细节随动爻相位换边，就在这里。",
     fullNote:"你的原表已有12个不同框架，第13框架闭环回到第1框架，没有可再拉的框架。十二框架是四个正卦场景在三个动爻相位中重复，不是十二件独立的事。"}};
function lhList(arr, lang) {
  return arr.length ? arr.join(", ") : DEEP_STR[lang].none;
}
function deepHtml(bang, lang, topic, deepOn) {
  lang = DEEP_STR[lang] ? lang : "vi";
  var s = STR[lang], D = DEEP_STR[lang];
  topic = LH_TOPICS.indexOf(topic) >= 0 ? topic : bang.suCode;
  var tr = topicTrace(bang, topic), frames = deepFrames(bang);
  var chips = LH_TOPICS.map(function (c) {
    return "<button type=\"button\" class=\"lhChip\" data-lh-topic=\"" + c +
      "\" aria-pressed=\"" + (c === topic ? "true" : "false") + "\">" +
      c + " · " + esc(D.topic[c]) + "</button>";
  }).join("");
  var verdict;
  if (tr.chuSuInStopped.length)
    verdict = D.strong + tr.chuSuInStopped.join(", ") + D.strong2;
  else if (tr.chuSuOnlyPulled.length)
    verdict = D.pulledOnly + tr.chuSuOnlyPulled.join(", ") + D.pulledOnly2 +
      (tr.presentStopped ? D.presentShort : "");
  else if (tr.presentStopped)
    verdict = D.present;
  else
    verdict = D.absent;
  if (tr.absentStopped && bang.mode === "don" &&
      LH_ABSENT_FRAC[bang.frames] && LH_ABSENT_FRAC[bang.frames][topic])
    verdict += D.base + LH_ABSENT_FRAC[bang.frames][topic] + D.base2;
  var trace = "<div class=\"lhTrace\" aria-live=\"polite\">" +
    "<p><b>" + topic + " — " + esc(lucName(topic, lang)) + ":</b> " +
    esc(plainOf(topic, lang)) + ".</p>" +
    "<p>" + D.lv1 + lhList(tr.chuSuInStopped, lang) + ".</p>" +
    "<p>" + D.lv2 + D.lv2a + lhList(tr.hits.menhTa.filter(function (i) {
      return i <= bang.distinct; }), lang) + "; " + D.lv2b +
    lhList(tr.hits.menhSu.filter(function (i) {
      return i <= bang.distinct; }), lang) + ".</p>" +
    "<p>" + D.lv3 + D.chanh + lhList(tr.hits.chanh.filter(function (i) {
      return i <= bang.distinct; }), lang) + "; " + D.ho +
    lhList(tr.hits.ho.filter(function (i) {
      return i <= bang.distinct; }), lang) + "; " + D.bien +
    lhList(tr.hits.bien.filter(function (i) {
      return i <= bang.distinct; }), lang) + ".</p>" +
    "<p>" + esc(verdict) + "</p></div>";
  var deep = "";
  if (deepOn) {
    if (bang.distinct >= 12) {
      deep = "<p>" + D.fullNote + "</p>";
    } else {
      var rows = frames.map(function (k) {
        return "<tr" + (k.pulled ? " class=\"lhPulled\"" : "") +
          "><th scope=\"row\">" + k.idx + "<br>" + esc(k.chuSu) + " · " +
          esc(triName(k.chuSuTri, lang)) + "<br><span>" +
          esc(lucName(k.chuSuCode, lang)) + "</span>" +
          (k.pulled ? "<br><span>" + D.pulled + "</span>" : "") + "</th>" +
          "<td>" + cellHtml(k.chanh, lang, s.moving + " " + k.moving) + "</td>" +
          "<td>" + cellHtml(k.ho, lang, "") + "</td>" +
          "<td>" + cellHtml(k.bien, lang, "") + "</td>" +
          "<td>" + s.taSide + ": " + esc(triName(k.menhTa.tri, lang)) +
          " (" + k.menhTa.code + ")<br>" + s.suSide + ": " +
          esc(triName(k.menhSu.tri, lang)) + " (" + k.menhSu.code + ")</td>" +
          "<td><b>" + esc(k.chuSu) + "</b><br>" +
          esc(lucName(k.ketLuan, lang)) + "</td></tr>";
      }).join("");
      deep = "<p>" + D.deepNote + "</p>" +
        "<p>" + D.phase + [frames[0], frames[4], frames[8]].map(function (f, pi) {
          return f.chuSu + (f.idx > bang.distinct ? " (" + D.pulled + ")" : ""); }).join(", ") + D.phase2 + "</p>" +
        "<div class=\"lhWrap\" tabindex=\"0\" role=\"region\" aria-label=\"" +
        esc(D.deepBtn) + "\"><table class=\"lhTable\"><thead><tr>" +
        "<th scope=\"col\">" + s.frame + "</th><th scope=\"col\">" + s.chanh +
        "</th><th scope=\"col\">" + s.ho + "</th><th scope=\"col\">" + s.bien +
        "</th><th scope=\"col\">" + s.menh + "</th><th scope=\"col\">" + s.ket +
        "</th></tr></thead><tbody>" + rows + "</tbody></table></div>";
    }
  }
  return "<section class=\"lhDeep\" id=\"lhDeepBox\" aria-label=\"" + esc(D.h) + "\">" +
    "<h3>" + D.h + "</h3><p>" + D.intro + "</p>" +
    "<div class=\"lhChips\" role=\"group\" aria-label=\"" + esc(D.h) + "\">" +
    chips + "</div>" + trace +
    "<button type=\"button\" class=\"btn lhDeepBtn\" data-lh-deep=\"1\" " +
    "aria-pressed=\"" + (deepOn ? "true" : "false") + "\">" +
    (deepOn ? D.deepBtnOff : D.deepBtn) + "</button>" + deep + monthDeepHtml(bang, lang, topic) + "</section>";
}

/* lienHoaChuan0839: dao sau mot khung/giai doan theo chuan thay 08:39
   24/12/2026. Cach 1: chu su + dong phia con/phia viec (tha ta/tha su,
   ghep Chanh->Ho->Bien thanh que dien tien dau-giua-cuoi giai doan).
   Cach 3: xet suc tung hao theo thang am lich (nguyet kien luc hao,
   loi thuong). Cach 2 (ban moi rieng thang) chi huong dan, khong gieo
   lai trong cung bang. Gia [464] tu khung giua khong tao tang 2. */
var lhFrame = 1, lhMonth = 0;
var LH_NAP = {1:[["Tý","Dần","Thìn"],["Ngọ","Thân","Tuất"]],
 2:[["Tỵ","Mão","Sửu"],["Hợi","Dậu","Mùi"]],
 3:[["Mão","Sửu","Hợi"],["Dậu","Mùi","Tỵ"]],
 4:[["Tý","Dần","Thìn"],["Ngọ","Thân","Tuất"]],
 5:[["Sửu","Hợi","Dậu"],["Mùi","Tỵ","Mão"]],
 6:[["Dần","Thìn","Ngọ"],["Thân","Tuất","Tý"]],
 7:[["Thìn","Ngọ","Thân"],["Tuất","Tý","Dần"]],
 8:[["Mùi","Tỵ","Mão"],["Sửu","Hợi","Dậu"]]};
var LH_CHI = ["Tý","Sửu","Dần","Mão","Thìn","Tỵ","Ngọ","Mùi","Thân","Dậu","Tuất","Hợi"];
var LH_CHI_EL = {"Tý":"Thuỷ","Sửu":"Thổ","Dần":"Mộc","Mão":"Mộc","Thìn":"Thổ",
 "Tỵ":"Hoả","Ngọ":"Hoả","Mùi":"Thổ","Thân":"Kim","Dậu":"Kim","Tuất":"Thổ","Hợi":"Thuỷ"};
function lhThaRow(seq) {
  return [[seq[0],seq[1]],[seq[1],seq[2]],[seq[0],seq[2]]].map(function (pr) {
    return hexOf(pr[0], pr[1]); });
}
function lhStrength(elem, monthElem, lang) {
  var k = elem === monthElem ? 0 : SINH[monthElem] === elem ? 1 :
    SINH[elem] === monthElem ? 2 : KHAC[elem] === monthElem ? 3 : 4;
  return ({vi:["rất mạnh","mạnh","hơi yếu","yếu","rất yếu"],
           en:["very strong","strong","a little weak","weak","very weak"],
           cn:["很旺","旺","稍弱","弱","很弱"]}[lang] || [])[k];
}
var LH_MSTR = {
 vi:{h:"Đào sâu một giai đoạn",
  intro:"Con chọn khung ứng với mốc con đang hỏi, thầy bóc riêng giai đoạn ấy: phía nào làm chủ, dòng phía con và dòng phía việc diễn tiến đầu, giữa rồi cuối giai đoạn ra sao. Khung không phải tháng lịch cố định; con gắn khung vào mốc thật của việc con.",
  frame:"Khung ", chu:"Giai đoạn này do phía ", chu2:" làm chủ. ",
  thaTa:"Dòng phía con: ", thaSu:"Dòng phía việc: ",
  arrow:" → ", month:"Xét thêm theo tháng âm lịch",
  month0:"Chưa chọn tháng", monthPre:"Tháng ",
  monthNote:"Sức từng hào trong tháng ấy, hào động và hào ứng chủ đề con đang theo dấu được ghi rõ. Ngày cụ thể phát động cần ngày tháng thật của con, thầy không tự bịa ngày.",
  hao:"Hào ", moving:"động", dung:"ứng chủ đề", pha:"bị tháng xung, dễ biến động",
  cach2:"Muốn phóng to riêng một tháng, con lập một bản mới chỉ hỏi đúng tháng ấy ở chế độ hai số hoặc theo giờ âm lịch phía trên; bản mới độc lập cho phạm vi hẹp, không thay bản này."},
 en:{h:"Dig into one stage",
  intro:"Choose the frame that matches the milestone you are asking about. The teacher opens that stage alone: which side presides, and how your line and the matter line unfold at the start, middle and end of the stage. A frame is not a fixed calendar month; anchor it to the real milestone of your matter.",
  frame:"Frame ", chu:"This stage is presided over by ", chu2:". ",
  thaTa:"Your line: ", thaSu:"The matter line: ",
  arrow:" → ", month:"Also weigh it by lunar month",
  month0:"No month chosen", monthPre:"Lunar month ",
  monthNote:"The strength of each line in that month, with the moving line and the lines answering your chosen theme marked. A concrete trigger day needs your real date; the teacher will not invent one.",
  hao:"Line ", moving:"moving", dung:"answers the theme", pha:"clashes with the month, easily stirred",
  cach2:"To zoom into one month alone, cast a new table asking only about that month, using the two numbers or lunar time mode above; the new table is independent for the narrower scope and does not replace this one."},
 cn:{h:"深挖一个阶段",
  intro:"选与你所问节点对应的框架，老师单独打开这个阶段：哪一方主事，你这一线和事情一线在阶段的开始、中间、结尾如何展开。框架不是固定的日历月份；请把它对应到你事情的真实节点。",
  frame:"框架", chu:"这个阶段由", chu2:"主事。",
  thaTa:"你这一线：", thaSu:"事情一线：",
  arrow:" → ", month:"再按农历月份衡量",
  month0:"未选月份", monthPre:"农历",
  monthNote:"该月中每一爻的强弱，动爻和与你所追踪主题相应的爻会标明。具体发动的日子需要你的真实日期，老师不会编造。",
  hao:"第", moving:"动爻", dung:"应主题", pha:"与月相冲，容易变动",
  cnHao:"爻",
  cach2:"想单独放大某一个月，请用上面的两个数或农历时间方式，只问那个月另立一表；新表是针对更小范围的独立表，不替代这一表。"}};
function monthDeepHtml(bang, lang, topic) {
  lang = LH_MSTR[lang] ? lang : "vi";
  var M = LH_MSTR[lang], frames = deepFrames(bang);
  if (lhFrame < 1 || lhFrame > bang.distinct) lhFrame = 1;
  var f = frames[lhFrame - 1];
  var chips = frames.slice(0, bang.distinct).map(function (k) {
    return "<button type=\"button\" class=\"lhChip\" data-lh-frame=\"" + k.idx +
      "\" aria-pressed=\"" + (k.idx === lhFrame ? "true" : "false") + "\">" +
      M.frame + k.idx + " · " + esc(k.chuSu) + "</button>"; }).join("");
  function rowSeq(side) {
    return [f.chanh[side], f.ho[side], f.bien[side]]; }
  var taSide = bang.taSide === "upper" ? "upper" : "lower";
  var suSide = taSide === "upper" ? "lower" : "upper";
  function thaText(side) {
    return lhThaRow(rowSeq(side)).map(function (h) {
      return h.num + ". " + esc(h.nameVi); }).join(M.arrow); }
  var opts = "<option value=\"0\"" + (lhMonth === 0 ? " selected" : "") + ">" +
    M.month0 + "</option>";
  for (var m = 1; m <= 12; m++)
    opts += "<option value=\"" + m + "\"" + (lhMonth === m ? " selected" : "") +
      ">" + M.monthPre + m + "</option>";
  var monthHtml = "";
  if (lhMonth >= 1 && lhMonth <= 12) {
    var nk = LH_CHI[(lhMonth + 1) % 12], nkEl = LH_CHI_EL[nk];
    var pha = LH_CHI[(LH_CHI.indexOf(nk) + 6) % 12];
    var rows = [];
    for (var pos = 1; pos <= 6; pos++) {
      var tri = pos <= 3 ? f.lower : f.upper;
      var chi = LH_NAP[tri][pos <= 3 ? 0 : 1][(pos - 1) % 3];
      var elem = LH_CHI_EL[chi], code = lucCode(elem, bang.taElem);
      var marks = [];
      if (pos === f.moving) marks.push(M.moving);
      if (code === topic) marks.push(M.dung);
      if (chi === pha) marks.push(M.pha);
      rows.push("<li>" + M.hao + pos + (M.cnHao || "") + " · " + esc(chi) +
        " · " + code + " " + esc(lucName(code, lang)) + " · " +
        lhStrength(elem, nkEl, lang) +
        (marks.length ? " · <b>" + marks.join(", ") + "</b>" : "") + "</li>");
    }
    monthHtml = "<div class=\"lhTrace\"><p>" + M.monthNote + "</p><ul>" +
      rows.join("") + "</ul></div>";
  }
  return "<h3>" + M.h + "</h3><p>" + M.intro + "</p>" +
    "<div class=\"lhChips\" role=\"group\" aria-label=\"" + esc(M.h) + "\">" +
    chips + "</div>" +
    "<div class=\"lhTrace\" aria-live=\"polite\"><p>" + M.chu + "<b>" +
    esc(f.chuSu) + " — " + esc(lucName(f.chuSuCode, lang)) + "</b>" + M.chu2 +
    esc(plainOf(f.chuSuCode, lang)) + ".</p>" +
    "<p>" + M.thaTa + thaText(taSide) + ".</p>" +
    "<p>" + M.thaSu + thaText(suSide) + ".</p></div>" +
    "<p><label>" + M.month + " <select data-lh-month " +
    "style=\"min-height:48px;font:inherit\">" + opts + "</select></label></p>" +
    monthHtml + "<p>" + M.cach2 + "</p>";
}

var LANG=document.documentElement.lang.indexOf('zh')===0?'cn':(document.documentElement.lang.indexOf('en')===0?'en':'vi');
var S=window.__lhStr, mode='don', lastBang=null, lastQuestion='', lhTopic='T', lhDeep=false, lhTurnSeq2058=0;/*lienHoaSnapshot2058: khoa cau hoi+que theo ma luot khi gui, retry chi dung snapshot*/
function $(id){return document.getElementById(id);}
function crisis(t){var raw=String(t||'').toLowerCase();
 if(['tự tử','tự sát','tự vẫn','làm hại mình','tự hại mình','tự hại','muốn chết','không muốn sống','kết liễu','treo cổ','nhảy lầu','nhảy cầu','uống thuốc độc','rạch tay','cắt tay','muốn biến mất','kết thúc cuộc đời','chán sống','giết mình',
     'kill myself','end my life','want to die','suicide','self harm','self-harm','hurt myself',
     '自杀','自残','想死','不想活','结束生命','伤害自己'].some(function(w){return raw.indexOf(w)>=0;}))return true;
 var s=raw.replace(/từ từ/g,'dan dan').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
 if(/(^|\s)(muon|dinh|sap)\s+tu\s+tu(\s|$|[.,!?])/.test(s)||s.trim()==='tu tu')return true;
 if(/(^|\s)(muon|dinh|sap|con|toi|minh)\s+tu hai(\s|$|[.,!?])/.test(s)||s.trim()==='tu hai')return true;
 return ['tu sat','lam hai minh','muon chet','khong muon song','khong thiet song','ket lieu','treo co','nhay lau','nhay cau','uong thuoc doc','rach tay','cat tay','muon bien mat','ket thuc cuoc doi','chan song','giet minh'].some(function(w){return s.indexOf(w)>=0;});}
function fillChi(id,withGio){var el=$(id);for(var i=1;i<=12;i++){var o=document.createElement('option');o.value=i;o.textContent=CHI[LANG][i-1]+(withGio?' · '+CHI_GIO[LANG][i-1]:'');el.appendChild(o);}}
function fillRange(id,a,b,labels){var el=$(id);for(var i=a;i<=b;i++){var o=document.createElement('option');o.value=i;o.textContent=labels?labels[i-a]:(i+'');el.appendChild(o);}}
fillChi('nam',false);fillChi('gio',true);fillChi('nam12',false);fillChi('gioDinh',true);
fillRange('thang',1,12,S.thangopts);fillRange('thang12',1,12,S.thangopts);
fillRange('ngay',1,30,null);fillRange('ngay12',1,30,null);
document.querySelectorAll('.modeBtn').forEach(function(b){b.addEventListener('click',function(){
 mode=b.getAttribute('data-mode');
 document.querySelectorAll('.modeBtn').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
 ['don','tim','thoi','maihoa12'].forEach(function(m){$('panel-'+m).hidden=m!==mode;});
 hideOld();});});
function hideOld(){var k=$('ket');if(k.innerHTML&&k.innerHTML.indexOf(S.changed)<0)k.innerHTML='<p style="color:#8c2415;font-weight:700">'+S.changed+'</p>';
 var sh=$('shareBox');if(sh)sh.style.display='none';}
function setCrisis(on){$('crisisBox').style.display=on?'block':'none';$('lap').style.display=on?'none':'';
 if(on){$('ket').innerHTML='';var sh=$('shareBox');if(sh)sh.style.display='none';}}
$('viec').addEventListener('input',function(){var on=crisis(this.value);setCrisis(on);
 if(!on){$('viecMsg').style.display='none';hideOld();}});
document.querySelectorAll('input,select').forEach(function(el){el.addEventListener('input',function(){
 if(!crisis($('viec').value))hideOld();});});
$('okBtn').addEventListener('click',function(){$('viec').value='';setCrisis(false);$('viec').focus();});
function showErr(id,msg,focusId){var m=$(id);m.textContent=msg;m.style.display='block';
 if(focusId){var f=$(focusId);f.setAttribute('aria-invalid','true');f.focus();}
 m.scrollIntoView({behavior:'smooth',block:'center'});}
function intIn(id,a,b){var v=$(id).value.trim();if(!/^[0-9]+$/.test(v))return null;
 var n=parseInt(v,10);return n>=a&&n<=b?n:null;}
function escHtml(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function askMoreHtml(){return '<a class="btn" id="askMore" style="display:flex;align-items:center;justify-content:center;text-decoration:none;box-sizing:border-box" href="'+S.hoi+'">'+S.askmore+'</a>'
 +'<p id="askMsg" role="alert" style="display:none;color:#8c2415;font-weight:700;margin:8px 0 0"></p>';}
function bindAskMore(){var a=$('askMore');if(!a)return;a.addEventListener('click',function(ev){
 var draft=S.askdraft+lastQuestion+S.askdraft2;
 try{if(localStorage.getItem('dhtl_guest_nosave')==='1')throw new Error('nosave');
  sessionStorage.setItem('dhtl_draft_hoi',JSON.stringify({q:draft,lang:LANG==='cn'?'zh':LANG,ctx:'transfer:'+location.pathname,ts:Date.now()}));
  if(JSON.parse(sessionStorage.getItem('dhtl_draft_hoi')||'{}').q!==draft)throw new Error('luu hong');
 }catch(e){ev.preventDefault();var m=$('askMsg');m.textContent=S.draftfail;m.style.display='block';}});}


function lhNgaySai1916(q){/*lhNgayVon1916 chan ngay khong ton tai moi lich lien quan*/
 if(!q)return '';
 function dim(m,y){return [31,((y%4===0&&y%100!==0)||y%400===0)?29:28,31,30,31,30,31,31,30,31,30,31][m-1];}
 function bad(d,m,y,raw){if(m<1||m>12||d<1)return raw;var mx=(m===2&&!y)?29:dim(m,y||2027);return d>mx?raw:'';}
 var s=String(q),m,re=/(?<!\d)(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})(?!\d)/g;
 while((m=re.exec(s))!==null){var r2=bad(+m[3],+m[2],+m[1],m[0]);if(r2)return r2;}
 s=s.replace(/(?<!\d)\d{4}[\/-]\d{1,2}[\/-]\d{1,2}(?!\d)/g,' ');
 re=/(?<!\d)(\d{1,2})[\/.\-](\d{1,2}|\d{4})(?:[\/.\-](\d{4}))?(?!\d)/g;
 while((m=re.exec(s))!==null){var raw=m[0],r='';
  if(m[2].length===4&&!m[3]){if(+m[1]<1||+m[1]>12)r=raw;}
  else if(LANG==='en'&&+m[1]<=12&&+m[2]>12)r=bad(+m[2],+m[1],m[3]?+m[3]:0,raw);
  else r=bad(+m[1],+m[2],m[3]?+m[3]:0,raw);
  if(r)return r;}
 var mon={january:1,february:2,march:3,april:4,may:5,june:6,july:7,august:8,september:9,october:10,november:11,december:12,jan:1,feb:2,mar:3,apr:4,jun:6,jul:7,aug:8,sep:9,sept:9,oct:10,nov:11,dec:12};
 re=/\b(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec)\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})\b/gi;
 while((m=re.exec(s))!==null){var r3=bad(+m[2],mon[m[1].toLowerCase()],+m[3],m[0]);if(r3)return r3;}
 re=/\b(\d{1,2})(?:st|nd|rd|th)?\s+(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec)\.?\s+(\d{4})\b/gi;
 while((m=re.exec(s))!==null){var r5=bad(+m[1],mon[m[2].toLowerCase()],+m[3],m[0]);if(r5)return r5;}
 re=/(?:(\d{4})年)?(\d{1,2})月(\d{1,2})日/g;
 while((m=re.exec(s))!==null){var r4=bad(+m[3],+m[2],m[1]?+m[1]:0,m[0]);if(r4)return r4;}
 return '';}
function lhNgayMsg1916(raw){/*lhNgayVon1916*/
 if(LANG==='en')return 'The date '+raw+' does not exist. Please correct that date and cast again; nothing was sent and no points were charged.';
 if(LANG==='cn')return '日期 '+raw+' 不存在。请改对这个日期再起卦；尚未发送，也没有扣点。';
 return 'Ngày '+raw+' không tồn tại. Con sửa lại đúng ngày rồi lập quẻ nhé; thầy chưa gửi đi và chưa trừ điểm của con.';}

function bindDeep(){var box=$('lhDeepBox');if(!box||!lastBang)return;
 box.querySelectorAll('[data-lh-topic]').forEach(function(b){
  b.addEventListener('click',function(){lhTopic=b.getAttribute('data-lh-topic');
   box.outerHTML=deepHtml(lastBang,LANG,lhTopic,lhDeep);bindDeep();
   var nb=document.querySelector('[data-lh-topic="'+lhTopic+'"]');if(nb)nb.focus();});});
 box.querySelectorAll('[data-lh-frame]').forEach(function(b){
  b.addEventListener('click',function(){lhFrame=+b.getAttribute('data-lh-frame');
   box.outerHTML=deepHtml(lastBang,LANG,lhTopic,lhDeep);bindDeep();
   var nf=document.querySelector('[data-lh-frame="'+lhFrame+'"]');if(nf)nf.focus();});});
 var ms=box.querySelector('[data-lh-month]');
 if(ms)ms.addEventListener('change',function(){lhMonth=+ms.value;
  box.outerHTML=deepHtml(lastBang,LANG,lhTopic,lhDeep);bindDeep();
  var nm=document.querySelector('[data-lh-month]');if(nm)nm.focus();});
 var d=box.querySelector('[data-lh-deep]');
 if(d)d.addEventListener('click',function(){lhDeep=!lhDeep;
  box.outerHTML=deepHtml(lastBang,LANG,lhTopic,lhDeep);bindDeep();
  var nd=document.querySelector('[data-lh-deep]');if(nd)nd.focus();});}

function lhBoSung0838(q){/*khachThuLuan0838lienHoa2812 bo sung tat dinh dung so con ke*/window.__lhDo0258=null;/*khachThuLuan0258lienHoa2912*/
 if(LANG!=='vi'||!q)return '';
 var _bad1916b=lhNgaySai1916(q);if(_bad1916b)return '<div class="card" role="alert"><p>'+escHtml(lhNgayMsg1916(_bad1916b))+'</p></div>';/*lhNgayVon1916*/
 function so(s){/*lhTien0958 dung chung chuan hoa so dhTienAB0833/noiTien0856: 25.5 va 25,5 deu 25,5; 1.500 la nghin*/if(!s)return 0;var v=String(s);if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(v))v=v.replace(/\./g,'');return parseFloat(v.replace(',','.'));}
 function kyOf(s){s=String(s||'').toLowerCase();if(/quý|3 tháng|ba tháng/.test(s))return{f:1/3,label:'một quý'};if(/năm/.test(s))return{f:1/12,label:'một năm'};if(/tuần/.test(s))return{f:52/12,label:'một tuần'};if(/tháng/.test(s))return{f:1,label:'một tháng'};return null;}
 function kySau(idx){return kyOf(q.slice(idx,idx+28).split(/[,.;]/)[0].replace(/năm (nay|tới|sau|ngoái)/g,''));}
 function fmt(v){var r=Math.round(v*10)/10;var s=(r%1===0)?String(r):r.toFixed(1).replace('.',',');
  var p=s.split(',');p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,'.');return p.join(',');}
 function m(re){var x=q.match(re);return x||null;}
 var luong=m(/lương\s+([\d.,]+)\s*triệu/),chi=m(/chi cố định\s+([\d.,]+)\s*triệu/),
  danh=m(/dành được\s+([\d.,]+)\s*triệu/),
  aM=m(/Đường A là góp\s+([\d.,]+)\s*triệu ký ngày\s+(\d{1,2}\/\d{1,2}\/\d{4})/);
 if(!luong||!chi||!danh||!aM)return '';
 var _kyL=kySau(luong.index+luong[0].length);var L=so(luong[1])*(_kyL?_kyL.f:1),C=so(chi[1]),D=so(danh[1]),A=so(aM[1]),du=L-C;/*lhTien0958 luong quy thang theo ky*/
 if(!(L>0&&C>0&&D>0&&A>0&&du>0))return '';
 var tenM=m(/(?:em tên là|con tên là|tên con là|Em tên là|Con tên là)\s+([A-ZÀ-Ỹ][a-zà-ỹ]+(?: [A-ZÀ-Ỹ][a-zà-ỹ]+)+)/);
 var rel='((?:[Cc]hị|[Aa]nh|[Ee]m|[Cc]ô|[Dd]ì|[Cc]hú|[Bb]ác|[Cc]ậu|[Mm]ợ|[Tt]hím|[Dd]ượng)(?: họ| ruột| dâu| rể)?(?: bên nội| bên ngoại)?)';
 var benM=m(new RegExp(rel+'(?: của con| con)? là (?:ông |bà )?([A-ZÀ-Ỹ][a-zà-ỹ]+(?: [A-ZÀ-Ỹ][a-zà-ỹ]+)+)[^.;]*?hứa chia\\s+([\\d.,]+)\\s*triệu\\s*(?:đồng\\s+)?(\\/\\s*quý|mỗi 3 tháng|mỗi ba tháng|ba tháng một lần|/3 tháng|3 tháng một lần|hàng 3 tháng|mỗi quý|một quý|hàng quý|\\/\s*năm|mỗi năm|một năm|hàng năm|\\/\s*tuần|mỗi tuần|hàng tuần|một tuần|\\/\s*tháng|mỗi tháng|một tháng|hàng tháng)?[^.;]*?từ tháng\\s+(\\d{1,2}\\/\\d{4})'));
 if(benM){var _a0958=Math.max(q.lastIndexOf(".",benM.index),q.lastIndexOf(";",benM.index))+1;var _pre0958=q.slice(_a0958,benM.index+benM[0].indexOf("hứa"));if(/(nếu|giả sử|giả định|giả dụ|ví dụ|trường hợp|nhỡ|lỡ|phòng khi|ước gì|ước là|ước rằng|mong là|mong rằng|mong muốn|hy vọng|nghe nói|người ta bảo|người ta nói|đoán là|chắc là|có lẽ|có thể là|hình như|dường như|e là|e rằng|khả năng là|có khả năng|đoán rằng|nghe đồn|nghe bảo|đồn là|nghe đâu|nghe kể|nghe qua|con mơ|sắp sửa|nghe(?!\s+trực tiếp)|mọi người|ai cũng|ai nấy|giả thiết|mơ thấy|mong đợi|kỳ vọng|trông đợi|ngóng|cảm giác|linh cảm|ngờ|sợ là|lo là|dự kiến|tin rằng|tin là|có tin|chắc chắn là|(?:sẽ|sắp|định|tính|muốn|chuẩn bị)\s*$|có thể|khả năng|chắc(?!\s+chắn)|hẳn|đồn(?![a-zà-ỹ])|bảo rằng|nói rằng|ai cũng bảo|mọi người đều nói|nghe tin|nghe được|xem ra|trông như|cảm thấy|nghe phong thanh|nghe chừng|xem chừng|có vẻ|tưởng|nghĩ là|nghĩ rằng|đoán|ai cũng nói|mọi người bảo|mọi người nói|bảo là|nói là|chắc hẳn|có khi|biết đâu|giả như|ví như|trong mơ|mơ là|mong sao|ước ao|(?:^|[\s,;:.])(?:ước|mong|mong ước)\s+(?:chị|bà|anh|mẹ|em|cô|dì|chú|bác))/i.test(_pre0958))benM=null;if(benM&&/(không|chưa|chẳng|đừng)/i.test(_pre0958)&&!/(nhưng|mà còn|không những|chưa kể)/.test(_pre0958.split(/(?:không|chưa|chẳng|đừng)/i).pop()))benM=null;if(benM){var _e0958=q.indexOf('. ',benM.index+benM[0].length);var _cl0958=q.slice(_a0958,_e0958<0?q.length:_e0958)/*khachThuLuan0258lienHoa2912*/.replace(/chưa đưa[^.;]*/g,'').replace(/nếu con góp/g,'');/*khachThuLuan1818lienHoa2812*/if(/(không có thật|không phải thật|không đúng sự thật|không có chuyện|không thật|nghe nhầm|chưa hề có lời hứa|tự bịa|không phải vậy|không hứa|chưa hứa|chưa hề hứa|chưa từng hứa|không hề có lời hứa|không có lời hứa|nói đùa|nói chơi|chưa cam kết|giả định|tự nghĩ|đoán vậy|hứa miệng|đâu có hứa|nào có hứa|hứa gì đâu|hứa suông|hứa lèo|nói miệng|đùa thôi|tưởng tượng|tưởng vậy|chưa chắc|không chắc|chưa nói|tin đồn|phủ nhận|rút lại|đổi ý|không chia nữa|làm gì có chuyện|có hứa đâu|hứa đâu|phải không|nếu|đúng không|có thật không|thật không|phải vậy không|chăng|làm gì có|hứa hồi nào|nghe nói vậy|chắc là vậy|đúng vậy không|thật chứ|phải thế không|chắc không|hứa lúc nào|đâu có chuyện|nói vậy thôi|nghe vậy thôi|chắc vậy thôi|không hề hứa|chẳng hứa|đúng thế không|thật vậy không|đâu phải|làm sao có chuyện|hứa khi nào|hứa bao giờ|không từng hứa|chẳng hề hứa|chưa bao giờ hứa|không hề có hứa|chối|nghe lầm|hiểu nhầm|nhớ nhầm|bịa|đùa|chỗ nào|không|chưa|chẳng|đâu|\?)/.test(_cl0958.slice(_cl0958.indexOf("hứa chia"))))benM=null;}}/*lhTien0958 phu dinh khong tinh thu nhap*/
 var benKy=benM?kyOf(benM[4]):null,benThang=0/*lhTien0958 loi hua chua ve tay khong tinh thu nhap*/,benNgay=benM?benM[5]:'';
 var payRel='((?:[Cc]ha vợ|[Cc]ha chồng|[Bb]ố vợ|[Mm]ẹ vợ|[Bb]ố chồng|[Mm]ẹ chồng|[Bb]à ngoại|[Ôô]ng ngoại|[Bb]à nội|[Ôô]ng nội|[Dd]ì họ|[Bb]ác gái họ|[Bb]ác trai họ|[Bb]ác họ|[Cc]ô họ|[Cc]hú họ|[Cc]ậu họ|[Mm]ợ họ|[Tt]hím họ|[Dd]ượng họ|[Mm]ợ|[Tt]hím|[Dd]ì|[Cc]ô|[Cc]hú|[Bb]ác|[Cc]ậu)(?: bên nội| bên ngoại)?)';
 var payM=m(new RegExp(payRel+'(?: của con| con)? là (ông|bà) ([A-ZÀ-Ỹ][a-zà-ỹ]+(?: [A-ZÀ-Ỹ][a-zà-ỹ]+)+) hứa (đỡ đần|gánh đỡ|san sẻ|tiếp sức|hỗ trợ thêm|phụ thêm|hỗ trợ|phụ|đỡ)( tiền giữ trẻ| tiền học(?: của cháu| của con)?| tiền điện nước| tiền ăn| tiền xe| tiền nhà| tiền thuê| sinh hoạt| chi tiêu)?\\s+([\\d.,]+)\\s*triệu\\s*(?:đồng\\s+)?(\\/\\s*quý|mỗi 3 tháng|mỗi ba tháng|ba tháng một lần|/3 tháng|3 tháng một lần|hàng 3 tháng|mỗi quý|một quý|hàng quý|\\/\s*năm|mỗi năm|một năm|hàng năm|\\/\s*tuần|mỗi tuần|hàng tuần|một tuần|\\/\s*tháng|mỗi tháng|một tháng|hàng tháng)?[^.;]*?kể từ tháng\\s+(\\d{1,2}\\/\\d{4})'));
 if(payM){var _aP0958=Math.max(q.lastIndexOf(".",payM.index),q.lastIndexOf(";",payM.index))+1;var _preP0958=q.slice(_aP0958,payM.index+payM[0].indexOf("hứa"));if(/(nếu|giả sử|giả định|giả dụ|ví dụ|trường hợp|nhỡ|lỡ|phòng khi|ước gì|ước là|ước rằng|mong là|mong rằng|mong muốn|hy vọng|nghe nói|người ta bảo|người ta nói|đoán là|chắc là|có lẽ|có thể là|hình như|dường như|e là|e rằng|khả năng là|có khả năng|đoán rằng|nghe đồn|nghe bảo|đồn là|nghe đâu|nghe kể|nghe qua|con mơ|sắp sửa|nghe(?!\s+trực tiếp)|mọi người|ai cũng|ai nấy|giả thiết|mơ thấy|mong đợi|kỳ vọng|trông đợi|ngóng|cảm giác|linh cảm|ngờ|sợ là|lo là|dự kiến|tin rằng|tin là|có tin|chắc chắn là|(?:sẽ|sắp|định|tính|muốn|chuẩn bị)\s*$|có thể|khả năng|chắc(?!\s+chắn)|hẳn|đồn(?![a-zà-ỹ])|bảo rằng|nói rằng|ai cũng bảo|mọi người đều nói|nghe tin|nghe được|xem ra|trông như|cảm thấy|nghe phong thanh|nghe chừng|xem chừng|có vẻ|tưởng|nghĩ là|nghĩ rằng|đoán|ai cũng nói|mọi người bảo|mọi người nói|bảo là|nói là|chắc hẳn|có khi|biết đâu|giả như|ví như|trong mơ|mơ là|mong sao|ước ao|(?:^|[\s,;:.])(?:ước|mong|mong ước)\s+(?:chị|bà|anh|mẹ|em|cô|dì|chú|bác))/i.test(_preP0958))payM=null;if(payM&&/(không|chưa|chẳng|đừng)/i.test(_preP0958)&&!/(nhưng|mà còn|không những|chưa kể)/.test(_preP0958.split(/(?:không|chưa|chẳng|đừng)/i).pop()))payM=null;if(payM){var _eP0958=q.indexOf('. ',payM.index+payM[0].length);var _clP0958=q.slice(_aP0958,_eP0958<0?q.length:_eP0958)/*khachThuLuan0258lienHoa2912*/.replace(/chưa đưa[^.;]*/g,'').replace(/nếu con góp/g,'');/*khachThuLuan1818lienHoa2812*/if(/(không có thật|không phải thật|không đúng sự thật|không có chuyện|không thật|nghe nhầm|chưa hề có lời hứa|tự bịa|không phải vậy|không hứa|chưa hứa|chưa hề hứa|chưa từng hứa|không hề có lời hứa|không có lời hứa|nói đùa|nói chơi|chưa cam kết|giả định|tự nghĩ|đoán vậy|hứa miệng|đâu có hứa|nào có hứa|hứa gì đâu|hứa suông|hứa lèo|nói miệng|đùa thôi|tưởng tượng|tưởng vậy|chưa chắc|không chắc|chưa nói|tin đồn|phủ nhận|rút lại|đổi ý|không chia nữa|làm gì có chuyện|có hứa đâu|hứa đâu|phải không|nếu|đúng không|có thật không|thật không|phải vậy không|chăng|làm gì có|hứa hồi nào|nghe nói vậy|chắc là vậy|đúng vậy không|thật chứ|phải thế không|chắc không|hứa lúc nào|đâu có chuyện|nói vậy thôi|nghe vậy thôi|chắc vậy thôi|không hề hứa|chẳng hứa|đúng thế không|thật vậy không|đâu phải|làm sao có chuyện|hứa khi nào|hứa bao giờ|không từng hứa|chẳng hề hứa|chưa bao giờ hứa|không hề có hứa|chối|nghe lầm|hiểu nhầm|nhớ nhầm|bịa|đùa|chỗ nào|không|chưa|chẳng|đâu|\?)/.test(_clP0958.slice(_clP0958.indexOf("hứa"))))payM=null;}}
 var payKy=payM?kyOf(payM[7]):null,payThang=0/*lhTien0958 khoan hua do chua ve tay khong tinh dong tien*/,payNgay=payM?payM[8]:'';/*lhTien0958*/window.__lhDo0258=payM?(payM[1].charAt(0).toLowerCase()+payM[1].slice(1)+' '+payM[2]+' '+payM[3]+' hứa '+payM[4]+(payM[5]||'')+' '+fmt(so(payM[6]))+' triệu'+(payKy?' '+payKy.label:'')+' kể từ tháng '+payNgay):(benM?(benM[1].charAt(0).toLowerCase()+benM[1].slice(1)+' '+benM[2]+' hứa chia '+fmt(so(benM[3]))+' triệu'+(benKy?' '+benKy.label:'')+' từ tháng '+benNgay):null);/*khachThuLuan0258lienHoa2912 ai do da ke*/
 var docs=[];var dm;var dre=/"([^"]{12,})"/g;while((dm=dre.exec(q))!==null)docs.push(dm[1]);
 var bM=m(/Đường B là góp(?: giảm)?\s+([\d.,]+)\s*triệu ký ngày\s+(\d{1,2}\/\d{1,2}\/\d{4})/);
 var phiM=m(/phí\s+([^0-9.,;]{2,40}?)\s+([\d.,]+)\s*triệu cộng\s+(?:tiền\s+)?([^0-9.,;]{2,40}?)\s+([\d.,]+)\s*triệu\/tháng từ\s+(\d{1,2}\/\d{1,2}\/\d{4})/);
 var hanM=m(/trả lời trước\s+(\d{1,2}\/\d{1,2}\/\d{4})/),cuoiM=m(/hạn cuối\s+(\d{1,2}\/\d{1,2}\/\d{4})/);
 var p1=(tenM?escHtml(tenM[1])+', t':'T')+'hầy ghi đúng người và việc con kể: ';
 if(benM)p1+=escHtml(benM[1].charAt(0).toLowerCase()+benM[1].slice(1))/*khachThuLuan1818lienHoa2812*/+' '+escHtml(benM[2])+' hứa chia '+fmt(so(benM[3]))+' triệu '+(benKy?benKy.label+' (quy ra '+fmt(so(benM[3])*benKy.f)+' triệu một tháng, nhưng là lời hứa chưa về tay nên thầy chưa tính vào thu nhập)':'nhưng chưa rõ kỳ nên thầy chưa quy ra tháng, chưa tính vào thu nhập')+' từ tháng '+benNgay+'. ';/*lhTien0958*/
 if(payM)p1+=escHtml(payM[1].charAt(0).toLowerCase()+payM[1].slice(1))/*khachThuLuan1818lienHoa2812*/+' '+payM[2]+' '+escHtml(payM[3])+' hứa '+payM[4]+(payM[5]||'')+' '+fmt(so(payM[6]))+' triệu '+(payKy?payKy.label+' (quy ra '+fmt(so(payM[6])*payKy.f)+' triệu một tháng, nhưng chưa về tay nên thầy chưa cộng vào dòng tiền)':'nhưng chưa rõ kỳ nên thầy chưa quy ra tháng')+' kể từ tháng '+payNgay+''+(payKy?' — khoản đỡ này thầy ghi đúng kỳ ở trên, chưa cộng vào dòng tiền vì chưa về tay.':' — chưa rõ kỳ nên thầy chưa cộng vào dòng tiền.')+' ';/*lhTien0958*/
 if(docs.length)p1+='Giấy con kể chưa đưa đủ: '+docs.map(function(d){return '“'+escHtml(d)+'”';}).join(' và ')+'.';
 var tongPhi=phiM?so(phiM[2])+so(phiM[4]):0;
 var p2='Thầy tính lại bằng số thật: lương '+fmt(L)+' triệu trừ chi cố định '+fmt(C)+' triệu thì dư '+fmt(du)+' triệu mỗi tháng; đường A góp '+fmt(A)+' triệu ký ngày '+aM[2]+' bằng '+fmt(A/D*100)+'% khoản dành '+fmt(D)+' triệu, '+(D-A>=0?'còn lại '+fmt(D-A)+' triệu đủ khoảng '+fmt((D-A)/C)+' tháng chi cố định':'thiếu vốn '+fmt(A-D)+' triệu so với khoản dành '+fmt(D)+' triệu, chưa đủ để góp đường A và không còn khoản dự phòng')+', gây lại khoản góp cần khoảng '+fmt(A/du)+' tháng phần dư';
 if(benM&&benThang>0)p2+='; số hứa chia quy ra '+fmt(benThang)+' triệu mỗi tháng từ tháng '+benNgay+' thì khoảng '+fmt(A/benThang)+' tháng mới hoàn vốn, và đó là lời hứa chưa phải tiền đã về';/*lhTien0958*/
 p2+='; mức xuống tiền giữ được nửa khoản dành là không quá '+fmt(D/2)+' triệu.';
 var ev=[];
 if(phiM)ev.push({mk:phiM[5],d:0,txt:'phí '+escHtml(phiM[1].trim())+' '+fmt(so(phiM[2]))+' triệu cộng '+escHtml(phiM[3].trim())+' '+fmt(so(phiM[4]))+' triệu/tháng từ '+phiM[5]+', tổng phí '+fmt(tongPhi)+' triệu mỗi tháng, phần dư còn '+fmt(du-tongPhi)+' triệu'});
 if(payM&&payThang>0)ev.push({mk:payNgay,d:payThang,txt:'cộng khoản '+escHtml(payM[1])+' '+payM[2]+' '+escHtml(payM[3])+' hứa '+payM[4]+(payM[5]||'')+' quy ra '+fmt(payThang)+' triệu một tháng từ tháng '+payNgay+' nếu về thật thì phần dư thành '});/*lhTien0958*/
 if(benM&&benThang>0)ev.push({mk:benNgay,d:benThang,txt:'cộng số hứa chia quy ra '+fmt(benThang)+' triệu một tháng từ tháng '+benNgay+' thì phần dư thành '});/*lhTien0958*/
 function mkv(s){var x=String(s).match(/(\d{1,2})\/(\d{4})/);return x?(+x[2])*100+(+x[1]):0;}
 ev.sort(function(x,y){return mkv(x.mk)-mkv(y.mk);});
 var cur=du-tongPhi,parts=[];
 ev.forEach(function(e){cur+=e.d;parts.push(e.d?e.txt+fmt(cur)+' triệu':e.txt);});
 if(parts.length)p2+=' Chuỗi dòng tiền đường A: '+parts.join('; ')+'.';
 if(phiM&&benThang>tongPhi)p2+=' Hoàn vốn tính ròng sau phí khoảng '+fmt(A/(benThang-tongPhi))+' tháng.';/*lhTien0958*/
 if(bM){var B=so(bM[1]);p2+=' Đường B góp giảm '+fmt(B)+' triệu ký ngày '+bM[2]+' bằng '+fmt(B/D*100)+'% khoản dành, '+(D-B>=0?'còn lại '+fmt(D-B)+' triệu đủ khoảng '+fmt((D-B)/C)+' tháng chi cố định':'thiếu vốn '+fmt(B-D)+' triệu so với khoản dành '+fmt(D)+' triệu, chưa đủ để góp đường B và không còn khoản dự phòng')+', chênh đường A '+fmt(A-B)+' triệu.';}
 if(hanM)p2+=' Con trả lời trước '+hanM[1]+(cuoiM?', hạn cuối '+cuoiM[1]:'')+'.';
 return '<div class="card"><h2>Thầy tính lại đúng số con kể</h2><p>'+p1+'</p><p>'+p2+'</p></div>';
}
function sendApi(snap,attempt,elOld){var el=elOld||$('apiBox');if(!el||!el.isConnected||snap.turn!==lhTurnSeq2058)return;
 var headers={'Content-Type':'application/json'};
 try{var tk=localStorage.getItem('dhtl_session');if(tk)headers.Authorization='Bearer '+tk;}catch(e){}
 var ctrl=new AbortController();var timer=setTimeout(function(){ctrl.abort();},25000);
 fetch('https://api.lll.vn/agent',{method:'POST',headers:headers,signal:ctrl.signal,
  body:JSON.stringify({history:[{role:'user',text:snap.question+'\n'+snap.summary}],
   method:'Liên Hoa',extra:{lienHoaBang:snap.bang},askedAt:new Date().toISOString(),
   timeZone:(Intl.DateTimeFormat().resolvedOptions().timeZone||'')})})
 .then(function(r){return r.json().catch(function(){return{};}).then(function(d){return{ok:r.ok,d:d};});})
 .then(function(x){clearTimeout(timer);
  if(x.ok&&x.d&&x.d.ok&&typeof x.d.text==='string'&&x.d.text.trim()&&!x.d.fallback){
   if(!el.isConnected||snap.turn!==lhTurnSeq2058)return;var _bs0258=lhBoSung0838(snap.question);var _txt0258=x.d.text;if(window.__lhDo0258)_txt0258=_txt0258.replace('người đỡ con chưa kể rõ, thầy không tự gán','người đỡ con đã kể là '+window.__lhDo0258+', thầy ghi đúng người ấy chứ không tự gán thêm');/*khachThuLuan0258lienHoa2912*/el.innerHTML='<div class="card"><h2>'+S.apih+'</h2>'+_txt0258.split(/\n+/).map(function(p){return '<p>'+escHtml(p)+'</p>';}).join('')+'</div>'+_bs0258;/*khachThuLuan0838lienHoa2812*/
  }else if(!attempt){setTimeout(function(){if(el.isConnected)sendApi(snap,1,el);},3000);}
  else{apiFail1958(el,snap);}})
 .catch(function(){clearTimeout(timer);if(!attempt){setTimeout(function(){if(el.isConnected)sendApi(snap,1,el);},3000);}else{apiFail1958(el,snap);}});}
function apiFail1958(el,snap){/*khachThuLuan1958: loi/timeout/fallback khong im lang, bao ro chua luan ca nhan hoa duoc*/
 if(!el||!el.isConnected||el.getAttribute('data-api-fail1958'))return;el.setAttribute('data-api-fail1958','1');
 el.innerHTML='<div class="card" role="status"><p>'+escHtml(S.apifail||S.waiting)+'</p></div>'+(snap?lhBoSung0838(snap.question):'');/*khachThuLuan0838lienHoa2812 apiFail*/}
$('lap').addEventListener('click',function(){
 var q=$('viec').value.trim();
 if(crisis(q)){setCrisis(true);$('crisisBox').scrollIntoView({behavior:'smooth',block:'center'});return;}
 setCrisis(false);
 var qok=LANG==='cn'?q.replace(/\s/g,'').length>=6:q.split(/\s+/).filter(Boolean).length>=4;
 if(!qok){showErr('viecMsg',S.errq,'viec');return;}
 var _ns1916='';try{if(window.dhNgayChan2129)_ns1916=window.dhNgayChan2129(q,LANG==='cn'?'zh':LANG)||'';}catch(e){}/*lhNgayVon1916*/
 if(!_ns1916){var _bad1916=lhNgaySai1916(q);if(_bad1916)_ns1916=lhNgayMsg1916(_bad1916);}
 if(_ns1916){showErr('viecMsg',_ns1916,'viec');return;}
 $('viecMsg').style.display='none';
 var bang=null,html='',summary='';
 if(mode==='don'){
  var cls=classifyInputs($('pNum').value,$('tNum').value);
  if(cls.kind==='zeroHalf'){showErr('numMsg',S.zerohalf,'pNum');return;}
  if(cls.kind==='tooLong'){showErr('numMsg',S.toolong,'pNum');return;}
  if(cls.kind!=='ok'){showErr('numMsg',S.errnum,'pNum');return;}
  $('numMsg').style.display='none';
  bang=castMode('don',cls.norm);
 }else if(mode==='tim'){
  var u=intIn('upper',1,99),l=intIn('lower',1,99),d=intIn('moving',1,99);
  if(u===null||l===null||d===null){showErr('timMsg',S.errrange,'upper');return;}
  $('timMsg').style.display='none';
  bang=castMode('tim',{upper:u,lower:l,moving:d});
 }else if(mode==='thoi'){
  bang=castMode('thoi',{nam:+$('nam').value,thang:+$('thang').value,ngay:+$('ngay').value,gio:+$('gio').value});
 }else{
  bang=maiHoa12(+$('nam12').value,+$('thang12').value,+$('ngay12').value);
 }
 lastBang=bang;
 if(mode==='maihoa12'){
  var focus=+$('gioDinh').value;
  html='<div id="apiBox" aria-live="polite"><p>'+S.waiting+'</p></div>'+maiHoaReadingHtml(bang,LANG,focus)+maiHoaHtml(bang,LANG,focus);
  summary='Mai Hoa 12 gio: nam '+bang.nam+' thang '+bang.thang+' ngay '+bang.ngay+' tong '+bang.sum+'; chu su 12 gio '+bang.frames.map(function(f){return f.chuSu;}).join(',');
 }else{
  lhTopic=bang.suCode;lhDeep=false;lhFrame=1;lhMonth=0;bang.theoDau=topicData(bang);html=bangHtml(bang,LANG)+'<div id="apiBox" aria-live="polite"><p>'+S.waiting+'</p></div>'+readingHtml(bang,LANG)+deepHtml(bang,LANG,lhTopic,lhDeep)+feedbackHtml(bang,LANG);
  summary='Lien Hoa Don '+mode+': P='+bang.P+' T='+bang.T+' thuong '+bang.upper+' ha '+bang.lower+' dong '+bang.moving+'; chu su '+bang.chuSu.join(',')+'; quy dao 12 '+bang.theoDau.orbit12ChuSu.join(',')+'; theo dau chu de ba muc trong extra.lienHoaBang.theoDau, khung keo ghi ro keo quy dao';
 }
 $('ket').innerHTML='<div class="card">'+html+askMoreHtml()+'</div>';
 bindAskMore();bindDeep();
 var sh=$('shareBox');if(sh){sh.style.display='';if(window.dhShareBind)window.dhShareBind(document);}
 $('ket').scrollIntoView({behavior:'smooth'});
 lastQuestion=q;var snap2058={turn:++lhTurnSeq2058,question:q,summary:summary,bang:JSON.parse(JSON.stringify(bang))};sendApi(snap2058);
});

;/*lh1034: san sang KHONG tu bam lai, khong tu gui cau da sua; giu nguyen noi dung, bao khach kiem tra roi bam lai xac nhan*/window.__lhReady0930=true;if(window.__lhClickedWhileLoading1034){window.__lhClickedWhileLoading1034=false;var __b=document.getElementById("lap");var __lbl={vi:"Lập quẻ và luận · Lượt đầu miễn phí",en:"Cast and read · First reading free",cn:"起卦解读 · 首问免费"};var __msg={vi:"Phần lập quẻ đã sẵn sàng. Nội dung con đã nhập vẫn giữ nguyên — con kiểm tra lại rồi bấm \u201cLập quẻ và luận\u201d để xác nhận nhé.",en:"The casting part is ready. What you entered is unchanged — please check it, then press \u201cCast and read\u201d to confirm.",cn:"起卦部分已准备好。您输入的内容保持不变——请检查后，再按\u201c起卦解读\u201d确认。"};if(__b){__b.textContent=(__b.dataset&&__b.dataset.lhLabel1034)||__lbl[LANG]||__lbl.vi;var __p=document.getElementById("lhReadyMsg1034");if(!__p){__p=document.createElement("p");__p.id="lhReadyMsg1034";__p.setAttribute("aria-live","polite");__p.style.cssText="margin:10px auto 0;max-width:640px;line-height:1.6";if(__b.parentNode)__b.parentNode.insertBefore(__p,__b.nextSibling);}__p.textContent=__msg[LANG]||__msg.vi;__p.style.display="";document.addEventListener("click",function(e){if(e.target&&e.target.id==="lap"&&window.__lhReady0930){var __m=document.getElementById("lhReadyMsg1034");if(__m)__m.style.display="none";}},true);}}
