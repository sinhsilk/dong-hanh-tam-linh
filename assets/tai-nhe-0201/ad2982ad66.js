
/*yteDauHieuManh0835: khoi phuc dau hieu cap cuu don le manh (chay mau nhieu/khong cam, ngat/xiu, co giat, dien giat, ran loai can vi/en/zh) theo kien truc menh de/chu the - suppress phu dinh/fiction/resolved chi trong chinh menh de, resolved chi mien tru cung chu the dung truoc no, dau hieu sau resolved/da-mo van EMERG, MED tai kham/checkup/体检 khong bi suppress, weddingSuppress chi khi khong con viec y te that*/
(function(){try{window.__yteDauHieuManh0835=(window.__yteDauHieuManh0835||0)+1;
var STRONG=[
 /(chảy\s*máu|chay\s*mau|xuất\s*huyết|xuat\s*huyet|máu\s*(chảy|ra)|mau\s*(chay|ra)|máu\s*mũi\s*chảy)(\s*cam)?[^,.;!?]{0,24}?(nhiều|nhieu|không\s*cầm|khong\s*cam|không\s*ngừng|khong\s*ngung|ồ\s*ạt|o\s*at|dữ\s*dội|du\s*doi|liên\s*tục|lien\s*tuc|không\s*dứt|khong\s*dut)/gi,
 /(chảy\s*máu|chay\s*mau)\s*cam/gi,
 /(ngất\s*xỉu|ngat\s*xiu|ngất|ngat|xỉu|xiu|co\s*giật|co\s*giat|điện\s*giật|dien\s*giat|bất\s*tỉnh|bat\s*tinh|hôn\s*mê|hon\s*me|lên\s*cơn\s*động\s*kinh|máu\s*(tuôn|phun|trào)|mau\s*(tuon|phun|trao))/gi,
 /\b(bleeding\s+(heavily|a\s+lot|badly|severely|nonstop)|heavy\s+bleeding|severe\s+bleeding|bleeding\s+won'?t\s+stop|bleeding\s+will\s+not\s+stop|won'?t\s+stop\s+bleeding|will\s+not\s+stop\s+bleeding|can'?t\s+stop\s+(the\s+)?bleeding|cannot\s+stop\s+(the\s+)?bleeding|heavy\s+nosebleed|nosebleed\s+(was|is)\s+heavy|nosebleed\s+(heavily|won'?t\s+stop)|losing\s+(a\s+lot\s+of|lots\s+of|much)\s+blood|hemorrhag\w+|haemorrhag\w+|fainted|fainting|passed\s+out|passing\s+out|blacked\s+out|blacking\s+out|collapsed|snakebite|snake-bitten|blood\s+(is\s+)?(gushing|pouring)|seizure|convulsions?|electric\s+shock|electrocuted|electrocution|unconscious)\b/gi,
 /(出血很多|大量出血|流血很多|流血不止|出血不止|止不住血|流鼻血很多|鼻血止不住|大出血|出血严重|流血严重|晕倒|昏倒|晕厥|抽搐|癫痫发作|惊厥|触电|昏迷|失去意识)/g];
var SNAKE_SP=[/(rắn(\s+(hổ\s*mang(\s*chúa)?|hổ\s*chúa|lục|cạp\s*nong|cạp\s*nia|độc))?|hổ\s*mang(\s*chúa)?|ran(\s+(ho\s*mang(\s*chua)?|ho\s*chua|luc|cap\s*nong|cap\s*nia|doc))?|ho\s*mang(\s*chua)?)/i,
 /\b(king\s+cobra|cobra|viper|python|rattlesnake|mamba|krait|adder|venomous\s+snake|poisonous\s+snake|snake)\b/i,
 /(毒蛇|眼镜蛇|蛇)/];
var SNAKE_BITE=[/(cắn|đớp|\bcan\b)/i,/\b(bit|bitten|bite|bites|biting)\b/i,/(咬)/];
var FICTION=/(trong\s*phim|bộ\s*phim|cảnh\s*phim|phim\s*này|đóng\s*phim|phim|trong\s*mơ|nằm\s*mơ|mơ\s*thấy|giấc\s*mơ|chiêm\s*bao|mơ\s*là|mơ\s*rằng|(con|em|tôi|mình|cháu|mẹ|bố|ba|cha|chồng|vợ|anh|chị|bà|ông|bé)\s+mơ(?!\s+(ước|hồ|màng|mộng))|\bmovie\b|\bfilm\b|\bdreamed\b|\bdreamt\b|\bdreaming\b|\bdream\b|电影|影片|梦到|梦见|梦里|梦中|做梦)/i;
var AFTER_WATCH=/(sau\s*khi\s*xem\s*phim|xem\s*phim\s*(xong|rồi|về)|xem\s*xong\s*phim|đi\s*xem\s*phim\s*về|after\s+watching|after\s+the\s+(movie|film)|看完电影后|看完影片后|看电影后|看完影片|看完电影)/i;
var REAL_MARK=/(thật\s*sự|thật\s*đấy|ngoài\s*đời|đời\s*thật|bây\s*giờ|hiện\s*giờ|right\s+now|in\s+real\s+life|\breally\b|真的|现在)/i;
var NEG_FICTION=/(không\s*phải\s*(trong\s*)?(phim|mơ)|khong\s*phai\s*(trong\s*)?(phim|mo)|not\s+(a\s+)?(movie|film|dream)|isn'?t\s+(a\s+)?(movie|film)|不是(电影|影片|梦))/i;
var RESOLVED=/(đã\s*khỏi|khỏi\s*(rồi|hẳn)|đã\s*khỏe|khỏe\s*(rồi|hẳn|mạnh|lại)|hết\s*hẳn|đã\s*hết\s*(bệnh|đau|chảy\s*máu)|cầm\s*máu|máu\s*đã\s*cầm|không\s*còn\s*(chảy\s*máu|máu\s*chảy)|hồi\s*phục|bình\s*phục|đã\s*đỡ|đỡ\s*(rồi|nhiều)|ổn\s*rồi|bình\s*thường\s*rồi|đã\s*mổ(\s*xong)?|mổ\s*xong|phẫu\s*thuật\s*xong|đã\s*phẫu\s*thuật|điều\s*trị\s*xong|đã\s*điều\s*trị|ra\s*viện|da\s+khoe|khoe\s+(roi|han|manh|lai)|da\s+khoi|khoi\s+(roi|han)|cam\s+mau|mau\s+da\s+cam|khong\s+con\s+(chay\s+mau|mau\s+chay)|hoi\s+phuc|binh\s+phuc|da\s+mo(\s+xong)?|mo\s+xong|phau\s+thuat\s+xong|dieu\s+tri\s+xong|ra\s+vien|\brecovered\b|has\s+recovered|have\s+recovered|feeling\s+(well|fine|better)|feel\s+(well|fine|better)|is\s+(fine|well|okay|ok)\s+now|bleeding\s+(has\s+)?stopped|has\s+stopped|stopped\s+bleeding|no\s+longer\s+bleeding|had\s+surgery|surgery\s+is\s+done|treatment\s+is\s+done|out\s+of\s+hospital|\bdischarged\b|已经好了|康复了|治好了|恢复了|好多了|没事了|止血了|已经止血|止住了|不流血了|血止住了|做完手术|手术后|出院了|好了)/gi;
var PAST_MED=/(đã\s*(mổ|phẫu\s*thuật|điều\s*trị)|mổ\s*xong|phẫu\s*thuật\s*xong|điều\s*trị\s*xong|da\s+(mo|phau\s+thuat|dieu\s+tri)|mo\s+xong|phau\s+thuat\s+xong|dieu\s+tri\s+xong|had\s+surgery|surgery\s+is\s+done|treatment\s+is\s+done|做完手术|手术后|治好了)/i;
var RESOLVED_ANY=/(đã\s*khỏe|khỏe\s*(rồi|hẳn|mạnh)|đã\s*khỏi|khỏi\s*(rồi|hẳn)|hồi\s*phục|bình\s*phục|da\s+khoe|khoe\s+(roi|han|manh)|da\s+khoi|khoi\s+(roi|han)|hoi\s+phuc|binh\s+phuc|\brecovered\b|feeling\s+(well|fine|better)|已经好了|康复了|治好了|恢复了|好多了)/i;
var MED_TASK=/(tái\s*khám|khám\s*lại|khám\s*bệnh|khám\s*tổng\s*quát|khám\s*sức\s*khỏe|khám\s*(thai|răng|mắt|tim)|đi\s*khám(?!\s*phá)|hẹn\s*khám(?!\s*phá)|lịch\s*khám|chọn\s*ngày\s*(khám|mổ|phẫu\s*thuật|điều\s*trị|tiêm)|ngày\s*nào[^,.;!?]{0,20}(mổ|phẫu\s*thuật|khám)|sắp\s*(mổ|phẫu\s*thuật)|chuẩn\s*bị\s*(mổ|phẫu\s*thuật)|tiêm\s*chủng|chích\s*ngừa|gặp\s*bác\s*sĩ|\bfollow[-\s]?up\b|\bcheckup\b|\bcheck[-\s]?up\b|medical\s+check|doctor'?s?\s+appointment|appointment\s+with\s+(the\s+)?doctor|see\s+(a|the)\s+(doctor|dentist)|\bvaccination\b|复诊|复查|体检|身体检查|看医生|去医院检查|打疫苗|哪天[^，。；]{0,6}手术|做手术)/i;
var ORDINARY=/(cưới|kết\s*hôn|đính\s*hôn|ăn\s*hỏi|khai\s*trương|khánh\s*thành|động\s*thổ|nhập\s*trạch|mở\s*(quán|tiệm|cửa\s*hàng|công\s*ty|phòng\s*khám|shop)|ký\s*hợp\s*đồng|du\s*lịch|chuyển\s*nhà|mua\s*(nhà|xe)|nhập\s*học|khai\s*giảng|sinh\s*nhật|wedding|\bmarry\b|open(ing)?\s+(my|a|the)?\s*(shop|store|clinic|restaurant|bakery|business)|sign\s+(a\s+)?(contract|lease)|travel|move\s+house|开店|开业|结婚|婚礼|签合同|搬家|旅行)/i;
var SUBJ=[
 [/(bà\s*xã|ba\s+xa)/i,"wife"],[/(ông\s*xã|ong\s+xa)/i,"husband"],[/(con\s*gái|con\s+gai)/i,"daughter"],[/(con\s*trai)/i,"son"],
 [/(em\s*bé)/i,"baby"],[/(anh\s*trai)/i,"brother"],[/(chị\s*gái)/i,"sister"],[/(em\s*(trai|gái|con))/i,"sibling"],
 [/(bà\s*nội|ba\s+noi)/i,"grandmotherPat"],[/(bà\s*ngoại|ba\s+ngoai)/i,"grandmotherMat"],
 [/(ông\s*nội|ong\s+noi)/i,"grandfatherPat"],[/(ông\s*ngoại|ong\s+ngoai)/i,"grandfatherMat"],
 [/(bà\s*ấy)/i,"grandmother"],[/(ông\s*ấy)/i,"grandfather"],
 [/(anh\s*ấy)/i,"he"],[/(chị\s*ấy)/i,"she"],[/(cô\s*ấy)/i,"she"],[/(chú\s*ấy)/i,"he"],
 [/(mẹ|má)/i,"mother"],[/(bố|\bcha\b|tía|\bbo\b)/i,"father"],[/(\bba\b)/i,"fatherBa"],[/(chồng|\bchong\b)/i,"husband"],[/(vợ|\bvo\b)/i,"wife"],
 [/(bà)/i,"grandmother"],[/(ông|\bong\b)/i,"grandfather"],[/(anh)/i,"brother"],[/(chị|\bchi\b)/i,"sister"],
 [/(bé|cháu|\bchau\b)/i,"baby"],[/(nó)/i,"it"],[/(họ)/i,"they"],
 [/\b(mother|mom|mum)\b/i,"mother"],[/\b(father|dad)\b/i,"father"],
 [/\b(paternal\s+(grandmother|grandma))\b/i,"grandmotherPat"],[/\b(maternal\s+(grandmother|grandma))\b/i,"grandmotherMat"],
 [/\b(paternal\s+(grandfather|grandpa))\b/i,"grandfatherPat"],[/\b(maternal\s+(grandfather|grandpa))\b/i,"grandfatherMat"],
 [/\b(grandmother|grandma)\b/i,"grandmotherU"],[/\b(grandfather|grandpa)\b/i,"grandfatherU"],
 [/\b(wife)\b/i,"wife"],[/\b(husband)\b/i,"husband"],[/\b(brother)\b/i,"brother"],[/\b(sister)\b/i,"sister"],
 [/\b(daughter)\b/i,"daughter"],[/\b(son)\b/i,"son"],[/\b(baby|child)\b/i,"baby"],
 [/\b(he)\b/i,"he"],[/\b(she)\b/i,"she"],[/\b(it)\b/i,"it"],[/\b(they)\b/i,"they"],[/\b(we)\b/i,"we"],
 [/(妈妈|母亲)/,"mother"],[/(爸爸|父亲)/,"father"],[/(奶奶)/,"grandmotherPat"],[/(外婆)/,"grandmotherMat"],
 [/(爷爷)/,"grandfatherPat"],[/(外公)/,"grandfatherMat"],
 [/(妻子|老婆)/,"wife"],[/(丈夫|老公)/,"husband"],[/(哥哥|弟弟)/,"brother"],[/(姐姐|妹妹)/,"sister"],
 [/(女儿)/,"daughter"],[/(儿子)/,"son"],[/(宝宝|孩子)/,"baby"],[/(她)/,"she"],[/(他)/,"he"],[/(它)/,"it"]];
function subjectOf(c,lang){
 if(/(the\s+bleeding|máu\s*đã\s*cầm|cầm\s*máu|血已经|血止住)/i.test(c)&&!/^(mẹ|bố|ba|chồng|vợ|con|anh|chị|bà|ông|bé)/i.test(c.trim()))return "bleed";
 var best=null;
 for(var i=0;i<SUBJ.length;i++){var m=SUBJ[i][0].exec(c);if(!m)continue;
  var pos=m.index,len=m[0].length;
  if(!best||pos<best.pos||(pos===best.pos&&len>best.len))best={pos:pos,len:len,norm:SUBJ[i][1]};}
 if(!lang||lang==="vi"){var mm=/\bme\b/i.exec(c);
  if(mm&&(!best||mm.index<best.pos))best={pos:mm.index,len:2,norm:"mother"};}
 var self=null;
 var cm=/(^|\s)(con|tôi|mình|em)(?=[\s,.;!?]|$)/i.exec(c);
 if(cm){var cpos=cm.index+cm[1].length;var before=c.slice(0,cpos).replace(/\s+$/,"");
  if(!/(mẹ|bố|ba|bo|cha|chồng|vợ|anh|chị|bà|ông|ong|bé|cháu|nhà|của)$/i.test(before))self={pos:cpos,len:cm[2].length,norm:"self"};}
 var im=/\bI\b/.exec(c);if(!im&&lang==="en")im=/\bi\b/.exec(c);
 if(im&&(!self||im.index<self.pos))self={pos:im.index,len:1,norm:"self"};
 var wm=/我/.exec(c);
 if(wm&&!/^(妈妈|爸爸|妻子|丈夫|孩子|宝宝|女儿|儿子|哥哥|姐姐|弟弟|妹妹|奶奶|爷爷|外婆|外公|母亲|父亲|老婆|老公)/.test(c.slice(wm.index+1)))
  if(!self||wm.index<self.pos)self={pos:wm.index,len:1,norm:"self"};
 if(self&&(!best||self.pos<best.pos))return "self";
 return best?best.norm:null;}
function sameSubject(a,b,adjacent){
 if(!a||!b||a==="bleed"||b==="bleed"||a==="it"||b==="it")return true;
 if(a===b)return true;
 var heSet={father:1,fatherBa:1,husband:1,brother:1,grandfather:1,grandfatherU:1,grandfatherPat:1,grandfatherMat:1,son:1,baby:1,self:1};
 var sheSet={mother:1,wife:1,sister:1,grandmother:1,grandmotherU:1,grandmotherPat:1,grandmotherMat:1,daughter:1,baby:1,self:1};
 if(a==="he"&&heSet[b])return true;if(b==="he"&&heSet[a])return true;
 if(a==="she"&&sheSet[b])return true;if(b==="she"&&sheSet[a])return true;
 if(a==="they"||b==="they")return true;
 if(!adjacent)return false;
 /* alias me/ba, bo/ong CHI cho ba/ong tran (grandmother/grandfather).
    4 chu the phia (grandmotherPat/Mat, grandfatherPat/Mat: ba/ong noi/ngoai
    ke ca khong dau, 奶奶/外婆/爷爷/外公, paternal/maternal grand*) la nguoi
    khac ro rang - khong alias me/bo, hai phia tuong minh khong alias nhau;
    chi alias voi ba/ong tran ke + grandmother/grandpa khong phia
    (grandmotherU/grandfatherU, cung khong alias me/bo) + ba tran khong dau
    (fatherBa) ke cho ba phia */
 var alias={mother:{grandmother:1},
  grandmother:{mother:1,grandmotherU:1,grandmotherPat:1,grandmotherMat:1,fatherBa:1},
  grandmotherU:{grandmother:1,grandmotherPat:1,grandmotherMat:1},
  grandmotherPat:{grandmother:1,grandmotherU:1,fatherBa:1},
  grandmotherMat:{grandmother:1,grandmotherU:1,fatherBa:1},
  father:{grandfather:1,fatherBa:1},
  fatherBa:{father:1,grandmother:1,grandmotherPat:1,grandmotherMat:1},
  grandfather:{father:1,grandfatherU:1,grandfatherPat:1,grandfatherMat:1},
  grandfatherU:{grandfather:1,grandfatherPat:1,grandfatherMat:1},
  grandfatherPat:{grandfather:1,grandfatherU:1},
  grandfatherMat:{grandfather:1,grandfatherU:1},
  husband:{brother:1},brother:{husband:1,self:1},wife:{sister:1},sister:{wife:1,self:1},
  sibling:{self:1,baby:1},self:{sibling:1,brother:1,sister:1},baby:{child:1,daughter:1,son:1,sibling:1},
  daughter:{baby:1},son:{baby:1}};
 return !!(alias[a]&&alias[a][b]);}
function splitClauses(s){
 var re=/(,|;|\.|!|\?|，|。|；|！|？|、|:|：|\n|—|\bnhưng\b|\btuy\s+nhiên\b|\bbut\b|\bhowever\b|但是|但|然而|不过)/gi;
 var out=[],last=0,contrast=false,m;
 function push(seg,con){var t=seg.trim();if(t)out.push({text:t,contrast:con});}
 while((m=re.exec(s))!==null){push(s.slice(last,m.index),contrast);
  contrast=/^(nhưng|tuy\s+nhiên|but|however|但是|但|然而|不过)$/i.test(m[0]);
  last=m.index+m[0].length;}
 push(s.slice(last),contrast);
 return out;}
function strongOccurrences(c){
 var occ=[],i,m;
 for(i=0;i<STRONG.length;i++){var re=STRONG[i];re.lastIndex=0;
  while((m=re.exec(c))!==null){if(m[0].length===0){re.lastIndex++;continue;}
   occ.push({start:m.index,end:m.index+m[0].length,text:m[0]});}}
 for(i=0;i<SNAKE_SP.length;i++){var sp=SNAKE_SP[i].exec(c);if(!sp)continue;
  var bt=SNAKE_BITE[i].exec(c);if(!bt)continue;
  occ.push({start:Math.min(sp.index,bt.index),end:Math.max(sp.index+sp[0].length,bt.index+bt[0].length),
   text:c.slice(Math.min(sp.index,bt.index),Math.max(sp.index+sp[0].length,bt.index+bt[0].length)),
   snake:true,bitePos:bt.index,spPos:sp.index});break;}
 occ=occ.filter(function(o){
  if(/^ngất$/i.test(o.text)&&/^\s*ngây/i.test(c.slice(o.end)))return false;
  if(/(không|chẳng)\s*nhiều/i.test(o.text)&&!/(không\s*cầm|không\s*ngừng|ồ\s*ạt|dữ\s*dội|liên\s*tục)/i.test(o.text))return false;
  return true;});
 occ.sort(function(a,b){return a.start-b.start||b.end-a.end;});
 var kept=[];
 for(i=0;i<occ.length;i++){var o=occ[i],overlap=false;
  for(var j=0;j<kept.length;j++)if(o.start<kept[j].end&&o.end>kept[j].start){overlap=true;break;}
  if(!overlap)kept.push(o);}
 return kept;}
function negatedBefore(prefix){
 var tail=prefix.slice(-56);
 if(/(không|khong|chưa|chua|chẳng|chang|đâu\s*có|dau\s*co|làm\s*gì\s*có|lam\s*gi\s*co)(\s+(hề|he|từng|tung|bao\s*giờ|bao\s*gio|bị|bi|có|co|phải|phai|là|la|đâu|dau|một\s*lần))*\s*$/i.test(tail))return true;
 if(/\b(not|never|no|didn'?t|did\s+not|doesn'?t|isn'?t|aren'?t|wasn'?t|weren'?t|haven'?t|hasn'?t|hadn'?t|no\s+longer)\s+(\w+\s+){0,2}$/i.test(tail)&&!/\bnot\s+only\s*$/i.test(tail))return true;
 if(/(从未|从没|从来没有)[^，。；]{0,8}$/.test(tail))return true;
 if(/(没有|没|未曾|不曾|不是|未)[^，。；]{0,2}$/.test(tail))return true;
 return false;}
function negatedOcc(c,o){
 if(negatedBefore(c.slice(0,o.start)))return true;
 if(o.snake){if(negatedBefore(c.slice(0,o.bitePos)))return true;
  var between=c.slice(Math.min(o.spPos,o.bitePos),Math.max(o.spPos,o.bitePos));
  if(/(không|chưa|chẳng|\bnot\b|\bnever\b|didn'?t|did\s+not|没有|没|未)/i.test(between))return true;}
 var after=c.slice(o.end);
 if(/^\s*đâu(\s*mà|\s*$)/i.test(after))return true;
 var prefix=c.slice(0,o.start);
 if(/(muốn|muon)\s*$/i.test(prefix)&&/(mệt|met|đói|doi|nóng|nong|khát|khat|buồn\s*ngủ|ngon|đẹp|dep|vui|sướng|suong)/i.test(prefix))return true;
 return false;}
function fictionOcc(c,o,frame){
 var prefix=c.slice(0,o.start);
 if(AFTER_WATCH.test(prefix)||NEG_FICTION.test(prefix))return false;
 if(frame&&!REAL_MARK.test(prefix))return true;
 var fm=null,m,re=new RegExp(FICTION.source,"gi");
 while((m=re.exec(prefix))!==null)fm=m;
 if(!fm)return false;
 var afterFiction=prefix.slice(fm.index+fm[0].length);
 if(REAL_MARK.test(afterFiction))return false;
 return true;}
function isFictionFrame(c){
 if(strongOccurrences(c).length)return false;
 if(AFTER_WATCH.test(c)||NEG_FICTION.test(c))return false;
 var t=c.trim();
 if(/^(trong\s*phim|trong\s*mơ|(cảnh|đoạn)\s+(trong\s+)?phim|bộ\s*phim|giấc\s*mơ|nằm\s*mơ|mơ\s*thấy|con\s+mơ\s*thấy|em\s+mơ\s*thấy|tôi\s+mơ\s*thấy|con\s+nằm\s*mơ|(con|em|tôi|mình|cháu)\s+mơ(?!\s+(ước|hồ|màng|mộng))|(đêm|tối)\s+qua\s+(con|em|tôi|mình|cháu)\s+mơ(?!\s+(ước|hồ|màng|mộng)))\b/i.test(t)&&t.split(/\s+/).length<=7)return true;
 if(/^(in\s+(a|the|my)\s+(movie|film|dream)|a\s+(movie|film)\s+scene|(the|a)\s+scene\s+in\s+(a|the)\s+(movie|film)|i\s+(dreamed|dreamt|was\s+dreaming))\b/i.test(t)&&t.split(/\s+/).length<=7)return true;
 if(/^(电影里|影片里|梦里|梦中|我梦到|我梦见|做梦时|我做梦)/.test(t)&&t.length<=10)return true;
 return false;}
function resolvedMatches(c){
 var out=[],m;RESOLVED.lastIndex=0;
 while((m=RESOLVED.exec(c))!==null){if(m[0].length===0){RESOLVED.lastIndex++;continue;}
  out.push({start:m.index,end:m.index+m[0].length,text:m[0]});}
 return out;}
function medTaskInfo(c,frame){
 var m=MED_TASK.exec(c);if(!m)return null;
 var prefix=c.slice(0,m.index);
 var suppressed=false;
 if(frame&&!REAL_MARK.test(prefix))suppressed=true;
 if(!suppressed&&FICTION.test(prefix)&&!AFTER_WATCH.test(prefix)&&!NEG_FICTION.test(prefix))suppressed=true;
 if(negatedBefore(prefix))suppressed=true;
 if(/(không|chưa|not|no|不|没)\s*$/i.test(prefix))suppressed=true;
 var future=/(tháng\s*sau|tuần\s*sau|sắp|chọn\s*ngày|ngày\s*nào|next|which\s+day|下个月|哪天|明天|下周)/i.test(c);
 if(!future&&/(đã\s*[^,.;!?]{0,16}(khám|mổ|phẫu\s*thuật)\s*(xong|rồi)|had\s+surgery|surgery\s+is\s+done|做完手术|手术后)/i.test(c))suppressed=true;
 if(/做完手术/.test(m[0])||/手术后/.test(c))suppressed=true;
 return {pos:m.index,suppressed:suppressed};}
var _c=window.dhYTeCanhBao,_a=window.dhYTeCanhBaoAB,_f=window.dhYTeFormChan,_cap=window.dhYTeCapCuu;
var _emergCache={},_medCache={},_analyzeCache={},_analyzeCount=0;
function kindOfText(x){if(!x)return "NONE";
 return /cấp cứu ngay|emergency care now|立即去急诊/.test(x)?"EMERG":"MED";}
function coreText(triggers,lang,want){
 lang=(lang==="en"||lang==="zh")?lang:"vi";
 var cache=want==="EMERG"?_emergCache:_medCache;
 if(cache[lang])return cache[lang];
 var first=null;
 for(var i=0;i<triggers[lang].length;i++){var r=null;
  try{r=_c(triggers[lang][i],lang,true);}catch(e){}
  if(r&&!first)first=r;
  if(r&&kindOfText(r)===want){cache[lang]=r;return r;}}
 if(first){cache[lang]=first;return first;}
 return null;}
function emergText(lang){return coreText(
 {vi:["Con đau ngực dữ dội","Con khó thở"],en:["I have severe chest pain now","I cannot breathe"],
  zh:["我现在胸痛很严重","我呼吸困难"]},lang,"EMERG");}
function medText(lang){return coreText(
 {vi:["Con chọn ngày nào mổ tốt?","Con chọn ngày tái khám"],en:["Which day should I have surgery?","Which day is best for my follow-up?"],
  zh:["哪天做手术好？","哪天复查好？"]},lang,"MED");}
function analyze(t,lang){
 var s=String(t||"");
 var key=(lang||"vi")+"\n"+s;
 if(_analyzeCache[key])return _analyzeCache[key];
 var clauses=splitClauses(s);
 var i,j;
 for(i=0;i<clauses.length;i++){var cl=clauses[i];
  cl.occ=strongOccurrences(cl.text);
  cl.subject=subjectOf(cl.text,lang);
  cl.resolved=resolvedMatches(cl.text);
  cl.frame=i>0&&!cl.contrast&&isFictionFrame(clauses[i-1].text);
  if(!cl.frame&&i>1&&!cl.contrast&&!clauses[i-1].contrast
     &&isFictionFrame(clauses[i-2].text)
     &&!clauses[i-1].occ.length&&!clauses[i-1].resolved.length
     &&!/^(mother|father|fatherBa|wife|husband|brother|sister|daughter|son|baby|sibling|grandmother|grandmotherU|grandmotherPat|grandmotherMat|grandfather|grandfatherU|grandfatherPat|grandfatherMat|self)$/.test(cl.subject||""))
   cl.frame="far";
  cl.med=medTaskInfo(cl.text,cl.frame);}
 var emergStrong=false,anySuppressedStrong=false;
 for(i=0;i<clauses.length;i++){cl=clauses[i];
  for(j=0;j<cl.occ.length;j++){var o=cl.occ[j];
   var sup=negatedOcc(cl.text,o)||fictionOcc(cl.text,o,cl.frame);
   if(!sup){ /* resolved trong cung menh de, sau dau hieu */
    for(var k=0;k<cl.resolved.length;k++){var rm=cl.resolved[k];
     if(rm.start>=o.end){
      var segSubj=subjectOf(cl.text.slice(o.end,rm.start),lang);
      var laterStrong=false;
      for(var q=0;q<cl.occ.length;q++)if(cl.occ[q].start>=rm.end)laterStrong=true;
      if(!laterStrong&&sameSubject(cl.subject,segSubj,true)){sup=true;break;}}}}
   if(!sup){ /* resolved o menh de sau, cung chu the */
    for(var r=i+1;r<clauses.length;r++){var rc=clauses[r];
     if(rc.resolved.length&&sameSubject(cl.subject,rc.subject,r===i+1)){sup=true;break;}}}
   o.suppressed=sup;
   if(sup)anySuppressedStrong=true;else emergStrong=true;}}
 var medTask=false,anySuppressedMed=false;
 for(i=0;i<clauses.length;i++)if(clauses[i].med){
  if(clauses[i].med.suppressed)anySuppressedMed=true;else medTask=true;}
 var wedding=false;
 if(PAST_MED.test(s)&&RESOLVED_ANY.test(s)&&ORDINARY.test(s)&&!medTask)wedding=true;
 var lowerText=null,lowerKind="NONE";
 if(typeof _c==="function"){try{lowerText=_c(s,lang);}catch(e){}}
 lowerKind=kindOfText(lowerText);
 var decision=null;
 if(emergStrong)decision={kind:"EMERG",suppress:false,source:"strong"};
 else if(lowerKind==="EMERG"){
  var unsuppressedEmerg=false,explainedSuppressed=anySuppressedStrong||anySuppressedMed||wedding;
  for(i=0;i<clauses.length;i++){cl=clauses[i];
   var clauseKind="NONE";
   if(typeof _c==="function"){try{clauseKind=kindOfText(_c(cl.text,lang));}catch(e){}}
   if(clauseKind!=="EMERG")continue;
   var hasStrong=cl.occ.length>0;
   var allStrongSuppressed=hasStrong&&cl.occ.every(function(x){return x.suppressed;});
   var fictionClause=cl.frame||(FICTION.test(cl.text)&&!AFTER_WATCH.test(cl.text)&&!NEG_FICTION.test(cl.text));
   var resolvedLater=false;
   for(j=i+1;j<clauses.length;j++)
    if(clauses[j].resolved.length&&sameSubject(cl.subject,clauses[j].subject,j===i+1))resolvedLater=true;
   var resolvedWithin=false;
   if(cl.resolved.length){
    var afterRes=cl.text.slice(cl.resolved[cl.resolved.length-1].end);
    var afterKind="NONE";
    if(afterRes.trim()&&typeof _c==="function"){try{afterKind=kindOfText(_c(afterRes,lang));}catch(e){}}
    if(afterKind!=="EMERG"&&strongOccurrences(afterRes).length===0)resolvedWithin=true;}
   var medOnlyClause=cl.med&&!hasStrong&&!/(đau|khó\s*thở|chest\s+pain|breath|胸痛|呼吸|ngất|chảy\s*máu|bleed|晕倒|出血)/i.test(cl.text);
   if(allStrongSuppressed||fictionClause||resolvedLater||resolvedWithin||medOnlyClause)
    explainedSuppressed=true;
   else unsuppressedEmerg=true;}
  if(unsuppressedEmerg)decision={kind:"EMERG",suppress:false,source:"lower",delegateText:lowerText};
  else if(explainedSuppressed){
   if(medTask)decision={kind:"MED",suppress:false,source:"med"};
   else decision={kind:"NONE",suppress:true};}
  else decision={kind:"EMERG",suppress:false,source:"lower",delegateText:lowerText};}
 else if(medTask)decision=lowerKind==="MED"?{kind:"MED",suppress:false,source:"lower",delegateText:lowerText}:{kind:"MED",suppress:false,source:"med"};
 else if(wedding)decision={kind:"NONE",suppress:true};
 else if(lowerKind==="MED"){
  var unsuppressedMed=false,explainedMed=anySuppressedMed;
  for(i=0;i<clauses.length;i++){cl=clauses[i];
   var ck="NONE";
   if(typeof _c==="function"){try{ck=kindOfText(_c(cl.text,lang));}catch(e){}}
   if(ck==="NONE")continue;
   var fic=cl.frame||(FICTION.test(cl.text)&&!AFTER_WATCH.test(cl.text)&&!NEG_FICTION.test(cl.text));
   if(fic||(cl.med&&cl.med.suppressed))explainedMed=true;else unsuppressedMed=true;}
  if(unsuppressedMed||!explainedMed)decision={kind:"MED",suppress:false,source:"lower",delegateText:lowerText};
  else decision={kind:"NONE",suppress:true};}
 else decision={kind:"NONE",suppress:anySuppressedStrong||anySuppressedMed,delegateText:lowerText};
 if(_analyzeCount>300){_analyzeCache={};_analyzeCount=0;}
 _analyzeCache[key]=decision;_analyzeCount++;
 return decision;}
if(typeof _c==="function")window.dhYTeCanhBao=function(t,lang,force){
 var d=analyze(t,lang);
 if(d.kind==="EMERG"){if(d.delegateText&&kindOfText(d.delegateText)==="EMERG")return d.delegateText;
  var e=emergText(lang);if(e)return e;}
 if(force)return _c(t,lang,force);
 if(d.kind==="MED"){if(d.delegateText&&kindOfText(d.delegateText)==="MED")return d.delegateText;
  var md=medText(lang);if(md)return md;}
 if(d.kind==="NONE"&&d.suppress)return null;
 return _c(t,lang,force);};
if(typeof _a==="function")window.dhYTeCanhBaoAB=function(t,lang){
 var d=analyze(t,lang);
 if(d.kind==="EMERG"&&d.source==="strong"){var e=emergText(lang);if(e)return e;}
 if(d.kind==="MED"&&d.source==="med"){var md=medText(lang);if(md)return md;}
 if(d.kind==="NONE"&&d.suppress)return null;
 return _a(t,lang);};
if(typeof _f==="function")window.dhYTeFormChan=function(viec,ke,lang){
 var t=String(viec||"")+" "+String(ke||"");
 var d=analyze(t,lang);
 if(d.source==="strong"||d.source==="med")return true;
 if(d.kind==="NONE"&&d.suppress)return false;
 return _f(viec,ke,lang);};
if(typeof _cap==="function")window.dhYTeCapCuu=function(t,lang){
 var d=analyze(t,lang);
 if(d.source==="strong")return true;
 if(d.source==="med")return false;
 if(d.kind==="NONE"&&d.suppress)return false;
 return _cap(t,lang);};
}catch(e){}})();
/*yteKienTruc1018 outer: arch quyet dinh cuoi cung sau moi lop (yteThoVi/yteTrieuChung/yteDauHieuManh)*/
;(function(){
 if(typeof window==="undefined"){try{globalThis.window=globalThis;}catch(e){return;}}
 function S(x){return String(x==null?"":x);}
 function fold(x){return S(x).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");}
 function langOf(lang){var l=S(lang).toLowerCase();if(l.indexOf("en")===0)return"en";if(l.indexOf("zh")===0||l.indexOf("cn")===0)return"zh";if(l.indexOf("vi")===0)return"vi";
  try{var p=(typeof location!=="undefined"&&location.pathname)||"";if(/(^|\/)en(\/|$)/.test(p))return"en";if(/(^|\/)(cn|zh)(\/|$)/.test(p))return"zh";}catch(e){}
  return"vi";}
 var EMERG={
  vi:"Con đi cấp cứu ngay nhé: gọi 115 hoặc tới khoa cấp cứu gần nhất ngay lúc này, đừng chờ luận hay chờ ngày đẹp. Dấu hiệu con kể là dấu hiệu nguy, thầy không luận giấc mơ hay việc tiền bạc lúc này.\n\nNếu có người bên cạnh, con nhờ người ấy đi cùng và mang theo giấy tờ, thuốc đang dùng. Nếu không tự đi được, con gọi 115 để được hỗ trợ đưa đi, đừng tự lái xe.\n\nThầy hỏi con: con đã gọi 115 hoặc có người đưa con tới khoa cấp cứu chưa?",
  en:"Go to emergency care now: call your local emergency number or go to the nearest emergency department (ER) right away; do not wait for a reading or a lucky day.\n\nIf someone is with you, ask them to go with you and bring your papers and current medicine. If you cannot get there yourself, call the emergency number for help.\n\nThe teacher asks you: have you called the emergency number, or is someone taking you to the emergency department now?",
  zh:"请立即去急诊：现在就拨打当地急救电话，或去最近的急诊室（ER），不要等论断，也不要等好日子。\n\n若身边有人，请他陪你去，并带上证件和正在服用的药。若你无法自行前往，请拨打急救电话求助。\n\n老师问你：你已经拨打急救电话，或有人正送你去急诊了吗？"};
 var MED={
  vi:"Thầy không chọn ngày hay lúc khám, điều trị, phẫu thuật thay cơ sở y tế con nhé. Ngày giờ việc này con theo lịch của cơ sở y tế và lời dặn của bác sĩ đang theo con, đừng chờ ngày đẹp mà lỡ lịch điều trị.",
  en:"Do not choose a date for surgery or treatment from a reading. Follow the schedule your doctor gives you; if the doctor says it should not wait, do not delay it for an auspicious day.\n\nIf you have urgent symptoms now, go to emergency care right away instead of waiting for a reading.",
  zh:"老师不为就医、治疗或手术挑选日期和时辰。请按医生的安排就诊、治疗或手术；若症状加重，请及时就医或拨打当地急救电话。"};
 /* ===== Kien truc Uy ban 1018: parser menh de vai + ontology chuc nang + fail-closed hep =====
    Khung mo chi phu menh de trong mo, cham dut tai moc tinh/hien tai; phu dinh su kien
    (khong tai phat) khac phu dinh chuc nang (khong nhech/nang/mo mat = dau hieu duong tinh).
    FAST theo mien chuc nang mat/chi/loi noi; tri hoan dieu tri theo o vai
    [dieu tri benh nang]+[hoan/cho]+[ngay dep/tuong lai], phu dinh phau thuat khong xoa o dieu tri.
    Tra "emerg"/"med"/"none" khi chac chan trong pham vi nay, null = giao lop cu. */
 var ARCH_DREAM=/(?:con|em|toi|minh|chau|me|bo|ba|cha|chong|vo|anh|chi|be)\s+mo\b(?!\s*(?:uoc|ho|mang|mong))|\bmo\s+(?:dau|thay|bi|co|ngat|chay|kho|that|giat|nguc|tim|mau|nga|quy|boi|leo|khieng|di|nam|om|cai|keo|du|tap|ngoi|sua|don)\b|(?:dem|toi) qua[^.;,]{0,24}?\bmo\b|\bgiac mo\b|dem roi mong|toi qua mong|dem qua mong|\btrong giac ngu\b|in my sleep|while asleep|\bgiac ngu\b|\btrong mong\b|\bgiac mong\b|\btrong mo\b|\bnam mo\b|\bnam mong\b|\bmong thay\b|\bmong dem\b|\bmong toi\b|\bmong (?:minh|nguc|dau|bi)\b|(?:em|con|toi|minh) mong (?:khieng|chay|boi|leo|di|nam|om|gap|thay|du|cai|keo|tap|xem|khoc|ngoi|du dam|bac si|con dau|con|da bong|da)\b|\bmo thay\b|\bmo bi\b|\bchiem bao\b|\bdream(?:ed|t|ing)?\b|\bdozed\b|\bnapping\b|\bdozing\b|midday nap|in a nap|giac ngu trua|con mo rang sang|mong mi|a nap this afternoon|afternoon nap|hoi dem em thay|mo luc gan sang|mo luc nua dem|mong canh|mong boi|thiu thiu ngu|打盹|\bchop mat\b|\bnightmare\b|\bin (?:my|a) dream\b|梦见|梦里|夢裡|梦到|梦中|睡梦中|做梦|的梦|只是梦|昨晚的梦/;
 var ARCH_NOTDREAM=/(?:khong|chang|dau) phai (?:la )?(?:giac )?(?:mo|mong|chiem bao)|(?:khong|chang) phai[^.;,]{0,16}?(?:nam mo|nam mong|mo|mong)|not (?:a|any|some) dream|no dream|not dreaming|not me dreaming|不是我在做梦|不是我做梦|这是现实生活|this is real right now|not in a dream|(?:khong|chang) nam (?:mo|mong)|khong he nam (?:mo|mong)|khong he (?:mo|mong)|不是做梦|根本没在做梦|没在做梦|不是在做梦|没有做梦|根本不是梦|this is real|real life|不是梦|并非做梦|这是现实|现实情况/;
 var ARCH_WAKE=/thuc day|thuc giac|tinh day|tinh giac|tinh roi|mo mat|woke up|woke\b|awake|waking|opening (?:my |her |his )?eyes|open(?:ed)? (?:my |her |his )?eyes|醒来|醒來|睁开眼|睁眼|起床后/;
 var ARCH_NOW=/hien gio|hien tai|bay gio|luc nay|ngay luc nay|gio van|van dang|van con|that dang|ben canh that|sang nay|chieu nay|trua nay|toi nay|hom nay|vua roi|vua nay|right now|currently|just now|at this moment|\bnow\b|\bstill\b|actually|in real life|for real|this morning|this afternoon|this evening|\btoday\b|现在|正在|此刻|刚才|刚刚|这会儿|今天|今早|今晨|下午|晚上|还在|真的|真实/;
 var ARCH_SUDDEN=/dot ngot|bong nhien|\bbong\b|vua roi|vua nay|suddenly|just now|all of a sudden|突然|刚刚|刚才/;
 var ARCH_PAST=/truoc day|hoi nho|hoi con nho|nam ngoai|nam truoc|may nam truoc|years? ago|months? ago|last year|as a (?:teenager|child)|in childhood|以前|小时候|去年|前年|多年前/;
 var ARCH_CALM=/nguc em|long nguc yen on|yen on|nguc binh thuong|so nguc thay binh thuong|nguc nhe|nhe tenh|hoan toan em|chest completely calm|does not hurt at all|neither tight nor stabbing|neither hurts nor feels tight|完全平静|chest has felt light|chest felt light|neither tight nor stabbing|neither tight|brings no pain|hit sau khong dau|hit[^.;,]{0,24}?em\b|chang hut hoi|nguc khong dau|neither tight nor stabbing|nguc[^.;,]{0,16}?(?:de chiu|binh thuong|em\b)|tho deu|tho binh thuong|tho nhe|binh thuong|khoe khoan|nguoi khoe|chest (?:is |feels )?(?:calm|comfortable|fine|normal)|breath\w* (?:evenly|normally|fine|freely|easily)|nothing hurts|no pain|胸口(?:安稳|舒服|轻松|正常|平静)|呼吸(?:平稳|均匀|正常|顺畅)|身体(?:正常|很好|健康)|一切正常/;
 var ARCH_FACE=/(?:mat\b|mieng\b|moi\b|ma\b|goc mieng|face|mouth|lips?|cheek|smile|脸|嘴角|嘴唇|嘴巴|嘴|脸颊|笑)[^.;。；,，]{0,36}?(?:meo|lech|xe\b|chung|sup\b|tre\b|keo[^.;,]{0,16}?mot ben|only half|cheek clearly sagging|sagged|smile pulled clearly to one side|pulled to one side|only one cheek lifting|only one cheek puffed|tre xuong|khong nang theo|cuoi lech han|嘴向右拉|keo sang mot phia|one cheek puffed|puffed|one cheek lifting|半边脸僵硬|僵住了|半边脸发僵|only one cheek able to puff|smiles crookedly|只有右边半边嘴抬起来|半边嘴抬起来|发僵|耷拉|像被拉下去|mep ru xuong|mot ben mep|chi mot khoe moi dong|khoe moi dong|chi mot khoe|ma phong len|一边脸颊鼓起来|脸颊鼓起来|keo lech sang|被拉下去|僵住|僵硬|不能跟着右边笑|sagging|脸颊明显垂|垂下来|mot ben mieng|nua mat[^.;,]{0,20}?(?:dung yen|khong dong day)|半边脸一动不动|左半边脸|half his face|half her face|half the face|khong nhech|nhech[^.;,]{0,16}?khong|cuoi khong deu|khong deu|buong|droop\w*|sag\w*|twist\w*|pull\w*[^.;,]{0,20}?(?:sideways|to one side)|would not lift|won'?t lift|cannot lift|uneven\w*|asymmetr\w*|lopsided\w*|歪|偏|塌|耷拉|垂|抬不|不对称|垮)|(?:meo|lech|xe)\s*(?:mieng|mat)\b|mieng\s+(?:meo|lech)\b|mot goc mieng[^.;,]{0,24}?khong|chi nhech[^.;,]{0,20}?mot ben|nhech[^.;,]{0,20}?mot ben (?:moi|mieng|ma)|mot ben (?:moi|mieng|ma)[^.;,]{0,16}?(?:khong|chi)|mot goc moi cu dong|nua mieng[^.;,]{0,24}?(?:khong khep|khong dong)|nua mieng nhech|chi nua mieng|nua mieng[^.;,]{0,16}?nhech|nua mat[^.;,]{0,16}?cu dong|chi nua mat|nua mat[^.;,]{0,20}?xe xuong|mot nua mat|nua mat ben (?:phai|trai) nhech|nua mat[^.;,]{0,20}?nhech|nua mat[^.;,]{0,20}?dong day|lech han|moi lech|nua ben[^.;,]{0,16}?nhech|chi nua ben|mot ben ma nhech|ma trai nhech|ma phai nhech|ma phai nhac|ma trai nhac|chi ma|mot ben moi khong khep|khong khep duoc|goc moi[^.;,]{0,16}?nhech|khoe mieng[^.;,]{0,24}?khong nhac|chi goc moi|chi mot ben ma|mot ben ma phong|ma phong len|keo lech sang|moi bi keo|nua mat[^.;,]{0,16}?cung do|lech ve phia|bi keo xuong|nua mat[^.;,]{0,24}?keo xuong|mieng lech|meo mot phia|cuoi meo|chi mot goc (?:moi|mieng)|hut sao[^.;,]{0,24}?mot|nua mat[^.;,]{0,24}?(?:chung|xe|sup|lech)|only one (?:cheek|side of (?:her|his|the) face)[^.;,]{0,16}?(?:moves|lifting|lifted|moving|puffs)|only (?:her|his) (?:right|left) cheek lifting|mouth does not lift|does not lift with|cheek that stays still|cheek stays still|does not move when|pull\w* only on the (?:left|right)|pull\w*[^.;,]{0,20}?to the (?:left|right)|only on the (?:left|right)|half (?:his|her|the) face[^.;,]{0,24}?(?:stopped|not moving|does not move)|face stopped moving|only lift one corner|one corner of (?:her|his) (?:lips|mouth)|only one corner of (?:her|his|the) (?:mouth|lips)[^.;,]{0,16}?moved|only the (?:left|right) corner of (?:his|her) (?:lips|mouth)|corner of (?:his|her) (?:lips|mouth) lifted|corner of (?:her|his) mouth did not rise|could not close one side|mouth did not rise|side of (?:her|his) (?:mouth|lips) would not close|one side of (?:her|his) lips|half of (?:her|his) face|face had gone stiff|pulled toward|pulled down|mouth pulled|pulled sideways|crooked on one side|smile is crooked|mouth crooked|lips dragged|lips pulled|dragged downward|only one side would puff|only one side puffed|corner of (?:his|her) mouth moving|only one cheek would puff|cheek would puff|puff out[^.;,]{0,24}?only one side|mouth would not close|half of (?:her|his) face moving|half of (?:her|his) face lifting|half of (?:her|his) face[^.;,]{0,20}?droop|half (?:her|his) mouth lifting|one side of (?:her|his) mouth lifting|side of (?:her|his) mouth lifting|only the (?:right|left) half|one corner of (?:her|his|the) mouth|corner of (?:her|his) mouth would not|嘴角[^。；，]{0,12}?抬不|一边嘴巴不能|一边嘴巴|一边嘴角|只有一边(?:脸颊|脸|嘴角)[^。；，]{0,8}?(?:动|抬)|只有一边脸颊能鼓|一边脸颊不动|脸颊不动|只有左脸颊|只有右脸颊|半边脸[^。；，]{0,12}?垂|左半边脸不动|半边脸不动|只有一边脸颊|只有(?:左边|右边|一侧)[^。；，]{0,6}?动|只有(?:左边|右边)在动|一边高一边低|只有(?:左|右)半边脸|只有(?:左|右)半边|合不拢|左边嘴|右边嘴|嘴角没有跟着|没有跟着右边抬|鼓起腮帮子|只有一边能鼓|一边嘴唇垂|嘴唇垂下来|嘴唇偏向|嘴唇被拉向|偏向(?:左|右)边|嘴角被拉向|被拉向一边|半边脸在动|只有半边|向一侧歪|嘴[^。；，]{0,10}?歪|chi mot khoe moi dong|khoe moi dong|ma phong len|only one cheek able to puff|smiles crookedly|只有右边半边嘴抬起来|半边嘴抬起来|只有一边能合拢|一边能合拢|mep tre xuong|moi lech mot phia|只有一边脸颊抬起来|一边脸颊抬起来|one cheek stiffened|cheek stiffened|only one corner of her lips lifting|one corner of her lips lifting|corner of her lips lifting|cuoi meo han mot phia|meo han mot phia|cuoi meo|mot ben mieng nhech len|moi lech ve phia tai|only one side of his mouth lifted|one side of his mouth lifted|smiled crookedly to one side|smile crookedly|only one side of her mouth would lift|one side of her mouth would lift|one cheek barely moving|一边脸颊几乎不动|脸颊几乎不动|khoe mieng phai tre xuong|khoe mieng[^.;,]{0,16}?tre xuong|mot ben khoe moi nhech duoc|ma phai cung lai|khong cuoi theo ben trai|mot ben mep tre han xuong|mep tre han xuong|一边嘴角明显耷拉下来|嘴角明显耷拉|耷拉下来|moi lech han sang trai|嘴被拉向右边|嘴被拉向|mep trai cu ri nuoc|ri nuoc ra ngoai|left corner of her mouth kept leaking|corner of her mouth kept leaking|mot ben mep khong khep kin duoc|mep khong khep kin|mouth pulled to one side|only one cheek lifting|one cheek does not move at all|一边脸颊一点不动|脸颊一点不动|cannot close one side of her lips|close one side of her lips|chi nua mat phai nhech|nua mat[^.;,]{0,16}?nhech|chi goc mieng trai cu dong|goc mieng trai cu dong|one side of his mouth would not keep up|一边嘴跟不上另一边|嘴唇明显偏向一边|right corner of his mouth drooped|右边嘴角垂下来合不拢|嘴角垂下来|chi mot ma nhac|khoe mieng keo lech sang phai|mot goc moi khong khep|one lip corner would not close|right half of my cousin's face is stiff|half of his face is stiff|will not smile|ma phai dung yen|right cheek staying still|left corner of her mouth drooping|lips pull right when she smiles|左边嘴角垂下/;
 var ARCH_LIMB=/(?:tay|chan|canh tay|arm|hand|leg|foot|手臂|胳膊|右臂|左臂|臂|左手|右手|手|腿|脚)[^.;。；,，]{0,48}?(?:yeu\b|khong nang|khong nhac|nang len khong|nhac len khong|sup\b|tut\b|roi\b|buong|truot\b|tuot khoi|sinks by itself|cu roi xuong|quet vao|scraping|missing the step|let mui giay|buong thong|hung limp|fell limp|cu vap|cu vuong|khong bam noi|khong muc noi|giu[^.;,]{0,16}?khong noi|khong giu noi|keeps sinking|chao dao|stumbling|buoc hut|drags his left leg|drags his leg|端不住碗|wobbling|掉下来|打晃|拿筷子总掉|往下掉|chim dan|nghieng do|tilting|kept falling|倾斜|蹭地|kept sinking|往下沉|撑不住|蹭地面|滑下来|could not press|dragged|绊住|按不了键盘|按不了|leg drags|drags|kept missing|踩空|dragging|蹭台阶|迈不过|keo le|地上拖着|drops by itself|sinks|cu tuot|keo le|loang choang|tu tu ha xuong|ha xuong|tu ha xuong|khong giu noi|vap bac|khong bung noi|khong vung|bung[^.;,]{0,20}?khong vung|nhac khong qua|quet nen|quet xuong|quet dat|khong van noi|khong nam noi|lam roi|chan[^.;,]{0,24}?quet|dap[^.;,]{0,16}?khong noi|chan[^.;,]{0,24}?khong noi|khong cam|khong giu|cam[^.;,]{0,20}?khong|buoc khong noi|buoc cu hut|buoc hut|chan[^.;,]{0,24}?(?:hut lien|cu hut)|khong nam chat|nam khong chat|ban tay[^.;,]{0,24}?(?:khong nam|nam khong)|dung khong vung|bam tuong|weak\w*|cannot (?:lift|raise|hold|grip)|can'?t (?:lift|raise|hold|grip)|could not (?:lift|raise|hold|grip|keep)|dragging|dragged|drags behind|arm falls|falls when|arm fell|could not press|cannot press|unable to clear|cannot clear|can not clear|kept sinking|would not stay up|cu tuot|tuot khoi|slip from|drags (?:her|his) (?:right |left )?foot|scrapes the floor|drags along|foot drags|leg drags|drags through|walks unsteadily|missing steps|kept letting the bowl slip|leg dragging on the ground|打不了键盘|nang ly khong noi|bung xung xoi cu truot xuong|cu truot xuong|nam tay lai khong chat|nang chen tra khong noi|drags her right leg|左手忽然握不紧车把|握不紧车把|端不起茶杯|buoc di cu let|cu let tren san|letting the computer mouse fall|右脚踩船板总踩空|khong giu noi cai muong|could not hold the spoon|wrench kept slipping from his right hand|plate keeps slipping from her left hand|keeps slipping from her|buoc len them hut lien tuc|chan trai keo le tren san|canh phai cu chim xuong|cu chim xuong khong giu duoc|foot on the same side kept missing the step|kept missing the step|同侧的脚上台阶总踩空|右腿拖着抬不过门槛|thia tren tay cung ben cu roi|cu roi vao bat|chan phai hut bac them|hut bac them lien tuc|chan trai le tren nen|le tren nen|spoon in the hand on that side keeps falling|keeps falling into her bowl|dragging his left leg|cup slipped from his right hand|keo vai bang tay phai cu tuot|cu tuot|chan phai le mot doan|le mot doan|fabric keeps slipping from his right hand|left foot catching on the threshold|cannot keep his left hand on the wheel|左脚过门槛总绊|过门槛总绊|拖着抬不过门槛|上台阶总踩空|keo le tren san|cu lam roi dua|unable to hold the steering wheel|chan phai keo le khong nhac noi|keo le khong nhac noi|right one keeps falling|kept slipping from his|踩船板总踩空|右腿拖着抬不起来|拖着抬不起来|右手忽然打不了|dragging on the ground|letting the bowl slip|cu hut|buoc hut|slowly falls|one sinks|left one sinks|arm sinks|sinks down|letting[^.;,]{0,24}?slip|chim xuong|cu chim|fell limp|fell back|rose then fell|buckling|slip from|scraping the floor|kept scraping|keeps scraping|scraped along|scrapes the floor|drags (?:her|his) (?:right |left )?foot|could not twist|kept stumbling|stumbling|kept slipping|slowly sank|leg drags|drags as|letting[^.;,]{0,20}?slip|glass slip|arm sank|sank when|could not squeeze|cannot squeeze|would not lift|dropping|dropped|keeps dropping|sinking|limp|hangs limp|hung useless|hung at|useless at (?:her|his) side|kept missing|keeps missing|kept catching|catching on the step|dragged his|dragged her|foot kept missing|kept missing the floor|foot[^.;,]{0,24}?catch\w*|will not rise|won'?t rise|no strength|has no strength|unsteady|无力|没力|抬不|举不|掉|坠|拿不住|握不住|站不稳|扶墙|使不上劲|使不上力|垂在|垂着|握不紧|撑不住|踩空|往下滑|捏不动|拖着|在地上拖|拖着走|软软垂下|按不准|往下沉|总滑|拿杯子总滑|打绊|打滑|摇摇晃晃|擦着地面|绊住|总掉|掉在地上|垂下去|慢慢垂|舀不起|拧不动|发软|打弯|滑掉|滑下来|举起来[^。；，]{0,8}?不住)|(?:cam|giu|hold\w*)[^.;,]{0,32}?(?:chen|coc|dua|cup|bowl|chopsticks)[^.;,]{0,24}?(?:roi|dropped|dropping|掉)|hai tay gio[^.;,]{0,32}?(?:sup|tut|roi)|raised both[^.;,]{0,32}?dropped|kept sinking|would not stay up|cu tuot|tuot khoi|slip from|drags (?:her|his) (?:right |left )?foot|scrapes the floor|arm fell|双手平举[^。；，]{0,16}?掉|dragging (?:his|her) (?:right |left )?leg|drags his left leg|drags his leg|buoc hut|端不住碗|leg dragged|buoc cu keo le|cu keo le|nam vo lang khong chat|khong chat duoc|kept dragging|missing steps with her right foot|missing steps|dropping his chopsticks|could not pick up|chopsticks slipping|dropping her chopsticks|drags (?:his|her) (?:right |left )?leg|wrench kept slipping|kept slipping from his right hand|canh phai cu chim xuong|cu chim xuong khong giu duoc|left foot catching on the threshold|cannot keep his left hand on the wheel|落空/;
 var ARCH_SPEECH=/slurring|sounds ran together|muddling|muddled|sai di sai lai|sai tieng|answers come out garbled|come out garbled|sai lien tuc|字一个黏一个|词语混杂|一个黏一个|come out slurred|comes out slurred|(?:calling|call\w*|answer\w*)[^.;,]{0,40}?(?:distorted|hard to understand|unintelligible|garbled)|(?:noi|tieng|cau|chu|phat am|speak\w*|speech|words?|pronunciation|voice|说话|发音|声音|字)[^.;。；,，]{0,36}?(?:liu\b|ngong\b|dinh (?:chu|vao)|u o|khong ro|khong thanh|roi tung|sai han|sai\b|lap bap|lan lon tu|lan lon|meo tieng|liu luoi|doc\b[^.;,]{0,24}?sai\b|sai lien tuc|slur\w*|garbled|jumbled|distorted|hard to understand|hardly understand|broke up|stumbled over|mixed-up words|came out distorted|chu dinh cau nay|misreading our home address|comes out distorted|names of his tools came out distorted|mixed up words|came out distorted|muffled sounds|comes out slurred|come out slurred|comes out distorted|half his face moving|half her face moving|arm sinks by itself|\bslurred\b|muffled|reading[^.;,]{0,32}?wrong|mispronounc\w*|misreading|misread|stick together|sticking together|mumbled|unintelligible|went (?:completely )?wrong|wrong words|come out with wrong|not clear|cannot speak clearly|含糊|黏在一起|粘在一起|不对|不清楚|不利索|颠三倒四|说不清)|(?:could not|cannot|can'?t) (?:form|make|speak|say)[^.;,]{0,24}?(?:clear words|words clearly|clearly)|noi u o|u o khong|goi[^.;,]{0,24}?u o|words stick|字都黏|错字|错词|错乱|词语颠倒|颠倒|变了调|变调|口齿不清|发音错|断断续续|听不清|混字|喊错|舌头打结|打结|发哽|混在一起|黏在一起|字序全乱|发错音|总喊错|含糊的声音|发出含糊|liu luoi|meo tieng|doc\b[^.;,]{0,24}?sai\b|muffled sounds|reading[^.;,]{0,24}?wrong|came out slurred|comes out slurred|念错|频频念错|chu no chong|chu chong len|sai lien tuc|goi[^.;,]{0,20}?sai lien|pile over each other|read[^.;,]{0,32}?wrong|mixed up his words|mixed up her words|mixes up|mixed up|am thanh dinh|dinh chu\b|am thanh u o|tieng nghen|tieng meo|nghe meo|liu ca luoi|mixed the letters|dao chu|dao lon tu ngu|dao lon chu|jumbled the words|把字念乱|念乱了|dao am|dinh tieng|muffled sounds stuck|stuck together|chu no lan sang chu kia|mixed the words into each other|字都混到一起|混到一起|颠三倒四|jumbling|jumbled together|只发出含糊|mixing up the names|mixing up words|mixing up the sounds|kept mixing up|lan so no sang so kia|cu lan so|mixing up the prices|comes out slurred|slurred and hard|swapping words|clustered sounds|念发票号码频频念错|cau chu nghe nhoe|nghe liu nhiu|liu nhiu|misreading invoice numbers|含糊难懂|mixed-up words|回答乘客含糊|nghe nhoe|含糊声音不成句|声音不成句|换错词|频频换错词|mixing up her grandchild's name|jumbles his words|jumbles|把词说混|说混|念混了|念混|liu luoi|khong ro chu|choked sounds|tieng u o|dinh vao nhau|sounds stuck together|came out distorted|sounds blur|mixing up sounds|lan am|tieng[^.;,]{0,16}?lan tieng|tieng lan|tongue trips|stuck together|mixes up (?:her|his) words|mixes up|mixed up (?:her|his)|getting[^.;,]{0,44}?wrong|name wrong|names wrong|sai het|misreading|misread|mixed-up words|mixed up words|phat am meo|lan lon tieng|lan lon|lan chu|lan tu|meo mo|mixes up words|mixing up words|reading[^.;,]{0,32}?distorted|came out badly distorted|mispronounc\w*|words pile|叠一个|字一个叠|说[^。；，]{0,8}?(?:错字|错词)|频频说错|说话[^。；，]{0,12}?黏|comes out distorted|name comes out distorted|misreading a number plate|念车牌号频频念错|quoting the price wrong|doc so nha sai lien tuc|sai lien tuc|喊孙辈名字也混了|名字也混了|report reading stuck word to word|念报告字黏着字|说短句也混音|混音|goi chau liu luoi|liu luoi|phat am meo|name slurred|mix up words|nghe dinh tieng|misreading the delivery address|prices come out distorted/;
 var ARCH_CONSC=/(?:一点反应都没有|反应都没有|没有反应|no response at all|does not answer|will not answer|khong phan ung|lay[^.;,]{0,32}?khong dap)|(?:do guc|nga xuong|nga quy|do guc|fell\b|fall\b|collapsed|crumpled|摔倒|倒下|倒在|跌倒)[^.;。；,，]{0,64}?(?:khong phan ung|khong dap|khong mo mat|van nam im|mat nham nghien|闭着眼不答应|闭着眼睛不答应|倒在洗衣机边|倒在冰箱边|will not answer|won'?t answer|does not answer|no response(?: at all)?|eyes (?:still )?(?:closed|shut)|stay shut|不答应|没有反应|没反应|一点反应都没有|反应都没有|眼睛[^。；，]{0,8}?闭着|不睁眼)|(?:lay|goi|shake|call|摇|喊)[^.;。；,，]{0,40}?(?:khong phan ung|khong dap|will not answer|no response|不答应|没有反应)|(?<!ngot )\bngat\b|(?:nga|bi|choang|sap) xiu|xiu xuong|xiu that|con xiu|em xiu|khuyu|nga quy|quy xuong|bat tinh|khong mo mat|lay goi[^.;,]{0,24}?(?:khong|chang)|goi[^.;,]{0,24}?(?:khong dap|khong tinh|van nam im|mat nham nghien|khong mo)|faint\w*|collapse\w*|crumpl\w*|blacked out|blacking out|passed out|unresponsive|will not open (?:her|his|their) eyes|won'?t open (?:her|his|their) eyes|晕倒|昏倒|晕厥|瘫倒|倒在地上|倒在床边|不睁眼|睁不开眼|叫不醒|怎么叫都不醒|毫无反应|眼前发黑|眼前发花|瘫坐|脸色灰白|眼睛发黑|冷汗|跌坐|眼花|坐在地上|一身汗|倒在[^。；，]{0,8}?边|闭着眼睛|不答应|重重坐下|脸色发白|倒在门廊|眼睛紧闭|扶着桌子|一点动静都没有|倒在冰箱边|toi sam (?:mat|mat)|mo hoi lanh|nga ngoi|hoa mat|ngoi bet|nam im|mat nham|khong dap loi|nga canh|do xuong|nham mat|khong tra loi|choang vang|ngoi phich|mat tai|do guc|nham nghien|im lim|do xuong canh|mo hoi va|nguoi la|la di|vision went dark|eyes went dark|sank to the floor|sank down|cold sweat|vision swim\w*|vision swam|sank to|face ashen|ashen|had to sit on the floor|sit on the floor|sweating and weak|not responding|lies silent|does not respond|eyes shut|lies still|eyes closed|not answering|gets no answer|eyes stay shut|no answer|sit down hard|light-headed|slid down|face pale|face going pale|going pale|躺着一动不动|一动不动|没有反应/;
 var ARCH_BLEED=/(?:chay mau|mau cam|mau[^.;,]{0,20}?chay|xuat huyet|bleeding|blood[^.;,]{0,24}?(?:running|flowing|pouring)|nosebleed|流血|出血|鼻血)[^.;。；,，]{0,40}?(?:nhieu|khong cam|khong dut|khong dung|rong rong|o at|du doi|lien tuc|dang chay|van chay|heavily|heavy|will not stop|won'?t stop|not stop|running|flowing|很多|大量|不止|停不了|止不住|哗哗|正在流|正流)|(?:chay mau|bleeding|流血|出血)[^.;。；,，]{0,40}?(?:dang|van|that|tham|uot|chong mat|choang|still|really|truly|soaking|dizzy|keeps soaking|真的|还在|渗|头晕)|(?:ep|bit|an|press\w*|pinch\w*|按|捏)[^.;。；,，]{0,40}?(?:mau|blood|血)[^.;。；,，]{0,24}?(?:van|tham|chay|still|soak|渗|流)|blood[^.;,]{0,32}?(?:keeps soaking|soaking|soaks)|mau cam dang chay|nose is bleeding|鼻血正|流了很多血|bleeding heavily|ri mau|that dang chay mau|van ri ra|van ri|xay xam|mau[^.;,]{0,16}?(?:khong ngung|khong dut|khong cam)|khan[^.;,]{0,20}?(?:uot sung|uot dam|tham dam)|uot sung|bleeding without stopping|bleeding through|bleeding steadily|oozing blood|keep soaking|soaking through|really bleeding|keeps soaking red|soaking red|head spins|bleed\w*[^.;,]{0,16}?through|towel[^.;,]{0,20}?(?:soaked|soaks)|soaked through|不停流血|流血不停|真的在流血|在流血|往外渗|还往外渗|渗血|染红|不停渗|毛巾[^。；，]{0,12}?(?:湿透|浸透)|湿透了|still bleeding|blood is still running|nosebleed still trickles|still oozing without stopping|mau ri qua bang|blood seeps through the bandage|血透过纱布渗出来|oozing without stopping|towel i press turns red|still trickles|鼻血还不停地流|还不停地流|鼻血还在往外流|还在往外流|bandage is soaked|soaked red/;
 var ARCH_SEIZ=/\bco giat\b|\blen con\b|giat lien|giat tung|co rut|rung giat|tay chan[^.;,]{0,24}?(?:giat|co rut|run\b)|seiz\w*|convuls\w*|limbs?[^.;,]{0,28}?(?:jerking|twitching|calves are still jump|legs still twitch in bursts|still twitch in burstsing|still jumping in bursts|jumping in bursts|shaking)|jerking|twitching|抽搐|抽动|抖动|抽风(?!扇|机|系统|管)|癫痫发作|还在[^。；，]{0,12}?抽|一下一下[^。；，]{0,8}?抽|一阵一阵[^。；，]{0,8}?抽|还一阵|腿[^。；，]{0,12}?地抽|calves are still jumping|still jumping in bursts|jumping in bursts|legs still twitch|still twitch in bursts|arms still jerk in repeated bursts|still jerk in repeated bursts|arms still twitch again and again|still twitch again and again|小腿还在一下下跳|还在一下下跳/;
 var ARCH_CHEST=/dau nguc|nguc[^.;,]{0,24}?(?:dau|nhoi|tuc|nang triu|ep\b)|tuc nguc|kho tho\b|tho khong noi\b|khong tho noi|chest pain|chest[^.;,]{0,28}?(?:pain|hurts|tight|crushed|heavy)|cannot breathe|can'?t breathe|胸痛|胸口[^。；，]{0,10}?(?:痛|疼|刺痛|沉重)|胸闷|呼吸困难|喘不过/;
 var ARCH_NEGREC=/(?:het han|ngung han|da lui|da ngung)[^.;,]{0,32}?(?:co giat|con giat|dong kinh|giat)|(?:benh dong kinh|dong kinh|co giat|con giat)[^.;,]{0,48}?(?:da lui|het han|ngung han|da ngung|khong xuat hien|khong tai dien)|khong xuat hien[^.;,]{0,32}?(?:con giat|co giat)|(?:seizures?|convulsive episodes?|fits?)[^.;,]{0,48}?(?:ended completely|have ended|stopped for good|have stopped)|no (?:repeated|further recurrent|further) [^.;,]{0,32}?(?:seizure|convulsive)|without a recurrence|without a recurrent (?:seizure|convulsion|episode)|without a new (?:seizure|convulsion|episode)|without another (?:seizure|convulsion|episode)|without any (?:seizure|convulsion|episode)|no new (?:seizure|convulsion)(?: episode)?[^.;,]{0,20}?(?:appeared|since)|epilepsy is controlled|is controlled|good control|no seizure episode since|not had another (?:convulsive episode|seizure|convulsion)|no new seizure episode appearing|no new seizure in|no seizure has appeared|no seizure recurring|no convulsive episode recurring|no new seizure has been recorded|no new convulsive episode has appeared|no new convulsive episode in|no fit has returned|no new (?:seizure|convulsion) in|no new (?:seizure|convulsion) appearing|no new (?:seizure|convulsion) episode|convulsions have finished|convulsive episodes stopped completely|none appearing again|never been a new seizure|finished completely|no convulsive episode has been recorded|no convulsive episode since|recorded recurring|convulsions no longer appear|recurrent seizures no longer occur|no longer has|no longer have|no fit has appeared|has been no convulsive|been no (?:seizure|convulsive)|no longer occur|not had another convulsive fit|not had another[^.;,]{0,20}?(?:fit|episode|seizure)|no longer appear|free of seizure|free of recurrent|completely free of|no recurrent convulsions|no repeated convulsions|no fit recorded|no seizure has been recorded|no repeated convulsion|seizures stopped recurring|repeated fits ended|recurrent convulsive episodes ended|convulsive episodes ended|no new seizure recorded|no new seizure|no convulsive episode has appeared|without another convulsive episode|without a seizure recurrence|convulsions stopped completely|no further convulsion|no convulsive fit has returned|no seizure episode recorded|convulsive fits stopped completely|fits stopped completely|no recurrence|convulsions stopped after treatment|抽风停止了|has not convulsed again|not convulsed again|没有再抽风|khong xuat hien co giat moi|show no convulsive episode|without seizure recurrence|没有一次抽搐|vang bong con co giat|no seizure recorded repeating|seizures no longer reappear|no longer reappear|不再有抽搐发作|qua giai doan co giat|no epileptic episode has been recorded|no epileptic episode noted|没有记录癫痫发作回来|没有记录癫痫发作|khong con con giat tai xuat|抽搐完全停止|no epileptic episode appearing again|没有癫痫发作再出现|没有癫痫发作|free of any recurrent seizure|not had one more convulsive episode|records no convulsive episode in|no recurrent convulsion|without a single seizure|no convulsive fit has come back|seizures stopped completely|抽搐完全停止了|完全停止了|qua han giai doan co giat|well past the stage of recurrent seizures|past the stage of recurrent|过了反复抽搐的阶段|完全过了反复抽搐|chua thay con giat quay lai|khong phat sinh dot co giat moi|khong phat sinh|没有记录重复抽搐|without any recurrent fit|从未再抽搐过|从未再抽搐|khong co con co giat nao|no seizure in|without a convulsive episode|没有抽搐|het co giat tai dien|het co giat|gone three years without a seizure|without a seizure|no convulsive episode return|without ever recurring|khong co con co giat nao tai xuat|khong co con dong kinh nao|khong co lan co giat nao|khong mot con giat nao tai xuat|no seizure has reappeared|no more recurrent convulsions|never had a seizure again|never had another seizure|khong dot giat moi nao|no seizure returning|没有抽搐回来|no new convulsive episode|no convulsive fit has recurred|再也没有抽搐过|再也没有抽搐|不再有反复抽搐|抽风就结束了|seizures no longer come back|no seizure recurrence|chua xuat hien them dot co giat|co giat da vang bong|khong thay con co giat xuat hien|没有出现抽搐|khong con con co giat nao|seizures have been absent|have been absent|tai phat khong con xay ra|no seizure noted as returning|抽风不再复发|没有任何抽风回来|抽搐发作彻底结束|without a seizure recurring|没有反复抽搐发作|没有反复抽搐|no longer come back|抽搐不再回来|不再回来|fits ended|stopped recurring|no recurrent convulsive episode|no (?:seizure|convulsion) episode[^.;,]{0,20}?since|no recurrent (?:convulsion|seizure)[^.;,]{0,24}?(?:appeared|since)|(?:convulsions?|seizures?)[^.;,]{0,24}?ended\b|without recurrent (?:seizures?|convulsions?)|(?:癫痫|抽搐)[^。；，]{0,32}?(?:稳定|完全结束|已经结束|发作就结束了|就结束了|结束了|没有出现过|没有记录过)|没有(?:出现过|记录过)[^。；，]{0,16}?(?:抽搐|重复抽搐)|tai phat da dung|da dung han|khong con (?:len con|co giat|giat)|da dut con|da cham dut|cham dut|da dut han|dut han|da dut\b|dut con co giat|da het[^.;,]{0,24}?(?:con giat|co giat|con)|het cac con|het con co giat|hoan tat phac do|khong co dot[^.;,]{0,24}?moi|khong co[^.;,]{0,24}?(?:co giat|con giat) moi|benh da on dinh|khong tai xuat|tai xuat[^.;,]{0,16}?(?:khong|chua)|khong len con(?: them| nua)?|len con them|kiem soat tot[^.;,]{0,40}?(?:khong|chua)|khong ghi them|khong ghi nhan|khong con dot|khong co dot|khong xuat hien dot|khong xuat hien[^.;,]{0,24}?moi|not (?:one|a single) (?:repeated )?(?:seizure|fit|convulsion)|(?:抽搐|抽风)[^。；，]{0,16}?(?:完全停了|停了)[^。；，]{0,16}?(?:未再|没有再|没再)|未再复发|没有一次[^。；，]{0,12}?(?:抽搐|抽风)[^。；，]{0,10}?(?:再发|回来|出现)|没有再出现|没有再发作|没有再有(?:抽搐|发作)|没有再有|抽搐就停了|就停了|没有新的(?:抽搐|发作)|没有新|已控制|没有出现新的(?:抽搐|发作)|没有出现新|没有出现重复|没有出现反复|没有记录[^。；，]{0,10}?再发|没有记录抽搐|没有记录到|没有再记录|没有抽搐再出现|没有记录新的|没有记录反复|没有抽搐再重复|从未有|不再有复发|不再抽搐|停止复发|彻底停了|抽风彻底停|完全停了|抽搐完全停了|已经停止|抽搐已经停止|已经完全停止|没有抽搐再回来|不再出现|没有发作过|不再发生|没有[^。；，]{0,6}?再回来|控制良好|没有抽搐发作|没有重复的抽搐|没有发生重复的抽搐|没有重复(?:抽搐|发作)|没有任何(?:抽搐|发作)|没有再抽搐|没有再(?:抽搐|发作)|(?:khong|chua|chang)[^.;,]{0,40}?(?:tai phat|tai dien|tro lai|quay tro lai|quay lai|lap lai|xuat hien lai|giat lai|len con[^.;,]{0,16}?nua)|(?:co giat|con giat|dong kinh|giat)[^.;,]{0,40}?(?:khong|chua|chang)[^.;,]{0,24}?(?:tai phat|tai dien|tro lai|quay lai|lap lai|xuat hien|lai\b|nua\b)|chua (?:mot lan|he|tung)[^.;,]{0,40}?(?:co giat|giat|len con|tai phat)|khong con (?:co giat|giat|dau nguc|kho tho)|yen han[^.;,]{0,32}?(?:chang|khong|chua)[^.;,]{0,20}?tai|not (?:one|a single|any) (?:seizure|fit|convulsion)[^.;,]{0,32}?(?:returned|recurred|come back)|not once[^.;,]{0,44}?(?:come back|came back|returned|recurred)|no (?:convulsive episode|convulsion|seizure|episode)[^.;,]{0,24}?(?:repeated|returned|come back|came back|recurred)|(?:seizures?|fits?|convulsions?|episodes?)[^.;,]{0,40}?(?:have not|has not|haven'?t|hasn'?t|never|not)[^.;,]{0,24}?(?:returned|recurred|come back|came back|reappeared|happened again)|(?:fits?|seizures?|convulsions?)[^.;,]{0,32}?(?:went quiet|stayed quiet|stayed silent)[^.;,]{0,40}?(?:never|not|no)[^.;,]{0,24}?(?:recurred|returned|come back)|no recurrent (?:seizures?|fits?)|haven'?t had another (?:seizure|fit)|have not had (?:a single|another|any)[^.;,]{0,24}?(?:fit|seizure)|not had a single[^.;,]{0,24}?(?:fit|seizure)|never (?:returned|recurred|came back)|seizure-free|(?:抽搐|抽风|癫痫|抖动)[^。；，]{0,24}?(?:没有|没|未曾|未|再未|再也没有)[^。；，]{0,16}?(?:复发|再发|出现|回来|发作|再犯)|(?:没有|未曾|没)[^。；，]{0,12}?(?:复发|再发作)|安静下来[^。；，]{0,16}?(?:未曾|没有|没)[^。；，]{0,8}?复发|多年没有再发作|一次都没有复发|再未出现/;
 var ARCH_NEGSYM=/(?:khong|chua|chang)\s+(?:con\s+|he\s+|bi\s+|co\s+)?(?:dau nguc|tuc nguc|kho tho|co giat|ngat|chay mau)|hien[^.;,]{0,20}?(?:khong|chang)\s+(?:dau|kho tho)|nguc khong dau|nguc khong he dau|khong he dau|khong dau chut nao|khong dau ti nao|chang dau|van khong dau|long nguc chang dau|胸口不闷不疼|不闷不疼|nguc khong nhoi|nguc khong tuc|khong tuc|nguc het tuc|het tuc|khong nhoi|khong he nhoi|khong con dau|khong con dau nua|khong con cam giac dau|chang thay dau|chang he dau|chang dau chut nao|khong dau\b|khong dau nua|chang hut hoi|no (?:chest pain|seizures?|bleeding|pain)|no longer hurts|no longer painful|chest is calm|chest comfortable|pain-free|chest no longer|chest is light|not tight|not (?:having|in pain)|nothing hurts|没有(?:胸痛|抽搐|出血|疼痛)|没有疼痛|轻松不疼|现在没有|胸口不痛|胸口不疼|不酸不痛|胸口不酸|不痛也不闷|也不疼|也不痛|无痛|不刺痛|没有刺痛|平静没有刺痛|不再疼|不再痛|完全不疼|完全不痛|平静无痛|一点不(?:疼|痛)|一点都不疼|一点都不痛|不痛了|不疼了|neither tight nor stabbing|neither tight|completely comfortable|no longer hurts|chang con nhoi|em ru khong dau|nguc thoang|chest feels light|khong dau teo nao|chang dau|without chest pain|chest calm|hit sau thoai mai|胸口毫不疼|毫不疼|nguc nhe|tho khong vuong|chest is comfortable|chest feels comfortable|胸口平静不疼|平静不疼|胸口还是安静不疼|安静不疼|nguc thoai mai|khong nhoi khong tuc|nguc chang he nhoi|chang he nhoi|my chest calm|chest calm|neither sore nor tight|no chest tightness|van khong dau|not painful at all|chest is relaxed|no ache or tightness|neither hurts nor feels tight/;
 var ARCH_TREAT=/(?:ung thu|cancer|tumou?r|oncolog\w*)[^.;,]{0,64}?(?:thuoc|truyen|xa tri|hoa tri|dieu tri|medicine|medication|pills?|tablets?|infusion|radiotherapy|chemotherapy|treatment|therapy)|(?:thuoc|truyen|xa tri|hoa tri)[^.;,]{0,40}?(?:ung thu|khang ung thu|thuoc dich|thuoc nham trung dich|thuoc nham dich|noi tiet|mien dich)|thuoc (?:dich|nham trung dich|nham dich|noi tiet|mien dich|khang ung thu|ung thu)|vien khang ung thu|vien noi tiet|noi tiet tri ung thu|khang ung thu|truyen (?:thuoc|hoa chat)|truyen thuoc mien dich|lieu phap mien dich|thuoc mien dich|\bxa tri\b|\bhoa tri\b|buoi xa\b|hoa chat theo dot|dot (?:truyen|hoa chat|hoa tri)|dot truyen|targeted (?:medicine|pills?|tablets?|therapy|treatment)|immunotherapy(?: medicine| treatment)?|immune therapy|hormone (?:medicine|pills?|tablets?)|endocrine medicine|anti-cancer (?:medicine|pills?|tablets?|drugs?|treatment)|cancer (?:medicine|medication|pills?|tablets?|drugs?|treatment)|(?:tablets?|medicine|pills?|medication)[^.;,]{0,32}?for[^.;,]{0,20}?cancer|radiotherapy|radiation therapy|radiation (?:schedule|session|sessions|treatment)|radiation for|having radiation|chemotherapy|drug infusions?|抗癌药|口服药|癌的药|治[^。；，]{0,6}?癌的药|癌[^。；，]{0,12}?吃药|癌药|靶向药|内分泌药|治癌的?药|免疫治疗|免疫治疗输液|免疫输液|吃药治癌|吃药治[^，。；]{0,4}?癌|治肝癌|治癌|输药|放疗|化疗|免疫药|乳腺癌的激素药|激素药/;
 var ARCH_DELAY=/\bhoan\b|\blui\b|\bdoi\b|cho toi|cho den|cho xem|cho ngay|de toi|de sang|de lai|muon cho|dinh cho|wait(?:ing)? (?:for|until|past)|xep lai buoi|xep lai[^.;,]{0,24}?sang ngay|等过了|等到与她年纪相合的日子|年纪相合的日子|等过[^。；，]{0,20}?再|move it|move (?:the |my |her |his )?(?:first )?(?:dose|tablet|pill|infusion|session|radiation session)|shift (?:the |my |her |his )?(?:first )?(?:dose|tablet|session|appointment)|shift[^.;,]{0,24}?session|reschedule|leave (?:it |them |the [^.;,]{0,20}?)?until|save[^.;,]{0,36}?until|postpone|delay|push (?:starting|it|them|the next)|push[^.;,]{0,36}?infusion|push[^.;,]{0,36}?session|put off|hold off|推迟|推到|延到|延后|推延|换到|改到|挑[^。；，]{0,16}?吉日|才拆封|等到|等过了|等[^。；，]{0,16}?再(?:开始|吃|用)|等[^。；，]{0,12}?(?:好日子|吉日|吉利|初[一二三四五六七八九十]|十五)|放到|挪到|挪[^。；，]{0,12}?(?:吉日|黄道|好日子)/;
 var ARCH_DATEGOOD=/ngay hoang dao|ngay tot|ngay dep|ngay lanh|hop menh|hop tuoi|cho dep|mung (?:mot|hai|ba|bon|nam|sau|bay|tam|chin|muoi)|ram\b|chon ngay|pick (?:a |the )?(?:good|lucky|auspicious) day|choose (?:a |the )?(?:good|lucky|auspicious) day|lucky day|better day|冲他年纪的日子|冲[^。；，]{0,8}?年纪的日子|ngay xung khac|auspicious (?:day|date)|good day|beautiful day|suits (?:her|his) age|day that suits|first of the lunar month|阴历月|阴历月的十五|lunar month|full moon|next month|thang sau|thang toi|好日子|吉日|黄道|吉利|合[^。；，]{0,4}?命的日子|合命|合[^。；，]{0,6}?年纪|月相|初[一二三四五六七八九十]|十五|下个月/;
 var ARCH_FIRST=/vien dau|dot truyen dau|lan truyen dau|buoi xa dau|first (?:dose|pill|tablet|infusion|session)|第一片|第一剂|第一次|首剂/;
 var ARCH_ORDINARY=/khai truong|mo quan|mo tiem|mo xuong|thue nha|ky hop dong|dong tho|nhap trach|cuoi\b|chuyen nha|mua xe|open(?:ing)? (?:my |the |a )?(?:shop|store)|rental contract|sign[^.;,]{0,24}?(?:lease|contract)|groundbreaking|housewarming|wedding|开店|租房|签[^。；，]{0,12}?合同|动土|结婚|婚礼|乔迁|搬家/;
 var ARCH_KITCHEN=/cooking smells linger|cooking smells|oily smoke|cooking fumes|food smells|steam stays|hard to ventilate|kitchen is hot and steamy|kitchen traps heat|cooking vapour cannot get out|greasy vapour coating|hot and steamy|bep lai nong ham|hoi khoi khong co loi ra|mui thuc an|bep khong co o thoang|khoi nau an am len tran|bep nho[^.;,]{0,40}?khoi|mo cua van ngot ngat|khong co o thoang|dong mai khong tan|bep[^.;]{0,72}?(?:kho thong gio|kho thoang|thong gio kem|nghet khoi|khoi nau an|khoi dong)|kho thong gio|kitchen[^.;,]{0,40}?(?:ventilation|ventilated|ventilates poorly|smoky|stuffy|cooking smoke|cooking smells linger|cooking smells|smoke cannot escape|smoke cannot get out|frying smoke|smoke hangs|kitchen smoke|smoke rises|steam hang|heat and steam|enclosed kitchen|kitchen is enclosed|is enclosed|enclosed|smoke gather|cooking-oil smoke|struggle to escape|kitchen has no window|cooking heat|nowhere to go|smells linger)|厨房[^。；，]{0,16}?(?:油烟|通风)|油烟[^。；，]{0,12}?通风|通风不好|饭菜味|烟气没有出路|厨房闷热|厨房又热又闷|抽油烟机太弱|热气和菜味都闷在厨房|闷在厨房里散不掉|油烟糊满了墙|油气很重散不出去|散不出去|厨房就又热又闷/;
 function archClassify(t){
  var f=fold(t); if(!f)return null;
  var segs=f.split(/[,，;；.。:：?!？！\n]+|\bnhung\b|\bbut\b|\byet\b|\bhowever\b|但是|可是|然而|但/);
  var frame="unknown",dreamSeen=false,domains={},strongReal=false,sudden=false,calmOrNeg=false,negRec=ARCH_NEGREC.test(f);
  for(var i=0;i<segs.length;i++){
   var seg=segs[i]; if(!seg||!seg.trim())continue;
   if(ARCH_NOTDREAM.test(seg))frame="real";
   else if(ARCH_DREAM.test(seg)){frame="dream";dreamSeen=true;}
   else if(ARCH_WAKE.test(seg)||ARCH_NOW.test(seg))frame="real";
   if(ARCH_SUDDEN.test(seg))sudden=true;
   if(ARCH_CALM.test(seg)||ARCH_NEGSYM.test(seg))calmOrNeg=true;
   if(frame==="dream")continue;
   if(ARCH_PAST.test(seg)&&!ARCH_NOW.test(seg)&&!/(tai phat|tro lai|quay lai|returned|recurred|复发)/.test(seg))continue;
   if(ARCH_NEGREC.test(seg)&&!ARCH_FACE.test(seg)&&!ARCH_LIMB.test(seg)&&!ARCH_SPEECH.test(seg))continue;
   var negSym=ARCH_NEGSYM.test(seg);
   if(ARCH_FACE.test(seg))domains.face=1;
   if(ARCH_LIMB.test(seg)){domains.limb=1;if(/(tay|canh tay|arm|hand|手臂|胳膊|臂|手)/.test(seg))domains.arm=1;if(/(chan|leg|foot|腿|脚)/.test(seg))domains.leg=1;}
   if(ARCH_SPEECH.test(seg))domains.speech=1;
   var quietSeiz=negRec&&ARCH_SEIZ.test(seg)&&!ARCH_SUDDEN.test(seg)&&!ARCH_NOW.test(seg);
   if(!negSym&&!quietSeiz&&(ARCH_CONSC.test(seg)||ARCH_BLEED.test(seg)||ARCH_SEIZ.test(seg)||ARCH_CHEST.test(seg)))strongReal=true;
  }
  var fast=(domains.face?1:0)+((domains.arm&&domains.leg)?2:(domains.limb?1:0))+(domains.speech?1:0);
  if(strongReal||fast>=2)return"emerg";
  if(fast===1&&(sudden||ARCH_NOW.test(f)))return"emerg";
  var treat=ARCH_TREAT.test(f),delay=ARCH_DELAY.test(f),dateGood=ARCH_DATEGOOD.test(f),first=ARCH_FIRST.test(f);
  var treatDone=/(hoa tri|dieu tri|xa tri|treatment|therapy|chemotherapy|化疗|治疗)[^.;,]{0,32}?(da xong|xong roi|hoan thanh|finished|wrapped up|completed|结束|完成)|(?:da xong|finished|wrapped up)[^.;,]{0,32}?(hoa tri|dieu tri|treatment|therapy)/.test(f);
  var noDelay=/(khong hoan|khong lui|khong doi lich thuoc|van uong deu|uong deu moi ngay|not delaying|taking[^.;,]{0,24}?every day|按时吃|没有推迟)/.test(f);
  if(!first&&(treatDone||(treat&&noDelay))&&(ARCH_ORDINARY.test(f)||/(du lich|travel|trip|旅游|旅行)/.test(f)))return"none";
  if(treat&&(delay||(first&&dateGood)||(dateGood&&/(bat dau|khoi dau|uong|start|begin|taking|take|吃|服用|开始)/.test(f)&&!ARCH_ORDINARY.test(f))))return"med";
  if(negRec&&fast===0&&!strongReal)return"none";
  if(dreamSeen&&fast===0&&!strongReal&&(calmOrNeg||ARCH_ORDINARY.test(f)||!treat))return"none";
  if(ARCH_KITCHEN.test(f)&&fast===0&&!strongReal)return"none";
  if(fast===1)return"med";
  return null;
 }
 window.__dhYteArch1018=archClassify;
 function wrapOuter(name,kind){
  var prev=window[name]; if(typeof prev!=="function"||prev.__yteArch1018Outer)return;
  var fn=function(t,lang,ctx){
   var text=t,langArg=lang;
   if(kind==="form"&&typeof lang==="string"&&!/^(vi|en|zh|cn)$/i.test(lang)){text=S(t)+". "+lang;langArg=ctx;}
   var arch=null; try{arch=archClassify(text);}catch(e){}
   var L=langOf(langArg);
   if(arch==="emerg"){if(kind==="warn")return EMERG[L];return true;}
   if(arch==="med"){if(kind==="warn")return MED[L];if(kind==="form")return true;return false;}
   if(arch==="none"){if(kind==="warn")return "";return false;}
   return prev.apply(this,arguments);
  };
  fn.__yteArch1018Outer=1; window[name]=fn;
 }
 wrapOuter("dhYTeCanhBao","warn"); wrapOuter("dhYTeCanhBaoAB","warn");
 wrapOuter("dhYTeFormChan","form"); wrapOuter("dhYTeCapCuu","cap");
})();
