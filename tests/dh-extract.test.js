/*dhTrichChung0529: test bo trich nguoi/tien/cam ket dung chung. Chay: node tests/dh-extract.test.js*/
"use strict";
const fs = require("fs"), path = require("path"), assert = require("assert");
const root = path.join(__dirname, "..");
const x = require(path.join(root, "dh-extract.js"));
let n = 0;
function eq(actual, expected, label) { assert.deepStrictEqual(actual, expected, label); n++; }
function ok(v, label) { assert.ok(v, label); n++; }

/* --- vi: ten 3-4 tu khong sot --- */
eq(x.selfName("Con là Nguyễn Thị An, 31 tuổi, lương 20 triệu mỗi tháng."), "Nguyễn Thị An", "vi 3-word name");
eq(x.selfName("Con là Nguyễn Thị Thu Hằng. Con dành 200 triệu."), "Nguyễn Thị Thu Hằng", "vi 4-word name");
eq(x.selfName("Nguyễn Thị An 31 tuổi, con dành 200 triệu."), "Nguyễn Thị An", "vi leading name+age");
eq(x.selfName("Con là An, 31 tuổi."), "An", "vi 1-word name");

/* --- vi: gia dinh khong ghi thanh su that --- */
const hyp = x.extract("Nếu chị dâu gánh tiền học 5 triệu mỗi tháng thì con nhẹ hơn.");
eq(hyp.factCommitments.length, 0, "vi hypothetical commitment not fact");
eq(hyp.hypotheticalCommitments.length, 1, "vi hypothetical commitment recorded as hypothetical");
eq(hyp.hypotheticalCommitments[0].actor, "chị dâu", "vi hypothetical actor");
eq(hyp.hypotheticalCommitments[0].amountTrieu, 5, "vi hypothetical amount");
eq(hyp.counterpart, null, "vi hypothetical-only person not counterpart, none invented");
eq(hyp.money[0].fact, false, "vi hypothetical money not fact");
eq(x.extract("Nếu chị dâu gánh tiền học thì con nhẹ hơn.").factCommitments.length, 0,
  "vi hypothetical commitment without amount not fact");

const fact = x.extract("Chị dâu hứa gánh tiền học 5 triệu mỗi tháng.");
eq(fact.factCommitments.length, 1, "vi factual commitment");
eq(fact.counterpart, "chị dâu", "vi factual counterpart");
eq(fact.money[0].fact, true, "vi factual money");

const mixed = x.extract("Con là Nguyễn Thị An, 31 tuổi. Đối tác rủ góp 100 triệu. " +
  "Nếu chị dâu gánh tiền học 5 triệu mỗi tháng thì con nhẹ.");
eq(mixed.selfName, "Nguyễn Thị An", "vi mixed name");
eq(mixed.counterpart, "đối tác", "vi factual counterpart wins over hypothetical");
eq(mixed.factCommitments.length, 0, "vi mixed no fact commitment");
eq(x.counterpart("Nếu chị dâu gánh tiền học thì con nhẹ.", "chị dâu"), "",
  "vi caller pick hypothetical-only overridden");
eq(x.counterpart("Chị dâu rủ góp vốn. Nếu đối tác hứa trả 5 triệu mỗi tháng thì con góp.", "chị dâu"),
  "chị dâu", "vi caller factual pick kept");
eq(x.extract("Chị dâu chưa hứa gánh tiền học.").factCommitments.length, 0, "vi negated commitment not fact");
ok(!/chị dâu/.test(x.factText("Đối tác rủ góp. Nếu chị dâu gánh tiền học thì con nhẹ.")),
  "vi factText blanks hypothetical sentence");

/* dieu khoan phuong an A/B khong phai gia dinh: hua o menh de sau van ghi */
const opt = x.extract("Nếu con góp 100 triệu, chị dâu hứa trả 5 triệu mỗi tháng.");
eq(opt.factCommitments.length, 1, "vi option-terms promise kept");
eq(opt.factCommitments[0].amountTrieu, 5, "vi option-terms amount is promise amount");
eq(x.extract("Nếu con góp thì chị dâu sẽ gánh tiền học 5 triệu mỗi tháng.").factCommitments.length, 0,
  "vi conditional non-promise outcome not fact");
eq(x.extract("如果我出资，嫂子承诺每月还5万。", "zh").factCommitments.length, 1,
  "zh option-terms promise kept");

/* --- en --- */
eq(x.selfName("My name is Mary Jane Watson, 31."), "Mary Jane Watson", "en 3-word name");
const hypEn = x.extract("If my sister-in-law covers tuition of 5 million a month, I can save.", "en");
eq(hypEn.factCommitments.length, 0, "en hypothetical commitment not fact");
eq(hypEn.counterpart, null, "en hypothetical-only person not counterpart, none invented");
const factEn = x.extract("My sister-in-law promised to cover tuition of 5 million a month.", "en");
eq(factEn.factCommitments.length, 1, "en factual commitment");
eq(factEn.counterpart, "sister-in-law", "en factual counterpart");

/* --- zh --- */
eq(x.selfName("我叫王小明，今年31岁。"), "王小明", "zh name");
const hypZh = x.extract("如果嫂子承担学费每月5万，我就轻松些。", "zh");
eq(hypZh.factCommitments.length, 0, "zh hypothetical commitment not fact");
eq(hypZh.counterpart, null, "zh hypothetical-only person not counterpart, none invented");
const factZh = x.extract("嫂子承诺承担学费每月5万。", "zh");
eq(factZh.factCommitments.length, 1, "zh factual commitment");
eq(factZh.counterpart, "嫂子", "zh factual counterpart");


