
/*ngayTranhHuyHua10362912: ngay khach yeu cau tranh bi loai cung khoi danh sach kha thi; loi ho tro da huy/rut khong con la khoan hua trong bo tinh cu*/
function dhHuaDaHuy1036(text,index){
 try{
  var t=String(text||"").toLowerCase(),idx=(typeof index==="number"&&index>=0)?index:0;
  var W=[
   /(?<![a-zà-ỹ])(hủy|huỷ|huy)\s*(lời hứa|cam kết|hỗ trợ|phụ|gánh|chia|trả|khoản hứa|khoản hỗ trợ)?/g,
   /(?<![a-zà-ỹ])(rút lại|rut lai|rút khỏi|rut khoi|rút lui|rut lui|đổi ý|doi y|nuốt lời|nuot loi|quay xe|lật kèo|lat keo|phủi tay|phui tay)/g,
   /(?<![a-zà-ỹ])(thôi không|thoi khong|không còn|khong con|ngừng|ngung|chấm dứt|cham dut|dừng|dung|từ chối|tu choi)\s*(tiếp tục\s*)?(hỗ trợ|ho tro|phụ|phu|gánh|ganh|chia|trả|tra|đóng|dong|giúp|giup|chi trả|chi tra)?(\s*nữa|\s*nua)?/g,
   /(?<![a-zà-ỹ])(không|khong)\s*(hỗ trợ|ho tro|phụ|phu|gánh|ganh|chia|trả|tra|đóng|dong)\s*(nữa|nua)/g,
   /(?<![a-zà-ỹ])(nói|noi|nhắn|nhan|báo|bao)\s*(là\s*)?(không|khong)\s*(làm|lam|hỗ trợ|ho tro|phụ|phu|gánh|ganh)\s*(được\s*)?(nữa|nua)/g,
   /\b(cancelled|canceled|cancels|cancel|withdrew|withdrawn|withdraws|withdraw|reneged|reneges|backed out|backs out|pulled out|pulls out|went back on|goes back on|changed (?:her|his|their) mind|changes (?:her|his|their) mind|called it quits|bailed|bails)\b/g,
   /\b(no longer|stopped|stops|stop|will not|won't|wont|refused to continue|refuses to continue|refused to|refuses to|done)\s+(supporting|supports|support|paying|pays|pay|sharing|shares|share|covering|covers|cover|helping|helps|help)\b/g,
   /(取消|撤回|收回|反悔|变卦|改口|食言|毁约|退出|不再|停止|拒绝继续|不分担了|不干了|不帮忙了)/g
  ];
  var reaffirm=/(hứa lại|cam kết lại|hứa tiếp|vẫn hứa|vẫn hỗ trợ|vẫn trả|vẫn chia|vẫn phụ|(nay|giờ|bây giờ)\s*(vẫn\s*)?(hứa|cam kết|trả|chia|hỗ trợ|phụ)|promised again|reaffirmed|still promises|still supports|still pays|still shares|now\s+(she\s+|he\s+|they\s+)?(promises|pays|supports|shares)|重新答应|再次承诺|仍然承诺|还是答应|现在答应|现在承诺|现在仍然|仍然每月还|仍然还|仍然支持|仍然分担)/g;
  var reaffirms=[],m;
  while((m=reaffirm.exec(t))!==null)reaffirms.push(m.index);
  for(var wi=0;wi<W.length;wi++){
   var re=W[wi];
   while((m=re.exec(t))!==null){
    var at=m.index,word=m[0],before=t.slice(Math.max(0,at-28),at),after=t.slice(at,at+70);
    if(/(chưa từng|chua tung|chưa bao giờ|chua bao gio|chưa hề|chua he|không bao giờ|khong bao gio|chẳng bao giờ|chưa|chua|không|khong|chẳng|chang|never|has not|have not|had not|did not|does not|do not|hasn't|haven't|didn't|doesn't|don't|not|no)\s*(từng\s*|hề\s*|bao giờ\s*)?$/.test(before)&&!/không còn|khong con/.test(word))continue;
    if(/(从未|从没|没有|未曾|不曾|还没|尚未|不会|不打算|不想)$/.test(before))continue;
    if(/^(hủy|huỷ|huy|cancelled|canceled|cancel|withdrew|withdrawn|withdraw|changed (?:her|his|their) mind|backed out|pulled out|取消|退出)/.test(word)&&/(chuyến|chuyen|vé|ve máy bay|lịch hẹn|lich hen|đơn hàng|don hang|hợp đồng|hop dong|ngang|trip|ticket|booking|appointment|order|contract|flight|cash|money|holiday|vacation|plan|meeting|class|course|membership|subscription|group chat|机票|行程|预约|订单|酒店|合同|旅行|计划|会议|课程|会员|群聊|群|迟到)/.test(t.slice(at+word.length,at+word.length+26))&&!/(lời hứa|cam kết|hỗ trợ|promise|support|承诺|支持|分担)/.test(t.slice(at+word.length,at+word.length+26)))continue;
    if(/^(不再|退出)$/.test(word)&&!/(支持|补贴|分担|承担|帮忙|还|分|安排|合作)/.test(t.slice(at+word.length,at+word.length+14)))continue;
    if(/^(dừng|dung|stop|stopped|停止)/.test(word)&&!/(hỗ trợ|ho tro|phụ|phu|gánh|ganh|chia|trả|tra|đóng|dong|support|pay|shar|cover|help|支持|补贴|分担|承担)/.test(after))continue;
    if(/^(từ chối|tu choi)/.test(word)&&!/(hỗ trợ|ho tro|phụ|phu|gánh|ganh|chia|trả|tra|tiếp tục|tiep tuc)/.test(after))continue;
    if(/^huy\s*$/.test(word)&&!/(lời hứa|loi hua|cam kết|cam ket|hỗ trợ|ho tro|khoản|khoan)/.test(t.slice(at+word.length,at+word.length+22))&&!/(đã|da|vừa|vua|rồi|roi|sẽ|se)\s*$/.test(before))continue;
    if(/^dung\s/.test(word)&&/nội\s*$/.test(before))continue;
    var nearBefore=(at<idx&&idx-at<=70),afterCand=(at>=idx);
    if(!nearBefore&&!afterCand)continue;
    if(reaffirms.some(function(r){return r>at;}))continue;
    return true;
   }
  }
  return false;
 }catch(e){return false;}
}
function dhNgayTranhClauses1036(text,explicit,chooseOnly1146){
 /*ngayChonTranh11462912: tach y tranh/chon - tranh 7/4 nhung chon 8/4 giu 8/4 vi/en/zh*/
 var t=String(text||"").toLowerCase().replace(/’/g,"'");
 t=t.replace(/\s*(?:nhưng|nhung|tuy nhiên|tuy nhien|but|however|但是|但|不过|可是)\s*/g,", ");
 t=t.replace(/(không cần phải tránh|không cần tránh|không phải tránh|không tránh|chẳng cần tránh|đừng tránh|khong can tranh|khong tranh|dung tranh|no need to avoid|do not need to avoid|don't need to avoid|not avoiding|don’t avoid|dont avoid|do not avoid|don't avoid|need not avoid|不用避开|无需避开|不要避开|不必避开|不需要避开|没必要避开|不忙|不太忙|没那么忙|不算忙|没有安排|不是很忙|不怎么忙|不是不行|没有别的安排|没别的安排|不是没有时间|不是没有空|不是不方便|并非不行|不是说不行|没说[^,;.。；，、：]*不行|没有其他安排|没其他安排|并非不方便)[^,;.。；，、：]*/g," ");
 t=t.replace(/(không bận|khong ban|not busy|没空的不是|不是没空)[^,;.。；，、：]*/g," ");
 var _avoid1146=/(tránh|tranh|đừng chọn|dung chon|không chọn|khong chon|không lấy|khong lay|không muốn chọn|khong muon chon|chẳng chọn|không nên chọn|không được chọn|chớ chọn|không nên|chớ|(?:không|đừng|chẳng)\s+(?:có\s+|bao giờ\s+|định\s+|hề\s+(?:muốn\s+)?|muốn\s+)?(?:chọn|lấy)|đừng lấy|(?:^|\s)ban(?=\s*(?:ngay\s*)?\d)|kiêng|kieng|né|ne ngày|bận|ban ngày|không rảnh|khong ranh|công tác|cong tac|không làm được|khong lam duoc|đi vắng|di vang|vắng mặt|thay vì|thay vi|không muốn|khong muon|avoid|do not choose|don't choose|do not pick|don't pick|not choose|not pick|never choose|never pick|not on|do not want|don't want|prefer not|rather not|never ever|do not ever|don't ever|not choosing|not picking|do not wish|exclude|busy|unavailable|away|traveling|travelling|on a trip|instead of|避开|避開|避免|排除|不要选|不要|不想|别选|不能选|不想选|不选|忌|没空|有事|出差|不在|没有时间|没有空|没时间|有安排|安排(?:已经|都|全|也|早就)?满了|不太行|不怎么行|不是很方便|抽不出空|腾不出空|没有太多时间|没什么时间|没多少时间|有其他安排|有其它安排|时间不够|没工夫|有别的安排|抽不出时间|腾不出时间|不太方便|不怎么方便|不方便|不行|(?:không|chẳng|chưa|chả)\s+(?:còn\s+)?(?:có\s+(?:đủ\s+)?)?thời gian|thiếu thời gian|hết thời gian|(?:không|chẳng|chưa)\s+(?:mấy\s+|được\s+)?tiện|khong co thoi gian|khong tien|have no time|no time|not convenient|not very convenient|not really convenient|isn't convenient|aren't convenient|isn't free|aren't free|inconvenient|(?:don't|do not|haven't got|have not got|hasn't got|didn't have)\s+(?:have\s+)?(?:free\s+|much\s+|any\s+)?time|short on time|no spare time|(?<!帮)忙|而不是)/g;
 var _choose1146=/(chọn|chon|ngoại trừ|ngoai tru|chốt|chot|ưu tiên|uu tien|muốn lấy|muon lay|muốn chọn|muon chon|lấy ngày|lay ngay|thích ngày|thich ngay|lấy(?=\s*(?:ngày\s*)?\d)|lay(?=\s*(?:ngay\s*)?\d)|choose|choosing|pick|picking|prefer|go with|go for|settle on|book|take|want|选择|選擇|选定|就选|就定|定在|想选|优先|想要|喜欢|偏要|订(?=\s*\d)|定(?=\s*\d+月)|ưng ngày|đặt ngày|định ngày|ưng(?=\s*(?:ngày\s*)?\d)|đặt(?=\s*(?:ngày\s*)?\d)|định(?=\s*(?:ngày\s*)?\d)|thích(?=\s*(?:ngày\s*)?\d)|suits|fancy|works for me|rảnh|có thời gian|有空|free|选)/g;
 var _negBefore1146=function(s,idx){
  var before=s.slice(Math.max(0,idx-34),idx);
  return /(không|khong|đừng|dung|chẳng|chang|chớ|chưa|chua)(\s+(có|co|mà|ma|bao giờ|bao gio|hề|he|muốn|muon|thèm|them|định|dinh|nên|nen|được|duoc|dám|dam))*\s*$/.test(before)||/(do not|don't|dont|not|never|no|isn't|aren't|wasn't|weren't|haven't|hasn't|didn't|doesn't)(\s+(ever|want|wish|wanting|wishing|to|really))*\s*$/.test(before)||/(不要|别|不能|不想|不愿意|不打算|不)(去)?\s*$/.test(before);
 };
 var parts=t.split(/[,;.。；，、：\n]+/),out=[],seenAvoid1146=false,seenChoose1146=false,prevIntent1146=null,prevMon1146=null;
 for(var i=0;i<parts.length;i++){
  var part=parts[i];
  /* split contrast conjunctions into sub-clauses, keep both sides */
  var subs=[part];
  for(var j=0;j<subs.length;j++){
   var seg=subs[j]; if(!seg.trim())continue;
   var _ctxMon1146=(seg.match(/(\d{1,2})月/)||seg.match(/tháng\s*(\d{1,2})/)||seg.match(/\/(\d{1,2})(?!\d)/)||seg.match(/\b(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec)\b/)||[])[1]||prevMon1146;
   if(_ctxMon1146){
    var _monAt1146=function(pos){
     var mm2,last=_ctxMon1146,re2=/(\d{1,2})月|tháng\s*(\d{1,2})|\/(\d{1,2})(?!\d)|\b(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec)\b/g;
     while((mm2=re2.exec(seg))!==null){if(mm2.index>=pos)break;last=mm2[1]||mm2[2]||mm2[3]||mm2[4];}
     return last;
    };
    seg=seg.replace(/(và|va|and|和|与)\s*(\d{1,2})(\s*(?:日|号))?(?![\d/])/g,function(_m,_c,_d,_suf,_off){
     var _cm=_monAt1146(_off);
     if(_suf)return _c+" "+_cm+"月"+_d+_suf.trim();
     if(/^[a-z]+$/.test(_cm))return _c+" "+_cm+" "+_d;
     return _c+" "+_d+"/"+_cm;
    });
   }
   var marks=[],mm;
   _avoid1146.lastIndex=0;
   while((mm=_avoid1146.exec(seg))!==null)marks.push({i:mm.index,e:mm.index+mm[0].length,k:"a",w:mm[0]});
   _choose1146.lastIndex=0;
   while((mm=_choose1146.exec(seg))!==null){
    if(_negBefore1146(seg,mm.index)){marks.push({i:mm.index,e:mm.index+mm[0].length,k:"a",w:mm[0]});continue;}
    /* zh single 选 inside 不要选/别选/不能选/不想选 already avoid; neg check covers */
    marks.push({i:mm.index,e:mm.index+mm[0].length,k:"c",w:mm[0]});
   }
   var _dateLike1146=/^\s*(?:ngày\s*)?(?:\d|thứ|thu\s|chủ nhật|chu nhat|cuối tuần|cuoi tuan|monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|may|june|july|august|september|october|november|december|周|週|星期|礼拜)/.test(seg);
   if(!marks.length&&prevIntent1146&&_dateLike1146){
    if(prevMon1146&&/^\s*\d{1,2}\s*(?:日|号)\s*$/.test(seg))seg=prevMon1146+"月"+seg.trim();
    else if(prevMon1146&&/^\s*\d{1,2}\s*$/.test(seg))seg=/^[a-z]+$/.test(prevMon1146)?prevMon1146+" "+seg.trim():seg.trim()+"/"+prevMon1146;
    else if(prevMon1146){
     seg=seg.replace(/^\s*(\d{1,2})(\s*(?:日|号))?(?=\s*(?:và|va|and|和|与))/,function(_m,_d,_suf){
      if(_suf)return prevMon1146+"月"+_d+_suf.trim();
      return /^[a-z]+$/.test(prevMon1146)?prevMon1146+" "+_d:_d+"/"+prevMon1146;
     });
    }
    marks=[{i:0,k:prevIntent1146}];
   }
   var _monM1146=seg.match(/(\d{1,2})月/)||seg.match(/tháng\s*(\d{1,2})/)||seg.match(/\/(\d{1,2})(?!\d)/)||seg.match(/\b(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec)\b/);
   if(_monM1146)prevMon1146=_monM1146[1];
   if(!marks.length){
    if(explicit&&!chooseOnly1146)out.push(seg);
    if(explicit&&_dateLike1146){seenAvoid1146=true;prevIntent1146="a";}
    else if(!_dateLike1146)prevIntent1146=null;
    continue;
   }
   marks.sort(function(x,y){return x.i-y.i;});
   for(var q3=0;q3<marks.length;q3++){
    if(marks[q3].k==="c"&&/ngoại trừ|ngoai tru/.test(marks[q3].w)){
     var _avoidBefore1146=seenAvoid1146;
     for(var q4=0;q4<q3;q4++)if(marks[q4].k==="a")_avoidBefore1146=true;
     if(!_avoidBefore1146&&chooseOnly1146!==3)marks[q3].k="a";
    }
   }
   for(var q2=marks.length-1;q2>0;q2--){
    if(marks[q2].k==="c"&&marks[q2-1].k==="a"){
     var _gap1146=seg.slice(marks[q2-1].e||marks[q2-1].i,marks[q2].i);
     if(/^\s*(?:tuyệt đối|bằng mọi giá|cho bằng được|hẳn|nhất định|việc|đi|to|at all costs|by all means|definitely|really|absolutely|尽量|去|\s)*$/.test(_gap1146))marks.splice(q2,1);
    }
   }
   /* preamble before first marker belongs to that marker's clause
      (e.g. "7/4 ban", "8/4 chon") */
   var kept=[];
   for(var q=0;q<marks.length;q++){
    var from=(q===0?0:marks[q].i);
    var to=(q+1<marks.length?marks[q+1].i:seg.length);
    if(marks[q].k==="a"){
     if(chooseOnly1146===2){if(seenChoose1146)kept.push(seg.slice(from,to));}
     else if(!chooseOnly1146)kept.push(seg.slice(from,to));
     seenAvoid1146=true;
    }else{
     if(chooseOnly1146===3||(chooseOnly1146===1&&seenAvoid1146))kept.push(seg.slice(from,to));
     seenChoose1146=true;
    }
   }
   if(kept.length)out.push(kept.join(" "));
   prevIntent1146=marks[marks.length-1].k;
  }
 }
 return out.join(", ");
}
function dhNgayTranh1036(avoidText,keText,iso,lunar,_skipChon1146){
 try{
  if(!_skipChon1146){var _cuu1206=function(_raw1206){var _c1206=dhNgayTranhClauses1036(_raw1206,true,1);var _a1206=dhNgayTranhClauses1036(_raw1206,true,2);return !!(_c1206.trim()&&dhNgayTranh1036(_c1206,"",iso,lunar,true)&&!(_a1206.trim()&&dhNgayTranh1036(_a1206,"",iso,lunar,true)));};var _tranhO1206=dhNgayTranhClauses1036(avoidText,true);if(_tranhO1206.trim()&&dhNgayTranh1036(_tranhO1206,"",iso,lunar,true)&&!_cuu1206(avoidText))return true;if(_cuu1206(avoidText)||_cuu1206(keText))return false;}/*ngayBatBuocTranh12062912: o bat buoc tranh thang ke chon, cuu chon chi trong cung mot o/pham vi ke*/
  var t=_skipChon1146?String(avoidText||"").toLowerCase().replace(/’/g,"'"):dhNgayTranhClauses1036(avoidText,true)+" , "+dhNgayTranhClauses1036(keText,false);
  if(!t.trim())return false;
  var p=String(iso||"").split("-");if(p.length!==3)return false;
  var y=+p[0],mo=+p[1],d=+p[2],wd=new Date(Date.UTC(y,mo-1,d)).getUTCDay();
  if(/(cuối tuần|cuoi tuan|weekend|周末)/.test(t)&&(wd===0||wd===6))return true;
  var wdVi=[/(chủ nhật|chu nhat)/,/(thứ hai|thu hai|thứ 2|thu 2)/,/(thứ ba|thu ba|thứ 3|thu 3)/,/(thứ tư|thu tu|thứ 4|thu 4)/,/(thứ năm|thu nam|thứ 5|thu 5)/,/(thứ sáu|thu sau|thứ 6|thu 6)/,/(thứ bảy|thu bay|thứ 7|thu 7)/];
  if(wdVi[wd].test(t))return true;
  var wdEn=[/\bsundays?\b/,/\bmondays?\b/,/\btuesdays?\b/,/\bwednesdays?\b/,/\bthursdays?\b/,/\bfridays?\b/,/\bsaturdays?\b/];
  if(/(weekdays|workdays|工作日|ngày thường|ngay thuong)/.test(t)&&wd>=1&&wd<=5)return true;
  if(wdEn[wd].test(t))return true;
  var wdZh=[/(周日|周天|星期日|星期天|礼拜日|礼拜天)/,/(周一|星期一|礼拜一)/,/(周二|星期二|礼拜二)/,/(周三|星期三|礼拜三)/,/(周四|星期四|礼拜四)/,/(周五|星期五|礼拜五)/,/(周六|星期六|礼拜六)/];
  if(wdZh[wd].test(t))return true;
  var rangeMap={"chủ nhật":0,"chu nhat":0,"thứ hai":1,"thu hai":1,"thứ ba":2,"thu ba":2,"thứ tư":3,"thu tu":3,"thứ năm":4,"thu nam":4,"thứ sáu":5,"thu sau":5,"thứ bảy":6,"thu bay":6,"thứ 2":1,"thu 2":1,"thứ 3":2,"thu 3":2,"thứ 4":3,"thu 4":3,"thứ 5":4,"thu 5":4,"thứ 6":5,"thu 6":5,"thứ 7":6,"thu 7":6,"sunday":0,"monday":1,"tuesday":2,"wednesday":3,"thursday":4,"friday":5,"saturday":6,"sun":0,"mon":1,"tue":2,"tues":2,"wed":3,"thu":4,"thur":4,"thurs":4,"fri":5,"sat":6,"周日":0,"周天":0,"周一":1,"周二":2,"周三":3,"周四":4,"周五":5,"周六":6,"星期日":0,"星期天":0,"星期一":1,"星期二":2,"星期三":3,"星期四":4,"星期五":5,"星期六":6,"礼拜日":0,"礼拜天":0,"礼拜一":1,"礼拜二":2,"礼拜三":3,"礼拜四":4,"礼拜五":5,"礼拜六":6};
  var rangeAlt=Object.keys(rangeMap).sort(function(a,b){return b.length-a.length;}).join("|");
  re=new RegExp("("+rangeAlt+")s?\\s*(đến|den|tới|toi|to|through|-|–|到|至)\\s*("+rangeAlt+")","g");
  while((m=re.exec(t))!==null){var a1036=rangeMap[m[1]],b1036=rangeMap[m[3]];if(a1036!=null&&b1036!=null&&((a1036<=b1036&&wd>=a1036&&wd<=b1036)||(a1036>b1036&&(wd>=a1036||wd<=b1036))))return true;}
  var m,re;
  /*ngayTranhKhoang11212912: khoang ngay tranh 7-9/4, April 7-9, 4月7-9日 loai cung ca khoang*/
  var _sep1121="\\s*(?:-|–|—|~|(?:đến|den|tới|toi)(?:\\s*(?:hết|het))?|through|thru|to|到|至)\\s*";
  var _inRange1121=function(sy,sm,sd,ey,em,ed){
   if(!(sm>=1&&sm<=12&&em>=1&&em<=12&&sd>=1&&sd<=31&&ed>=1&&ed<=31))return false;
   var cur=Date.UTC(y,mo-1,d);
   var _cum1121=[0,31,59,90,120,151,181,212,243,273,304,334];
   var so=_cum1121[sm-1]+sd,eo=_cum1121[em-1]+ed,wrapLen=365-so+eo;
   if(sy&&ey){
    var a=Date.UTC(sy,sm-1,sd),b=Date.UTC(ey,em-1,ed);
    if(b<a){var _t1121=a;a=b;b=_t1121;}
    return b-a<=366*864e5&&cur>=a&&cur<=b;
   }
   if(sy||ey){
    var anchor=sy||ey,y1=anchor,y2=anchor;
    if(so>eo&&wrapLen>92){var _tm=sm,_td=sd;sm=em;sd=ed;em=_tm;ed=_td;}
    else if(sy&&!ey&&em<sm)y2=sy+1;
    else if(ey&&!sy&&sm>em)y1=ey-1;
    var a2=Date.UTC(y1,sm-1,sd),b2=Date.UTC(y2,em-1,ed);
    if(b2<a2){var _t2=a2;a2=b2;b2=_t2;}
    return b2-a2<=366*864e5&&cur>=a2&&cur<=b2;
   }
   var co=_cum1121[mo-1]+d;
   if(so<=eo)return co>=so&&co<=eo;
   if(wrapLen<=92)return co>=so||co<=eo;
   return co>=eo&&co<=so;
  };
  var _lunarSeg1121=function(idx){return /âm|am lich|lunar|农历/.test(t.slice(Math.max(0,idx-18),idx+30));};
  re=new RegExp("(\\d{4})-(\\d{1,2})-(\\d{1,2})"+_sep1121+"(\\d{4})-(\\d{1,2})-(\\d{1,2})","g");
  while((m=re.exec(t))!==null)if(_inRange1121(+m[1],+m[2],+m[3],+m[4],+m[5],+m[6]))return true;

  re=new RegExp("(\\d{1,2})/(\\d{1,2})(?:/(\\d{4}))?"+_sep1121+"(?:(?:ngày|ngay)\\s*)?(\\d{1,2})/(\\d{1,2})(?:/(\\d{4}))?","g");
  while((m=re.exec(t))!==null){
   if(_lunarSeg1121(m.index))continue;
   if(_inRange1121(m[3]?+m[3]:0,+m[2],+m[1],m[6]?+m[6]:0,+m[5],+m[4]))return true;
   if(/(avoid|busy|unavailable|weekend|monday|tuesday|wednesday|thursday|friday|saturday|sunday|避开|不要选|别选|没空)/.test(t)&&_inRange1121(m[3]?+m[3]:0,+m[1],+m[2],m[6]?+m[6]:0,+m[4],+m[5]))return true;
  }
  re=new RegExp("(?<![0-9/])(?:ngày\\s*)?(\\d{1,2})"+_sep1121+"(?:ngày\\s*)?(\\d{1,2})/(\\d{1,2})(?:/(\\d{4}))?","g");
  while((m=re.exec(t))!==null){if(_lunarSeg1121(m.index))continue;if(_inRange1121(0,+m[3],+m[1],m[4]?+m[4]:0,+m[3],+m[2]))return true;}
  re=new RegExp("(?<![0-9/])(?:(?:ngày|ngay)\\s*)?(\\d{1,2})(?:\\s*(?:tháng|thang)\\s*(\\d{1,2}))?"+_sep1121+"(?:(?:ngày|ngay)\\s*)?(\\d{1,2})\\s*(?:tháng|thang)\\s*(\\d{1,2})(?:\\s*(?:năm|nam)\\s*(\\d{4}))?","g");
  while((m=re.exec(t))!==null)if(_inRange1121(0,+(m[2]||m[4]),+m[1],m[5]?+m[5]:0,+m[4],+m[3]))return true;
  var _mon1121={january:1,february:2,march:3,april:4,may:5,june:6,july:7,august:8,september:9,october:10,november:11,december:12,jan:1,feb:2,mar:3,apr:4,jun:6,jul:7,aug:8,sep:9,sept:9,oct:10,nov:11,dec:12};
  var _monAlt1121="january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec";
  re=new RegExp("\\b("+_monAlt1121+")\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?"+_sep1121+"(?:("+_monAlt1121+")\\.?\\s+)?(\\d{1,2})(?:st|nd|rd|th)?(?:,?\\s*(\\d{4}))?","g");
  while((m=re.exec(t))!==null){if(/lunar/.test(t.slice(Math.max(0,m.index-12),m.index)))continue;if(_inRange1121(0,_mon1121[m[1]],+m[2],m[5]?+m[5]:0,_mon1121[m[3]||m[1]],+m[4]))return true;}
  re=new RegExp("(?<![0-9/])\\b(\\d{1,2})(?:st|nd|rd|th)?"+_sep1121+"(\\d{1,2})(?:st|nd|rd|th)?\\s+("+_monAlt1121+")\\.?(?:,?\\s*(\\d{4}))?","g");
  while((m=re.exec(t))!==null)if(_inRange1121(0,_mon1121[m[3]],+m[1],m[4]?+m[4]:0,_mon1121[m[3]],+m[2]))return true;
  re=new RegExp("\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+("+_monAlt1121+")\\.?"+_sep1121+"(\\d{1,2})(?:st|nd|rd|th)?\\s+("+_monAlt1121+")\\.?(?:,?\\s*(\\d{4}))?","g");
  while((m=re.exec(t))!==null)if(_inRange1121(0,_mon1121[m[2]],+m[1],m[5]?+m[5]:0,_mon1121[m[4]],+m[3]))return true;
  re=new RegExp("(?:(\\d{4})年)?(\\d{1,2})月(\\d{1,2})(?:日|号)?"+_sep1121+"(?:(\\d{1,2})月)?(\\d{1,2})(?:日|号)","g");
  while((m=re.exec(t))!==null){if(/农历/.test(t.slice(Math.max(0,m.index-10),m.index)))continue;if(_inRange1121(m[1]?+m[1]:0,+m[2],+m[3],0,+(m[4]||m[2]),+m[5]))return true;}

  re=new RegExp("(?:ngày|ngay)\\s*(\\d{1,2})\\s*(?:tháng|thang)\\s*(\\d{1,2})\\s*(?:năm|nam)\\s*(\\d{4})"+_sep1121+"(?:ngày|ngay)\\s*(\\d{1,2})\\s*(?:tháng|thang)\\s*(\\d{1,2})\\s*(?:năm|nam)\\s*(\\d{4})","g");
  while((m=re.exec(t))!==null)if(_inRange1121(+m[3],+m[2],+m[1],+m[6],+m[5],+m[4]))return true;
  re=new RegExp("\\b("+_monAlt1121+")\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s*(\\d{4})"+_sep1121+"("+_monAlt1121+")\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s*(\\d{4})","g");
  while((m=re.exec(t))!==null)if(_inRange1121(+m[3],_mon1121[m[1]],+m[2],+m[6],_mon1121[m[4]],+m[5]))return true;
  re=new RegExp("(\\d{4})年(\\d{1,2})月(\\d{1,2})(?:日|号)"+_sep1121+"(\\d{4})年(\\d{1,2})月(\\d{1,2})(?:日|号)","g");
  while((m=re.exec(t))!==null)if(_inRange1121(+m[1],+m[2],+m[3],+m[4],+m[5],+m[6]))return true;
  re=new RegExp("\\b("+_monAlt1121+")\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s*(\\d{4})"+_sep1121+"(?:("+_monAlt1121+")\\.?\\s+)?(\\d{1,2})(?:st|nd|rd|th)?(?!\\s*,?\\s*\\d{4})","g");
  while((m=re.exec(t))!==null)if(_inRange1121(+m[3],_mon1121[m[1]],+m[2],0,_mon1121[m[4]||m[1]],+m[5]))return true;
  re=new RegExp("\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+("+_monAlt1121+")\\.?\\s*(\\d{4})"+_sep1121+"(\\d{1,2})(?:st|nd|rd|th)?\\s+("+_monAlt1121+")\\.?(?:\\s*(\\d{4}))?","g");
  while((m=re.exec(t))!==null)if(_inRange1121(+m[3],_mon1121[m[2]],+m[1],m[6]?+m[6]:0,_mon1121[m[5]],+m[4]))return true;
  re=new RegExp("(?<![0-9]年)(\\d{1,2})月(\\d{1,2})(?:日|号)"+_sep1121+"(\\d{4})年(\\d{1,2})月(\\d{1,2})(?:日|号)","g");
  while((m=re.exec(t))!==null){if(/农历/.test(t.slice(Math.max(0,m.index-10),m.index)))continue;if(_inRange1121(0,+m[1],+m[2],+m[3],+m[4],+m[5]))return true;}

  re=new RegExp("(?:ngày|ngay)\\s*(\\d{1,2})\\s*(?:tháng|thang)\\s*(\\d{1,2})\\s*(?:năm|nam)\\s*(\\d{4})"+_sep1121+"(?:ngày|ngay)\\s*(\\d{1,2})(?:\\s*(?:tháng|thang)\\s*(\\d{1,2}))?(?!\\s*(?:năm|nam)\\s*\\d{4})","g");
  while((m=re.exec(t))!==null)if(_inRange1121(+m[3],+m[2],+m[1],0,+(m[5]||m[2]),+m[4]))return true;
  re=new RegExp("\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+("+_monAlt1121+")\\.?\\s*(\\d{4})"+_sep1121+"(\\d{1,2})(?:st|nd|rd|th)?(?!\\s+("+_monAlt1121+"))","g");
  while((m=re.exec(t))!==null)if(_inRange1121(+m[3],_mon1121[m[2]],+m[1],0,_mon1121[m[2]],+m[4]))return true;

  re=/(\d{4})-(\d{1,2})-(\d{1,2})/g;
  while((m=re.exec(t))!==null)if(+m[1]===y&&+m[2]===mo&&+m[3]===d)return true;
  re=/(?:ngày\s*)?(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?/g;
  while((m=re.exec(t))!==null){
   var seg=t.slice(Math.max(0,m.index-18),m.index+m[0].length+18);
   if(/âm|am lich|lunar|农历/.test(seg))continue;
   if(+m[1]===d&&+m[2]===mo&&(!m[3]||+m[3]===y))return true;
   if(/(avoid|busy|unavailable|weekend|monday|tuesday|wednesday|thursday|friday|saturday|sunday|choose|pick|prefer)/.test(t)&&+m[1]===mo&&+m[2]===d&&(!m[3]||+m[3]===y))return true;
  }
  re=/ngày\s*(\d{1,2})\s*tháng\s*(\d{1,2})(?:\s*năm\s*(\d{4}))?/g;
  while((m=re.exec(t))!==null)if(!/(âm|am lich|lunar|农历)/.test(t.slice(Math.max(0,m.index-12),m.index+m[0].length+12))&&+m[1]===d&&+m[2]===mo&&(!m[3]||+m[3]===y))return true;
  var months={january:1,february:2,march:3,april:4,may:5,june:6,july:7,august:8,september:9,october:10,november:11,december:12,jan:1,feb:2,mar:3,apr:4,jun:6,jul:7,aug:8,sep:9,sept:9,oct:10,nov:11,dec:12};
  re=/\b(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec)\.?\s+(\d{1,2})(?:st|nd|rd|th)?(?:,?\s*(\d{4}))?/g;
  while((m=re.exec(t))!==null)if(!/lunar/.test(t.slice(Math.max(0,m.index-12),m.index+m[0].length+12))&&months[m[1]]===mo&&+m[2]===d&&(!m[3]||+m[3]===y))return true;
  re=/\b(\d{1,2})(?:st|nd|rd|th)?\s+(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec)\.?(?:,?\s*(\d{4}))?/g;
  while((m=re.exec(t))!==null)if(!/lunar/.test(t.slice(Math.max(0,m.index-12),m.index+m[0].length+12))&&+m[1]===d&&months[m[2]]===mo&&(!m[3]||+m[3]===y))return true;
  re=/(?:(\d{4})年)?(\d{1,2})月(\d{1,2})(?:日|号)/g;
  while((m=re.exec(t))!==null){
   var seg2=t.slice(Math.max(0,m.index-10),m.index);
   if(/农历/.test(seg2))continue;
   if(+m[2]===mo&&+m[3]===d&&(!m[1]||+m[1]===y))return true;
  }
  if(lunar&&lunar.d){
   if(/(ngày rằm|ngay ram|rằm|ram)/.test(t)&&lunar.d===15)return true;
   if(/(mùng một|mung mot)/.test(t)&&lunar.d===1)return true;
   re=/农历\s*(正月|二月|三月|四月|五月|六月|七月|八月|九月|十月|冬月|腊月)?\s*(?:初)?(三十|二十[一二三四五六七八九]?|十[一二三四五六七八九]?|[一二三四五六七八九])(?:日|号)?/g;
   var zhMonth={"正月":1,"二月":2,"三月":3,"四月":4,"五月":5,"六月":6,"七月":7,"八月":8,"九月":9,"十月":10,"冬月":11,"腊月":12};
   var zhNum2={"一":1,"二":2,"三":3,"四":4,"五":5,"六":6,"七":7,"八":8,"九":9,"十":10,"十一":11,"十二":12,"十三":13,"十四":14,"十五":15,"十六":16,"十七":17,"十八":18,"十九":19,"二十":20,"二十一":21,"二十二":22,"二十三":23,"二十四":24,"二十五":25,"二十六":26,"二十七":27,"二十八":28,"二十九":29,"三十":30};
   while((m=re.exec(t))!==null)if(zhNum2[m[2]]===lunar.d&&(!m[1]||zhMonth[m[1]]===lunar.m))return true;
   re=/(?:mùng|mung|ngày|ngay)\s*(\d{1,2})\s*(?:âm|am lich|âm lịch)/g;
   while((m=re.exec(t))!==null)if(+m[1]===lunar.d)return true;
   re=/(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?\s*(?:âm|am lich|âm lịch)/g;
   while((m=re.exec(t))!==null)if(+m[1]===lunar.d&&+m[2]===lunar.m)return true;
   re=/lunar\s+(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec)\.?\s+(\d{1,2})/g;while((m=re.exec(t))!==null)if(months[m[1]]===lunar.m&&+m[2]===lunar.d)return true;re=/lunar\s+(\d{1,2})\s+(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec)/g;while((m=re.exec(t))!==null)if(+m[1]===lunar.d&&months[m[2]]===lunar.m)return true;re=/(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec)\.?\s+(\d{1,2})\s+lunar/g;while((m=re.exec(t))!==null)if(months[m[1]]===lunar.m&&+m[2]===lunar.d)return true;re=/lunar day\s*(\d{1,2})/g;
   while((m=re.exec(t))!==null)if(+m[1]===lunar.d)return true;
   re=/农历\s*(?:(\d{1,2})月)?(?:初)?(\d{1,2})日/g;
   while((m=re.exec(t))!==null)if(+m[2]===lunar.d&&(!m[1]||+m[1]===lunar.m))return true;
   var zhNum={"一":1,"二":2,"三":3,"四":4,"五":5,"六":6,"七":7,"八":8,"九":9,"十":10,"十一":11,"十二":12,"十三":13,"十四":14,"十五":15,"十六":16,"十七":17,"十八":18,"十九":19,"二十":20,"二十一":21,"二十二":22,"二十三":23,"二十四":24,"二十五":25,"二十六":26,"二十七":27,"二十八":28,"二十九":29,"三十":30};
   re=/农历\s*(?:初)?(三十|二十[一二三四五六七八九]?|十[一二三四五六七八九]?|[一二三四五六七八九])日/g;
   while((m=re.exec(t))!==null)if(zhNum[m[1]]===lunar.d)return true;
  }
  return false;
 }catch(e){return false;}
}
function dhNgayMauThuan1206(avoidText,keText,ds,lunarFn){
 /*ngayBatBuocTranh12062912: ngay o tranh bat buoc ma ke lai muon chon thi hoi xac nhan*/
 try{
  if(!String(avoidText||"").trim()||!String(keText||"").trim())return [];
  var chon=dhNgayTranhClauses1036(keText,true,3);
  if(!chon.trim())return [];
  var out=[];
  (ds||[]).forEach(function(iso){
   var p=String(iso).split("-");if(p.length!==3)return;
   var l=lunarFn?lunarFn(+p[2],+p[1],+p[0]):null;
   if(dhNgayTranh1036(avoidText,"",iso,l)&&dhNgayTranh1036(chon,"",iso,l,true))out.push(iso);
  });
  return out;
 }catch(e){return [];}
}
function dhGioMauThuan1206(avoidText,keText){
 try{
  if(!String(avoidText||"").trim()||!String(keText||"").trim())return [];
  var chon=dhNgayTranhClauses1036(keText,true,3);
  if(!chon.trim())return [];
  var a=dhGioTranh1036(avoidText,""),ct=String(chon).toLowerCase(),out=[];
  var c={morning:/(buổi sáng|sáng sớm|buoi sang|sang som|morning|mornings|上午|早上|清晨)/.test(ct),afternoon:/(buổi chiều|buoi chieu|afternoon|afternoons|下午)/.test(ct),evening:/(buổi tối|buoi toi|evening|evenings|晚上|傍晚)/.test(ct),night:/(ban đêm|buổi đêm|ban dem|buoi dem|night|nights|夜里|夜间|深夜|夜晚)/.test(ct)};
  ["morning","afternoon","evening","night"].forEach(function(k){if(a[k]&&c[k])out.push(k);});
  return out;
 }catch(e){return [];}
}
function dhGioTranh1036(avoidText,keText){
 var t=dhNgayTranhClauses1036(avoidText,true)+" , "+dhNgayTranhClauses1036(keText,false);
 return {
  morning:/(buổi sáng|sáng sớm|buoi sang|sang som|morning|mornings|上午|早上|清晨|(^|[\s,，;；])sáng(?=[\s,，;；.]|$))/.test(t),
  afternoon:/(buổi chiều|buoi chieu|afternoon|afternoons|下午|(^|[\s,，;；])chiều(?=[\s,，;；.]|$))/.test(t),
  evening:/(buổi tối|buoi toi|evening|evenings|晚上|傍晚|(^|[\s,，;；])tối(?=[\s,，;；.]|$))/.test(t),
  night:/(ban đêm|buổi đêm|ban dem|buoi dem|night|nights|夜里|夜间|深夜|夜晚|(^|[\s,，;；])đêm(?=[\s,，;；.]|$))/.test(t)
 };
}
try{window.dhHuaDaHuy1036=dhHuaDaHuy1036;window.dhNgayTranh1036=dhNgayTranh1036;window.dhGioTranh1036=dhGioTranh1036;window.dhNgayMauThuan1206=dhNgayMauThuan1206;window.dhGioMauThuan1206=dhGioMauThuan1206;}catch(_e1036){}

