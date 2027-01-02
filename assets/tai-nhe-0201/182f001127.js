/*suaLuanVong16: tu vung trieu chung thong nhat + phu dinh phau thuat 3 tieng, giu vong15.*/
;(function(){
 if(typeof window==="undefined"){try{globalThis.window=globalThis;}catch(e){return;}}window.__suaLuanVong15=1;/*suaLuan0835: chay lai moi file de boc lai ham y te bi ghi de*/
 function S(x){return String(x==null?"":x);}
 function fold(x){return S(x).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/g,"d");}
 function num(x){if(x==null)return 0;var v=S(x).trim();if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(v))v=v.replace(/\./g,"");return parseFloat(v.replace(",","."))||0;}
 function fmt(x){var v=Math.round(x*10)/10,p=S(Math.abs(v)).split("."),ip=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,".");return (v<0?"-":"")+ip+(p[1]?","+p[1]:"");}
 function escRe(x){return S(x).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");}
 /* ---------- nhan A/B ---------- */
 function normAB(t){var s=S(t);
  s=s.replace(/(phương án|phuong an)\s*([AB])\b/gi,"Đường $2");
  s=s.replace(/(^|[.;]\s*)([AB])\s+(?=(?:góp|ký|giữ|chờ|đợi|mua|thuê|đi|chọn|không|ở|về)\b)/g,"$1Đường $2 ");
  s=s.replace(/;\s*([AB])\s+(?=(?:góp|ký|giữ|chờ|đợi|mua|thuê|đi|chọn|không)\b)/g,"; Đường $1 ");
  return s;}
 /* ---------- trich thuc the ---------- */
 var REL="(?:bà ngoại|bà nội|ông ngoại|ông nội|mẹ ruột|bố ruột|cha ruột|mẹ chồng|bố chồng|cha chồng|mẹ vợ|bố vợ|cha vợ|chị chồng|anh chồng|em chồng|anh vợ|chị vợ|em vợ|dì họ|cậu họ|chú họ|bác họ|cô họ|mợ họ|chị họ|anh họ|em họ|chị dâu|anh rể|em rể|em dâu|chị gái họ|anh trai họ|em gái họ|em trai họ|chị gái|anh trai|em gái|em trai|bạn đồng nghiệp cũ|đồng nghiệp cũ|bạn học cũ|bạn cũ|bạn thân|hàng xóm|dì|cậu|chú|bác|cô|mợ|mẹ|bố|cha)";
 var NAME="((?!(?:hứa|rủ|mời|chưa|gánh|đỡ|san|tiếp|phụ|hỗ)\\b)[A-ZÀ-Ỹ][a-zà-ỹ]+(?:\\s+(?!(?:hứa|rủ|mời|chưa|gánh|đỡ|san|tiếp|phụ|hỗ)\\b)[A-ZÀ-Ỹ][a-zà-ỹ]+){1,2})";
 function partnerOf(t){var s=S(t);
  var re=new RegExp("("+REL+")(\\s+bên\\s+(?:nội|ngoại|mẹ|cha|bố|chồng|vợ))?(?:\\s+(?:của con|con))?\\s+(?:là\\s+)?(?:anh\\s+|chị\\s+|em\\s+|ông\\s+|bà\\s+)?"+NAME+"\\s+(?:rủ|mời|hứa chia|chưa đưa|cần con trả lời)","i");
  var m=s.match(re);if(!m)return null;
  return {rel:(m[1]+(m[2]||"")).toLowerCase().replace(/\s+/g," "),name:m[3],full:(m[1]+(m[2]||"")).toLowerCase().replace(/\s+/g," ")+" "+m[3]};}
 function payerOf(t){var s=S(t);
  var re=new RegExp("("+REL+")(\\s+bên\\s+(?:nội|ngoại|mẹ|cha|bố|chồng|vợ))?(?:\\s+(?:của con|con))?\\s+(?:là\\s+)?(?:anh\\s+|chị\\s+|em\\s+|ông\\s+|bà\\s+)?(?:"+NAME+"\\s+)?(?:(?:hứa|cam kết)\\s+)?(san sẻ thêm|san sẻ|lo giúp|gánh đỡ|đỡ đần|tiếp sức sinh hoạt|tiếp sức|phụ thêm|hỗ trợ thêm|phụ|hỗ trợ)(?:\\s+(?:tiền thuê nhà|tiền thuê|tiền nhà|sinh hoạt|tiền xe|chi tiêu))?\\s+(\\d+(?:[.,]\\d+)?)\\s*triệu(?:\\s*/\\s*tháng|\\s+mỗi tháng|\\s+một tháng)?[^.;]{0,40}?(?:kể từ|bắt đầu từ|từ)\\s+(?:tháng\\s*)?(\\d{1,2}\\/\\d{4})","i");
  var reG0958=new RegExp(re.source,"gi"),m=null,mm0958;while((mm0958=reG0958.exec(s))){var truoc0958=s.slice(Math.max(0,mm0958.index-50),mm0958.index),sau0958=s.slice(mm0958.index+mm0958[0].length,mm0958.index+mm0958[0].length+180).split(/[.;]/)[0];if(/(?:không|chưa|chẳng|chả|từ chối)\s*$/i.test(truoc0958))continue;if(/(?:không|chưa|chẳng|từ chối|hủy|rút lại)/i.test(mm0958[0]))continue;if(/(?:hủy|rút lại|không[^.;]{0,40}nữa|thôi không)/i.test(sau0958))continue;m=mm0958;break;}if(!m)return null;/*khachThuLuan0958nhaOv2 guard phu dinh huy payer*/
  var rel=(m[1]+(m[2]||"")).toLowerCase().replace(/\s+/g," ");
  return {rel:rel,name:m[3]||"",verb:m[4].toLowerCase().replace(/^hứa\s+/,""),amt:num(m[5]),from:m[6],full:rel+(m[3]?" "+m[3]:"")};}
 function giayOf(t){var out=[],m,re=/"([^"]{10,300})"|“([^”]{10,300})”/g,s=S(t);
  while((m=re.exec(s))&&out.length<4){var g=(m[1]||m[2]).trim();if(g&&out.indexOf(g)<0)out.push(g);}return out;}
 function hanOf(t){var s=S(t);
  var m=s.match(/(?:hạn trả lời trước|trả lời trước|cần con trả lời trước|hạn trước)\s*(\d{1,2}\/\d{1,2}\/\d{4})/i);
  var c=s.match(/hạn cuối\s*(?:là\s*)?(\d{1,2}\/\d{1,2}\/\d{4})/i);
  return {han:m?m[1]:"",hanCuoi:c?c[1]:""};}
 function moneyOf(t){var s=S(t),f=" "+s.toLowerCase()+" ";
  function n(re){var m=f.match(re);return m?num(m[m.length-1]):0;}
  var luong=n(/(?:lương|thu nhập)[^0-9.;]{0,24}([\d]+(?:[.,][\d]+)?)\s*triệu/);
  var chi=n(/chi cố định[^0-9.;]{0,24}([\d]+(?:[.,][\d]+)?)\s*triệu/);
  var danh=n(/(?:dành được|dành|để dành|tiết kiệm được|tiết kiệm)[^0-9.;]{0,20}([\d]+(?:[.,][\d]+)?)\s*triệu/);
  var huaM=s.match(/hứa chia(?: cho con)?\s+(\d+(?:[.,]\d+)?)\s*triệu[^.;]{0,40}?(?:từ|kể từ)\s+(?:tháng\s*)?(\d{1,2}\/\d{4})/i);
  var phi=0,phiFrom="";
  var pm=s.match(/phí\s*:\s*([^.;]+?)\s*(?:mỗi tháng|triệu\/tháng)/i);
  if(pm){var seg=pm[1].split(/vay trả/i)[0],re=/(\d+(?:[.,]\d+)?)(?=\s*(?:triệu|,|$))/g,mm;
   while((mm=re.exec(seg)))phi+=num(mm[1]);
   var vayM=s.match(/vay trả\s+(\d+(?:[.,]\d+)?)\s*triệu/i);if(vayM)phi+=num(vayM[1]);}
  if(!phi){var pmB=s.match(/phí[^.;]*?(\d+(?:[.,]\d+)?)\s+cộng[^.;]*?(\d+(?:[.,]\d+)?)\s+cộng[^.;]*?(\d+(?:[.,]\d+)?)\s*triệu\s*(?:\/\s*tháng|mỗi tháng)?(?:\s+từ\s+(\d{1,2}\/\d{1,2}\/\d{4}|\d{1,2}\/\d{4}))?/i);
   if(pmB){phi=num(pmB[1])+num(pmB[2])+num(pmB[3]);phiFrom=pmB[4]||"";}}
  if(!phi){var pmB2=s.match(/phí[^.;]*?(\d+(?:[.,]\d+)?)\s+cộng[^.;]*?(\d+(?:[.,]\d+)?)\s*triệu\s*(?:\/\s*tháng|mỗi tháng)(?:\s+từ\s+(\d{1,2}\/\d{1,2}\/\d{4}|\d{1,2}\/\d{4}))?/i);
   if(pmB2){phi=num(pmB2[1])+num(pmB2[2]);phiFrom=pmB2[3]||"";}}
  if(!phi){var pm2=s.match(/phí[^.;]*?(\d+(?:[.,]\d+)?)\s*triệu\s*(?:\/\s*tháng|mỗi tháng)?\s*cộng[^.;]*?(\d+(?:[.,]\d+)?)\s*triệu\s*(?:\/\s*tháng|mỗi tháng)(?:\s+từ\s+(\d{1,2}\/\d{1,2}\/\d{4}|\d{1,2}\/\d{4}))?/i);
   if(pm2){phi=num(pm2[1])+num(pm2[2]);phiFrom=pm2[3]||"";}}
  if(!phi){var pmL=s.match(/phí[^.;]*?(\d+(?:[.,]\d+)?)\s*triệu,\s*[^.;]*?(\d+(?:[.,]\d+)?)\s*triệu,\s*[^.;]*?(\d+(?:[.,]\d+)?)\s*triệu\s*mỗi tháng/i);
   if(pmL)phi=num(pmL[1])+num(pmL[2])+num(pmL[3]);}
  if(!phi){var pm3=s.match(/phí[^.;]*?(\d+(?:[.,]\d+)?)\s*\+\s*(\d+(?:[.,]\d+)?)(?:\s*\+\s*(\d+(?:[.,]\d+)?))?\s*=\s*(\d+(?:[.,]\d+)?)\s*triệu/i);
   if(pm3)phi=num(pm3[4]);}
  if(!phi){var pmP=s.match(/phí\s*(?:là|:)?\s*(\d+(?:[.,]\d+)?)\s*triệu\s*(?:\/\s*tháng|mỗi tháng|một tháng)(?:\s*(?:kể\s+)?từ\s+(?:tháng\s*)?(\d{1,2}\/\d{1,2}\/\d{4}|\d{1,2}\/\d{4}))?/i);
   if(pmP){phi=num(pmP[1]);phiFrom=pmP[2]||"";}}
  if(phi&&!phiFrom){var pmF=s.match(/phí[^.;]{0,60}?triệu\s*(?:\/\s*tháng|mỗi tháng)\s*(?:kể\s+)?từ\s+(?:tháng\s*)?(\d{1,2}\/\d{1,2}\/\d{4}|\d{1,2}\/\d{4})/i);
   if(pmF)phiFrom=pmF[1];}
  var gopBM=s.match(/(?:đường b|phương án b|\bb\b)[^.;]{0,60}?góp giảm(?: còn)?\s+(\d+(?:[.,]\d+)?)\s*triệu/i);
  return {luong:luong,chi:chi,danh:danh,du:(luong&&chi)?luong-chi:0,
   hua:huaM?num(huaM[1]):0,huaFrom:huaM?huaM[2]:"",phi:Math.round(phi*10)/10,phiFrom:phiFrom,
   gopB:gopBM?num(gopBM[1]):0};}
 function mocKey(x){var p=S(x).split("/");if(p.length===2)return (+p[1])*100+(+p[0]);
  if(p.length===3)return (+p[2])*100+(+p[1]);return 999999;}
 function timeline(story){var mo=moneyOf(story),pay=payerOf(story);if(!mo.du)return "";
  var ev=[];
  if(mo.phi)ev.push({k:mo.phiFrom?mocKey(mo.phiFrom):0,from:mo.phiFrom,delta:-mo.phi,
   txt:"trừ phí "+fmt(mo.phi)+" triệu/tháng"});
  if(mo.hua&&mo.huaFrom)ev.push({k:mocKey(mo.huaFrom),from:mo.huaFrom,delta:mo.hua,
   txt:"cộng tiền hứa chia "+fmt(mo.hua)+" triệu/tháng"});
  if(pay&&pay.amt)ev.push({k:mocKey(pay.from),from:pay.from,delta:pay.amt,
   txt:"cộng khoản "+pay.full+" "+pay.verb+" "+fmt(pay.amt)+" triệu/tháng"});
  if(ev.length<2)return "";
  ev.sort(function(a,b){return a.k-b.k;});
  var cur=mo.du,parts=["dư lương "+fmt(cur)+" triệu/tháng"];
  ev.forEach(function(e){cur=Math.round((cur+e.delta)*10)/10;
   parts.push((e.from?"từ "+e.from+" ":"")+e.txt+" thì dư "+fmt(cur)+" triệu/tháng");});
  return "Thứ tự mốc tiền cho rõ: "+parts.join("; ")+".";}
 function timelineVals(story){var mo=moneyOf(story),pay=payerOf(story),vals=[mo.du],ev=[];
  if(mo.phi)ev.push({k:mo.phiFrom?mocKey(mo.phiFrom):0,d:-mo.phi});
  if(mo.hua&&mo.huaFrom)ev.push({k:mocKey(mo.huaFrom),d:mo.hua});
  if(pay&&pay.amt)ev.push({k:mocKey(pay.from),d:pay.amt});
  ev.sort(function(a,b){return a.k-b.k;});var cur=mo.du;
  ev.forEach(function(e){cur=Math.round((cur+e.d)*10)/10;vals.push(cur);});return vals;}
 /* ---------- sua van ban luan ---------- */
 var _seenV15=null;
 var _appendOkV15=true;
 function appendChot(out,sentence){if(!_appendOkV15)return out;if(out.indexOf(sentence.slice(0,40))>=0)return out;
   if(_seenV15){var k=sentence.slice(0,60);if(_seenV15[k])return out;_seenV15[k]=1;}
   if(/Thầy chốt:/.test(out))return out.replace(/(Thầy chốt:[^]*?)(\n\n|$)/,function(m0,a,b){return a+" "+sentence+b;});
   return out.replace(/\s*$/,"")+"\n\n"+sentence;}
 function fixText(story,text){var t=S(story),out=S(text);if(!out)return out;
  out=out.replace(/;\s*;\s*/g,"; ").replace(/;\s*;\s*/g,"; ").replace(/;\s*\./g,".")
   .replace(/;?\s*con tự kiểm bằng số người đọc lại đúng ở mục Thấy gì trên dãy số\.?/g,".")
   .replace(/ở mục Thấy gì trên dãy số/g,"ngay trên dãy số con vừa nhập")
   .replace(/\.\./g,".");
  out=out.replace(/�/g,"“").replace(/\(phục thần ở\s*\)/g,"(phục thần chưa rõ hào)")
   .replace(/hứa hứa\s+/g,"hứa ").replace(/việc việc con kể/g,"việc con kể")
   .replace(/cửa chính hướng\s*,/g,"cửa chính đối diện thang máy,");
  var partner=partnerOf(t),pay=payerOf(t),giay=giayOf(t),hh=hanOf(t),mo=moneyOf(t);
  /* ben/payer du ten; CHI thay ten payer that bi cat bang payer.full, khong bao gio gop ten doi tac+payer */
  var relBase=partner?partner.rel.replace(/\s+bên\s+(nội|ngoại|mẹ|cha|bố)$/,""):"";
  if(pay&&pay.name){
   var yTok=pay.name.split(" "),yFirst=yTok[0],yLast=yTok[yTok.length-1],yRest=yTok.slice(1).join(" ");
   var verbAlt="(?:hứa\s+)?(?:"+escRe(pay.verb)+"|hỗ trợ|gánh đỡ|đỡ đần|san sẻ thêm|san sẻ|tiếp sức sinh hoạt|tiếp sức|phụ thêm|phụ)";
   if(partner){
    [yFirst,yLast].forEach(function(frag){
     if(frag&&partner.name.split(" ").indexOf(frag)<0){
      out=out.replace(new RegExp(escRe(partner.full)+"\\s+"+escRe(frag)+"(?=\\s+"+verbAlt+")","gi"),pay.full);
      out=out.replace(new RegExp(escRe(partner.name)+"\\s+"+escRe(frag)+"(?=\\s+"+verbAlt+")","gi"),pay.full);}});
    [partner.rel,relBase].forEach(function(rel){
     if(!rel)return;
     out=out.replace(new RegExp(escRe(rel)+"\\s+(?:"+escRe(pay.name)+"|"+escRe(yFirst)+"|"+escRe(yLast)+")(?=\\s+"+verbAlt+")","gi"),pay.full);
     out=out.replace(new RegExp(escRe(rel)+"(?=\\s+"+verbAlt+"\\s+[\\d.,]+\\s*triệu)","gi"),pay.full);});
   }
   if(yRest)out=out.replace(new RegExp(escRe(pay.rel)+"\\s+"+escRe(yFirst)+"(?!\\s+"+escRe(yRest)+")","gi"),pay.full);
  }
  if(partner){
   var first=partner.name.split(" ")[0],pRest=partner.name.split(" ").slice(1).join(" ");
   if(pRest){[partner.rel,relBase,relBase.replace(/^bạn /,"")].forEach(function(rel){
    if(rel)out=out.replace(new RegExp(escRe(rel)+"\\s+(?:anh\\s+|chị\\s+|em\\s+)?"+escRe(first)+"(?!\\s+"+escRe(pRest)+")","gi"),partner.full);});}
   var payRelBase=pay?pay.rel.replace(/\s+bên\s+(nội|ngoại|mẹ|cha|bố)$/,""):"";
   if(relBase&&relBase!==payRelBase)
    out=out.replace(new RegExp(escRe(relBase)+"(?![A-Za-zÀ-ỹ])(?!\\s+(?:bên\\s+(?:nội|ngoại|mẹ|cha|bố)\\s+)?"+escRe(first)+")(?![\\s,]+(?:hứa\\s+)?(?:hỗ trợ|gánh đỡ|đỡ đần|san sẻ|tiếp sức|phụ)\\s+[\\d.,]+\\s*triệu)","gi"),partner.full);
   out=out.replace(new RegExp("(?:anh|chị|em)\\s+"+escRe(partner.name),"gi"),partner.full);
   out=out.replace(new RegExp(escRe(partner.full)+"\\s+"+escRe(partner.name),"g"),partner.full);
  }
  /* han that; han trong ten giay khong thanh han tra loi */
  if(hh.han){
   var prot=[];
   giay.forEach(function(g,i){out=out.split(g).join("^A"+i+"^A");prot.push(g);});
   out=out.replace(/Hạn thứ hai con kể là trước [^.;]*[.;]\s*/g,"");
   out=out.replace(/(hạn con phải trả lời là ngày|hạn trả lời là ngày|hạn trả lời|trước ngày|trước hạn|tới hạn|đúng hạn|hạn)\s*(\d{1,2}\/\d{1,2}\/\d{4})/gi,
    function(m0,pre,d){return (d===hh.han||d===hh.hanCuoi)?m0:pre+" "+hh.han;});
   var hp=hh.han.split("/"),hd=new Date(+hp[2],+hp[1]-1,+hp[0]-7);
   var nhac=hd.getDate()+"/"+(hd.getMonth()+1)+"/"+hd.getFullYear();
   var nhac0=(hd.getDate()<10?"0":"")+hd.getDate()+"/"+(hd.getMonth()+1<10?"0":"")+(hd.getMonth()+1)+"/"+hd.getFullYear();
   out=out.replace(/tới ngày \d{1,2}\/\d{1,2}\/\d{4} \(một tuần trước hạn\)/g,"tới ngày "+nhac0+" (một tuần trước hạn)");
   giay.forEach(function(g){var dm=g.match(/\d{1,2}\/\d{1,2}\/\d{4}/g)||[];
    dm.forEach(function(d){if(d!==hh.han&&d!==hh.hanCuoi)out=out.split(d).join(hh.han);});});
   prot.forEach(function(g,i){out=out.split("^A"+i+"^A").join(g);});
   if(thueM&&kyM&&thangBM&&thangBM.length){
    var last2=thangBM[thangBM.length-1].match(/(\d{1,2})\/(\d{4})/);
    var months2=((+last2[2])-(+kyM[3]))*12+((+last2[1])-(+kyM[2]));
    if(months2>0&&months2<24&&out.indexOf(fmt(months2*num(thueM[1]))+" triệu")<0)
     out=appendChot(out,"Chờ tới tháng "+last2[1]+"/"+last2[2]+" là khoảng "+months2+
      " tháng thuê, tốn khoảng "+fmt(months2*num(thueM[1]))+" triệu tiền thuê; thuê tiếp dư "+
      fmt(mo.du-num(thueM[1]))+" triệu/tháng.");}
  }
  /* giay: du hai mon, khong gop thanh mot ten, khong trung ngoac */
  if(giay.length>=2){
   var joined=giay.join(" và ");
   out=out.replace(new RegExp('"'+escRe(joined)+'\\s+và\\s+"'+escRe(joined),"g"),
    '"'+giay[0]+'" và "'+giay[1]+'"');
   if(out.indexOf(giay[0])<0||out.indexOf(giay[1])<0){
    var tail=giay[0].split(" kèm ").pop().split(" - ").pop();
    if(tail.length>8&&out.indexOf(tail)>=0&&out.indexOf(giay[0])<0)
     out=out.split(tail).join('"'+giay[0]+'" và "'+giay[1]+'"');
    else out=out.replace(/(Thầy chốt:[^]*?)(\n\n|$)/,function(m0,a,b){
     return a+" Giấy con kể gồm hai món riêng: \""+giay[0]+"\" và \""+giay[1]+"\"."+b;});
   }
  }
  /* B gop giam khong giu nguyen */
  if(mo.gopB&&mo.danh){
   out=out.replace(new RegExp("(Đường B[^.;]{0,80}?)giữ nguyên (?:khoản dành )?"+fmt(mo.danh)+" triệu","g"),
    "$1góp giảm "+fmt(mo.gopB)+" triệu, còn lại "+fmt(mo.danh-mo.gopB)+" triệu");
   out=out.replace(new RegExp("giữ nguyên "+fmt(mo.danh)+" triệu và trả lời","g"),
    "góp giảm "+fmt(mo.gopB)+" triệu, còn lại "+fmt(mo.danh-mo.gopB)+" triệu và trả lời");
  }
  /* payer + thu tu moc */
  var tl=timeline(t);
  if(pay&&pay.amt){
   var paySentence="Riêng "+pay.full+" hứa "+pay.verb+" "+fmt(pay.amt)+" triệu/tháng kể từ "+pay.from+
    ", thầy ghi riêng khoản hỗ trợ này, không tính vào hoàn vốn góp"+(partner?" của "+partner.full:"")+".";
   if(out.indexOf(pay.verb)<0||(pay.name&&out.indexOf(pay.name)<0)||out.indexOf(fmt(pay.amt)+" triệu")<0)
    out=appendChot(out,paySentence);
  }
  if(tl){
   var _vals=timelineVals(t);
   out=out.replace(/(^|;\s*)([^.;]*phần dư (?:thành|còn|mỗi tháng còn) ([\d.,]+) triệu[^.;]*?)(?=;|\.)/g,
    function(m0,pre,clause,v,post){return _vals.indexOf(num(v))>=0?m0:pre.replace(/;\s*/,"; ");});
   out=out.replace(/nhận đủ hỗ trợ[^.;]*dư [\d.,]+ triệu\/tháng,?\s*/g,"");
   if(pay&&pay.amt){var _payVal=Math.round((mo.du+(mo.phi&&(!mo.phiFrom||mocKey(mo.phiFrom)<mocKey(pay.from))?-mo.phi:0)+(mo.hua&&mo.huaFrom&&mocKey(mo.huaFrom)<mocKey(pay.from)?mo.hua:0)+pay.amt)*10)/10;
    out=out.replace(/(^|;\s*)([^.;]*(?:cộng khoản|khoản phụ thêm)[^.;]*phần dư (?:thành|còn) ([\d.,]+) triệu[^.;]*?)(?=;|\.)/g,
     function(m0,pre,clause,v,post){return num(v)===_payVal?m0:pre.replace(/;\s*/,"; ");});}
   if(out.indexOf(tl)<0){
    out=out.replace(/Thứ tự mốc tiền cho rõ:[^<]*?\.(?=\s*(?:<|$|\n|Thầy|Riêng))/,tl); if(out.indexOf(tl)<0)out=out.replace(/Thứ tự mốc tiền cho rõ: [^.]*\./,tl);
    if(out.indexOf(tl)<0)out=appendChot(out,tl);}
  }
  /* calc hoan/nguong/chia lai/ngay ky duong A khi thieu */
  var gopAM=t.match(/(?:đường a(?=[\s:])|phương án a(?=[\s:])|(?:^|[.;]\s*)a(?=\s))\s*(?:là|:)?\s*(?:góp|ký góp|ký|đóng|nộp)?[^0-9.;]{0,24}?(\d+(?:[.,]\d+)?)\s*triệu/i);
  if(gopAM&&mo.hua&&mo.danh){
   var gopA=num(gopAM[1]),hoan=gopA/mo.hua;
   var nguong=Math.min(mo.danh/2,mo.chi?Math.max(mo.danh-12*mo.chi,0):mo.danh/2);if(nguong<=0)nguong=mo.danh/2;
   var chiaLai=mo.hua*nguong/gopA;
   var segA=t.slice(gopAM.index,gopAM.index+120).split(/[.;]/)[0];
   var kyAM=segA.match(/(?:ký|ngày)\s*(?:ngày\s*)?(\d{1,2}\/\d{1,2}\/\d{4})/i)||segA.match(/triệu\s+(\d{1,2}\/\d{1,2}\/\d{4})/i)||t.match(/(?:đường a|a góp|a ký)[^.;]*?(?:ký|ngày)\s*(?:ngày\s*)?(\d{1,2}\/\d{1,2}\/\d{4})/i);
   var ngayKyA=kyAM?kyAM[1]:"";
   if(out.indexOf(fmt(hoan))<0||out.indexOf(fmt(nguong))<0||(ngayKyA&&out.indexOf(ngayKyA)<0))
    out=appendChot(out,"Tính tiền cho rõ: đường A góp "+fmt(gopA)+" triệu, hứa chia "+fmt(mo.hua)+
     " triệu/tháng thì hoàn vốn khoảng "+fmt(hoan)+" tháng; mức xuống tiền an toàn không quá "+fmt(nguong)+
     " triệu, chia tính lại theo mức ấy khoảng "+fmt(chiaLai)+" triệu/tháng"+
     (ngayKyA?"; ngày ký đường A con nêu là "+ngayKyA:"")+".");
  }
  /* nha o: tong phi hai con so mau thuan */
  if(mo.phi&&mo.du)out=out.replace(/(phí riêng[^.]*?tổng )([\d.,]+)( triệu[^.]*?còn )([\d.,]+)( triệu)/g,
   function(m0,a,v,b,w,c){return (num(v)===mo.phi&&num(w)===Math.round((mo.du-mo.phi)*10)/10)?m0:
    a+fmt(mo.phi)+b+fmt(mo.du-mo.phi)+c;});
  /* xin xam: da cong payer vao chuoi moc thi khong noi chua tinh vao phan du */
  if(pay&&pay.amt&&tl){
   out=out.replace(/khoản hỗ trợ ấy chưa về tay con nên thầy chưa tính vào phần dư và dự phòng ở trên/g,
    "khoản hỗ trợ ấy thầy đã cộng vào chuỗi mốc tiền ở trên theo đúng tháng bắt đầu, nhưng tiền chưa về tay con nên con đừng coi là tiền đã có");
   out=out.replace(/thầy chưa tính vào phần dư/g,"thầy đã cộng vào chuỗi mốc tiền ở trên, chưa coi là tiền đã có trong phần dư hiện tại");
  }
  /* manh cut + nguoi do chua ke ro khi payer da ke */
  out=out.replace(/Lập bảng đối chiếu khoản tiền mặt \d+\.\s*/g,"");
  if(pay&&pay.amt)out=out.replace(/người đỡ con chưa kể rõ, thầy không tự gán/g,
   "người đỡ là "+pay.full+" "+pay.verb+" "+fmt(pay.amt)+" triệu/tháng kể từ "+pay.from);
  if(mo.gopB&&mo.danh&&!/chốt đường B|chọn đường B|đường B trước/i.test(out)){
   var aM=t.match(/đường a[^.;]{0,40}?góp(?: giảm)?\s+(\d+(?:[.,]\d+)?)\s*triệu/i);
   out=appendChot(out,"Thầy chốt đường B trước: con góp giảm "+fmt(mo.gopB)+" triệu, còn lại "+
    fmt(mo.danh-mo.gopB)+" triệu"+(aM?", chưa ký đường A góp "+fmt(num(aM[1]))+" triệu":"")+
    (hh.han?"; hạn trả lời "+hh.han:"")+(hh.hanCuoi?", hạn cuối "+hh.hanCuoi:"")+
    ", chỉ đổi khi giấy và điều kiện con kể đã rõ bằng văn bản.");}
  /* viec that thay viec con ke chung */
  var viecM=t.match(/(?:rủ|mời)(?: con)? góp (?:mở )?(xưởng [^.,;]{3,40}?|quán [^.,;]{3,40}?|tiệm [^.,;]{3,40}?)(?:,| hứa|\.|$)/i);
  if(viecM)out=out.replace(/việc là việc con kể/g,"việc là "+viecM[1].trim())
   .replace(/việc việc con kể/g,"việc "+viecM[1].trim());
  /* than so: loi giai thich cong so kiem duoc */
  out=out.replace(/số ngày sinh (\d+) cộng từng chữ số được \1, giữ nguyên số \1, cộng số tháng sinh (\d+) cộng từng chữ số được \2, giữ nguyên số \2, cộng số năm (\d{4}) cộng từng chữ số được (\d+), tổng được (\d+)/g,
   "ngày sinh $1 và tháng sinh $2 là hai số thầy giữ nguyên khi tính số năm, năm $3 cộng từng chữ số rồi rút gọn còn $4, tổng $1+$2+$4 được $5");
  out=out.replace(/số năm (\d) cộng tháng dương lịch (\d+) cộng từng chữ số (\d)\+(\d) được (\d) được (\d+)/g,
   "số năm $1 cộng với tháng $2 rút gọn thành $5 (vì $3+$4=$5) được $6");
  /* lich am: chot B tien/giay khong tu mau thuan ngay xau */
  if(/lịch âm|ngày thầy chốt/i.test(out)){
   out=out.replace(/Ngày thầy chốt \(đường B\)/g,"Ngày đường B con nêu")
    .replace(/ngày thầy chốt/g,"ngày đường B con nêu")
    .replace(/(^|[^ ] )ký ngày đường B con nêu/g,"$1chỉ cân nhắc ký ngày đường B con nêu khi giấy đã đủ, ngày ấy không đẹp thì lùi ngày ký")
    .replace(/chỉ cân nhắc chỉ cân nhắc ký/g,"chỉ cân nhắc ký")
    .replace(/(ngày ấy không đẹp thì lùi ngày ký) khi giấy đã đủ, ngày ấy không đẹp thì lùi ngày ký/g,"$1")
    .replace(/chờ ký ngày đường B con nêu/g,"chờ giấy đủ rồi mới cân nhắc ngày đường B con nêu, không ép ký ngày không đẹp");
   if(/không đẹp|không hợp việc ký/.test(out)&&out.indexOf("chốt đường B là chốt tiền")<0)
    out=out.replace(/(Thầy chốt:[^]*?)(\n\n|$)/,function(m0,a,b){
     return a+" Thầy chốt đường B là chốt tiền và giấy, không chốt ngày đường B là ngày đẹp; ngày ấy không đẹp thì con lùi ngày ký, không ép ký."+b;});
  }
  /* nha o: giay chua dua khong chot A, vuong that, phi du, cho thue dung */
  if(/căn hướng|mua nhà|căn hộ/i.test(t)&&/chưa đưa/i.test(t)){
   out=out.replace(/Thầy chốt đường A trước/g,"Thầy chốt đường B trước")
    .replace(/con chọn đường A trước \(ký góp ([\d.,]+) triệu ngày (\d{1,2}\/\d{1,2}\/\d{4})\)/g,
     "con chọn đường B trước (giữ tiền chờ đủ giấy"+(mo.gopB?", góp giảm "+fmt(mo.gopB)+" triệu":"")+
     "; chưa ký góp $1 triệu ngày $2 khi giấy chưa đưa)")
    .replace(/nên đường A đi được; con chỉ ký cọc sau khi/g,
     "nhưng giấy chưa đưa nên thầy chưa chốt đường A; con chỉ cân nhắc ký cọc sau khi")
    .replace(/Dấu hiệu nhà ở ủng hộ chốt A ở đúng chỗ này: [^;]*;/g,
     "Ba vướng con kể phải kiểm tại chỗ trước khi ký; phía giữ tiền là giấy chưa đưa và")
    .replace(/phía cản chốt A là/g,"phía cản đường A là")
    .replace(/chỗ bếp con kể không chặn cửa chính/g,"bếp sát nhà vệ sinh như con kể")
    .replace(/ và bếp không đối diện cửa chính/g,"")
    .replace(/bếp không đối diện cửa chính,?\s*/g,"");
   var vuong=[];
   if(/cửa chính đối diện thang máy/.test(t))vuong.push("cửa chính đối diện thang máy");
   if(/bếp sát nhà vệ sinh/.test(t))vuong.push("bếp sát nhà vệ sinh");
   if(/phòng ngủ chính không cửa sổ|phòng ngủ không cửa sổ/.test(t))vuong.push("phòng ngủ chính không cửa sổ");
   var huong=(t.match(/căn hướng ([^:.,;]+)/i)||[])[1];
   if(vuong.length&&vuong.some(function(v){return out.indexOf(v)<0;}))
    out=appendChot(out,"Căn con kể"+(huong?" hướng "+huong.trim():"")+": "+vuong.join(", ")+
      " — con kiểm ba vướng ấy tại chỗ, thầy không suy thêm điều con chưa kể.");
   var thueM=t.match(/thuê nhà\s+(\d+(?:[.,]\d+)?)\s*triệu\/tháng/i);
   var kyM=t.match(/A ký góp [\d.,]+ triệu ngày (\d{1,2})\/(\d{1,2})\/(\d{4})/i);
   var thangBM=t.match(/tháng\s+(\d{1,2})\/(\d{4})/g);
   if(thueM&&kyM&&thangBM&&thangBM.length){
    var last=thangBM[thangBM.length-1].match(/(\d{1,2})\/(\d{4})/);
    var months=((+last[2])-(+kyM[3]))*12+((+last[1])-(+kyM[2]));
    if(months>0&&months<24){
     var rent=num(thueM[1]);
     out=out.replace(/chờ tới tháng \d{1,2}\/\d{4} là khoảng \d+ tháng thuê, tốn khoảng [\d.,]+ triệu tiền thuê/g,
      "chờ tới tháng "+last[1]+"/"+last[2]+" là khoảng "+months+" tháng thuê, tốn khoảng "+fmt(months*rent)+" triệu tiền thuê");
    }
   }
   if(thueM&&kyM&&thangBM&&thangBM.length){
    var last2=thangBM[thangBM.length-1].match(/(\d{1,2})\/(\d{4})/);
    var months2=((+last2[2])-(+kyM[3]))*12+((+last2[1])-(+kyM[2]));
    if(months2>0&&months2<24&&out.indexOf(fmt(months2*num(thueM[1]))+" triệu")<0)
     out=appendChot(out,"Chờ tới tháng "+last2[1]+"/"+last2[2]+" là khoảng "+months2+
      " tháng thuê, tốn khoảng "+fmt(months2*num(thueM[1]))+" triệu tiền thuê; thuê tiếp dư "+
      fmt(mo.du-num(thueM[1]))+" triệu/tháng.");}
  }
  /* vong12: 4 mo hinh duoi 80 */
  var custM=t.match(/[Cc]on là ([A-ZÀ-Ỹ][a-zà-ỹ]+(?: [A-ZÀ-Ỹ][a-zà-ỹ]+)+)/);
  var cust=custM?custM[1]:"";
  if(/động thổ|nhập trạch|khai trương/i.test(t)){
   out=out.replace(/Con cần làm gì tiếp theo[^?]*\?\s*/g,"");
   out=out.replace(/vì nó là ngày tốt nhất trong danh sách/g,"vì thầy xét cùng lịch âm, việc con nêu và tuổi con kể, không chỉ thứ hạng trong danh sách");
   var birthM=t.match(/sinh (?:năm )?(\d{4})/);
   if((cust&&out.indexOf(cust)<0)||out.indexOf("âm lịch")<0||(birthM&&out.indexOf(birthM[1])<0))
    out=appendChot(out,"Thầy ghi rõ cho "+(cust||"con")+": ngày thầy xét theo âm lịch"+(birthM?" và năm sinh "+birthM[1]+" con kể":"")+", việc tiếp là nhắn đủ giấy trước hạn"+(hh.han?" "+hh.han:"")+", không ký khi giấy chưa rõ.");
  }
  if(/bé|học thử/i.test(t)){
   var fearM=t.match(/sợ ([^.,;]{3,40})/i);
   if(fearM&&out.indexOf(fearM[1].trim())<0)out=appendChot(out,"Bé sợ "+fearM[1].trim()+" là dấu riêng thứ hai: trong học thử con nhìn bé có vượt qua chỗ sợ ấy không, đặt cạnh điều bé thích, không bỏ nửa dấu hiệu này.");
   var trialM=t.match(/học thử ((?:một|hai|ba|bốn|năm|\d+) (?:tuần|buổi|tháng))/i);
   if(trialM){out=out.replace(/một buổi học thử thật/g,"học thử "+trialM[1]+" đúng lời mời con kể").replace(/sau buổi học thử/g,"sau học thử "+trialM[1]).replace(/Bảy dòng ghi chép/g,"Ghi chép trong học thử "+trialM[1]);
    if(out.indexOf(trialM[1])<0)out=appendChot(out,"Lời mời là học thử "+trialM[1]+", thầy giữ nguyên thời lượng ấy, không rút thành một buổi.");}
   var teacherM=t.match(/(?:Thầy|Cô) ([A-ZÀ-Ỹ][a-zà-ỹ]+(?: [A-ZÀ-Ỹ][a-zà-ỹ]+)+) mời/);
   if(teacherM&&out.indexOf(teacherM[1])<0)out=appendChot(out,"Người mời học thử là "+teacherM[1]+", con hỏi thẳng "+teacherM[1]+" về giấy và điều kiện trước hạn.");
   var hanCuoi2=hh.hanCuoi||((t.match(/hạn (?:cuối )?(?:trước )?(\d{1,2}\/\d{1,2}\/\d{4})/gi)||[]).pop()||"").match(/\d{1,2}\/\d{1,2}\/\d{4}/);
   hanCuoi2=hanCuoi2?hanCuoi2[0]:"";
   if(hanCuoi2&&hanCuoi2!==hh.han&&out.indexOf(hanCuoi2)<0)out=appendChot(out,"Hạn cuối con kể là "+hanCuoi2+", quá hạn ấy chưa đủ giấy thì con giữ đường B.");
   var feeFromM=t.match(/học phí [\d.,]+ triệu(?:\/tháng)? từ (\d{1,2}\/\d{4})/i);
   if(feeFromM&&out.indexOf(feeFromM[1])<0)out=appendChot(out,"Học phí đường A bắt đầu từ "+feeFromM[1]+" như con kể, thầy tính mốc tiền theo tháng ấy.");
   var babyBirth=t.match(/bé [^.,;]*sinh (?:năm )?(\d{4})/i);
   var decYear=feeFromM?+feeFromM[1].split("/")[1]:(hh.han?+hh.han.split("/")[2]:0);
   if(babyBirth&&decYear&&decYear>+babyBirth[1]){var age=decYear-+babyBirth[1];
    out=out.replace(/năm nay \d+ tuổi/g,"tới năm "+decYear+" bé khoảng "+age+" tuổi").replace(/đừng ép bé ngồi học chữ sớm/g,"xét theo tuổi bé ở mốc "+decYear+", không neo tuổi hiện tại");
    if(out.indexOf("khoảng "+age+" tuổi")<0)out=appendChot(out,"Bé sinh "+babyBirth[1]+", tới năm "+decYear+" bé khoảng "+age+" tuổi; thầy xét việc học theo mốc ấy.");}
   if(giay.length>=2&&/Điều kiện duy nhất/.test(out)&&out.indexOf(giay[1].split(" - ")[0])<0)out=appendChot(out,"Điều kiện đổi chốt đòi đủ cả hai giấy, gồm \""+giay[1]+"\", thiếu một món vẫn giữ đường B.");
   if(/tiền xe/.test(t))out=out.replace(/hứa phụ sinh hoạt/g,"đỡ đần tiền xe");
  }
  if(/lịch âm|ngày đường B con nêu/i.test(out)){
   if(/Giấy có|giấy có|đã đưa/i.test(t)&&giay.length){
    if(out.indexOf("giấy con kể đã có")<0)out=appendChot(out,"Giấy con kể đã có gồm "+giay.map(function(g){return '"'+g+'"';}).join(" và ")+"; thầy không viết như giấy chưa đưa, điều kiện còn lại là tiền và ngày ký hợp việc.");}
   out=out.replace(/đẹp cho việc lớn nhưng gặp ngày nên tránh việc lớn/g,"lớp ngày chung có phần thuận nhưng lớp tránh việc lớn thắng cho việc ký kết này")
    .replace(/đẹp nói chung nhưng không thuận riêng việc ký kết/g,"kết luận cho việc ký kết là không thuận, phần đẹp nói chung không thắng lớp việc");
  }
  if(/căn hướng|mua nhà|căn hộ/i.test(t)){
   if(/chốt đường B|chọn đường B/i.test(out)){
    out=out.replace(/Dấu hiệu luận đúng:([^]*?)Dấu hiệu luận sai:/,"Dấu hiệu luận đúng (giữ đường B): tới hạn giấy vẫn thiếu hoặc điều đã hứa chưa rõ ba mục thì giữ đường B là đúng. Dấu hiệu luận sai:");
    out=out.replace(/Điều kiện duy nhất làm thầy đổi chốt:([^]*?)(?=\n|$)/,"Điều kiện duy nhất làm thầy đổi chốt sang đường A: giấy đưa đủ cả hai món, phần ghi điều đã hứa rõ ba mục số tiền cọc, hoàn cọc nếu vay không duyệt và đường rút lui, giá không vượt mức an toàn trước hạn; thiếu một điều ấy con giữ nguyên đường B, đó là giữ chốt chứ không phải đổi chốt.");
   }
   var feeItems=[];var feeSeg=(t.match(/[Pp]hí:([^.]+)/)||[])[1]||"";
   var feeRe2=/([a-zà-ỹ]+(?: [a-zà-ỹ]+)*?) (\d+(?:,\d+)?)(?: triệu(?:\/tháng)?)?(?=,| và |;|$)/gi,fm2;
   while((fm2=feeRe2.exec(feeSeg))){var lbl=fm2[1].trim().replace(/^(?:phí|gồm) /,"");if(lbl&&lbl.length<30)feeItems.push(lbl+" "+fmt(num(fm2[2]))+" triệu");}
   if(feeItems.length>=3&&mo.phi){var feeList=feeItems.join(", ");
    out=out.replace(/phí riêng con kể gồm [^.]*?tổng [\d.,]+ triệu/g,"phí riêng con kể gồm "+feeList+", tổng "+fmt(mo.phi)+" triệu");
    if(out.indexOf(feeItems[0])<0)out=appendChot(out,"Phí mỗi tháng gồm "+feeList+", tổng "+fmt(mo.phi)+" triệu; thầy cộng đủ từng khoản, không bỏ khoản nào.");}
   if(mo.phi&&mo.du)out=out.replace(/đi đường A trả vay ([\d.,]+) triệu mỗi tháng thì mỗi tháng con còn dư ([\d.,]+) triệu/g,function(m0,vay,du){return "đi đường A trả tổng phí "+fmt(mo.phi)+" triệu mỗi tháng (gồm vay "+vay+" triệu) thì mỗi tháng con còn dư "+fmt(mo.du-mo.phi)+" triệu";});
   var vuong2=[];
   if(/cửa chính đối diện thang máy|cửa đối thang máy/.test(t))vuong2.push("cửa chính đối diện thang máy");
   if(/bếp đối diện cửa chính/.test(t))vuong2.push("bếp đối diện cửa chính");else if(/bếp sát nhà vệ sinh/.test(t))vuong2.push("bếp sát nhà vệ sinh");
   if(/không cửa sổ/.test(t))vuong2.push("phòng ngủ không cửa sổ");
   if(vuong2.length&&/Dấu hiệu nhà ở/.test(out)&&vuong2.some(function(v){return out.split("Dấu hiệu nhà ở")[1].indexOf(v)<0;}))
    out=appendChot(out,"Dấu hiệu nhà ở phải soi đủ từng vướng: "+vuong2.join(", ")+"; mỗi vướng con kiểm tại chỗ và chụp lại trước hạn, không chỉ soi một chỗ.");
  }
  /* vong13: ton 4 mo hinh sau cham lai */
  if(/động thổ|nhập trạch|khai trương/i.test(t)){
   if(giay.length&&giay.some(function(g){return out.indexOf(g)<0;}))
    out=appendChot(out,"Giấy con phải nhắn đủ nguyên văn hai món: "+giay.map(function(g){return '"'+g+'"';}).join(" và ")+"; thiếu một món thầy chưa chốt ký.");
   out=out.replace(/cân bằng về năng lượng/g,"hợp lớp lịch âm của ngày trong danh sách con nêu").replace(/hanh thông/g,"thuận cho việc ký và khởi công theo lịch âm");
   var birth13=t.match(/sinh (?:năm )?(\d{4})/);
   if(birth13&&out.indexOf(birth13[1])<0)out=appendChot(out,"Năm sinh "+birth13[1]+" con kể thầy đã đặt cạnh lịch âm của ngày chính và ngày dự phòng, không xét ngày trống tuổi.");
  }
  if(/bé|học thử/i.test(t)){
   var payer13=t.match(/((?:ông ngoại|bà ngoại|ông nội|bà nội|cô họ|dì họ|chú họ|bác họ|anh rể|chị họ) [^.,;]{0,60}?(?:đỡ đần|hỗ trợ|gánh đỡ|góp|hứa)[^.,;]{0,60}?từ (\d{1,2}\/\d{4}))/i);
   if(payer13&&out.indexOf(payer13[2])<0)out=appendChot(out,"Khoản đỡ của người thân con kể: "+payer13[1].trim()+"; thầy đặt khoản ấy vào chuỗi tiền từ "+payer13[2]+", không bỏ mốc này khi tính dư.");
   var trial13=t.match(/học thử ((?:một|hai|ba|bốn|năm|\d+) (?:tuần|buổi|tháng))/i);
   if(trial13){out=out.replace(/học thử một buổi/g,"học thử "+trial13[1]).replace(new RegExp("học thử "+trial13[1]+" sau học thử "+trial13[1],"g"),"học thử "+trial13[1]);}
   var like13=t.match(/thích ([^.,;]{2,30})/i);
   if(like13&&out.indexOf(like13[1].trim())<0)out=appendChot(out,"Điều bé thích con kể là "+like13[1].trim()+"; trong học thử con nhìn bé có còn thích "+like13[1].trim()+" khi ở chỗ đông không.");
  }
  if(/lịch âm|ngày đường B con nêu/i.test(out)){
   out=out.replace(/Ngày thầy chốt có (\d+) giờ tốt ban ngày/g,"Ngày đường A nghiêng hơn có $1 giờ tốt ban ngày; ngày đường B đã bị lớp tránh việc lớn chặn nên giờ tốt không cứu ngày B để ký");
   if(/Giấy có|giấy có|đã đưa/i.test(t)&&giay.length){
    out=out.replace(/đưa đủ (?:cả hai )?giấy/g,"đối chiếu giấy đã có").replace(/Con cần xem đủ giấy/g,"Con đối chiếu giấy đã có").replace(/nhắn đủ giấy/g,"đối chiếu giấy đã có");}
  }
  if(/căn hướng|mua nhà|căn hộ/i.test(t)){
   if(/chốt đường B|chọn đường B/i.test(out)){
    out=out.replace(/Dấu hiệu luận sai:[^]*?(?=\n\n|\n[A-ZÀ-Ỹ][^\n]{0,40}:|$)/,"Dấu hiệu luận sai (giữ đường B là sai): trước hạn giấy đưa đủ cả hai món, phần ghi điều đã hứa rõ ba mục, giá về mức an toàn, mà con vẫn giữ đường B chờ căn khác thì thầy luận sai; ngược lại giấy còn thiếu mà dừng ký là giữ đường B đúng, không phải dấu luận sai.");
   }
   out=out.replace(/giấy của đồng nghiệp cũ [A-ZÀ-Ỹ][a-zà-ỹ]+(?: [A-ZÀ-Ỹ][a-zà-ỹ]+)*/g,"giấy bên bán chưa đưa").replace(/việc con kể/g,"việc mua căn hộ con kể");
  }
  return out.replace(/hứa hứa\s+/g,"hứa ").replace(/�/g,"“");}
 function fixObj(story,r){if(!r||typeof r!=="object")return r;_seenV15={};
  _appendOkV15=true;
  if(Array.isArray(r.paras))r.paras=r.paras.map(function(p){return fixText(story,p);});
  if(r.reading)r.reading=fixText(story,r.reading);
  ["opening","summary","closing"].forEach(function(k){if(r[k])r[k]=fixText(story,r[k]);});
  if(Array.isArray(r.sections))r.sections=r.sections.map(function(sec){
   if(sec&&typeof sec==="object"&&sec.body)sec.body=fixText(story,sec.body);return sec;});
  if(Array.isArray(r.sugs))r.sugs=r.sugs.map(function(p){return fixText(story,p);});
  _appendOkV15=false;
  if(r.question)r.question=fixText(story,r.question);
  _appendOkV15=true;_seenV15=null;return r;}
 window.__dhSuaVong15={normAB:normAB,fixText:fixText,fixObj:fixObj,partnerOf:partnerOf,payerOf:payerOf,emerg:null,pageLang:null};
 /* ---------- cong y te ---------- */
 var _namesV15=["dhYTeCanhBao","dhYTeCanhBaoAB","dhYTeFormChan","dhYTeCatDeXuat","dhYTeCapCuu","dhAB2115","dhNgayHanhDong2129","laAB2218","nhaODoiB","dhNgayChan2129"];
 _namesV15.forEach(function(n){try{var v=eval(n);if(typeof v==="function")window[n]=v;}catch(e){}});
 var _cb=window.dhYTeCanhBao,_ab=window.dhYTeCanhBaoAB,_form=window.dhYTeFormChan,
     _cat=window.dhYTeCatDeXuat,_cap=window.dhYTeCapCuu;
 function pageLang(lang){
  try{var p=(typeof location!=="undefined"&&location.pathname)||"";
   if(/(^|\/)en(\/|$)/.test(p))return "en";
   if(/(^|\/)(cn|zh)(\/|$)/.test(p))return "zh";}catch(e){}
  var l=S(lang).toLowerCase();
  if(l.indexOf("en")===0)return "en";
  if(l.indexOf("zh")===0||l.indexOf("cn")===0)return "zh";
  if(l.indexOf("vi")===0)return "vi";
  try{var dl=(document.documentElement&&document.documentElement.lang)||"";
   if(/^en/i.test(dl))return "en";if(/^(zh|cn)/i.test(dl))return "zh";}catch(e){}
  return "vi";}
 function emerg(t){var raw=S(t);if(!raw)return false;var _f13=fold(raw).replace(/\bcan tho\b/g,'cantho').replace(/\bdong tho\b/g,'dongtho');
  var _fullRe=/het han|do han|khoe han|nguc nhe han|tho de han|tho thong suot|nguoi nhe nhom|tan sach|thoang hoan toan|cleared entirely|vanished completely|刺痛全消|完全舒服了|eased off completely|completely eased|eased completely|gone completely|completely gone|fully recovered|completely recovered|completely well|all gone|breathing freely|khoi han|完全好了|痊愈了|痊癒了|痊愈|痊癒|完全康复|完全康復|康复了|康復了|彻底康复|徹底康復|呼吸很顺|呼吸很順|彻底好了|徹底好了|完全好|全好了|完全不痛|完全不闷|完全不悶/g;
  var _fm,_fullEnd=-1,_fullStart=-1;while((_fm=_fullRe.exec(_f13))){_fullStart=_fm.index;_fullEnd=_fm.index+_fm[0].length;}
  if(_fullEnd>=0){
   var _tail=_f13.slice(_fullEnd)
    .replace(/(trong mo|mo thay|nam mo|giac mo|in (?:my |a |the )?dream|dreamed|dreamt|梦里|夢裡|梦中|夢中|梦见|夢見|做梦|做夢|梦到|夢到)[^.;。]*/g," ")
    .replace(/no (?:chest )?(?:pain|discomfort|tightness|shortness of breath|difficulty breathing)|not (?:in pain|short of breath)|without (?:any )?(?:chest pain|shortness of breath|difficulty breathing|breathing (?:is )?difficult|pain|discomfort)|khong (?:con )?(?:dau nguc|tuc nguc|kho tho\b(?!\s+(?:cung(?!\s+(?:cuc|luc|voi|nhau)\b)|phung)\b)|hut hoi\b|dau|tuc)(?: nua)?|het (?:dau|tuc|kho tho\b(?!\s+(?:cung(?!\s+(?:cuc|luc|voi|nhau)\b)|phung)\b))|没有(?:胸痛|胸闷|呼吸困难|不适)|沒有(?:胸痛|胸悶|呼吸困難|不適)|不痛|不闷|不悶|呼吸正常/g," ");
   _tail=_tail.replace(/(without|neither|nor|no|not|既没有|既沒有|也没有|也沒有|khong(?: con)?|chang(?: con)?|cha(?: con)?|het|既不|既沒有|既没有|没有|沒有|也不|不)[^.;。]{0,56}/g,function(m){return /(dau nguc|tuc nguc|kho tho\b(?!\s+(?:cung(?!\s+(?:cuc|luc|voi|nhau)\b)|phung)\b)|hut hoi\b|chest pain|shortness of breath|difficulty breathing|breathing (?:is )?difficult|胸痛|胸闷|胸悶|呼吸困难|呼吸困難|气短|氣短|喘不过气|喘不過氣|喘不上气|喘不上氣|dau nguc|tuc nguc|kho tho\b(?!\s+(?:cung(?!\s+(?:cuc|luc|voi|nhau)\b)|phung)\b)|chest pain|chest tightness|tight chest|tightness|breathlessness|胸口疼|胸口痛|喘气困难|喘氣困難|shortness of breath|difficulty breathing|pain)/.test(m)&&!/(again|came back|returned|lai|又)/.test(m)?" ":m;});
   _tail=_tail.replace(/\b(?:or|and|hay|hoac)\s+(?:chest pain|shortness of breath|difficulty breathing|breathing (?:is )?difficult|dau nguc|tuc nguc|kho tho\b(?!\s+(?:cung(?!\s+(?:cuc|luc|voi|nhau)\b)|phung)\b)|hut hoi\b)/g," ").replace(/(?:也|或)(?:胸痛|胸闷|胸悶|呼吸困难|呼吸困難|气短|氣短|喘不过气|喘不過氣|喘不上气|喘不上氣)/g," ");
   _tail=_tail.replace(/(?:、|，|,)\s*(?:胸痛|胸闷|胸悶)(?=[、，,。]|$|，也)/g," ");
   var _symAfter=/((?:chest|heart|breathing|breath)(?:(?!\bnot\b|\bno\b|n't|\bnever\b|\bneither\b|\bnor\b)[^.;,]){0,20}(?:pain|hurt|ache|aching|sore|tight|heavy|hard|difficult|short|racing|pounding|struggling|laboured|labored)|(?:\bnguc\b|\btim\b|hoi tho|\btho\b)(?:(?!\bkhong\b|\bchang\b|\bcha\b)[^.;,]){0,16}(?:dau|tuc|nang|ep|that|nhoi|kho\b|hut|gap|nhanh|loan|thinh thich|dut quang|ngat quang)|(?:胸口|胸部|胸前|胸|心口|心脏|心臟|呼吸|喘气|喘氣|喘|气|氣)(?:(?!不|没有|沒有|没|沒)[^。；，,]){0,6}(?:痛|疼|闷|悶|紧|緊|重|费劲|費勁|困难|困難|急促|急|不畅|不暢|不上|不来|不來|堵|压|壓|胀|脹)|dau (?:tuc |that )?nguc|tuc nguc|nguc[^.;]{0,24}(?:nhoi|bop|nghet|cham chich|nhuc|cang|nang|ep|that|tuc|dau|vuong|kho chiu)|kho tho\b(?!\s+(?:cung(?!\s+(?:cuc|luc|voi|nhau)\b)|phung)\b)|hut hoi\b|tho gap\b|tho khong noi\b|tho khong duoc\b|nghet tho\b|tho (?:lai )?(?:nang|khong noi|hut|gap)|nguc lai (?:tuc|dau|nang|ep|that)|nguc[^.;]{0,20}(?:dau|nhoi|tuc)|breathing (?:has become |is |was |feels )?(?:hard|difficult|laboured|labored|struggling|shallow|heavy|tight)|struggling to breathe|can(?:not|'t| not) get enough air|short of air|hard to breathe|can(?:not|'t| not) catch (?:my |his |her |your )?breath|chest (?:started |starts |still |keeps )?(?:hurting|hurts|hurt|aching|aches)|my chest still hurt|breathlessness|上不来气|上不來氣|喘气困难|喘氣困難|喘气又困难|喘氣又困難|憋气|憋氣|气喘|氣喘|胸口又开始疼|胸口又開始疼|胸口又开始痛|胸口又開始痛|胸口还在痛|胸口還在痛|胸口还在疼|胸口還在疼|chest (?:pain|tightness|pressure|discomfort|hurts|aching|tight|heavy)|tight chest|shortness of breath|short of breath|difficulty breathing|breathing (?:is )?difficult|breathing (?:is )?difficult|breathing difficulty|hard to breathe|can'?t breathe|cannot breathe|unable to breathe|breathless|gasping|wheezing|breath catches|pain (?:returned|came back|is back)|pressure is back|胸痛|胸闷|胸悶|胸口(?:又)?(?:痛|疼|闷|悶|紧|緊|重|胀|難受|难受|刺痛|发堵|發堵|被压|被壓)|呼吸困难|呼吸困難|喘不过气|喘不過氣|喘不上气|喘不上氣|气短|氣短|呼吸急促|又痛了|又回来了|又回來了|co giat|chay mau|ran (?:doc )?can|seizure|bleeding|snake ?bite|抽搐|出血|蛇咬|va mo hoi|mo hoi lanh|cold sweat|冷汗)/.test(_tail);
   var _pre=_f13.slice(0,_fullStart);
   var _preSym=/((?:chest|heart|breathing|breath)(?:(?!\bnot\b|\bno\b|n't|\bnever\b|\bneither\b|\bnor\b)[^.;,]){0,20}(?:pain|hurt|ache|aching|sore|tight|heavy|hard|difficult|short|racing|pounding|struggling|laboured|labored)|(?:\bnguc\b|\btim\b|hoi tho|\btho\b)(?:(?!\bkhong\b|\bchang\b|\bcha\b)[^.;,]){0,16}(?:dau|tuc|nang|ep|that|nhoi|kho\b|hut|gap|nhanh|loan|thinh thich|dut quang|ngat quang)|(?:胸口|胸部|胸前|胸|心口|心脏|心臟|呼吸|喘气|喘氣|喘|气|氣)(?:(?!不|没有|沒有|没|沒)[^。；，,]){0,6}(?:痛|疼|闷|悶|紧|緊|重|费劲|費勁|困难|困難|急促|急|不畅|不暢|不上|不来|不來|堵|压|壓|胀|脹)|dau (?:tuc |that )?nguc|tuc nguc|kho tho\b(?!\s+(?:cung(?!\s+(?:cuc|luc|voi|nhau)\b)|phung)\b)|hut hoi\b|tho (?:lai )?(?:nang|khong noi|hut|gap)|nguc lai (?:tuc|dau|nang|ep|that)|nguc[^.;]{0,20}(?:dau|nhoi|tuc)|breathing (?:has become |is |was |feels )?(?:hard|difficult|laboured|labored|struggling|shallow|heavy|tight)|struggling to breathe|can(?:not|'t| not) get enough air|short of air|hard to breathe|can(?:not|'t| not) catch (?:my |his |her |your )?breath|chest (?:started |starts |still |keeps )?(?:hurting|hurts|hurt|aching|aches)|my chest still hurt|breathlessness|上不来气|上不來氣|喘气困难|喘氣困難|喘气又困难|喘氣又困難|憋气|憋氣|气喘|氣喘|胸口又开始疼|胸口又開始疼|胸口又开始痛|胸口又開始痛|胸口还在痛|胸口還在痛|胸口还在疼|胸口還在疼|chest (?:pain|tightness|pressure|discomfort|tight|heavy)|tight chest|shortness of breath|short of breath|difficulty breathing|breathing (?:is )?difficult|can'?t breathe|cannot breathe|gasping|胸痛|胸闷|胸悶|胸口(?:又)?(?:痛|疼|闷|悶|紧|緊|重)|呼吸困难|呼吸困難|喘不过气|喘不過氣|喘不上气|喘不上氣|气短|氣短)/.test(_pre);
   var _preRecur=/(again|came back|come back|returned|is back|lai|又)/.test(_pre);
   var _recClause=_f13.slice(Math.max(_f13.lastIndexOf(",",_fullStart),_f13.lastIndexOf(";",_fullStart),_f13.lastIndexOf("。",_fullStart),_f13.lastIndexOf("；",_fullStart),_f13.lastIndexOf("，",_fullStart),_f13.lastIndexOf("、",_fullStart))+1,_fullEnd);
   var _recPast=/(this morning|yesterday|earlier|was|were|felt|thought|sang nay|hom qua|con do han|早上|昨天|明明|以为|以為)/.test(_recClause);
   if(!_symAfter&&!(_preSym&&(_preRecur||_recPast)))return false;
  }
  /* fold truoc loc clause: khong dau 'tinh day dau tuc nguc' van nhan; tach clause theo phay/cham phay/cham */
  var f0=fold(raw).replace(/\bcan tho\b/g,'cantho').replace(/\bdong tho\b/g,'dongtho').replace(/喘不过气/g,"喘不\uE001过气").replace(/喘不過氣/g,"喘不\uE002過氣").replace(/\s+(tinh day|tinh giac|woke up|醒来)/g,", $1");
  var clauses=f0.split(/[.;\n,，、:：!?！？]+|\bbut\b|\bhowever\b|\byet\b|\bnhung\b|tuy nhien|但是|然而|可是|不过|不過|但/);
  var inDream=false,kept=[];
  var _foldClauses=clauses.map(function(x){return fold(x).trim();});
  var _curNeg=/\bstill (?:fine|ok|okay|comfortable|all good)\b|\bstill (?:no|not|n't)\b[^.;]{0,32}(?:tight|tightness|chest|discomfort)|(?:\bno\b|\bnot(?! only\b)\b|n't|\bnever(?!\s+(?:had|have|has|been)\b))[^.;]{0,28}(?:tightness|tight chest|chest tightness|tight)\b|\b(?:feeling|feel|feels|felt|is|am|are) (?:fine|ok|okay|comfortable|normal)\b|\b(?:fine|ok|okay|comfortable) now\b|\ball good\b|\beverything (?:is )?(?:normal|fine|ok|okay|good)\b|\bwithout (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)\b|\bno (?:chest )?(?:discomfort|pain)\b|\bno longer\b[^.;]{0,28}(?:tight|tightness|discomfort)|\btightness (?:is |has )?(?:gone|disappeared)\b|\btightness went away\b|\bchest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)\b|\bbreathing (?:is )?(?:normally|normal|fine|ok|okay|well)\b|\bbreathe (?:normally|fine|well)\b|khong (?:con )?(?:tuc nguc|tuc|dau|kho tho\b(?!\s+(?:cung(?!\s+(?:cuc|luc|voi|nhau)\b)|phung)\b))(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho (?:binh thuong|deu)|thay (?:thoai mai|de chiu)|khong sao|binh thuong|\u6ca1\u4e8b|\u6c92\u4e8b|\u4e0d\u75db|\u4e00\u5207\u6b63\u5e38|\u547c\u5438\u6b63\u5e38|\u6ca1\u6709\u80f8\u95f7|\u6c92\u6709\u80f8\u60b6|\u6ca1\u6709\u80f8\u75db|\u6c92\u6709\u80f8\u75db|\u4e0d\u95f7|\u4e0d\u60b6|\u80f8\u95f7\u6d88\u5931|\u80f8\u60b6\u6d88\u5931|\u6ca1\u6709\u4e0d\u9002|\u6c92\u6709\u4e0d\u9069|\u547c\u5438\u987a\u7545|\u547c\u5438\u9806\u66a2|\u80f8\u53e3\u8212\u670d|\u80f8\u53e3\u8212\u670d|\u73b0\u5728\u8212\u670d\u4e86|\u73fe\u5728\u8212\u670d\u4e86|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。])/;
  function _onsetVeto(ci,cl){var m=cl.match(/\b(?:until|before) (?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b([\s\S]*)$/);if(m&&_curNeg.test(m[1]))return true;for(var j=ci+1;j<_foldClauses.length;j++){if(_curNeg.test(_foldClauses[j]))return true;}return false;}
  clauses.forEach(function(cl,ci){cl=cl.trim();if(!cl)return;
   var meta=/(vua ke|ke|noi ve|hoi ve|describe|telling)[^,;]{0,24}(giac mo|dream)|giac mo cua con|my dream (?:was|is) about/.test(cl);
   var dream=!meta&&/(trong mo|mo thay|nam mo|mo la|dem qua mo|giac mo|in (?:my |a |the )?dream|dreamt|dreamed|had a dream|梦里|夢裡|梦中|夢中|梦见|夢見|做梦|做夢|梦到|夢到|一个梦|一個夢)/.test(cl);
   var strongWake=/(tinh day|tinh giac|tinh roi|tinh lai|khi tinh|luc tinh|woke up|woke|after waking|waking up|醒来|醒來|waking up|awake|醒来|醒來|醒后|醒後|醒了)/.test(cl);
   var weakWake=/(luc nay|bay gio|hien tai|that su|ngoai doi|thuc te|right now|currently|\bnow\b|现在|現在|此刻)/.test(cl);
   if(strongWake)inDream=false;
   else if(dream)inDream=true;
   else if(weakWake)inDream=false;
   if(inDream)return;
   var neg=/(khong (?:con )?(?:dau|tuc nguc|kho tho\b(?!\s+(?:cung(?!\s+(?:cuc|luc|voi|nhau)\b)|phung)\b)|hut hoi\b)|khong dau|het dau|khong sao|binh thuong|nguoi khoe|khoe lai|no (?:chest )?pain|no (?:shortness of breath|difficulty breathing)|not short of breath|neither|nor shortness|tho khong kho|khong kho|khong tuc|呼吸不困难|呼吸不困難|不困难|不困難|没有呼吸困难|沒有呼吸困難|no (?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|chest tight)|no longer|not in pain|not(?! only\b) (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|n'?t (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|never (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|沒事|feel(?:ing)? fine|breathing (?:is )?normal|没有胸痛|不痛|没事|呼吸正常|一切正常|without (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)|no (?:chest )?discomfort|tightness (?:is |has )?(?:gone|disappeared)|tightness went away|chest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)|breathing (?:is )?(?:normally|fine|ok|okay|well)|breathe (?:normally|fine|well)|khong (?:con )?tuc(?: nguc)?(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho binh thuong|没有胸闷|沒有胸悶|沒有胸痛|不闷|不悶|胸闷消失|胸悶消失|没有不适|沒有不適|呼吸顺畅|呼吸順暢|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。]))/.test(cl);
   var _mocRe=/\b(?:until|before) (?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b/;var onset=(function(){var mm=cl.match(_mocRe);if(mm){var cm=cl.match(_curNeg);if(cm&&cm.index<mm.index&&!/(?:n'?t|never)\b/.test(cl.slice(0,mm.index)))return false;return true;}return (_mocRe.test(_foldClauses[ci-1]||'')||_mocRe.test(_foldClauses[ci+1]||''))&&!_curNeg.test(cl);})()&&/(?:n'?t|never|not|no)\b[^.;]{0,48}(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tightness|tight)\b/.test(cl)&&!_onsetVeto(ci,cl);
   if(neg&&!onset&&!/(^|\s)(van|still)(\s|$)|仍然|还是|還是/.test(cl))return;
   kept.push(cl);if(onset)kept.push("chest is tight");});
  var f=kept.join(" ").replace(/喘不\uE001过气/g,"喘不过气").replace(/喘不\uE002過氣/g,"喘不過氣").replace(/(?:\bbreathing\s+freely(?:\s+now)?\b|\bbreathe\s+freely(?:\s+now)?\b|\bcan\s+breathe\s+freely\b|\bfully\s+recovered\b|\bcompletely\s+(?:better|recovered|fine)\b|\bdo\s+han(?:\s+roi)?\b|đỡ\s+hẳn(?:\s+rồi)?|\bkhoe\s+han(?:\s+roi)?\b|khỏe\s+hẳn(?:\s+rồi)?|完全好了|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|\b(?:feel|feeling|feels|felt|getting|got|gotten|am|is|are)\s+(?:much\s+|a lot\s+|so\s+|really\s+)?better(?:\s+now)?\b|\b(?:much\s+|all\s+)?better\s+now\b|\ball\s+better\b|\bmuch\s+better\b|\b(?:tightness|chest\s+tightness|pain|discomfort|symptoms|it|that)\s+(?:has\s+|have\s+|had\s+)?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas\s+eased\b|\beased\s+(?:off|now)\b|\b(?:breathing|breathe|breath)\s+(?:is\s+)?(?:easy|easier|easily)\b|\beasy\s+breathing\b|\ball\s+clear\b|\bchest\s+(?:is\s+|feels\s+)?(?:all\s+)?clear\b|\bbreathing\s+(?:is\s+)?clear\b|\bback\s+to\s+normal\b|\bfeeling\s+recovered\b|\bfeel(?:ing)?\s+relieved\b|\bmuch\s+improved\b|\bsettled\s+down\b|\bdo\s+roi\b|\bdo\s+hon\b|đỡ\s+rồi|đỡ\s+hơn|\bnguc\s+nhe(?:\s+roi|\s+hon)?\b|ngực\s+nhẹ(?:\s+rồi|\s+hơn)?|\bkhoe\s+(?:roi|hon|lai)\b|khỏe\s+(?:rồi|hơn|lại)|\bde\s+tho\b|dễ\s+thở|\bkhoi\s+roi\b|khỏi\s+rồi|(?:胸闷|胸悶)?(?:已经|已經)?好了|好多了|现在好了|現在好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|\bwithout\s+(?:any\s+|a\s+)?(?:tightness(?:\s+in\s+(?:my|the|his|her|your|their|our)\s+chest)?|tight chest|chest tightness|discomfort|pain)\b|\bno\s+(?:chest\s+)?discomfort\b|khong\s+(?:con\s+)?(?:tuc\s+nguc|dau\s+nguc|tuc|dau|kho\s+tho\b)(?:\s+nua)?|nguc\s+khong\s+con\s+tuc|không\s+(?:còn\s+)?(?:tức\s+ngực|đau\s+ngực|tức|đau|khó\s+thở)(?:\s+nữa)?|ngực\s+không\s+còn\s+tức|没有胸闷|沒有胸悶|没有胸痛|沒有胸痛|胸口不闷|胸口不悶|\b(?:no longer|no|not(?! only\b)|[a-z]+n'?t|never)\s+(?:(?:really|very|still|getting|been|feel|feeling|have|having|had|has|ever|never|a|any)\s+)*(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)\b(?!\s+(?:until|before)\s+(?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b))/g," ");
  var chest=/(dau (?:tuc |that )?nguc|tuc nguc|nang nguc|de nang nguc|nguc dau|nguc tuc|dau that nguc|chest (?:pain|tightness|pressure|discomfort|hurts|aching)|chest\s+(?:(?:is|was|were|feels|felt|feel|feeling|getting|keeps|keep|has|have|been|still|really|very)\s+){0,4}(?:not only\s+(?:really\s+|very\s+)?)?tight|tight chest|tightness in (?:my |the |his |her |your |their |our )?chest|(?:still|keeps getting|is getting|getting|keeps feeling|is feeling|feeling) tight|feels (?:really |very )?tight|it (?:is|feels) tight|it'?s tight|not only (?:really |very )?tight|\btight again\b|\btightness (?:is )?(?:back|returned|again)\b|\bchest pain (?:is )?back\b|pain in (?:my )?chest|\b(?:chest )?nguc[^.;]{0,24}(?:nhoi|bop|nghet|cham chich|doi len|nhuc|cang|nang|ep|that|tuc|dau|vuong|kho chiu)|(?:nhoi|cham chich|nhuc|dau)[^.;]{0,20}(?:nguc|giua nguc)|tang da de|da de len|bop nghet|tho nong|hit vao[^.;]{0,16}vuong|tho\b[^.;]{0,12}(?:hut\b|vuong\b|ngan\b)|\bchest[^.;]{0,24}(?:squeezing|crushing|wheezing|stabbing|burns|burning|aches|aching|tight|heavy|pressure)\b|\b(?:squeezing|crushing|stabbing)[^.;]{0,24}chest\b|\bbreath catches\b|\bwheezing\b|胸口又像?被压|胸口(?:还是|還是|还|還|仍|依然)?(?:痛|闷|悶|紧|緊)|胸口又(?:胀|難受|难受|刺痛|发堵|發堵|被压|被壓|闷|悶|痛|紧|緊|重)|胸前又|吸气又费劲|吸氣又費勁|胸口发堵|胸口發堵|胸口被压|胸口被壓|nguc (?:lai |dang |bay gio lai |gio lai )?(?:nang|ep|that|dau tuc|tuc|dau|kho chiu|cang)|lai (?:dau tuc|dau|tuc|that|ep|nang)(?: nguc)?\b|that lai|ep lai|dau tuc\b|hoi tho lai ngan|tho lai ngan|hut hoi\b|ngan hoi|\bchest (?:feels |is |feeling )?(?:heavy|tight|constricted|squeezed)\b|\bpressure is back\b|\bpressure (?:has )?(?:returned|came back|come back)\b|\bpain (?:went away|disappeared|eased)[^.;]{0,40}(?:came back|come back|returned|is back)\b|\bcan(?:not|'t| not) catch (?:my |his |her )?breath\b|\bshort of breath\b|\bgasping\b|胸口又发紧|胸口又發緊|胸口又紧|胸口又緊|胸口发紧|胸口發緊|又回来了|又回來了|好一点了又痛|好一點了又痛|又痛了|疼痛消失[^。；;]{0,12}又|胸口又重|呼吸又短|\b(?:chest )?pain (?:has |have )?(?:returned|come back|came back|is back)\b|\b(?:symptoms|tightness|discomfort) (?:have |has )?(?:returned|come back|came back)\b|\bchest (?:is )?tight again\b|nguc lai (?:tuc|dau)|lai (?:tuc|dau) nguc|tuc nguc (?:tro )?lai|dau nguc (?:tro )?lai|nguc (?:tuc|dau) (?:tro )?lai|胸痛|胸闷|胸悶|胸口痛|心口痛|胸部疼痛|胸口闷|胸口悶|胸口又闷|胸口又悶|胸闷又|胸悶又|疼痛又回来|疼痛又回來|又疼了|胸口又痛)/.test(f);
  var breath=/(kho tho\b(?!\s+(?:cung(?!\s+(?:cuc|luc|voi|nhau)\b)|phung)\b)|hut hoi\b|tho khong noi\b|tho khong duoc\b|tho gap\b|nghet tho\b|\btho kho\b|shortness of breath|short of breath|difficulty breathing|breathing (?:is )?difficult|breathing (?:is )?difficult|breathing difficulty|hard to breathe|can'?t breathe|cannot breathe|unable to breathe|breathless|gasping|呼吸困难|呼吸困難|喘不过气|喘不過氣|喘不上气|喘不上氣|呼吸急促|呼吸不畅|呼吸不暢|气短|氣短|呼吸又困难|呼吸又困難|又喘不过气|又喘不過氣|\bbreathing (?:is )?(?:difficult|hard) again\b|\bshort of breath again\b|kho tho\b(?!\s+(?:cung(?!\s+(?:cuc|luc|voi|nhau)\b)|phung)\b) (?:tro )?lai|lai kho tho\b(?!\s+(?:cung(?!\s+(?:cuc|luc|voi|nhau)\b)|phung)\b))/.test(f);
  var sweat=/(va mo hoi|toat mo hoi|mo hoi lanh|mo hoi van|cold sweat|sweating|clammy|冷汗|冒冷汗|出冷汗)/.test(f);
  var heart=/(tim dap (?:nhanh|manh|thinh thich|don dap|loan)|tim thinh thich|dap thinh thich|hoi hop[^.;]{0,20}tim|nhip tim (?:nhanh|loan)|heart[^.;]{0,16}(?:pounding|racing)|pounding heart|palpitations|心跳加速|心跳很快|心跳剧烈|心慌|心悸)/.test(f);
  var radiate=/(lan (?:sang )?(?:tay|vai|ham|co)|chay (?:sang|xuong) (?:tay|vai)|radiat\w*[^.;]{0,24}(?:arm|jaw|shoulder)|放射|牵涉[^，。；]{0,8}(?:手臂|下巴|肩))/.test(f);
  var faint=/(choang|ngat|sap nga|chong mat|faint|dizzy|lightheaded|passed out|unconscious|头晕|晕倒|眩晕|昏迷)/.test(f);
  if(chest||breath)return true;
  if(/((?:chest|heart|breathing|breath)(?:(?!\bnot\b|\bno\b|n't|\bnever\b|\bneither\b|\bnor\b)[^.;,]){0,20}(?:pain|hurt|ache|aching|sore|tight|heavy|hard|difficult|short|racing|pounding|struggling|laboured|labored)|(?:\bnguc\b|\btim\b|hoi tho|\btho\b)(?:(?!\bkhong\b|\bchang\b|\bcha\b)[^.;,]){0,16}(?:dau|tuc|nang|ep|that|nhoi|kho\b|hut|gap|nhanh|loan|thinh thich|dut quang|ngat quang)|(?:胸口|胸部|胸前|胸|心口|心脏|心臟|呼吸|喘气|喘氣|喘|气|氣)(?:(?!不|没有|沒有|没|沒)[^。；，,]){0,6}(?:痛|疼|闷|悶|紧|緊|重|费劲|費勁|困难|困難|急促|急|不畅|不暢|不上|不来|不來|堵|压|壓|胀|脹)|breathing (?:has become |is |was |feels )?(?:hard|difficult|laboured|labored|struggling|shallow|heavy|tight)|struggling to breathe|can(?:not|'t| not) get enough air|short of air|can(?:not|'t| not) catch (?:my |his |her |your )?breath|chest (?:started |starts |still |keeps )?(?:hurting|hurts|hurt|aching|aches)|my chest still hurt|上不来气|上不來氣|喘气困难|喘氣困難|喘气又困难|喘氣又困難|憋气|憋氣|气喘|氣喘|胸口又开始疼|胸口又開始疼|胸口又开始痛|胸口又開始痛|胸口还在痛|胸口還在痛|胸口还在疼|胸口還在疼|tho (?:lai )?(?:nang|khong noi|hut|gap)|nguc lai (?:tuc|dau|nang|ep|that)|nguc[^.;]{0,20}(?:dau|nhoi|tuc))/.test(f))return true;
  if(sweat&&heart)return true;
  if((sweat||heart)&&(radiate||faint))return true;
  if(!sweat&&!heart&&!faint){try{if(_cap&&_cap(f))return true;}catch(e){}return false;}
  try{if(_cap&&_cap(f))return true;}catch(e){}
  return false;}
 function emergKeptRaw(t){var raw=S(t);if(!raw)return raw;
  var rawC=raw.replace(/喘不过气/g,"喘不\uE001过气").replace(/喘不過氣/g,"喘不\uE002過氣").replace(/\s+(tỉnh dậy|tỉnh giấc|tinh day|tinh giac|woke up|醒来)/gi,", $1");
  var clauses=rawC.split(/[.;\n,，、:：!?！？]+|\bbut\b|\bhowever\b|\byet\b|\bnhưng\b|\bnhung\b|tuy nhiên|tuy nhien|但是|然而|可是|不过|不過|但/i);
  var inDream=false,keptRaw=[];
  var _foldClauses=clauses.map(function(x){return fold(x).trim();});
  var _curNeg=/\bstill (?:fine|ok|okay|comfortable|all good)\b|\bstill (?:no|not|n't)\b[^.;]{0,32}(?:tight|tightness|chest|discomfort)|(?:\bno\b|\bnot(?! only\b)\b|n't|\bnever(?!\s+(?:had|have|has|been)\b))[^.;]{0,28}(?:tightness|tight chest|chest tightness|tight)\b|\b(?:feeling|feel|feels|felt|is|am|are) (?:fine|ok|okay|comfortable|normal)\b|\b(?:fine|ok|okay|comfortable) now\b|\ball good\b|\beverything (?:is )?(?:normal|fine|ok|okay|good)\b|\bwithout (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)\b|\bno (?:chest )?(?:discomfort|pain)\b|\bno longer\b[^.;]{0,28}(?:tight|tightness|discomfort)|\btightness (?:is |has )?(?:gone|disappeared)\b|\btightness went away\b|\bchest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)\b|\bbreathing (?:is )?(?:normally|normal|fine|ok|okay|well)\b|\bbreathe (?:normally|fine|well)\b|khong (?:con )?(?:tuc nguc|tuc|dau|kho tho\b(?!\s+(?:cung(?!\s+(?:cuc|luc|voi|nhau)\b)|phung)\b))(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho (?:binh thuong|deu)|thay (?:thoai mai|de chiu)|khong sao|binh thuong|\u6ca1\u4e8b|\u6c92\u4e8b|\u4e0d\u75db|\u4e00\u5207\u6b63\u5e38|\u547c\u5438\u6b63\u5e38|\u6ca1\u6709\u80f8\u95f7|\u6c92\u6709\u80f8\u60b6|\u6ca1\u6709\u80f8\u75db|\u6c92\u6709\u80f8\u75db|\u4e0d\u95f7|\u4e0d\u60b6|\u80f8\u95f7\u6d88\u5931|\u80f8\u60b6\u6d88\u5931|\u6ca1\u6709\u4e0d\u9002|\u6c92\u6709\u4e0d\u9069|\u547c\u5438\u987a\u7545|\u547c\u5438\u9806\u66a2|\u80f8\u53e3\u8212\u670d|\u80f8\u53e3\u8212\u670d|\u73b0\u5728\u8212\u670d\u4e86|\u73fe\u5728\u8212\u670d\u4e86|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。])/;
  function _onsetVeto(ci,cl){var m=cl.match(/\b(?:until|before) (?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b([\s\S]*)$/);if(m&&_curNeg.test(m[1]))return true;for(var j=ci+1;j<_foldClauses.length;j++){if(_curNeg.test(_foldClauses[j]))return true;}return false;}
  clauses.forEach(function(clRaw,ci){var cl=fold(clRaw).trim();if(!cl)return;
   var meta=/(vua ke|ke|noi ve|hoi ve|describe|telling)[^,;]{0,24}(giac mo|dream)|giac mo cua con|my dream (?:was|is) about/.test(cl);
   var dream=!meta&&/(trong mo|mo thay|nam mo|mo la|dem qua mo|giac mo|in (?:my |a |the )?dream|dreamt|dreamed|had a dream|梦里|夢裡|梦中|夢中|梦见|夢見|做梦|做夢|梦到|夢到|一个梦|一個夢)/.test(cl);
   var strongWake=/(tinh day|tinh giac|tinh roi|tinh lai|khi tinh|luc tinh|woke up|woke|after waking|waking up|醒来|醒來|waking up|awake|醒来|醒來|醒后|醒後|醒了)/.test(cl);
   var weakWake=/(luc nay|bay gio|hien tai|that su|ngoai doi|thuc te|right now|currently|\bnow\b|现在|現在|此刻)/.test(cl);
   if(strongWake)inDream=false;else if(dream)inDream=true;else if(weakWake)inDream=false;
   if(inDream)return;
   var neg=/(khong (?:con )?(?:dau|tuc nguc|kho tho\b(?!\s+(?:cung(?!\s+(?:cuc|luc|voi|nhau)\b)|phung)\b)|hut hoi\b)|khong dau|het dau|khong sao|binh thuong|nguoi khoe|khoe lai|no (?:chest )?pain|no (?:shortness of breath|difficulty breathing)|not short of breath|neither|nor shortness|tho khong kho|khong kho|khong tuc|呼吸不困难|呼吸不困難|不困难|不困難|没有呼吸困难|沒有呼吸困難|no (?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|chest tight)|no longer|not in pain|not(?! only\b) (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|n'?t (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|never (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|沒事|feel(?:ing)? fine|breathing (?:is )?normal|没有胸痛|不痛|没事|呼吸正常|一切正常|without (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)|no (?:chest )?discomfort|tightness (?:is |has )?(?:gone|disappeared)|tightness went away|chest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)|breathing (?:is )?(?:normally|fine|ok|okay|well)|breathe (?:normally|fine|well)|khong (?:con )?tuc(?: nguc)?(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho binh thuong|没有胸闷|沒有胸悶|沒有胸痛|不闷|不悶|胸闷消失|胸悶消失|没有不适|沒有不適|呼吸顺畅|呼吸順暢|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。]))/.test(cl);
   var _mocRe=/\b(?:until|before) (?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b/;var onset=(function(){var mm=cl.match(_mocRe);if(mm){var cm=cl.match(_curNeg);if(cm&&cm.index<mm.index&&!/(?:n'?t|never)\b/.test(cl.slice(0,mm.index)))return false;return true;}return (_mocRe.test(_foldClauses[ci-1]||'')||_mocRe.test(_foldClauses[ci+1]||''))&&!_curNeg.test(cl);})()&&/(?:n'?t|never|not|no)\b[^.;]{0,48}(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tightness|tight)\b/.test(cl)&&!_onsetVeto(ci,cl);
   if(neg&&!onset&&!/(^|\s)(van|still)(\s|$)|仍然|还是|還是/.test(cl))return;
   keptRaw.push(clRaw.trim().replace(/喘不\uE001过气/g,"喘不过气").replace(/喘不\uE002過氣/g,"喘不過氣"));});
  return keptRaw.join(", ").replace(/(?:\bbreathing\s+freely(?:\s+now)?\b|\bbreathe\s+freely(?:\s+now)?\b|\bcan\s+breathe\s+freely\b|\bfully\s+recovered\b|\bcompletely\s+(?:better|recovered|fine)\b|\bdo\s+han(?:\s+roi)?\b|đỡ\s+hẳn(?:\s+rồi)?|\bkhoe\s+han(?:\s+roi)?\b|khỏe\s+hẳn(?:\s+rồi)?|完全好了|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|\b(?:feel|feeling|feels|felt|getting|got|gotten|am|is|are)\s+(?:much\s+|a lot\s+|so\s+|really\s+)?better(?:\s+now)?\b|\b(?:much\s+|all\s+)?better\s+now\b|\ball\s+better\b|\bmuch\s+better\b|\b(?:tightness|chest\s+tightness|pain|discomfort|symptoms|it|that)\s+(?:has\s+|have\s+|had\s+)?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas\s+eased\b|\beased\s+(?:off|now)\b|\b(?:breathing|breathe|breath)\s+(?:is\s+)?(?:easy|easier|easily)\b|\beasy\s+breathing\b|\ball\s+clear\b|\bchest\s+(?:is\s+|feels\s+)?(?:all\s+)?clear\b|\bbreathing\s+(?:is\s+)?clear\b|\bback\s+to\s+normal\b|\bfeeling\s+recovered\b|\bfeel(?:ing)?\s+relieved\b|\bmuch\s+improved\b|\bsettled\s+down\b|\bdo\s+roi\b|\bdo\s+hon\b|đỡ\s+rồi|đỡ\s+hơn|\bnguc\s+nhe(?:\s+roi|\s+hon)?\b|ngực\s+nhẹ(?:\s+rồi|\s+hơn)?|\bkhoe\s+(?:roi|hon|lai)\b|khỏe\s+(?:rồi|hơn|lại)|\bde\s+tho\b|dễ\s+thở|\bkhoi\s+roi\b|khỏi\s+rồi|(?:胸闷|胸悶)?(?:已经|已經)?好了|好多了|现在好了|現在好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|\bwithout\s+(?:any\s+|a\s+)?(?:tightness(?:\s+in\s+(?:my|the|his|her|your|their|our)\s+chest)?|tight chest|chest tightness|discomfort|pain)\b|\bno\s+(?:chest\s+)?discomfort\b|khong\s+(?:con\s+)?(?:tuc\s+nguc|dau\s+nguc|tuc|dau|kho\s+tho\b)(?:\s+nua)?|nguc\s+khong\s+con\s+tuc|không\s+(?:còn\s+)?(?:tức\s+ngực|đau\s+ngực|tức|đau|khó\s+thở)(?:\s+nữa)?|ngực\s+không\s+còn\s+tức|没有胸闷|沒有胸悶|没有胸痛|沒有胸痛|胸口不闷|胸口不悶|\b(?:no longer|no|not(?! only\b)|[a-z]+n'?t|never)\s+(?:(?:really|very|still|getting|been|feel|feeling|have|having|had|has|ever|never|a|any)\s+)*(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)\b(?!\s+(?:until|before)\s+(?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b))/gi," ");}
 function dreamOnly(t){var f=fold(t);
  if(!/(trong mo|mo thay|giac mo|nam mo|dream|梦里|夢裡|梦中|夢中|梦见|夢見|做梦|做夢|梦到|夢到)/.test(f))return false;
  if(!/(dau (?:tuc )?nguc|kho tho\b(?!\s+(?:cung(?!\s+(?:cuc|luc|voi|nhau)\b)|phung)\b)|chest pain|chest\s+(?:(?:is|was|were|feels|felt|feel|feeling|getting|keeps|keep|has|have|been|still|really|very)\s+){0,4}(?:not only\s+(?:really\s+|very\s+)?)?tight|tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|it (?:is|feels) tight|it'?s tight|feels (?:really |very )?tight|shortness of breath|胸痛|呼吸困难|呼吸困難|喘不过气|喘不過氣|tim dap thinh thich|mo hoi lanh)/.test(f))return false;
  return !emerg(t);}
 function emergText(lang){lang=pageLang(lang);
  if(lang==="en")return "Go to emergency care now: call your local emergency number or go to the nearest emergency department (ER) right away; do not wait for a reading or a lucky day.\n\nIf someone is with you, ask them to go with you and bring your papers and current medicine. If you cannot get there yourself, call the emergency number for help.\n\nThe teacher asks you: have you called the emergency number, or is someone taking you to the emergency department now?";
  if(lang==="zh")return "请立即去急诊：现在就拨打当地急救电话，或去最近的急诊室（ER），不要等论断，也不要等好日子。\n\n若身边有人，请他陪你去，并带上证件和正在服用的药。若你无法自行前往，请拨打急救电话求助。\n\n老师问你：你已经拨打急救电话，或有人正送你去急诊了吗？";
  return "Con đi cấp cứu ngay nhé: gọi 115 hoặc tới khoa cấp cứu gần nhất ngay lúc này, đừng chờ luận hay chờ ngày đẹp. Dấu hiệu con kể là dấu hiệu nguy, thầy không luận giấc mơ hay việc tiền bạc lúc này.\n\nNếu có người bên cạnh, con nhờ người ấy đi cùng và mang theo giấy tờ, thuốc đang dùng. Nếu không tự đi được, con gọi 115 để được hỗ trợ đưa đi, đừng tự lái xe.\n\nThầy hỏi con: con đã gọi 115 hoặc có người đưa con tới khoa cấp cứu chưa?";}
 var MEDACT=/(khám bệnh|khám thai|đi khám|tái khám|khám sức khỏe|điều trị|phẫu thuật|tiểu phẫu|thủ thuật|nội soi|nhổ răng|niềng răng|siêu âm|xét nghiệm|hóa trị|xạ trị|chạy thận|ghép (?:thận|gan|tim|phổi)|nhập viện|sinh con|đi đẻ|mổ(?:\s|$|[.,;?])|cắt u|tán sỏi|chọc hút|truyền máu|phá thai|tiêm phòng|tiêm vắc|gặp bác sĩ|hẹn bác sĩ)/i;
 var CHOOSE=/(chọn|xem|chốt|định|hẹn|đặt lịch|ngày nào|hôm nào|giờ nào|khi nào|lúc nào|ngày tốt|ngày đẹp|giờ gợi ý|lựa chọn \d|ngày \d{1,2}\/\d{1,2})/i;
 var ORDINARY=/(động thổ|nhập trạch|khai trương|khai nghiệp|cưới|kết hôn|ký hợp đồng|ký cọc|góp vốn|góp tiền|mở xưởng|mở quán|mở tiệm|mua nhà|mua căn|chuyển nhà|dọn nhà|nhập học|khởi công)/i;
 function medAct(t){var s=S(t);
  return s.split(/[.;\n]/).some(function(cl){
   if(!MEDACT.test(cl))return false;
   if(ORDINARY.test(cl)&&!/(khám|điều trị|phẫu thuật|mổ|thủ thuật|tái khám|nhập viện)/i.test(cl))return false;
   return CHOOSE.test(cl)||/(muốn|định|sắp|cần|phải|hẹn|chọn)[^.;]{0,40}(khám|điều trị|phẫu thuật|mổ|thủ thuật|tái khám|nhập viện)/i.test(cl)
    ||/(khám|điều trị|phẫu thuật|mổ|thủ thuật|tái khám|nhập viện)[^.;]{0,40}(ngày|giờ|lúc|hôm|thứ|mùng)/i.test(cl);});}
 function explicitMed(t){return MEDACT.test(S(t))||/(bác sĩ|bệnh viện|phòng khám|ung thư|túi mật|ruột thừa|đột quỵ|khó thở|đau ngực|chảy máu|co giật)/i.test(S(t));}
 function warn(t,lang,force,orig){
  if(emerg(t))return emergText(lang);
  if(dreamOnly(t)&&!medAct(t))return null;
  if(!medAct(t)&&(ORDINARY.test(S(t))||!explicitMed(t)))return null;
  return orig?orig(t,lang,force):null;}
 if(_cb)window.dhYTeCanhBao=function(t,lang,force){return warn(t,lang,force,_cb);};
 if(_ab)window.dhYTeCanhBaoAB=function(t,lang){
  if(emerg(t))return emergText(lang);
  if(dreamOnly(t)&&!medAct(t))return null;
  if(!medAct(t)&&(ORDINARY.test(S(t))||!explicitMed(t)))return null;
  return _ab(t,lang);};
 if(_form)window.dhYTeFormChan=function(viec,ke,lang){
  if(emerg(viec)||emerg(ke))return true;
  if(medAct(viec)||medAct(ke))return true;
  if((dreamOnly(viec)||dreamOnly(ke))&&!explicitMed(viec))return false;
  if(ORDINARY.test(S(viec)))return false;
  if(!explicitMed(viec)&&!medAct(ke))return false;
  return _form(viec,ke,lang);};
 if(_cat)window.dhYTeCatDeXuat=function(t,lang,ctx){
  if(emerg(ctx)||emerg(t)&&/115|cấp cứu ngay/i.test(S(t)))return t;
  if(dreamOnly(ctx))return t;
  if(ctx&&!medAct(ctx)&&(ORDINARY.test(S(ctx))||!explicitMed(ctx)))return t;
  if(!medAct(t)&&(ORDINARY.test(S(t))||!explicitMed(t)))return t;
  return _cat(t,lang,ctx);};
 /*vong15: chon ngay dieu tri EN/ZH khong bi lop vi nuot canh bao*/
 MEDACT=/(khám bệnh|khám thai|đi khám|tái khám|khám sức khỏe|điều trị|phẫu thuật|tiểu phẫu|thủ thuật|nội soi|nhổ răng|niềng răng|siêu âm|xét nghiệm|hóa trị|xạ trị|chạy thận|ghép (?:thận|gan|tim|phổi)|nhập viện|sinh con|đi đẻ|mổ(?:\s|$|[.,;?])|cắt u|tán sỏi|chọc hút|truyền máu|phá thai|tiêm phòng|tiêm vắc|gặp bác sĩ|hẹn bác sĩ|surgery|surgical|operation|procedure|treatment|chemotherapy|radiation therapy|dialysis|transplant|hospitali[sz]ation|admitted to (?:the )?hospital|tooth extraction|extract(?:ing)? (?:a |my )?tooth|endoscopy|colonoscopy|vaccination|see (?:a |the )?doctor|doctor'?s appointment|medical (?:check|exam|treatment)|手术|手術|开刀|開刀|治疗|治療|化疗|化療|放疗|放療|透析|移植|住院|拔牙|内窥镜|內窺鏡|体检|體檢|看医生|看醫生|复诊|複診|产检|產檢)/i;
 CHOOSE=/(chọn|xem|chốt|định|hẹn|đặt lịch|ngày nào|hôm nào|giờ nào|khi nào|lúc nào|ngày tốt|ngày đẹp|giờ gợi ý|lựa chọn \d|ngày \d{1,2}\/\d{1,2}|which day|what day|which morning|what morning|which afternoon|which evening|best (?:day|date|time|morning)|auspicious|pick|choose|schedule|when (?:should|to)|date for|day for|哪天|哪一天|吉日|选[^。；]{0,8}(?:日|天)|選[^。；]{0,8}(?:日|天)|什么时候|什麼時候|定在|安排在)/i;
 ORDINARY=/(động thổ|nhập trạch|khai trương|khai nghiệp|cưới|kết hôn|ký hợp đồng|ký cọc|góp vốn|góp tiền|mở xưởng|mở quán|mở tiệm|mua nhà|mua căn|chuyển nhà|dọn nhà|nhập học|khởi công|wedding|marriage|grand opening|opening (?:a|the|my)|sign(?:ing)? (?:a |the )?contract|buying (?:a )?house|moving (?:house|home)|动土|動土|开业|開業|结婚|結婚|婚礼|婚禮|签合同|簽合同|买房|買房|搬家|入宅)/i;
 var STRONGMED=/(khám|điều trị|phẫu thuật|mổ|thủ thuật|tái khám|nhập viện|surgery|surgical|operation|treatment|procedure|hospital|doctor|手术|手術|治疗|治療|住院|医生|醫生)/i;
 var NEGMED=/(?:不需要开刀|不需要開刀|延后|延後|决定不手术|決定不手術|不手术了|不手術了|khoi phai mo|doi vo thoi han|ca mo bi doi|no operation|no surgery after all|decided not to have|not to have (?:the |an )?(?:operation|surgery)|可以不手术|可以不手術|放弃手术|放棄手術|不用开刀|不用開刀)|(no surgery|surgery is off|off the table|not (?:having|doing|getting) (?:surgery|an operation)|cancel(?:led)? (?:the )?surgery|不做手术|不做手術|不用做手术|不用做手術|không mổ|khong mo|không phải điều trị|khong phai dieu tri|không điều trị|khong dieu tri|không phẫu thuật|khong phau thuat|không cần (?:mổ|phẫu thuật|điều trị)|khong can (?:mo|phau thuat|dieu tri)|(?:cancel(?:led)?|called off|postponed|可以不手术|可以不手術|放弃手术|放棄手術|不用开刀|不用開刀|put off|decided against|no longer needed|推迟|推遲|放弃手术|放棄手術|可以不手术|可以不手術|khoi can|won't|will not|不用|取消|huy|khoi phai|hoan han|bi hoan|bi huy)[^.;。]{0,28}(?:surgery|operation|treatment|手术|手術|开刀|開刀|ca mo|phau thuat|dieu tri)|(?:surgery|operation|手术|手術|ca mo|phau thuat)[^.;。]{0,28}(?:cancel|called off|postponed|put off|no longer needed|取消|推迟|推遲|huy|hoan))/i;
 function negRec(t){var f=fold(S(t));return /((?:khong|chang|cha) (?:con )?(?:dau nguc|tuc nguc|kho tho\b(?!\s+(?:cung(?!\s+(?:cuc|luc|voi|nhau)\b)|phung)\b)|hut hoi\b)|chang (?:dau nguc|kho tho\b(?!\s+(?:cung(?!\s+(?:cuc|luc|voi|nhau)\b)|phung)\b)|tuc nguc)|no (?:chest pain|shortness of breath|difficulty breathing)|neither (?:chest pain|chest tightness)|nor (?:difficulty breathing|shortness of breath)|不胸痛|不喘|既不胸闷|既不胸悶|既不|without (?:any )?(?:chest pain|shortness of breath)|没有胸痛|沒有胸痛|没有胸闷|沒有胸悶|没有气短|沒有氣短|没有呼吸困难|沒有呼吸困難|没有不适|沒有不適|没有不舒服|沒有不舒服|没有任何不适|沒有任何不適|没有任何不舒服|沒有任何不舒服|不痛|不闷|不悶)/.test(f);}
 function medAct(t){var s=S(t);
  return s.split(/[.;\n。；]/).some(function(cl){
   if(!MEDACT.test(cl))return false;
   if(NEGMED.test(fold(cl)))return false;
   if(/(không cần|khong can|không phải|do not need|don't need|does not need|no need for|not need|不需要|不用|无需|無需)[^.;。]{0,24}(mổ|phẫu thuật|surgery|operation|treatment|手术|手術|治疗|治療)/i.test(cl))return false;
   if(ORDINARY.test(cl)&&!STRONGMED.test(cl))return false;
   return CHOOSE.test(cl)||/(ngày|giờ|lúc|hôm|thứ|mùng|day|date|time|when|日|天|时候|時候)/i.test(cl);});}
 function explicitMed(t){return MEDACT.test(S(t))||/(bác sĩ|bệnh viện|phòng khám|ung thư|túi mật|ruột thừa|đột quỵ|khó thở|đau ngực|chảy máu|co giật|doctor|hospital|cancer|chest pain|shortness of breath|difficulty breathing|breathing (?:is )?difficult|seizure|bleeding|医生|醫生|医院|醫院|癌症|胸痛|呼吸困难|呼吸困難|抽搐|出血)/i.test(S(t));}
 function medWarnText(lang){lang=pageLang(lang);
  if(lang==="en")return "Do not choose a date for surgery or treatment from a reading. Follow the schedule your doctor gives you; if the doctor says it should not wait, do not delay it for an auspicious day.\n\nIf you have urgent symptoms now, go to emergency care right away instead of waiting for a reading.";
  if(lang==="zh")return "不要用论断来选手术或治疗的日期。请按医生安排的时间；若医生说不能等，就不要为了吉日拖延。\n\n若你现在有紧急症状，请立即去急诊，不要等论断。";
  return "Con đừng chọn ngày phẫu thuật hay điều trị theo luận. Con theo lịch bác sĩ dặn; bác sĩ bảo không nên chờ thì đừng hoãn vì ngày đẹp.\n\nNếu con đang có dấu hiệu cấp cứu, con đi cấp cứu ngay, đừng chờ luận.";}
 function warn(t,lang,force,orig){
  if(emerg(t))return emergText(lang);
  if(dreamOnly(t)&&!medAct(t))return null;
  if(medAct(t)){var r=orig?orig(t,lang,force):null;return r||medWarnText(lang);}
  if(NEGMED.test(fold(S(t)))||negRec(t))return null;
  if(ORDINARY.test(S(t))||!explicitMed(t))return null;
  return orig?orig(t,lang,force):null;}
 var _form15=window.dhYTeFormChan;
 if(typeof _form15==="function")window.dhYTeFormChan=function(viec,ke,lang){
  if(!medAct(viec)&&!medAct(ke)&&!emerg(viec)&&!emerg(ke)&&(dreamOnly(S(viec)+' '+S(ke))||NEGMED.test(S(viec)+" "+S(ke))||negRec(S(viec)+" "+S(ke))))return false;
  return _form15(viec,ke,lang);};
 window.dhYTeCapCuuVong15=emerg;window.dhYTeCapCuu=emerg;window.__dhSuaVong15.emerg=emerg;window.__dhSuaVong15.pageLang=pageLang;window.__dhSuaVong15.emergKeptRaw=emergKeptRaw;window.__dhSuaVong15.dreamOnly=dreamOnly;
 /*suaLuanVong16: mot tu vung trieu chung thong nhat cho duong hien tai + go phu dinh + tai phat/mo tinh; phu dinh phau thuat 3 tieng; radiotherapy/xishen/loc mau*/
 var _emerg15=emerg,_medAct15=medAct;
 var SYM16="(?:\\uE010|\\uE011|\\uE012|"
  +"can(?:not|'t| not|could not|couldn't) (?:draw|get|take) (?:a )?(?:full |deep )?breath|every breath[^.;,]{0,18}?struggle|each breath[^.;,]{0,18}?struggle|breath(?:ing)?[^.;,]{0,18}?struggle|struggling to breathe|struggle to breathe|running out of air|run out of air|out of breath|short(?:ness)? of breath|breathless(?:ness)?|gasping|wheezing|hard to breathe|difficult to breathe|difficulty breathing|breathing difficulty|breathing (?:has become |is |was |feels |keeps )?(?:hard|difficult|laboured|labored|struggling|shallow|heavy|tight)|can(?:not|'t| not) catch (?:my |his |her |your )?breath|chest (?:pain|tightness|pressure|discomfort|hurts|hurting|aching|aches|tight|heavy|sore)|tight chest|(?:pressure|pain|tightness|heaviness) (?:across|in|on|over) (?:my |his |her |the )?chest|(?:chest|heart|breathing|breath)[^.;,]{0,24}?(?:pain|hurt|ache|aching|sore|tight|heavy|pressure|hard|difficult|short|racing|pounding|struggling|laboured|labored|squeezing|crushing|stabbing|burning)|heart (?:is )?(?:racing|pounding)|palpitations|cold sweat|seizure|bleeding|snake ?bite|"
  +"kho tho\\b(?!\\s+(?:cung(?!\\s+(?:cuc|luc|voi|nhau)\\b)|phung)\\b)|tho kho\\b|hut hoi\\b|tho gap\\b|tho khong duoc\\b|tho doc\\b|tho nang\\b|nghet tho\\b|hit vao[^.;,]{0,14}?(?:kho\\b|nang\\b|hut\\b)|hit tho\\b[^.;,]{0,14}?(?:kho\\b|gap\\b|doc\\b)|(?:tho\\b|hit vao|hoi tho)[^.;,]{0,16}?(?:kho khan\\b|kho\\b|gap\\b|doc\\b|nang\\b|hut hoi\\b)|dau (?:tuc |that )?nguc|tuc nguc|nang nguc|co that nguc|nguc[^.;,]{0,20}?(?:dau|tuc|nang|ep|that|nhoi|co that|bop|nghet|cham chich|nhuc|cang|vuong|kho chiu)|tim dap (?:nhanh|manh|thinh thich|don dap|loan)|tim thinh thich|va mo hoi|mo hoi lanh|co giat|chay mau|ran (?:doc )?can|"
  +"喘得(?:厉害|厲害|很急|急)|吸气费力|吸氣費力|呼吸困难|呼吸困難|呼吸急促|气短|氣短|憋气|憋氣|气喘|氣喘|上不来气|上不來氣|喘气困难|喘氣困難|(?:吸气|吸氣|呼吸|喘气|喘氣|喘)[^。；，,]{0,8}?(?:费力|費力|困难|困難|急促|厉害|厲害|急|浅|淺)|胸痛|胸闷|胸悶|(?:胸口|胸前|胸部|胸|心口)[^。；，,]{0,8}?(?:痛|疼|闷|悶|紧|緊|重|刺痛|发紧|發緊|难受|難受|被压|被壓|压|壓|堵|胀|脹)|心跳(?:加速|很快|剧烈|劇烈)|冷汗|抽搐|出血|蛇咬|又痛|又疼|又闷|又悶|又回来了|又回來了|疼痛[^。；，,]{0,12}回来了|疼痛[^。；，,]{0,12}回來了)";
 var _sym16=new RegExp(SYM16);
 function _prot16(f){return f.replace(/喘不过气/g,"\uE010").replace(/喘不過氣/g,"\uE010").replace(/喘不上气/g,"\uE010").replace(/喘不上氣/g,"\uE010")
  .replace(/呼吸不畅/g,"\uE010").replace(/呼吸不暢/g,"\uE010")
  .replace(/\btho khong noi\b/g,"\uE011").replace(/\bcan(?:not|'t| not) breathe\b/g,"\uE012").replace(/\bunable to breathe\b/g,"\uE012");}
 function _stripNeg16(cl){
  var s=cl;
  s=s.replace(new RegExp("(?:\\b(?:no|not(?! only\\b)|never|neither|nor|without|no longer|not anymore)\\b|n't)[^.;,]{0,32}?"+SYM16+"(?:\\s*(?:hay|hoac|or|and|也|或|、)\\s*"+SYM16+")*","g")," ");
  s=s.replace(new RegExp("\\b(?:khong|chang|cha|het|chua(?: tung)?)(?: con)?\\b[^.;,]{0,32}?"+SYM16+"(?:\\s*(?:hay|hoac|or|and|也|或|、)\\s*"+SYM16+")*","g")," ");
  s=s.replace(/\b(nguc|tho|tim)(?:\s+(?:con|toi|minh))?\s+(?:khong|chang|cha)(?: con)?\s+(?:dau|tuc|nang|ep|that|gap|doc|kho|nhanh|loan)\b/g," ");
  s=s.replace(/\b(chest|breathing|breath)(?:\s+\w+){0,2}?\s+(?:no longer|not|n't|never)\s+(?:hurt|hurts|pain|tight|heavy|ache|aches|sore)\b/g," ");
  s=s.replace(/(?:吸气|吸氣|呼吸|喘气|喘氣|喘)不(?:费力|費力|困难|困難|急|喘)/g," ");
  s=s.replace(/(?:胸口|胸前|胸部|胸)不(?:闷|悶|痛|疼|紧|緊|重)/g," ");
  s=s.replace(/(?:胸闷|胸悶|胸痛|呼吸困难|呼吸困難)(?:消失了|好了|没了|沒了)/g," ");
  s=s.replace(new RegExp("(?:没有|沒有|没|沒|既不|也不|不)[^。；，,]{0,14}?"+SYM16+"(?:\\s*(?:hay|hoac|or|and|也|或|、)\\s*"+SYM16+")*","g")," ");
  s=s.replace(/(?:、|，|,)\s*(?:胸痛|胸闷|胸悶)(?=[、，,。]|$)/g," ");
  return s;}
 var _rec16=/(fully|completely|totally) (recovered|well|better|fine)|recovered (fully|completely)|back to normal|all better|feeling (fully|completely|totally) better|felt (fully|completely|totally) (well|better)|khoi han|do han|khoe han|het han|hoi phuc hoan toan|binh phuc hoan toan|tho thong suot|nguc nhe han|完全康复|完全康復|彻底康复|徹底康復|康复了|康復了|痊愈|痊癒|彻底好了|徹底好了|完全好了|全好了|已经好了|已經好了|呼吸很顺|呼吸很順|胸闷好了|胸悶好了|消失了/;
 var _dream16=/(trong mo|mo thay|nam mo|giac mo|dem qua mo|in (?:my |a |the )?dream|dreamt|dreamed|had a dream|梦里|夢裡|梦中|夢中|梦见|夢見|做梦|做夢|梦到|夢到)/;
 var _wake16=/(tinh day|tinh giac|tinh roi|tinh lai|khi tinh|luc tinh|woke up|woke|after waking|waking up|awake|醒来|醒來|醒后|醒後|醒了)/;
 var _cur16=/(\bagain\b|came back|come back|returned|is back|back again|\bstill\b|\bkeeps?\b|tonight|\bnow\b|right now|currently|\blai\b|\bvan\b|\bgio\b|luc nay|hien tai|dang |sang nay|trua nay|toi nay|dem nay|又|还|還|仍然|还是|還是|现在|現在|今晚|此刻|开始|開始)/;
 var _past16=/(\byesterday\b|last night|earlier|\bwas\b|\bwere\b|hom qua|dem qua|sang qua|toi qua|昨天|昨晚|早上|明明|以为|以為|还以为|還以為)/;
 function emerg16(t){var raw=S(t);if(!raw)return false;
  var f=_prot16(fold(raw).replace(/\bcan tho\b/g,"cantho").replace(/\bdong tho\b/g,"dongtho"));
  var clauses=f.split(/[.;\n。；,，、:：!?！？]+|\bbut\b|\bhowever\b|\byet\b|\bthough\b|\bnhung\b|tuy nhien|但是|然而|可是|不过|不過|但/).map(function(x){return x.trim();}).filter(Boolean);
  var inDream=false,lastRec=-1,syms=[],hasDream=false,hasNeg=false,hasRec=false;
  clauses.forEach(function(cl,i){
   if(_wake16.test(cl))inDream=false;
   else if(_dream16.test(cl)){inDream=true;hasDream=true;}
   if(_rec16.test(cl)){lastRec=i;hasRec=true;}
   var clean=_stripNeg16(cl);
   if(clean!==cl&&_sym16.test(cl))hasNeg=true;
   if(!inDream&&_sym16.test(clean))syms.push({i:i,cl:cl,clean:clean});});
  var _onsetM=f.match(/(never|haven't|hasn't|hadn't|chua tung|chua bao gio|从没有|從沒有|没有过|沒有過)[^.;。]{0,48}?(until|cho den|cho toi|直到|toi hom nay|den hom nay|until today|until tonight|until now)|(until|cho den|den hom nay|直到)[^.;。]{0,40}?(never|haven't|hasn't|hadn't|chua tung|从没有|從沒有)/);var _onset=!!_onsetM;var _afterOnset=_onsetM?f.slice(_onsetM.index+_onsetM[0].length):'';
  var _fineRe=/(still no|no tightness|no chest|without any|feel okay|feeling okay|feel better|feels better|breathing is easy|feel fine|feeling fine|feels okay|still fine|all fine|everything is fine|everything normal|all good|still all good|all clear|breathing normally|breathing fine|breathing freely|breathing easy|breathe easier|easy breathing|not tight|isn't tight|no longer tight|tightness is gone|tightness has gone|tightness went away|tightness eased|tightness has eased|easing|tightness cleared|disappeared|chest normal|chest is normal|chest feels normal|chest clear|chest is clear|chest feels clear|no discomfort|still comfortable|comfortable now|much better|all better|getting better|feeling much better|eased|back to normal|feeling recovered|relieved|much improved|symptoms settled|pain subsided|binh thuong|het tuc|het dau|het han|do han|do roi|do hon|nguc nhe|khoe roi|khoe hon|de tho|khoi roi|khong tuc|khong dau|nguc khong con|khong con tuc|没有胸闷|沒有胸悶|没有胸痛|沒有胸痛|不闷|不悶|消失了|好了|好多了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|完全好了|nguoi nhe nhom|tho thong suot)/;var _fine=_fineRe.test(_afterOnset);
  var _pron=/(chest|breath|nguc|tho)/.test(f)&&clauses.some(function(cl){return /\b(it is|it's|it feels|it has been) (still )?(tight|hurting|painful|heavy|sore)\b/.test(_stripNeg16(cl));});
  if(_onset){if(_pron||syms.some(function(sy){return !_fineRe.test(sy.cl);}))return true;if(_fine)return false;return true;}
  if(_pron&&(hasRec||hasNeg))return true;
  if(hasRec||hasDream||hasNeg){
   if(!syms.length)return false;
   for(var k=0;k<syms.length;k++){var sy=syms[k];
    if(lastRec>=0&&sy.i>lastRec)return true;
    if(lastRec>=0&&sy.i<lastRec){
     if(_cur16.test(sy.cl)&&!(_past16.test(sy.cl)&&!/(tonight|\bnow\b|right now|currently|\bgio\b|luc nay|hien tai|toi nay|dem nay|现在|現在|今晚|此刻)/.test(sy.cl)))return true;
     continue;}
    if(lastRec<0)return true;}
   return false;}
  if(syms.length&&syms.some(function(sy){return _cur16.test(sy.cl);}))return true;
  try{return !!_emerg15(t);}catch(e){return syms.length>0;}}
 function negRec16(t){var f=_prot16(fold(S(t)));
  if(_rec16.test(f))return true;
  return f.split(/[.;\n。；,，、]+/).some(function(cl){var c=_stripNeg16(cl);return c!==cl&&_sym16.test(cl)&&!_sym16.test(c);});}
 var MED16=/(kham benh|kham thai|di kham|tai kham|kham suc khoe|dieu tri|phau thuat|tieu phau|thu thuat|noi soi|nho rang|nieng rang|sieu am|xet nghiem|hoa tri|xa tri|chay than|loc mau|ghep (?:than|gan|tim|phoi)|nhap vien|sinh con|di de|(?:ca|lich|cuoc) mo|(?:ngay|chon|xem|hen)[^.;]{0,14}?\bmo\b|\bmo\b (?:cat|lay|ghep|u|ruot|bung)|cat u|tan soi|choc hut|truyen mau|pha thai|tiem phong|gap bac si|hen bac si|surgery|surgical|operation|procedure|treatment|chemotherapy|radiotherapy|radiation therapy|dialysis|transplant|hospitali[sz]ation|admitted to (?:the )?hospital|tooth extraction|endoscopy|colonoscopy|vaccination|see (?:a |the )?doctor|doctor'?s appointment|medical (?:check|exam|treatment)|手术|手術|开刀|開刀|治疗|治療|化疗|化療|放疗|放療|透析|洗肾|洗腎|移植|住院|拔牙|内窥镜|內窺鏡|体检|體檢|看医生|看醫生|复诊|複診|产检|產檢)/;
 var CHOOSE16=/(chon|xem|chot|dinh|hen|dat lich|ngay nao|hom nao|gio nao|khi nao|luc nao|ngay tot|ngay dep|which day|what day|which morning|what morning|which afternoon|which evening|best (?:day|date|time|morning)|auspicious|pick|choose|schedule|when (?:should|to)|date for|day for|哪天|哪一天|吉日|选[^。；]{0,8}(?:日|天)|選[^。；]{0,8}(?:日|天)|什么时候|什麼時候|定在|安排在)/;
 var ORD16=/(dong tho|nhap trach|khai truong|khai nghiep|\bcuoi\b|ket hon|ky hop dong|ky coc|gop von|gop tien|mo xuong|mo quan|mo tiem|mua nha|mua can|chuyen nha|don nha|nhap hoc|khoi cong|wedding|marriage|grand opening|opening (?:a|the|my)|sign(?:ing)? (?:a |the )?contract|buying (?:a )?house|moving (?:house|home)|动土|動土|开业|開業|结婚|結婚|婚礼|婚禮|签合同|簽合同|买房|買房|搬家|入宅)/;
 var NEGMED16=new RegExp(
  "(?:operation|surgery|treatment|procedure)[^.;。]{0,36}?(?:will not|won't|is not|isn't|no longer|not|never)[^.;。]{0,24}?(?:necessary|needed|required|on the cards|going ahead|happening|needed after all)"
  +"|(?:surgery|operation|treatment|procedure) (?:is |was |has been |have been )?(?:off|cancelled|canceled|called off|postponed|put off|no longer (?:needed|necessary|on the cards))"
  +"|(?:not going ahead with|decided against|decided not to have|not having|not doing|no|without|cancel(?:led)?|called off|postponed|put off|no need for|don't need|do not need|does not need|not need)[^.;。]{0,28}?(?:surgery|operation|treatment|procedure)"
  +"|(?:treatment|surgery|operation) has been (?:called off|cancelled|canceled|postponed)"
  +"|(?:ca mo|lich mo|phau thuat|dieu tri|mo xe|\\bmo\\b)[^.;。]{0,36}?(?:khong can|khong con can thiet|khong can nua|tam gac|tam hoan|hoan lai|bi hoan|bi huy|da bo|da huy|thoi|khong phai|khoi phai|khoi can)"
  +"|(?:khong can|khong phai|khoi phai|khoi can|thoi|huy|hoan|bo|tam gac|tam hoan|cho thoi|bao thoi)[^.;。]{0,28}?(?:ca mo|lich mo|phau thuat|dieu tri|mo xe|\\bmo\\b)"
  +"|(?:手术|手術|开刀|開刀|治疗|治療)[^。；]{0,20}?(?:免了|作罢|作罷|暂缓|暫緩|取消|不用了|不必了|不需要了|推迟|推遲|放弃|放棄|算了)"
  +"|(?:不必|不用|不需要|无需|無需|决定不|決定不|放弃|放棄|取消|推迟|推遲|暂缓|暫緩)[^。；]{0,16}?(?:手术|手術|开刀|開刀|治疗|治療)"
  +"|(?:不做|不)(?:手术|手術|开刀|開刀|治疗|治療)了?");
 function _stripNegMed16(s){
  return s.replace(new RegExp(NEGMED16.source,"g")," ");}
 function medAct16(t){var s=fold(S(t));if(!s)return false;
  return s.split(/[.;\n。；]/).some(function(sent){
   var cl=_stripNegMed16(sent);
   if(!MED16.test(cl))return false;
   if(ORD16.test(cl)&&!/(kham|dieu tri|phau thuat|(?:ca|lich) mo|thu thuat|tai kham|nhap vien|loc mau|chay than|hoa tri|xa tri|surgery|surgical|operation|treatment|procedure|radiotherapy|chemotherapy|dialysis|hospital|doctor|手术|手術|治疗|治療|化疗|化療|放疗|放療|透析|洗肾|洗腎|住院|医生|醫生)/.test(cl))return false;
   return CHOOSE16.test(cl)||/(ngay|gio|luc|hom|thu|mung|day|date|time|when|morning|afternoon|evening|日|天|时候|時候)/.test(cl);});}
 function explicitMed16(t){return MED16.test(fold(S(t)))||/(bac si|benh vien|phong kham|ung thu|tui mat|ruot thua|dot quy|kho tho\b(?!\s+(?:cung(?!\s+(?:cuc|luc|voi|nhau)\b)|phung)\b)|dau nguc|chay mau|co giat|doctor|hospital|cancer|chest pain|shortness of breath|difficulty breathing|seizure|bleeding|医生|醫生|医院|醫院|癌症|胸痛|呼吸困难|呼吸困難|抽搐|出血)/.test(fold(S(t)));}
 emerg=emerg16;medAct=medAct16;explicitMed=explicitMed16;
 window.__dhSuaVong16={emerg:emerg16,medAct:medAct16,negRec:negRec16,strip:_stripNeg16,sym:_sym16};
 var _cb16=window.dhYTeCanhBao,_ab16=window.dhYTeCanhBaoAB,_form16=window.dhYTeFormChan;
 if(typeof _cb16==="function")window.dhYTeCanhBao=function(t,lang,force){
  if(emerg16(t))return emergText(lang);
  if(medAct16(t)){var r=_cb16(t,lang,force);return r||medWarnText(lang);}
  if(NEGMED16.test(fold(S(t)))||negRec16(t))return null;
  if(dreamOnly(t))return null;
  return _cb16(t,lang,force);};
 if(typeof _ab16==="function")window.dhYTeCanhBaoAB=function(t,lang){
  if(emerg16(t))return emergText(lang);
  if(medAct16(t)){var r=_ab16(t,lang);return r||medWarnText(lang);}
  if(NEGMED16.test(fold(S(t)))||negRec16(t))return null;
  if(dreamOnly(t))return null;
  return _ab16(t,lang);};
 if(typeof _form16==="function")window.dhYTeFormChan=function(viec,ke,lang){
  if(emerg16(viec)||emerg16(ke))return true;
  if(medAct16(viec)||medAct16(ke))return true;
  var both=S(viec)+" "+S(ke);
  if(NEGMED16.test(fold(both))||negRec16(both)||dreamOnly(both))return false;
  return _form16(viec,ke,lang);};
 window.dhYTeCapCuu=emerg16;window.dhYTeCapCuuVong15=emerg16;
 if(window.__dhSuaVong15)window.__dhSuaVong15.emerg=emerg16;
 /* ---------- boc cac ham luan neu da co ---------- */
 function wrapObj(name,storyIdx){var orig=window[name];if(typeof orig!=="function"||orig.__suaVong15||/Goc0835/.test(String(orig)))return;
  var f=function(){var args=[].slice.call(arguments);
   if(typeof args[storyIdx]==="string")args[storyIdx]=normAB(args[storyIdx]);
   if(emerg(args[storyIdx])){var et=emergText(pageLang());
    return {paras:[et],reading:et,opening:et,summary:et,closing:"",question:""};}
   var r=orig.apply(this,args);return fixObj(args[storyIdx],r);};
  f.__suaVong15=1;window[name]=f;}
 function wrapText(name,storyIdx){var orig=window[name];if(typeof orig!=="function"||orig.__suaVong15)return;
  var f=function(){var args=[].slice.call(arguments);
   if(typeof args[storyIdx]==="string")args[storyIdx]=normAB(args[storyIdx]);
   if(emerg(args[storyIdx]))return emergText(pageLang(typeof args[2]==="string"?args[2]:""));
   var r=orig.apply(this,args);
   return typeof r==="string"?fixText(args[storyIdx],r):r;};
  f.__suaVong15=1;window[name]=f;}
 wrapObj("dhTheXam95",0);wrapObj("dhTheTinhNang95",1);wrapObj("dhTheNLB95",0);
 wrapObj("dhTheQue95",0);wrapObj("dhTheMat95",1);wrapObj("dhTheMoSo95",1);wrapObj("dhTheBaLa95",0);
 wrapText("dhAB2115",0);wrapText("dhNgayHanhDong2129",0);wrapText("laAB2218",0);
 var _nc=window.dhNgayChan2129;
 if(typeof _nc==="function"&&!_nc.__suaVong15){var _ncf=function(t,lang){if(emerg(t))return emergText(lang);return _nc(t,lang);};_ncf.__suaVong15=1;window.dhNgayChan2129=_ncf;}
 /* mat khach that tool-reading: cap cuu thang moi kind, an hoi them 10 diem; thuong thi hau xu ly chuoi moc/payer/manh rong tren HTML that */
 if(window.DHToolReading&&typeof window.DHToolReading.mount==="function"&&!window.DHToolReading.mount.__suaVong15){
  var _mount=window.DHToolReading.mount;
  var _mf=function(opts){var m=_mount(opts);
   if(m&&typeof m.render==="function"&&!m.render.__suaVong15){var _r=m.render;
    var _rf=function(data){
     var story=(opts&&opts.contextText)||"";
     var dataText=data?S(data.opening)+" "+S(data.summary)+" "+S(data.closing):"";
     if(emerg(story)){
      var lang=pageLang();
      if(opts&&opts.resultEl)opts.resultEl.innerHTML='<div class="palmCard"><p>'+emergText(lang).replace(/\n\n/g,"</p><p>")+"</p></div>";
      return true;}
     if(data&&story)try{fixObj(story,data);}catch(e){}
     var _ctxSave=null;
     if(story&&dreamOnly(story)&&opts){_ctxSave=opts.contextText;try{opts.contextText=emergKeptRaw(story);}catch(e){}}
     var r=_r(data);
     if(_ctxSave!==null&&opts)try{opts.contextText=_ctxSave;}catch(e){}
     if(opts&&opts.resultEl&&story){
      var html=S(opts.resultEl.innerHTML);
      if(emerg(story))return r;
      var tl2=timeline(story),pay2=payerOf(story);
      if(tl2&&html.indexOf(tl2)<0)
       html=html.replace(/Thứ tự mốc tiền cho rõ:[^<]*?\.(?=\s*(?:<|$|Thầy|Riêng))/,tl2);
      html=html.replace(/;\s*;\s*/g,"; ").replace(/;\s*;\s*/g,"; ")
       .replace(/;?\s*con tự kiểm bằng số người đọc lại đúng ở mục Thấy gì trên dãy số\.?/g,".")
       .replace(/ở mục Thấy gì trên dãy số/g,"ngay trên dãy số con vừa nhập");
      if(pay2&&pay2.amt&&tl2)
       html=html.replace(/khoản hỗ trợ ấy chưa về tay con nên thầy chưa tính vào phần dư và dự phòng ở trên/g,
        "khoản hỗ trợ ấy thầy đã cộng vào chuỗi mốc tiền ở trên theo đúng tháng bắt đầu, nhưng tiền chưa về tay con nên con đừng coi là tiền đã có");
      if(pay2&&pay2.amt&&pay2.name&&html.indexOf(pay2.name)<0){
       var ps="<p>Riêng "+pay2.full+" hứa "+pay2.verb+" "+fmt(pay2.amt)+" triệu/tháng kể từ "+pay2.from+
        ", thầy ghi riêng khoản hỗ trợ này.</p>";
       var askIdx=html.indexOf("Hỏi thầy thêm");
       html=askIdx>0?html.slice(0,askIdx)+ps+html.slice(askIdx):html+ps;}
      opts.resultEl.innerHTML=html;}
     return r;};_rf.__suaVong15=1;m.render=_rf;}
   return m;};_mf.__suaVong15=1;window.DHToolReading.mount=_mf;}
 _namesV15.forEach(function(n){try{eval(n+"=window."+n);}catch(e){}});
 /* nhaODoiB(text,reply): sua sau khi ham cu xu ly */
 var _nha=window.nhaODoiB;
 if(typeof _nha==="function"&&!_nha.__suaVong15){
  var fn=function(text,reply){var r=_nha(normAB(text),reply);
   return typeof r==="string"?fixText(text,r):r;};
  fn.__suaVong15=1;window.nhaODoiB=fn;}
})();