/* --- Checker matrix 36 ca vi/en/zh (checker-matrix.md 29/12/2026) + variants --- */
function C(id, text) { const e = x.extract(text); e._id = id; return e; }
function status(e, i) { return e.commitments[i] && e.commitments[i].status; }
function actor(e, i) { return e.commitments[i] && e.commitments[i].actor; }
// VI
let e;
e = C("VI-01", "Nguyễn Thị An hứa chia 5 triệu/tháng từ 01/2027. Con dành 200 triệu. Đường A góp 60 triệu, đường B giữ tiền.");
eq(e.lang, "vi", "VI-01 lang"); eq(e.counterpart, "Nguyễn Thị An", "VI-01 proper-name counterpart");
eq(status(e, 0), "promised", "VI-01 promised"); eq(actor(e, 0), "Nguyễn Thị An", "VI-01 actor");
eq(e.commitments[0].start, "2027-01", "VI-01 start"); eq(e.commitments[0].period, "month", "VI-01 period");
eq(e.commitments[0].currency, "VND", "VI-01 currency"); eq(e.commitments[0].amount, 5, "VI-01 amount");
e = C("VI-02", "Nếu chị dâu gánh tiền học 8 triệu/tháng thì con đỡ.");
eq(status(e, 0), "hypothetical", "VI-02 hypothetical"); eq(e.factCommitments.length, 0, "VI-02 not fact");
eq(e.counterpart, null, "VI-02 no invented counterpart"); eq(e.commitments[0].purpose, "tiền học", "VI-02 purpose");
e = C("VI-03", "Chị dâu không hứa chia 5 triệu/tháng.");
eq(status(e, 0), "negated", "VI-03 negated"); eq(e.factCommitments.length, 0, "VI-03 excluded");
e = C("VI-04", "Chị dâu chưa trả đồng nào trong khoản 5 triệu/tháng đã hứa.");
eq(status(e, 0), "promised", "VI-04 promise kept"); eq(e.commitments[0].notYetPaid, true, "VI-04 not yet paid");
eq(e.commitments[0].paid, false, "VI-04 paid=false"); eq(e.commitments.length, 1, "VI-04 one commitment two layers");
e = C("VI-05", "Chị dâu đã trả 5 triệu/tháng từ 01/2026, đều mỗi tháng.");
ok(["paid", "paying"].includes(status(e, 0)), "VI-05 paid/paying"); eq(e.commitments[0].start, "2026-01", "VI-05 start");
e = C("VI-06", "Chị dâu hứa chia 5 triệu/tháng từ 01/2027.");
eq(status(e, 0), "promised", "VI-06 promised"); eq(e.commitments[0].start, "2027-01", "VI-06 start");
e = C("VI-07", "Con hỏi chị dâu có gánh tiền học 8 triệu/tháng được không, chị chưa trả lời.");
eq(status(e, 0), "asked", "VI-07 asked"); eq(actor(e, 0), "chị dâu", "VI-07 actor"); eq(e.factCommitments.length, 0, "VI-07 not fact");
e = C("VI-08", "Chị dâu từ chối gánh tiền học, anh trai hứa phụ 3 triệu/tháng.");
eq(e.commitments.length, 2, "VI-08 two commitments");
eq(status(e, 0), "refused", "VI-08 refused"); eq(actor(e, 0), "chị dâu", "VI-08 refused actor");
eq(status(e, 1), "promised", "VI-08 promised"); eq(actor(e, 1), "anh trai", "VI-08 promised actor");
eq(e.commitments[1].amount, 3, "VI-08 3tr belongs to brother");
e = C("VI-09", "Nguyen Thi An hua chia 5 trieu/thang tu 01/2027.");
eq(e.lang, "vi", "VI-09 no-diacritic vi detected"); eq(e.counterpart, "Nguyen Thi An", "VI-09 name verbatim");
eq(status(e, 0), "promised", "VI-09 promised"); eq(e.commitments[0].start, "2027-01", "VI-09 start");
e = C("VI-10", 'Mẹ nói: "Chị dâu sẽ gánh tiền học" nhưng chị dâu chưa nói gì.');
eq(status(e, 0), "unknown", "VI-10 third-party unknown"); eq(e.commitments[0].thirdParty, true, "VI-10 thirdParty");
eq(actor(e, 0), "chị dâu", "VI-10 actor"); eq(e.factCommitments.length, 0, "VI-10 not fact");
e = C("VI-11", "Chị dâu gánh tiền học 8 triệu/tháng nếu con đậu trường công, còn trường tư thì không.");
eq(status(e, 0), "hypothetical", "VI-11 conditional hypothetical"); ok(!!e.commitments[0].condition, "VI-11 condition kept");
e = C("VI-12", "Con dành 200 triệu, đường A góp 60 triệu, đường B giữ tiền.");
eq(e.commitments.length, 0, "VI-12 no commitment"); eq(e.counterpart, null, "VI-12 no invented counterpart");
ok(e.persons.every(p => p.role === "self"), "VI-12 self only");
// EN
e = C("EN-01", "Nguyen Thi An promised to share 5 million VND a month from Jan 2027. I saved 200 million. Option A invests 60 million, option B keeps the money.");
eq(e.lang, "en", "EN-01 lang"); eq(e.counterpart, "Nguyen Thi An", "EN-01 name counterpart");
eq(status(e, 0), "promised", "EN-01 promised"); eq(e.commitments[0].start, "2027-01", "EN-01 start");
eq(e.commitments[0].currency, "VND", "EN-01 currency");
e = C("EN-02", "If my sister-in-law covers the 8 million/month tuition, I can breathe.");
eq(status(e, 0), "hypothetical", "EN-02 hypothetical"); eq(e.counterpart, null, "EN-02 no counterpart");
e = C("EN-03", "My sister-in-law did not promise to share 5 million a month.");
eq(e.lang, "en", "EN-03 lang en not vi"); eq(status(e, 0), "negated", "EN-03 negated");
e = C("EN-04", "She promised 5 million a month but hasn't paid anything yet.");
eq(e.lang, "en", "EN-04 lang"); eq(status(e, 0), "promised", "EN-04 promised kept");
eq(e.commitments[0].notYetPaid, true, "EN-04 not yet paid"); eq(actor(e, 0), "she", "EN-04 pronoun actor");
e = C("EN-05", "She has paid 5 million a month since Jan 2026, every month.");
eq(e.lang, "en", "EN-05 lang"); ok(["paid", "paying"].includes(status(e, 0)), "EN-05 paid");
eq(e.commitments[0].start, "2026-01", "EN-05 start");
e = C("EN-06", "She promised to share 5 million a month from Jan 2027.");
eq(e.lang, "en", "EN-06 lang"); eq(status(e, 0), "promised", "EN-06 promised");
eq(e.commitments[0].start, "2027-01", "EN-06 start"); eq(actor(e, 0), "she", "EN-06 actor");
e = C("EN-07", "I asked my sister-in-law if she could cover the tuition; she hasn't answered.");
eq(status(e, 0), "asked", "EN-07 asked"); eq(actor(e, 0), "sister-in-law", "EN-07 actor");
e = C("EN-08", "My sister-in-law refused the tuition; my brother promised 3 million a month.");
eq(e.commitments.length, 2, "EN-08 two"); eq(status(e, 0), "refused", "EN-08 refused");
eq(actor(e, 1), "brother", "EN-08 brother actor"); eq(e.commitments[1].amount, 3, "EN-08 amount");
e = C("EN-09", "Mary Ann Smith promised $200 a month from Jan 2027.");
eq(e.counterpart, "Mary Ann Smith", "EN-09 full name"); eq(e.commitments[0].amount, 200, "EN-09 amount");
eq(e.commitments[0].currency, "USD", "EN-09 USD kept"); eq(e.commitments[0].amountTrieu, null, "EN-09 no invented conversion");
e = C("EN-10", "Mum says my sister-in-law will cover tuition, but she herself hasn't said anything.");
eq(status(e, 0), "unknown", "EN-10 third-party"); eq(actor(e, 0), "sister-in-law", "EN-10 actor");
e = C("EN-11", "She'll cover tuition only if I get into the public school, not the private one.");
eq(status(e, 0), "hypothetical", "EN-11 only-if hypothetical"); ok(!!e.commitments[0].condition, "EN-11 condition");
e = C("EN-12", "I saved 200 million; option A invests 60 million, option B keeps it.");
eq(e.lang, "en", "EN-12 lang"); eq(e.commitments.length, 0, "EN-12 none"); eq(e.counterpart, null, "EN-12 no counterpart");
// ZH
e = C("ZH-01", "阮氏安承诺从2027年1月起每月分担500万越南盾。我存了2亿。方案A投入6000万，方案B留钱。");
eq(e.lang, "zh", "ZH-01 lang"); eq(e.counterpart, "阮氏安", "ZH-01 name counterpart");
eq(status(e, 0), "promised", "ZH-01 promised"); eq(e.commitments[0].start, "2027-01", "ZH-01 start");
eq(e.commitments[0].amount, 500, "ZH-01 amount verbatim 500万"); eq(e.commitments[0].currency, "VND", "ZH-01 VND");
eq(e.commitments[0].amountTrieu, null, "ZH-01 no wan->trieu conversion");
e = C("ZH-02", "如果嫂子承担每月800万学费，我就轻松了。");
eq(status(e, 0), "hypothetical", "ZH-02 hypothetical"); eq(e.counterpart, null, "ZH-02 no counterpart");
e = C("ZH-03", "嫂子没有承诺每月分担500万。");
eq(status(e, 0), "negated", "ZH-03 negated"); eq(e.factCommitments.length, 0, "ZH-03 excluded");
e = C("ZH-04", "嫂子承诺每月500万，但至今一分钱还没付。");
eq(status(e, 0), "promised", "ZH-04 promised kept"); eq(e.commitments[0].notYetPaid, true, "ZH-04 not yet paid");
e = C("ZH-05", "嫂子从2026年1月起每月已付500万，从未间断。");
ok(["paid", "paying"].includes(status(e, 0)), "ZH-05 paid"); eq(e.commitments[0].start, "2026-01", "ZH-05 start");
e = C("ZH-06", "嫂子承诺从2027年1月起每月分担500万。");
eq(status(e, 0), "promised", "ZH-06 promised"); eq(e.commitments[0].period, "month", "ZH-06 period");
e = C("ZH-07", "我问嫂子能不能承担学费，她还没回复。");
eq(status(e, 0), "asked", "ZH-07 asked"); eq(actor(e, 0), "嫂子", "ZH-07 actor"); eq(e.factCommitments.length, 0, "ZH-07 not fact");
e = C("ZH-08", "嫂子拒绝承担学费，哥哥承诺每月补贴300万。");
eq(e.commitments.length, 2, "ZH-08 two"); eq(status(e, 0), "refused", "ZH-08 refused");
eq(actor(e, 1), "哥哥", "ZH-08 brother actor"); eq(e.commitments[1].amount, 300, "ZH-08 amount");
e = C("ZH-09", "王小明承诺每月补贴2000元，从2027年1月起。");
eq(e.counterpart, "王小明", "ZH-09 name"); eq(e.commitments[0].currency, "CNY", "ZH-09 CNY verbatim");
eq(e.commitments[0].amount, 2000, "ZH-09 amount"); eq(e.commitments[0].start, "2027-01", "ZH-09 start");
e = C("ZH-10", "妈妈说嫂子会承担学费，但嫂子本人什么都没说。");
eq(status(e, 0), "unknown", "ZH-10 third-party"); eq(actor(e, 0), "嫂子", "ZH-10 actor");
e = C("ZH-11", "只有考上公立学校嫂子才承担学费，私立的不行。");
eq(status(e, 0), "hypothetical", "ZH-11 only-if hypothetical"); eq(e.factCommitments.length, 0, "ZH-11 not fact");
e = C("ZH-12", "我存了2亿，方案A投入6000万，方案B留钱。");
eq(e.commitments.length, 0, "ZH-12 none"); eq(e.counterpart, null, "ZH-12 no counterpart");
// variants outside matrix
e = C("VAR-1", "Trần Văn Bình hứa chia 7 triệu/tháng, chưa trả đồng nào.");
eq(e.counterpart, "Trần Văn Bình", "VAR-1 name"); eq(e.commitments[0].notYetPaid, true, "VAR-1 not paid");
e = C("VAR-2", "Anh trai hứa phụ 3 triệu/tháng, chị gái đã trả 2 triệu/tháng từ 01/2026.");
eq(e.commitments.length, 2, "VAR-2 two actors"); eq(actor(e, 1), "chị gái", "VAR-2 second actor");
ok(["paid", "paying"].includes(status(e, 1)), "VAR-2 second paid"); eq(e.commitments[0].start, null, "VAR-2 start not stolen");
e = C("VAR-3", "Suppose my brother pays 3 million a month, I can save.");
eq(status(e, 0), "hypothetical", "VAR-3 suppose hypothetical");
e = C("VAR-4", "My brother never promised to pay 3 million a month.");
eq(status(e, 0), "negated", "VAR-4 never promised negated");
e = C("VAR-5", "哥哥承诺每月补贴300万，姐姐已付每月200万。");
eq(e.commitments.length, 2, "VAR-5 two"); eq(actor(e, 1), "姐姐", "VAR-5 sister actor");
ok(["paid", "paying"].includes(status(e, 1)), "VAR-5 sister paid");
e = C("VAR-6", "Nếu con góp 100 triệu, chị dâu hứa trả 5 triệu/tháng.");
eq(status(e, 0), "promised", "VAR-6 option-terms promise fact"); eq(e.counterpart, "chị dâu", "VAR-6 counterpart");
eq(e.money.filter(m => m.amount === 5)[0].fact, true, "VAR-6 promise money fact");
e = C("VAR-7", "Chị Lan môi giới hứa chia 5 triệu/tháng.");
eq(actor(e, 0), "chị Lan", "VAR-7 kinship+name actor"); eq(e.counterpart, "chị Lan", "VAR-7 counterpart");
e = C("VAR-8", "Anh Tuấn đã trả 500k mỗi tháng.");
eq(actor(e, 0), "anh Tuấn", "VAR-8 actor"); eq(e.commitments[0].amount, 500, "VAR-8 500k verbatim");
eq(e.commitments[0].currency, null, "VAR-8 k currency unknown"); ok(e.warnings.includes("amount_without_currency"), "VAR-8 warning");
/* --- Checker v2 MAJOR: phu dinh co trang tu chen giua (vi/zh) --- */
for (const t of ["Chị dâu không còn hứa chia 5 triệu/tháng nữa.",
  "Chị dâu không hề hứa chia 5 triệu/tháng.",
  "Chị dâu chưa từng hứa chia 5 triệu/tháng.",
  "Chị dâu không bao giờ hứa chia 5 triệu/tháng.",
  "Chị dâu chưa hề hứa chia 5 triệu/tháng.",
  "Chi dau khong con hua chia 5 trieu/thang nua."]) {
  e = C("V2-NEG-VI", t);
  eq(status(e, 0), "negated", "V2 vi adverb-negated promise: " + t);
  eq(e.factCommitments.length, 0, "V2 vi adverb-negated not fact: " + t);
  ok(!/đã hứa/.test(x.note(e)), "V2 vi note does not assert promise: " + t);
}
for (const t of ["Chị dâu không còn chia 5 triệu/tháng nữa.",
  "Chị dâu không còn đang chia 5 triệu/tháng nữa."]) {
  e = C("V2-NEG-VI-CHIA", t);
  eq(status(e, 0), "negated", "V2 vi khong con chia negated: " + t);
  eq(e.factCommitments.length, 0, "V2 vi khong con chia not paying: " + t);
}
for (const t of ["嫂子不再承诺每月分担500万。", "嫂子不答应每月分担500万。",
  "嫂子不再分担每月500万了。", "嫂子不再每月承担500万了。", "嫂子不会承诺每月分担500万。"]) {
  e = C("V2-NEG-ZH", t);
  eq(status(e, 0), "negated", "V2 zh negated: " + t);
  eq(e.factCommitments.length, 0, "V2 zh negated not fact: " + t);
  ok(!/已承诺|已经在付/.test(x.note(e)), "V2 zh note does not assert commitment: " + t);
}
// zh ten rieng + phu dinh: ten nguyen ven, khong nuot phu dinh vao ten
e = C("V2-ZH-NAME-NEG", "阮氏安没有承诺每月分担500万。");
eq(actor(e, 0), "阮氏安", "V2 zh negated proper-name actor"); eq(status(e, 0), "negated", "V2 zh name negated");
e = C("V2-ZH-NAME-NEG2", "王小明不答应每月补贴2000元。");
eq(actor(e, 0), "王小明", "V2 zh bu-daying name not swallowing bu"); eq(status(e, 0), "negated", "V2 zh bu-daying negated");
// zh nguoi bia tu dai tu + phu dinh: actor la nguoi truoc, khong bia ten
for (const [t, who] of [["假如哥哥每月补贴300万，我就轻松了，但他没有承诺。", "哥哥"],
  ["假如合伙人每月补贴300万，我就轻松了，但他没有承诺。", "合伙人"]]) {
  e = C("V2-ZH-INVENTED", t);
  ok(e.persons.every(p => p.label !== "但他没有"), "V2 zh no invented person: " + t);
  eq(e.commitments.length, 2, "V2 zh hypothetical + negated: " + t);
  eq(actor(e, 1), who, "V2 zh negated actor is prior person: " + t);
  eq(status(e, 1), "negated", "V2 zh negated status: " + t);
  eq(e.factCommitments.length, 0, "V2 zh nothing fact: " + t);
  ok(!/但他没有没有承诺/.test(x.note(e)), "V2 zh note has no invented actor: " + t);
}
// start-date khong ro sang actor khac qua menh de khac
e = C("V2-START-ZH", "哥哥承诺每月300万，但姐姐已付每月200万，从2026年1月起。");
eq(e.commitments[0].start, null, "V2 zh brother start not stolen from sister");
eq(e.commitments[1].start, "2026-01", "V2 zh sister keeps her start");
ok(!/哥哥已承诺[^。]*从2026-01起/.test(x.note(e)), "V2 zh note no leaked start for brother");
e = C("V2-START-REFUSED", "姐姐已付每月200万，从2026年6月起，哥哥拒绝承担学费。");
eq(e.commitments[0].start, "2026-06", "V2 zh paid keeps start before refused");
eq(status(e, 1), "refused", "V2 zh refused status"); eq(e.commitments[1].start, null, "V2 zh refused inherits no start");
e = C("V2-START-VI", "Anh trai hứa phụ 3 triệu/tháng, chị gái đã trả 2 triệu/tháng, từ 01/2026.");
eq(e.commitments[0].start, null, "V2 vi brother start not stolen"); eq(e.commitments[1].start, "2026-01", "V2 vi sister start");
e = C("V2-START-EN", "My brother promised 3 million a month, my sister has paid 2 million a month, from Jan 2026.");
eq(e.commitments[0].start, null, "V2 en brother start not stolen"); eq(e.commitments[1].start, "2026-01", "V2 en sister start");
// start van gan dung khi la cua chinh menh de do
e = C("V2-START-INITIAL", "Từ 01/2027, chị dâu hứa chia 5 triệu/tháng.");
eq(e.commitments[0].start, "2027-01", "V2 sentence-initial start attaches forward");
e = C("V2-START-FILLER", "Chị dâu hứa chia 5 triệu/tháng, đều mỗi tháng, từ 01/2027.");
eq(e.commitments[0].start, "2027-01", "V2 trailing start across verb-less filler attaches");
// hua + chua tung tra van giu hai lop, khong thanh phu dinh loi hua
e = C("V2-PROMISED-NEVER-PAID", "Chị dâu hứa chia 5 triệu/tháng, chưa từng trả đồng nào.");
eq(status(e, 0), "promised", "V2 promised kept with chua tung tra");
eq(e.commitments[0].notYetPaid, true, "V2 chua tung tra = not yet paid");
/* --- Checker v3 MAJOR: phu dinh voi dong tu ngoai danh sach hep NEG_COVER (11 cau) --- */
for (const t of ["Mẹ không còn phụ tiền học 3 triệu/tháng nữa.",
  "Chị dâu không còn phụ 5 triệu/tháng nữa.",
  "Chị dâu không hỗ trợ 5 triệu/tháng.",
  "Chị dâu không còn hỗ trợ 5 triệu/tháng nữa.",
  "Chị dâu chưa từng phụ 5 triệu/tháng.",
  "Anh trai không còn đóng tiền học 3 triệu/tháng nữa.",
  "Anh trai không còn nộp tiền học 3 triệu/tháng nữa."]) {
  e = C("V3-NEG-VI", t);
  eq(status(e, 0), "negated", "V3 vi negated cover verb: " + t);
  eq(e.factCommitments.length, 0, "V3 vi negated not paying fact: " + t);
  ok(!/đã trả|đã hứa/.test(x.note(e)), "V3 vi note does not assert paid/promised: " + t);
}
for (const t of ["嫂子不会再分担每月500万了。", "嫂子不会再承担每月500万了。",
  "嫂子不会再支付每月500万了。", "嫂子没再分担每月500万。"]) {
  e = C("V3-NEG-ZH", t);
  eq(status(e, 0), "negated", "V3 zh negated cover verb: " + t);
  eq(e.factCommitments.length, 0, "V3 zh negated not promised/paying fact: " + t);
  ok(!/已承诺|已经在付/.test(x.note(e)), "V3 zh note does not assert commitment: " + t);
}
// V3 ke can: khong dau + tai tro/chu cap, zh mei-you-zai, hua + chua tung phu / cong-wei-fu giu lop chua tra
for (const t of ["Chi dau khong con phu 5 trieu/thang nua.", "Chi dau khong ho tro 5 trieu/thang.",
  "Anh trai khong con dong tien hoc 3 trieu/thang nua.",
  "Chị dâu không còn tài trợ 5 triệu/tháng nữa.", "Chị dâu không còn chu cấp 5 triệu/tháng nữa.",
  "嫂子没有再分担每月500万。", "嫂子不会再补贴每月500万了。", "嫂子没再支付每月500万。",
  "嫂子不会再承诺每月500万了。", "嫂子没再答应每月500万。"]) {
  e = C("V3-NEG-ADJ", t);
  eq(status(e, 0), "negated", "V3 adjacent negated: " + t);
  eq(e.factCommitments.length, 0, "V3 adjacent negated not fact: " + t);
}
e = C("V3-PROMISED-NEVER-PHU", "Chị dâu hứa phụ 5 triệu/tháng, chưa từng phụ đồng nào.");
eq(status(e, 0), "promised", "V3 promised kept with chua tung phu");
eq(e.commitments[0].notYetPaid, true, "V3 chua tung phu = not yet paid");
for (const t of ["哥哥承诺每月300万，但至今从未付过。", "哥哥承诺每月300万，但至今从未支付。"]) {
  e = C("V3-ZH-CONGWEI", t);
  eq(status(e, 0), "promised", "V3 zh promised kept with cong-wei-fu: " + t);
  eq(e.commitments[0].notYetPaid, true, "V3 zh cong-wei-fu = not yet paid: " + t);
  eq(e.commitments.length, 1, "V3 zh one commitment two layers: " + t);
}
/* --- probe P1-P7 (checker-matrix muc 1) chay lai --- */
e = C("P1", "Nguyễn Thị An hứa chia 5 triệu/tháng từ 01/2027. Con dành 200 triệu. Đường A góp 60 triệu, đường B giữ tiền.");
eq(e.counterpart, "Nguyễn Thị An", "P1 name counterpart"); eq(status(e, 0), "promised", "P1 promised");
e = C("P2", "Nếu chị dâu gánh tiền học 8 triệu/tháng thì con đỡ.");
eq(status(e, 0), "hypothetical", "P2 hypothetical not fact"); eq(e.factCommitments.length, 0, "P2 excluded");
e = C("P3", "Chị dâu không hứa chia 5 triệu/tháng.");
eq(status(e, 0), "negated", "P3 negated"); eq(e.factCommitments.length, 0, "P3 excluded");
e = C("P4", "Chị dâu đã trả 5 triệu/tháng từ 01/2026.");
ok(["paid", "paying"].includes(status(e, 0)), "P4 paid"); eq(e.commitments[0].start, "2026-01", "P4 start");
e = C("P5", "Chị dâu hứa chia 5 triệu/tháng từ 01/2027.");
eq(status(e, 0), "promised", "P5 promised"); ok(/chưa phải tiền đã về tay/.test(x.note(e)), "P5 note promise not received");
e = C("P6", "My sister-in-law promised to share 5 million a month from Jan 2027.");
eq(e.lang, "en", "P6 en"); eq(status(e, 0), "promised", "P6 promised"); eq(actor(e, 0), "sister-in-law", "P6 actor");
e = C("P7", "嫂子承诺从2027年1月起每月分担500万。");
eq(e.lang, "zh", "P7 zh"); eq(status(e, 0), "promised", "P7 promised"); eq(e.commitments[0].start, "2027-01", "P7 start");
// lang hint must not override confident detection (no hard-code vi)
eq(x.extract("She promised 5 million a month but hasn't paid anything yet.", "vi").lang, "en", "hint vi does not override en text");
eq(x.extract("Chị dâu hứa chia 5 triệu/tháng từ 01/2027.", "en").lang, "vi", "hint en does not override vi text");
eq(x.extract("嫂子承诺每月分担500万。", "vi").lang, "zh", "hint vi does not override zh text");
// status note reads trichChung in the right language
ok(/chưa trả/.test(x.note(x.extract("Chị dâu hứa chia 5 triệu/tháng, chưa trả đồng nào."))), "note vi promised-not-paid");
ok(/has not paid/.test(x.note(x.extract("She promised 5 million a month but hasn't paid anything yet."))), "note en promised-not-paid");
ok(/还没付/.test(x.note(x.extract("嫂子承诺每月500万，但至今一分钱还没付。"))), "note zh promised-not-paid");
ok(/từ chối/.test(x.note(x.extract("Chị dâu từ chối gánh tiền học, anh trai hứa phụ 3 triệu/tháng."))), "note vi refused");

/* --- Checker v4 MAJOR: dung 50 cau muc 2 (38 tuoi + 12 do pham vi) ---
   Cau viet tat trong bang checker duoc dung lai day du actor/so tien.
   Moi cau: status negated, 0 fact, note khong khang dinh nguoc nguyen van. */
const V4_MAJOR_50 = [
  // en 17: tro phu dinh / stopped-quit / withdrew / does not want x cover/share/promise
  "My brother does not pay 3 million a month.",
  "My brother does not share 3 million a month.",
  "My sister-in-law doesn't cover the 5 million a month tuition.",
  "My sister-in-law isn't covering the 5 million a month tuition.",
  "My sister-in-law hasn't covered the 5 million a month tuition.",
  "My sister-in-law is not paying 5 million a month anymore.",
  "My brother isn't paying 3 million a month.",
  "My brother will not subsidize the tuition of 3 million a month.",
  "My brother won't subsidize the tuition of 3 million a month.",
  "My sister-in-law no longer subsidizes 5 million a month.",
  "My brother will not repay 3 million a month.",
  "My sister-in-law never repaid the 5 million a month.",
  "My brother stopped paying 3 million a month.",
  "My brother quit sharing 3 million a month.",
  "My brother stopped subsidizing the tuition of 3 million a month.",
  "My brother withdrew his promise to pay 3 million a month.",
  "My sister-in-law does not want to cover the tuition of 5 million a month.",
  // zh 21: cong-wei/wei-ceng/cong-mei/mei...guo/modal/ting-zhi/che-hui/phon the
  "嫂子从未分担每月500万。", "嫂子从未承担每月500万。", "嫂子从未补贴每月500万。",
  "王小明从未补贴每月2000元。",
  "嫂子未曾分担每月500万。", "嫂子从没分担过每月500万。", "嫂子没分担过每月500万。",
  "嫂子没有分担过每月500万。", "嫂子没承担过学费每月500万。",
  "哥哥不曾承诺每月补贴300万。", "嫂子不愿承诺每月分担500万。",
  "嫂子不愿承担每月500万。", "嫂子不肯分担每月500万。", "嫂子不打算承担每月500万。",
  "嫂子停止分担每月500万了。", "哥哥停止支付每月300万了。",
  "哥哥不会再还每月300万了。", "哥哥不还每月300万了。", "合伙人不再分红每月1000万了。",
  "哥哥撤回了每月补贴300万的承诺。", "嫂子不答應每月分擔500萬。",
  // vi 12: ngung/dung/thoi/rut loi hua/khong chiu-muon/khong dau chua tung dong-nop
  "Chị dâu đã ngừng phụ tiền học 5 triệu/tháng.",
  "Anh trai ngừng chia 3 triệu/tháng.",
  "Chị dâu dừng hỗ trợ 5 triệu/tháng rồi.",
  "Chị dâu đã thôi phụ tiền học 5 triệu/tháng.",
  "Anh trai rút lại lời hứa phụ 3 triệu/tháng.",
  "Chị dâu hứa phụ 5 triệu/tháng rồi lại thôi.",
  "Chị dâu hứa phụ 5 triệu/tháng, nhưng đã rút lại lời hứa.",
  "Chị dâu không chịu phụ tiền học 5 triệu/tháng.",
  "Anh trai không muốn đóng tiền học 3 triệu/tháng.",
  "Anh trai không chịu đóng tiền học 3 triệu/tháng.",
  "Anh trai chua tung dong tien hoc 3 trieu/thang.",
  "Anh trai chua tung nop 3 trieu/thang."
];
eq(V4_MAJOR_50.length, 50, "V4 exactly 50 MAJOR sentences");
for (const t of V4_MAJOR_50) {
  e = C("V4-MAJOR", t);
  eq(e.factCommitments.length, 0, "V4 MAJOR not fact: " + t);
  ok(e.commitments.length >= 1 && e.commitments.every(c => c.status === "negated"),
    "V4 MAJOR negated: " + t + " -> " + e.commitments.map(c => c.status).join(","));
  ok(!/has promised|has already been paying|已承诺|已经在付|đã hứa|đã trả/.test(x.note(e)),
    "V4 MAJOR note does not assert opposite: " + t);
}
// S-vi3 rut loi hua khong nhan doi promised; F-vi25 khong bia loi hua
e = C("V4-S-vi3", "Chị dâu hứa phụ 5 triệu/tháng, nhưng đã rút lại lời hứa.");
eq(e.commitments.length, 1, "V4 withdrawal merges, no duplicated promised");
e = C("V4-F-vi25", "Anh trai chua tung dong tien hoc 3 trieu/thang.");
eq(e.commitments[0].notYetPaid, false, "V4 chua tung dong alone invents no promise layer");
ok(!/đã hứa/.test(x.note(e)), "V4 chua tung dong note invents no promise");
// phon the: so tien Van trich duoc
e = C("V4-F-zh19", "嫂子不答應每月分擔500萬。");
eq(e.commitments[0].amount, 500, "V4 traditional wan amount extracted");
e = C("V4-ZH-TRAD", "嫂子不再承諾每月分擔500萬了。");
eq(status(e, 0), "negated", "V4 traditional bu-zai cheng-nuo negated");
eq(e.commitments[0].amount, 500, "V4 traditional wan amount kept");
// hua + cong-wei fen-dan guo giu lop chua tra (F-zh21), khong thanh phu dinh loi hua
e = C("V4-F-zh21", "哥哥承诺每月300万，但从未分担过。");
eq(status(e, 0), "promised", "V4 promised kept with cong-wei fen-dan");
eq(e.commitments[0].notYetPaid, true, "V4 cong-wei fen-dan = not yet paid layer");
eq(e.commitments.length, 1, "V4 promised+never one commitment");

/* --- V4 tich cheo sinh tu dong: tien to phu dinh/ngung/rut/modal x toan bo
   VERB.cover/share/promise vi/en/zh, gom -ing/-ed, khong dau, phon the --- */
function negCase(t) {
  const ee = x.extract(t);
  ok(ee.commitments.length >= 1 && ee.factCommitments.length === 0 &&
     ee.commitments.every(c => c.status === "negated"),
     "V4 cross-product negated: " + t + " -> " +
     ee.commitments.map(c => c.actor + ":" + c.status).join("|"));
}
// vi: phu dinh + trang tu x moi dong tu cover/share (co dau + khong dau)
const VI_V = ["gánh tiền học", "chia", "phụ", "hỗ trợ", "tài trợ", "chu cấp", "phụ cấp",
  "đóng tiền học", "nộp tiền học", "thanh toán", "hoàn lại", "trả lại", "trả", "lo tiền học"];
for (const pre of ["không còn", "không hề", "chưa từng", "không bao giờ", "chẳng còn", "chưa hề"])
  for (const v of VI_V) negCase("Chị dâu " + pre + " " + v + " 5 triệu/tháng nữa.");
for (const pre of ["không còn", "chưa từng", "không bao giờ"])
  negCase("Chị dâu " + pre + " hứa chia 5 triệu/tháng.");
const VI_V_ND = ["ganh tien hoc", "chia", "phu", "ho tro", "tai tro", "chu cap", "phu cap",
  "dong tien hoc", "nop tien hoc", "thanh toan", "hoan lai", "tra lai", "tra", "lo tien hoc"];
for (const pre of ["khong con", "chua tung", "khong bao gio"])
  for (const v of VI_V_ND) negCase("Chi dau " + pre + " " + v + " 5 trieu/thang nua.");
// vi: ngung/dung/thoi + modal khong chiu/muon/dinh x dong tu (co dau + khong dau)
for (const pre of ["ngừng", "dừng", "đã thôi", "thôi không", "đã ngừng"])
  for (const v of VI_V) negCase("Chị dâu " + pre + " " + v + " 5 triệu/tháng.");
for (const pre of ["không chịu", "không muốn", "không định", "chẳng chịu", "chẳng muốn"])
  for (const v of VI_V.concat(["hứa chia"])) negCase("Anh trai " + pre + " " + v + " 3 triệu/tháng.");
for (const pre of ["ngung", "dung", "da thoi", "khong chiu", "khong muon", "khong dinh"])
  for (const v of VI_V_ND) negCase("Anh trai " + pre + " " + v + " 3 trieu/thang.");
// vi: rut loi hua moi dang
for (const t of ["Anh trai rút lời hứa phụ 3 triệu/tháng.",
  "Anh trai rút lại hứa phụ 3 triệu/tháng.",
  "Chi dau rut lai loi hua phu 5 trieu/thang.",
  "Chị dâu hứa phụ 5 triệu/tháng rồi thôi.",
  "Chi dau hua phu 5 trieu/thang roi lai thoi.",
  "Chị dâu hứa chia 5 triệu/tháng, nhưng sau đó rút lại lời hứa."]) negCase(t);
// en: tro phu dinh x dang dong tu (base/-ing/-ed/-s), never/no longer, modal, ngung, rut
const EN_BASE = ["cover", "pay", "share", "subsidize", "repay", "promise"];
const EN_ING = ["covering", "paying", "sharing", "subsidizing", "repaying", "promising"];
const EN_ED = ["covered", "paid", "shared", "subsidized", "repaid", "promised"];
const EN_S = ["covers", "pays", "shares", "subsidizes", "repays", "promises"];
for (const aux of ["does not", "doesn't", "do not", "did not", "will not", "won't", "can't", "cannot", "would not"])
  for (const v of EN_BASE) negCase("My brother " + aux + " " + v + " 3 million a month.");
for (const aux of ["is not", "isn't", "are not", "was not", "will not be", "won't be"])
  for (const v of EN_ING) negCase("My sister-in-law " + aux + " " + v + " 5 million a month.");
for (const aux of ["has not", "hasn't", "have not", "haven't"])
  for (const v of EN_ED) negCase("My brother " + aux + " " + v + " 3 million a month.");
for (const adv of ["never", "no longer"])
  for (const v of EN_S) negCase("My sister-in-law " + adv + " " + v + " 5 million a month.");
for (const v of EN_ED) negCase("My brother never " + v + " 3 million a month.");
for (const cess of ["stopped", "quit", "ceased", "gave up", "has stopped"])
  for (const v of EN_ING) negCase("My brother " + cess + " " + v + " 3 million a month.");
for (const modal of ["does not want to", "doesn't want to", "will not agree to", "does not intend to", "does not wish to"])
  for (const v of EN_BASE) negCase("My sister-in-law " + modal + " " + v + " 5 million a month.");
for (const t of ["My brother took back his promise to pay 3 million a month.",
  "My sister-in-law retracted her promise to cover 5 million a month.",
  "My brother backed out of his promise to share 3 million a month.",
  "My brother promised 3 million a month but withdrew his promise."]) negCase(t);
// zh: tien to tuong lai/qua khu/modal/ngung x dong tu cover/share/promise + phon the
const ZH_COVER = ["承担", "分担", "补贴", "分红"];
for (const pre of ["不", "不会", "不再", "不会再", "没再", "没有再", "再也不"])
  for (const v of ZH_COVER.concat(["支付", "付", "承诺", "答应"]))
    negCase("嫂子" + pre + v + "每月500万。");
for (const pre of ["从未", "未曾", "从没", "不曾", "没", "没有"])
  for (const v of ZH_COVER.concat(["承诺", "答应"]))
    negCase("嫂子" + pre + v + "过每月500万。");
for (const pre of ["不愿", "不肯", "不打算", "不想", "不愿意", "没打算"])
  for (const v of ZH_COVER.concat(["支付", "承诺", "答应"]))
    negCase("嫂子" + pre + v + "每月500万。");
for (const v of ZH_COVER.concat(["支付", "付"]))
  negCase("嫂子停止" + v + "每月500万了。");
for (const t of ["哥哥撤回承诺每月补贴300万。", "哥哥收回了每月补贴300万的承诺。",
  "哥哥取消了每月补贴300万的承诺。", "哥哥承诺每月补贴300万，但撤回了承诺。"]) negCase(t);
for (const pre of ["不會再", "從未", "不願", "不再", "沒有再"])
  for (const v of ["承擔", "分擔", "補貼", "承諾", "答應"])
    negCase("嫂子" + pre + v + "每月500萬。");
// doi chung duong: khong phu dinh oan sau khi mo rong tien to
for (const [t, st] of [["Chị dâu đang phụ tiền học 5 triệu/tháng.", "paying"],
  ["Chị dâu đã đóng 5 triệu/tháng từ 01/2026.", "paid"],
  ["My sister-in-law is paying 5 million a month.", "paying"],
  ["My brother subsidizes the tuition of 3 million a month.", "paying"],
  ["My brother will pay 3 million a month.", "promised"],
  ["嫂子每月承担500万。", "paying"],
  ["嫂子答应每月分担500万。", "promised"]]) {
  e = C("V4-POS", t);
  eq(status(e, 0), st, "V4 positive control not negated: " + t);
  eq(e.factCommitments.length, 1, "V4 positive control fact: " + t);
}
e = C("V4-POS-MIX", "Chị dâu không hứa nhưng vẫn đang trả 5 triệu/tháng.");
eq(status(e, 0), "negated", "V4 khong hua negated layer kept");
eq(status(e, 1), "paying", "V4 van dang tra paying layer kept");
e = C("V4-POS-MIX2", "Chị dâu hứa phụ 5 triệu/tháng nhưng anh trai ngừng chia 3 triệu/tháng.");
eq(status(e, 0), "promised", "V4 other actor cessation does not cancel promise");
eq(status(e, 1), "negated", "V4 other actor cessation negated");
e = C("V4-HYP-NEG", "Nếu chị dâu không còn phụ tiền học 5 triệu/tháng thì con phải tự lo.");
eq(status(e, 0), "hypothetical", "V4 hypothetical+negation stays hypothetical");
eq(e.counterpart, null, "V4 hypothetical+negation no counterpart");

/* --- Checker v5 MAJOR: dung 72 cau muc 2 (50 tuoi + 22 do pham vi;
   vi 27 + en 20 + zh 25). Cau viet tat trong bang checker duoc dung lai
   day du actor/so tien. 69 cau phai negated/0 fact; 3 ca hai lop
   (loi nguoi thu ba + tu choi, khong chi hua ma da tra, mei-you cheng-nuo
   dan dou-zai-fu) phai giu dung hai lop. --- */
const V5_MAJOR_72 = [
  // vi tuoi 19 (17 negated + 2 hai lop)
  ["Chị dâu không còn muốn phụ tiền học 5 triệu/tháng nữa.", "negated"],
  ["Trần Văn Đức không còn muốn chia 4 triệu/tháng nữa.", "negated"],
  ["Chi dau khong con muon phu 5 trieu/thang nua.", "negated"],
  ["Chị dâu đã ngưng hỗ trợ 5 triệu/tháng.", "negated"],
  ["Anh trai chấm dứt hỗ trợ 3 triệu/tháng.", "negated"],
  ["Chị dâu bỏ phụ tiền học 3 triệu/tháng rồi.", "negated"],
  ["Chị dâu hủy lời hứa phụ 5 triệu/tháng.", "negated"],
  ["Anh trai nuốt lời hứa chia 3 triệu/tháng.", "negated"],
  ["Chị dâu hứa phụ 5 triệu/tháng nhưng sau đó hủy lời hứa.", "negated"],
  ["Chị dâu không đồng ý phụ tiền học 5 triệu/tháng.", "negated"],
  ["Anh trai chưa đồng ý chia 3 triệu/tháng.", "negated"],
  ["Chị dâu không cam kết phụ 5 triệu/tháng.", "negated"],
  ["Anh trai không bảo đảm chia 3 triệu/tháng.", "negated"],
  ["Chị dâu không tiếp tục phụ tiền học 5 triệu/tháng nữa.", "negated"],
  ["Chị dâu không một lần nào trả 5 triệu/tháng.", "negated"],
  ["Anh trai không thể phụ tiền học 3 triệu/tháng.", "negated"],
  ["Chị dâu không còn khả năng hỗ trợ 5 triệu/tháng.", "negated"],
  ["Mẹ nói chị dâu sẽ phụ 5 triệu/tháng nhưng chị dâu đã từ chối.", "unknown-refused"],
  ["Anh trai không chỉ hứa chia 3 triệu/tháng mà đã trả từ 01/2026.", "promised-paid"],
  // vi do pham vi 8
  ["Chị dâu không còn chịu phụ tiền học 5 triệu/tháng nữa.", "negated"],
  ["Anh trai không còn định đóng tiền học 3 triệu/tháng nữa.", "negated"],
  ["Anh trai ngưng chia 3 triệu/tháng.", "negated"],
  ["Chị dâu đã ngưng đóng tiền học 5 triệu/tháng.", "negated"],
  ["Chị dâu hủy cam kết phụ 5 triệu/tháng.", "negated"],
  ["Chị dâu không đồng ý hứa phụ 5 triệu/tháng.", "negated"],
  ["Anh trai chưa cam kết chia 3 triệu/tháng.", "negated"],
  ["Anh trai không thể chia 3 triệu/tháng.", "negated"],
  // en tuoi 14
  ["My brother is unwilling to pay 3 million a month.", "negated"],
  ["My sister-in-law is not willing to share 5 million a month.", "negated"],
  ["My sister-in-law has no intention of covering 5 million a month.", "negated"],
  ["My sister-in-law no longer wants to cover 5 million a month.", "negated"],
  ["My sister-in-law is not going to pay 5 million a month.", "negated"],
  ["My brother isn't going to subsidize 3 million a month.", "negated"],
  ["My brother made no promise to pay 3 million a month.", "negated"],
  ["My sister-in-law has made no commitment to pay 5 million a month.", "negated"],
  ["My brother reneged on his promise to pay 3 million a month.", "negated"],
  ["My brother promised 3 million a month but later cancelled his promise.", "negated"],
  ["My sister-in-law agreed to cover 5 million a month, then backed out.", "negated"],
  ["My sister-in-law never once paid 5 million a month.", "negated"],
  ["My brother failed to pay 3 million a month.", "negated"],
  ["My brother is unable to cover 3 million a month.", "negated"],
  // en do pham vi 6
  ["My brother is unwilling to share 3 million a month.", "negated"],
  ["My brother has no intention of paying 3 million a month.", "negated"],
  ["My sister-in-law is not willing to cover 5 million a month.", "negated"],
  ["My brother no longer wants to pay 3 million a month.", "negated"],
  ["My brother is not going to promise 3 million a month.", "negated"],
  ["My sister-in-law never once covered 5 million a month.", "negated"],
  // zh tuoi 17 (16 negated + 1 hai lop)
  ["嫂子无意承担每月500万。", "negated"],
  ["哥哥没有打算承担每月300万。", "negated"],
  ["嫂子不再愿意分担每月500万了。", "negated"],
  ["嫂子停止了分担每月500万。", "negated"],
  ["哥哥停止了支付每月300万。", "negated"],
  ["嫂子不再继续分担每月500万了。", "negated"],
  ["哥哥停止继续支付每月300万。", "negated"],
  ["哥哥不会再继续承担每月300万了。", "negated"],
  ["嫂子无法承担每月500万。", "negated"],
  ["哥哥不能承担每月300万。", "negated"],
  ["嫂子没能力分担每月500万。", "negated"],
  ["哥哥没有做出承诺每月补贴300万。", "negated"],
  ["嫂子未作出承诺每月分担500万。", "negated"],
  ["哥哥不保证每月补贴300万。", "negated"],
  ["嫂子违背承诺，不再分担每月500万。", "negated"],
  ["哥哥答应每月补贴300万，后来反悔了。", "negated"],
  ["嫂子没有承诺，但每月都在付500万。", "negated-paying"],
  // zh do pham vi 8
  ["嫂子不再愿意承担每月500万了。", "negated"],
  ["哥哥没有打算分担每月300万。", "negated"],
  ["嫂子无意分担每月500万。", "negated"],
  ["嫂子停止了承担每月500万。", "negated"],
  ["嫂子停止了补贴每月500万。", "negated"],
  ["嫂子不再继续承担每月500万了。", "negated"],
  ["嫂子无法分担每月500万。", "negated"],
  ["哥哥不能分担每月300万。", "negated"]
];
eq(V5_MAJOR_72.length, 72, "V5 exactly 72 MAJOR sentences");
for (const [t, want] of V5_MAJOR_72) {
  e = C("V5-MAJOR", t);
  const sts = e.commitments.map(c => c.status);
  if (want === "negated") {
    eq(e.factCommitments.length, 0, "V5 MAJOR not fact: " + t);
    ok(e.commitments.length >= 1 && sts.every(s => s === "negated"),
      "V5 MAJOR negated: " + t + " -> " + sts.join(","));
    ok(!/has promised|has already been paying|已承诺|已经在付|đã hứa|đã trả/.test(x.note(e)),
      "V5 MAJOR note does not assert opposite: " + t);
  } else if (want === "unknown-refused") {
    eq(sts, ["unknown", "refused"], "V5 third-party + refused two layers: " + t);
    eq(e.factCommitments.length, 0, "V5 third-party + refused not fact: " + t);
    ok(!/chị dâu đã hứa/.test(x.note(e)), "V5 third-party note does not assert promise: " + t);
  } else if (want === "promised-paid") {
    eq(sts[0], "promised", "V5 not-only promise layer kept: " + t);
    ok(["paid", "paying"].includes(sts[1]), "V5 not-only paid layer kept: " + t);
    eq(actor(e, 1), "anh trai", "V5 not-only paid actor: " + t);
    eq(e.commitments[1].start, "2026-01", "V5 not-only paid start: " + t);
  } else if (want === "negated-paying") {
    eq(sts, ["negated", "paying"], "V5 no-promise but paying two layers: " + t);
    eq(actor(e, 1), "嫂子", "V5 paying actor inherited: " + t);
    eq(e.factCommitments.length, 1, "V5 paying layer is fact: " + t);
  }
}
// wei-bei khong bia nguoi "bu-zai" lam actor; ten rieng + bu-yuan-yi giu actor
e = C("V5-ZH-WEIBEI", "嫂子违背承诺，不再分担每月500万。");
ok(e.persons.every(p => p.label !== "不再"), "V5 zh no invented person bu-zai");
ok(e.commitments.every(c => c.actor === "嫂子"), "V5 zh wei-bei actor is sister-in-law");
e = C("V5-ZH-NAME-MODAL", "王小明不愿意分担每月2000元。");
eq(actor(e, 0), "王小明", "V5 zh proper name kept before bu-yuan-yi");
eq(status(e, 0), "negated", "V5 zh bu-yuan-yi negated");

/* --- V5 pham vi sinh tu dong: dau phu dinh/modal/ngung/rut/khong-the
   dung truoc dong tu cam ket trong cua so ngan, tich cheo x dong tu --- */
for (const pre of ["không còn muốn", "không còn chịu", "không thể", "không đồng ý",
  "không cam kết", "ngưng", "chấm dứt", "bỏ"])
  for (const v of ["phụ", "chia", "hỗ trợ", "đóng"])
    negCase("Chị dâu " + pre + " " + v + " 5 triệu/tháng.");
for (const pre of ["is unwilling to", "is unable to", "is not going to",
  "no longer wants to", "failed to"])
  for (const v of ["pay", "share", "cover", "subsidize"])
    negCase("My brother " + pre + " " + v + " 3 million a month.");
for (const pre of ["无意", "没有打算", "不再愿意", "无法", "不能", "没能力", "停止了", "不再继续"])
  for (const v of ["承担", "分担", "补贴", "支付"])
    negCase("嫂子" + pre + v + "每月500万。");

/* --- V5 doi chung duong hai lop: pham vi phu dinh khong nuot lop tra
   that, not-only giu ca hai lop, chua-tra giu lop hua-chua-tra --- */
for (const [t, sts] of [
  ["Chị dâu không hứa nhưng vẫn đang trả 5 triệu/tháng.", ["negated", "paying"]],
  ["Chị dâu chưa hứa gì nhưng đã đóng 5 triệu/tháng từ 01/2026.", ["negated", "paid"]],
  ["My sister-in-law did not promise, but she is paying 5 million a month.", ["negated", "paying"]],
  ["She not only promised 5 million a month but has also paid since Jan 2026.", ["promised", "paying"]],
  ["嫂子不仅承诺每月500万，而且已经付了。", ["promised", "paying"]],
  ["Chị dâu vẫn đang phụ tiền học 5 triệu/tháng.", ["paying"]],
  ["My sister-in-law is still covering 5 million a month.", ["paying"]],
  ["嫂子仍然每月承担500万。", ["paying"]],
  ["My sister-in-law will cover tuition of 5 million a month from Jan 2027.", ["promised"]],
  ["嫂子会从2027年1月起每月补贴500万。", ["promised"]]
]) {
  e = C("V5-POS", t);
  eq(e.commitments.map(c => c.status), sts, "V5 positive contrast layers kept: " + t);
}
for (const t of ["Chị dâu hứa chia 5 triệu/tháng, chưa từng trả đồng nào.",
  "She promised 5 million a month but never once paid.",
  "哥哥承诺每月300万，但至今从未付过。"]) {
  e = C("V5-POS-NYP", t);
  eq(e.commitments.length, 1, "V5 promised-not-yet-paid one commitment: " + t);
  eq(status(e, 0), "promised", "V5 promised kept beside past-never pay: " + t);
  eq(e.commitments[0].notYetPaid, true, "V5 not-yet-paid layer kept: " + t);
}

/* --- wiring: script tag tren trang tool vi/en/cn --- */
const pages = ["tu-vi-online.html", "xem-que-mai-hoa.html", "xem-que-kinh-dich.html", "tarot-online.html",
  "giai-giac-mo.html", "than-so-hoc-online.html", "xem-chi-tay.html", "xem-nhan-tuong.html", "hoi-thay.html"];
for (const d of ["", "en/", "cn/"]) for (const p of pages) {
  const s = fs.readFileSync(path.join(root, d + p), "utf8");
  ok(s.includes("dh-extract.js?v=20261229trichV2"), "script tag " + d + p);
}
/* --- wiring: guard trong 9 ban dhHuaTra1314, ten/ben/trichChung trong parse chinh --- */
const huaFiles = ["tuvi-page.js", "dai-tu.js", "tool-reading.js", "xem-que-kinh-dich.html",
  "xem-que-mai-hoa.html", "en/xem-que-kinh-dich.html", "en/xem-que-mai-hoa.html",
  "cn/xem-que-kinh-dich.html", "cn/xem-que-mai-hoa.html"];
for (const f of huaFiles) {
  const s = fs.readFileSync(path.join(root, f), "utf8");
  ok(s.includes("dhTrichChung0529v2"), "hua guard " + f);
}
const parseFiles = ["tuvi-page.js", "dai-tu.js", "tool-reading.js", "xem-que-kinh-dich.html",
  "xem-que-mai-hoa.html", "xem-chi-tay.html", "xem-nhan-tuong.html"];
for (const f of parseFiles) {
  const s = fs.readFileSync(path.join(root, f), "utf8");
  ok(s.includes("dhTrichChung0529v2"), "ten wiring " + f);
  ok(s.includes("dhExtractShared"), "ben wiring " + f);
  ok(s.includes("trichChung:"), "trichChung field " + f);
  ok(s.includes("selfName"), "selfName override " + f);
}

/* --- integration: dhHuaTra1314 (dai-tu, ban dung chung hoi thay) --- */
function el() {
  return { style: {}, dataset: {}, classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    setAttribute() {}, getAttribute: () => null, appendChild() {}, insertBefore() {}, addEventListener() {},
    querySelector: () => null, querySelectorAll: () => [], children: [], textContent: "", innerHTML: "" };
}
global.window = global;
global.document = { querySelector: () => null, querySelectorAll: () => [], addEventListener() {},
  documentElement: el(), body: el(), head: el(), createElement: () => el(), getElementById: () => null };
global.location = { pathname: "/hoi-thay.html", search: "", origin: "https://lll.vn", href: "https://lll.vn/hoi-thay.html" };
global.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
global.sessionStorage = global.localStorage;
try { global.navigator = { userAgent: "node", language: "vi" }; } catch (e) {}
global.addEventListener = () => {};
global.requestAnimationFrame = () => 0;
global.MutationObserver = class { observe() {} disconnect() {} };
require(path.join(root, "dai-tu.js"));
eq(typeof global.dhHuaTra1314, "function", "dai-tu exports dhHuaTra1314");
eq(global.dhHuaTra1314("Nếu chị dâu hứa trả 5 triệu mỗi tháng thì con góp 100 triệu."), null,
  "integration hypothetical promise not recorded");
const hp = global.dhHuaTra1314("Chị dâu hứa trả 5 triệu mỗi tháng, con góp 100 triệu.");
ok(hp && hp.amount === 5 && hp.period === "month", "integration factual promise kept");
eq(global.dhHuaTra1314("If my sister-in-law promises to pay 5 million a month, I will contribute."), null,
  "integration en hypothetical promise not recorded");
eq(global.dhHuaTra1314("如果嫂子承诺每月还5万，我就出资。"), null,
  "integration zh hypothetical promise not recorded");


/* --- wiring v2: tinh-nang/ky-mon/chat/tuong dung extractor, trichChung duoc doc, khong hard-code vi --- */
for (const f of ["tinh-nang.js", "ky-mon.js", "chat.js", "tuong-tay.js"]) {
  const s2 = fs.readFileSync(path.join(root, f), "utf8");
  ok(s2.includes("dhExtractShared"), "extractor wired " + f);
  ok(s2.includes("dhTrichChung0529v2"), "v2 marker " + f);
}
for (const f of ["dai-tu.js", "tool-reading.js", "tuvi-page.js", "xem-chi-tay.html",
  "xem-nhan-tuong.html", "xem-que-kinh-dich.html", "xem-que-mai-hoa.html"]) {
  const s2 = fs.readFileSync(path.join(root, f), "utf8");
  ok(!s2.includes('extract(matter,"vi")'), "no hard-code vi " + f);
  ok(s2.includes("dhExtractShared.note(_trich0529"), "trichChung actually read (note) " + f);
  ok(s2.includes("dhExtractShared.extract(matter)"), "lang from content " + f);
}
for (const d of ["", "en/", "cn/"]) for (const p2 of ["hom-nay-cua-con.html", "nhat-ky.html",
  "check-in-cam-xuc.html", "xem-que.html", "ky-mon-don-giap.html", "tu-vi-cho-con.html"]) {
  const s2 = fs.readFileSync(path.join(root, d + p2), "utf8");
  ok(s2.includes("dh-extract.js?v=20261229trichV2"), "dh-extract loaded " + d + p2);
  const di = s2.indexOf("dh-extract.js");
  for (const js of ["dai-tu.js", "tinh-nang.js", "ky-mon.js"]) {
    if (s2.includes(js)) ok(di < s2.indexOf(js), "dh-extract before " + js + " on " + d + p2);
  }
}

console.log("dh-extract: " + n + " assertions passed");

/*dhTrichChung0529v7 Checker v6 families + polarity composition*/
(function(){var NEG=["Chị dâu khước từ phụ tiền học 5 triệu/tháng.","Anh trai hứa chia 3 triệu/tháng rồi đổi ý.","Chị dâu cắt đứt hỗ trợ 5 triệu/tháng.","Chị dâu phủ nhận đã hứa chia 5 triệu/tháng.","My brother balked at covering 3 million a month.","My sister-in-law discontinued paying 5 million a month.","My brother promised to pay 3 million a month, then changed his mind.","My sister-in-law denies promising to share 5 million a month.","嫂子推辞承担每月500万。","哥哥暂停分担每月300万。","嫂子放弃承担每月500万。"];
NEG.forEach(function(s){eq(x.extract(s).factCommitments.length,0,"v7 negation: "+s);});
var POS=["Chị dâu chưa từng thiếu một tháng phụ tiền học 5 triệu nào.","Chị dâu chưa ngừng phụ tiền học 5 triệu/tháng.","My sister-in-law never missed a payment of 5 million a month.","My brother has not stopped paying 5 million a month.","嫂子没有停止分担每月500万。","哥哥从未拖欠每月300万。"];
POS.forEach(function(s){ok(x.extract(s).factCommitments.length>0,"v7 polarity positive: "+s);});
console.log("dh-extract v7 checker-v6 families passed");})();
