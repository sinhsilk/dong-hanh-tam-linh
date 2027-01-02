
(function(){
"use strict";
if(window.__machViec1826)return;window.__machViec1826=1;
var KEY="dhtl_mach1826";
var lang=(document.documentElement.lang||"vi").toLowerCase();
var L=lang.indexOf("zh")===0?"cn":(lang.indexOf("en")===0?"en":"vi");
var T={
vi:{title:"Mạch việc đang theo",sub:"Thầy nhớ việc dở dang của con ngay trên máy này. Mỗi sáng thầy hỏi tiếp đúng mạch, tới mốc con tự hẹn thì cùng kiểm chứng. Chỉ lưu trên máy này, không gửi đi đâu, không trừ điểm.",
empty:"Chưa có việc nào đang theo. Con ghi một việc đang chờ kết quả, thầy sẽ nhớ và hỏi tiếp mỗi ngày.",
ph:"Ví dụ: Xin việc ở công ty mới",dateLab:"Ngày con tự hẹn kiểm chứng (không bắt buộc)",save:"Giữ việc này",
ex:["Xin việc ở công ty mới","Chờ câu trả lời của người ấy","Việc nhà đang lo"],
since:"theo từ",check:"mốc kiểm chứng",due:"Tới mốc kiểm chứng rồi con",
tell:"Kể thầy nghe",ung:"Đã ứng nghiệm",chua:"Chưa ứng · hẹn lại 7 ngày",del:"Xoá",
soTitle:"Sổ điều đã ứng nghiệm",soEmpty:"Chưa có điều nào vào sổ. Khi một việc ứng nghiệm, con bấm nút ở trên, thầy ghi vào đây cho con nhớ.",
ungOn:"ứng nghiệm ngày",days:function(n){return "Con đã ghé thầy "+n+" ngày.";},
clear:"Xoá hết mạch việc trên máy này",clearAsk:"Xoá hết mạch việc và sổ ứng nghiệm trên máy này?",
med:"Việc sức khỏe thì theo lịch của bác sĩ và cơ sở y tế nhé con. Thầy không chọn ngày thay, nên phần hẹn ngày thầy để trống.",
crisis:"Con ơi, thầy nghe thấy con đang rất đau. Con gọi cấp cứu ngay nhé, có người thật sẽ ở bên con lúc này.",
call:"Con gọi cấp cứu 115 ngay nhé",ok:"Con đã ổn hơn",
morning:["Sáng nay, việc «%s» có gì mới không con?","Hôm nay việc «%s» nhích được chút nào chưa con?","Thầy vẫn nhớ việc «%s». Sáng nay lòng con về việc ấy thế nào?","Việc «%s» hôm nay có tin gì chưa con? Kể thầy nghe nhé."],
fill:"Thầy ơi, về việc «%s» hôm nay con muốn kể thêm: ",
nosave:"Con đang bật Không lưu, nên thầy không ghi tiêu đề việc vào máy này. Tắt Không lưu nếu con muốn thầy nhớ mạch việc.",
open:"Mở mạch việc của con",sumDue:function(n){return "Có "+n+" việc tới mốc kiểm chứng.";},
sumUng:function(n){return "Sổ ứng nghiệm đã có "+n+" điều.";},
sumEmpty:"Ghi một việc đang chờ, thầy nhớ và hỏi tiếp mỗi sáng ngay trên máy này."},
en:{title:"The thread you are following",sub:"The teacher remembers your unfinished matter right on this device. Each morning there is one follow-up question, and when your own check date comes, you verify it together. Stored only on this device, never sent anywhere, no points taken.",
empty:"Nothing is being followed yet. Write down one matter you are waiting on, and the teacher will remember and ask again each day.",
ph:"Example: Applying for the new job",dateLab:"Your own check date (optional)",save:"Keep this thread",
ex:["Applying for the new job","Waiting for their answer","A family matter on my mind"],
since:"following since",check:"check date",due:"Your check date has come",
tell:"Tell the teacher",ung:"It came true",chua:"Not yet · check again in 7 days",del:"Delete",
soTitle:"Book of things that came true",soEmpty:"Nothing in the book yet. When a matter comes true, tap the button above and it will be kept here.",
ungOn:"came true on",days:function(n){return "You have visited the teacher on "+n+" days.";},
clear:"Delete the whole thread on this device",clearAsk:"Delete the whole thread and the book on this device?",
med:"For health matters, please follow your doctor and medical facility. The teacher does not choose dates for you, so the check date is left empty.",
crisis:"I hear how much pain you are in. Please call emergency services now; a real person will be with you.",
call:"Call emergency services now (115 in Vietnam)",ok:"I feel steadier now",
morning:["This morning, is there any news on «%s»?","Has «%s» moved at all today?","The teacher still remembers «%s». How does your heart feel about it this morning?","Any news on «%s» today? Tell the teacher."],
fill:"Teacher, about «%s», today I want to share more: ",
nosave:"You have Do not save on, so the teacher does not store any thread title on this device. Turn Do not save off if you want the teacher to remember your thread.",
open:"Open your thread",sumDue:function(n){return n+" matter(s) reached the check date.";},
sumUng:function(n){return "Your book already holds "+n+" thing(s) that came true.";},
sumEmpty:"Write down one matter you are waiting on; the teacher remembers and asks again each morning, right on this device."},
cn:{title:"正在跟进的事情",sub:"老师把你未了的事情记在这台设备上。每天早上一句跟进的话，到了你自己约定的核对日子，再一起验证。只存在这台设备上，不发送到任何地方，不扣点数。",
empty:"还没有正在跟进的事情。写下一件你正在等待结果的事，老师会记住，每天再问你。",
ph:"例如：申请新工作",dateLab:"你自己约定的核对日期（可选）",save:"记下这件事",
ex:["申请新工作","等对方的回复","家里挂心的事"],
since:"跟进自",check:"核对日期",due:"到了你约定的核对日子",
tell:"讲给老师听",ung:"已经应验",chua:"还没应验 · 7天后再核对",del:"删除",
soTitle:"应验小账本",soEmpty:"账本里还没有记录。事情应验时点上面的按钮，就会记在这里。",
ungOn:"应验于",days:function(n){return "你已经来找老师 "+n+" 天了。";},
clear:"删除这台设备上的全部跟进记录",clearAsk:"删除这台设备上的全部跟进记录和应验账本？",
med:"健康的事情请听医生和医疗机构的安排。老师不替你选日子，所以核对日期留空。",
crisis:"老师听见你现在非常痛苦。请立刻拨打急救电话，会有真人陪着你。",
call:"立刻拨打急救电话（越南115）",ok:"我好一些了",
morning:["今早，「%s」有什么新消息吗？","今天「%s」有一点进展吗？","老师还记着「%s」。今早你心里对这件事感觉如何？","「%s」今天有消息吗？讲给老师听。"],
fill:"老师，关于「%s」，今天我想再讲讲：",
nosave:"你已开启“不保存”，老师不会把跟进事情的标题存到这台设备上。想让老师记住这件事，请先关闭“不保存”。",
open:"打开你跟进的事情",sumDue:function(n){return "有 "+n+" 件事到了核对日子。";},
sumUng:function(n){return "应验账本里已有 "+n+" 条。";},
sumEmpty:"写下一件你正在等待的事，老师记在这台设备上，每天早上再问你。"}};
var t=T[L];
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function today(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function addDays(iso,n){var p=iso.split("-");var d=new Date(+p[0],+p[1]-1,+p[2]+n);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function fmt(iso){if(!iso)return"";var p=iso.split("-");return L==="en"?p[1]+"/"+p[2]+"/"+p[0]:p[2]+"/"+p[1]+"/"+p[0];}
function noSave(){try{return localStorage.getItem("dhtl_guest_nosave")==="1";}catch(e){return false;}}/*machViecRiengTu1913*/
function purgeMach(){try{var titles=data.items.map(function(i){return i.t;}).filter(Boolean);var inp=document.getElementById("input");if(inp&&titles.some(function(t){return inp.value.indexOf(t)>=0;})){inp.value=inp.value.split("\n").filter(function(line){return !titles.some(function(t){return line.indexOf(t)>=0;});}).join("\n").trim();inp.dispatchEvent(new Event("input",{bubbles:true}));}["dhtl_draft_composer1615","dhtl_draft_hoi","dhtl_pending_retry"].forEach(function(k){try{var raw=sessionStorage.getItem(k);if(!raw)return;var q="";try{q=(JSON.parse(raw)||{}).q||"";}catch(e){q=raw;}if(titles.some(function(t){return String(q).indexOf(t)>=0;}))sessionStorage.removeItem(k);}catch(e){}});}catch(e){}rememberPurgedMach(data);try{localStorage.removeItem(KEY);}catch(e){}lastSeenRaw=null;data=normMach(null);try{if(bcMach)bcMach.postMessage({k:KEY,purge:1});}catch(e){}}/*machViecDangXuat2105*/
/*machViecXoaDaTab2912: xoa da tab khong hoi sinh - merge khi luu + tombstone chi chua id, khong chua tieu de*/
var lastSeenRaw=null,bcMach=null,purgedIds={};
try{if(window.BroadcastChannel)bcMach=new BroadcastChannel(KEY);}catch(e){}
function normMach(d){if(!d||typeof d!=="object")d={};var out={v:1,items:[],days:[],del:{},clearAt:+d.clearAt||0};
 if(Array.isArray(d.days))out.days=d.days.filter(function(x){return typeof x==="string";});
 if(d.del&&typeof d.del==="object")Object.keys(d.del).forEach(function(k){out.del[k]=+d.del[k]||1;});
 if(Array.isArray(d.items))d.items.forEach(function(i){if(i&&i.id&&i.t)out.items.push(i);});
 return out;}
function mergeMach(a,b){a=normMach(a);b=normMach(b);var del={},clearAt=Math.max(a.clearAt,b.clearAt);
 [a,b].forEach(function(d){Object.keys(d.del).forEach(function(k){del[k]=Math.max(del[k]||0,d.del[k]);});});
 var byId={};[a,b].forEach(function(d){d.items.forEach(function(i){var cur=byId[i.id];
  if(!cur||(+i.u||0)>=(+cur.u||0))byId[i.id]=i;});});
 var items=Object.keys(byId).map(function(k){return byId[k];}).filter(function(i){
  return !del[i.id]&&!(clearAt&&(+i.ts||0)<clearAt);});
 items.sort(function(x,y){return x.c<y.c?-1:x.c>y.c?1:(x.id<y.id?-1:x.id>y.id?1:0);});
 var days=a.days.slice();b.days.forEach(function(x){if(days.indexOf(x)<0)days.push(x);});
 days.sort();if(days.length>400)days=days.slice(-400);
 var delKeys=Object.keys(del).sort(function(x,y){return del[x]-del[y]||(x<y?-1:1);});
 if(delKeys.length>2000)delKeys=delKeys.slice(-2000);delKeys.sort();
 var delOut={};delKeys.forEach(function(k){delOut[k]=del[k];});
 return{v:1,items:items,days:days,del:delOut,clearAt:clearAt};}
function canonMach(d){return JSON.stringify(mergeMach(d,null));}
function rawStoredMach(){try{return localStorage.getItem(KEY);}catch(e){return null;}}
function parseRawMach(raw){try{return normMach(JSON.parse(raw||"null"));}catch(e){return normMach(null);}}
function rememberPurgedMach(d){(d&&d.items||[]).forEach(function(i){purgedIds[i.id]=Date.now();});
 var pk=Object.keys(purgedIds);if(pk.length>2000){pk.sort(function(x,y){return purgedIds[x]-purgedIds[y];});
 pk.slice(0,pk.length-2000).forEach(function(k){delete purgedIds[k];});}}
function writeMergedMach(merged){/*ghi xong doc lai kiem: tab khac ghi chen thi merge lai, toi da 3 vong*/
 for(var attempt=0;attempt<3;attempt++){
  Object.keys(purgedIds).forEach(function(id){merged.del[id]=Math.max(merged.del[id]||0,purgedIds[id]);});
  merged=mergeMach(merged,null);var raw=JSON.stringify(merged);
  try{localStorage.setItem(KEY,raw);}catch(e){lastSeenRaw=raw;data=merged;return merged;}
  lastSeenRaw=raw;data=merged;
  try{if(bcMach)bcMach.postMessage({k:KEY});}catch(e){}
  var cur=rawStoredMach();if(cur===raw||cur===null)return merged;
  if(canonMach(parseRawMach(cur))===canonMach(merged)){lastSeenRaw=cur;return merged;}
  merged=mergeMach(parseRawMach(cur),merged);}
 return merged;}
function load(){if(noSave()){try{localStorage.removeItem(KEY);}catch(e){}lastSeenRaw=null;return normMach(null);}
 lastSeenRaw=rawStoredMach();var d=parseRawMach(lastSeenRaw);
 return mergeMach(d,null);}
function save(d){if(noSave()){try{localStorage.removeItem(KEY);}catch(e){}lastSeenRaw=null;return;}
 var curRaw=rawStoredMach(),merged;
 if(curRaw===null&&lastSeenRaw!==null){/*tab khac da purge (dang xuat/Khong luu): chi viec moi that su moi duoc o lai*/
  var delP={};parseRawMach(lastSeenRaw).items.forEach(function(i){delP[i.id]=Date.now();});
  merged=mergeMach({v:1,items:[],days:[],del:delP,clearAt:0},d);merged.days=[td];
 }else merged=mergeMach(parseRawMach(curRaw),d);
 writeMergedMach(merged);}
function adoptExternalMach(){if(noSave())return false;
 var raw=rawStoredMach();if(raw===lastSeenRaw)return false;
 if(raw===null){lastSeenRaw=null;
  if(data.items.length||data.days.length){purgeMach();return true;}return false;}
 var stored=parseRawMach(raw),merged=mergeMach(data,stored);
 Object.keys(purgedIds).forEach(function(id){merged.del[id]=Math.max(merged.del[id]||0,purgedIds[id]);});
 merged=mergeMach(merged,null);
 var changed=canonMach(merged)!==canonMach(data);data=merged;
 if(canonMach(merged)!==canonMach(stored))writeMergedMach(merged);
 else lastSeenRaw=raw;
 return changed;}
function renderKeepDraftMach(){var ti=document.getElementById("mvTitle"),da=document.getElementById("mvDate"),
  tv=ti?ti.value:"",dv=da?da.value:"";render();
 var ti2=document.getElementById("mvTitle"),da2=document.getElementById("mvDate");
 if(ti2&&tv)ti2.value=tv;if(da2&&dv&&!da2.disabled)da2.value=dv;}/*machViecXoaDaTab2912*/
var data=load(),td=today(),wasNoSave=noSave();
if(!wasNoSave&&data.days.indexOf(td)<0){data.days.push(td);if(data.days.length>400)data.days=data.days.slice(-400);save(data);}
var full=!!document.getElementById("input");
var box=document.getElementById("machViec1826");if(!box)return;
box.setAttribute("aria-label",t.title);
var MED=/khám|phẫu thuật|mổ|bệnh viện|điều trị|hóa trị|xạ trị|sinh con|đẻ|surgery|hospital|doctor|treatment|chemotherapy|give birth|手术|医院|治疗|化疗|生孩子|看病/i;
function isCrisisNow(s){try{if(typeof window.isCrisis==="function")return window.isCrisis(s);}catch(e){}
 return /tự tử|tự sát|muốn chết|kết liễu|suicide|kill myself|end my life|自杀|不想活|想死/i.test(s||"");}
function dang(){return data.items.filter(function(i){return i.s==="dang";});}
function ung(){return data.items.filter(function(i){return i.s==="ung";});}
function dueItems(){return dang().filter(function(i){return i.d&&i.d<=td;});}
function morningQ(){var pool=dueItems().length?dueItems():dang();if(!pool.length)return"";
 var it=pool.slice().sort(function(a,b){return a.c<b.c?-1:1;})[0];
 var now=new Date(),doy=Math.floor((now-new Date(now.getFullYear(),0,0))/864e5);
 return t.morning[doy%t.morning.length].replace("%s",it.t);}
var btn="min-height:48px;border-radius:12px;padding:10px 14px;font-size:16px;font-weight:700;cursor:pointer";
function render(){
 if(noSave()){if(data.items.length||data.days.length)purgeMach();
  box.innerHTML='<h2 style="margin:0 0 6px;font-size:21px;color:#173831">'+esc(t.title)+'</h2>'
   +'<p aria-live="polite" style="margin:0;font-size:16px;line-height:1.55">'+esc(t.nosave)+'</p>';return;}
 var d=dang(),u=ung(),due=dueItems(),q=morningQ();
 var h='<h2 style="margin:0 0 6px;font-size:21px;color:#173831">'+esc(t.title)+'</h2>';
 h+='<p style="margin:0 0 10px;font-size:16px;line-height:1.55">'+esc(t.sub)+'</p>';
 if(q)h+='<p aria-live="polite" style="margin:0 0 12px;font-size:18px;line-height:1.55;font-weight:700;color:#8a2f1d">'+esc(q)+'</p>';
 if(!full){
   if(!d.length&&!u.length)h+='<p style="margin:0 0 12px;font-size:16px;line-height:1.55">'+esc(t.sumEmpty)+'</p>';
   if(due.length)h+='<p style="margin:0 0 8px;font-size:16px;font-weight:700">'+esc(t.sumDue(due.length))+'</p>';
   if(u.length)h+='<p style="margin:0 0 8px;font-size:16px">'+esc(t.sumUng(u.length))+'</p>';
   h+='<p style="margin:0 0 8px;font-size:15px;color:#5b4a36">'+esc(t.days(data.days.length))+'</p>';
   h+='<a href="hoi-thay" style="'+btn+';display:inline-flex;align-items:center;background:#8a2f1d;color:#fff;text-decoration:none">'+esc(t.open)+'</a>';
   box.innerHTML=h;return;
 }
 if(!d.length)h+='<p style="margin:0 0 12px;font-size:16px;line-height:1.55">'+esc(t.empty)+'</p>';
 d.slice().sort(function(a,b){var ad=a.d&&a.d<=td?0:1,bd=b.d&&b.d<=td?0:1;return ad-bd||(a.c<b.c?-1:1);}).forEach(function(it){
   var isDue=it.d&&it.d<=td;
   h+='<div style="border:1.5px solid '+(isDue?"#8a2f1d":"#e3d3ae")+';border-radius:14px;padding:12px;margin:0 0 10px;background:#fff">';
   h+='<p style="margin:0 0 4px;font-size:17px;font-weight:800;line-height:1.5">'+esc(it.t)+'</p>';
   h+='<p style="margin:0 0 8px;font-size:15px;color:#5b4a36">'+esc(t.since)+' '+fmt(it.c)+(it.d?" · "+esc(t.check)+" "+fmt(it.d):"")+(isDue?' · <b style="color:#8a2f1d">'+esc(t.due)+'</b>':"")+'</p>';
   h+='<div style="display:flex;flex-wrap:wrap;gap:8px">';
   h+='<button type="button" data-mv="tell" data-id="'+esc(it.id)+'" style="'+btn+';background:#173831;color:#fff;border:0">'+esc(t.tell)+'</button>';
   h+='<button type="button" data-mv="ung" data-id="'+esc(it.id)+'" style="'+btn+';background:#fff;color:#8a2f1d;border:1.5px solid #8a2f1d">'+esc(t.ung)+'</button>';
   if(isDue)h+='<button type="button" data-mv="chua" data-id="'+esc(it.id)+'" style="'+btn+';background:#fff;color:#173831;border:1.5px solid #173831">'+esc(t.chua)+'</button>';
   h+='<button type="button" data-mv="del" data-id="'+esc(it.id)+'" style="'+btn+';background:transparent;color:#5b4a36;border:1.5px solid #cbb98f">'+esc(t.del)+'</button>';
   h+='</div></div>';
 });
 h+='<div id="mvCrisis" role="alert" hidden style="background:#fdecea;border:2px solid #a33e22;border-radius:14px;padding:14px;margin:0 0 12px">';
 h+='<p style="margin:0 0 10px;font-size:17px;line-height:1.55;font-weight:700">'+esc(t.crisis)+'</p>';
 h+='<a href="tel:115" style="display:flex;align-items:center;justify-content:center;min-height:56px;border-radius:12px;background:#a33e22;color:#fff!important;font-weight:800;font-size:18px;text-decoration:none;padding:12px">'+esc(t.call)+'</a>';
 h+='<button type="button" id="mvOk" style="'+btn+';margin-top:10px;background:#fff;color:#173831;border:1.5px solid #173831">'+esc(t.ok)+'</button></div>';
 h+='<div id="mvForm">';
 h+='<label style="display:block;font-size:16px;font-weight:700;margin:0 0 6px" for="mvTitle">'+esc(t.title)+'</label>';
 h+='<input id="mvTitle" type="text" maxlength="120" autocomplete="off" placeholder="'+esc(t.ph)+'" style="width:100%;box-sizing:border-box;min-height:52px;border:1.5px solid #c9a86a;border-radius:12px;padding:12px;font-size:17px;background:#fff;color:#2b2118">';
 h+='<div id="mvChips" style="display:flex;flex-wrap:wrap;gap:8px;margin:10px 0">';
 t.ex.forEach(function(x){h+='<button type="button" data-mv-ex="'+esc(x)+'" style="'+btn+';background:#fff;color:#173831;border:1.5px solid #c9a86a;font-weight:600">'+esc(x)+'</button>';});
 h+='</div>';
 h+='<p id="mvMed" hidden style="margin:0 0 10px;font-size:16px;line-height:1.55;background:#fff7e0;border:1.5px solid #d9a94f;border-radius:12px;padding:12px">'+esc(t.med)+'</p>';
 h+='<label style="display:block;font-size:16px;font-weight:700;margin:0 0 6px" for="mvDate">'+esc(t.dateLab)+'</label>';
 h+='<input id="mvDate" type="date" style="width:100%;box-sizing:border-box;min-height:52px;border:1.5px solid #c9a86a;border-radius:12px;padding:12px;font-size:17px;background:#fff;color:#2b2118">';
 h+='<button type="button" id="mvSave" style="'+btn+';width:100%;margin-top:12px;background:#8a2f1d;color:#fff;border:0;font-size:17px">'+esc(t.save)+'</button>';
 h+='</div>';
 h+='<h3 style="margin:18px 0 8px;font-size:18px;color:#173831">'+esc(t.soTitle)+' ('+u.length+')</h3>';
 if(!u.length)h+='<p style="margin:0 0 8px;font-size:16px;line-height:1.55">'+esc(t.soEmpty)+'</p>';
 u.slice().sort(function(a,b){return a.r<b.r?1:-1;}).forEach(function(it){
   h+='<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;border-bottom:1px solid #e3d3ae;padding:8px 0">';
   h+='<p style="margin:0;font-size:16px;line-height:1.5"><b>'+esc(it.t)+'</b><br><span style="color:#5b4a36;font-size:15px">'+esc(t.ungOn)+' '+fmt(it.r)+'</span></p>';
   h+='<button type="button" data-mv="del" data-id="'+esc(it.id)+'" style="'+btn+';background:transparent;color:#5b4a36;border:1.5px solid #cbb98f;flex:none">'+esc(t.del)+'</button></div>';
 });
 h+='<p style="margin:12px 0 8px;font-size:15px;color:#5b4a36">'+esc(t.days(data.days.length))+'</p>';
 if(data.items.length)h+='<button type="button" id="mvClear" style="'+btn+';background:transparent;color:#8a2f1d;border:1.5px solid #8a2f1d">'+esc(t.clear)+'</button>';
 box.innerHTML=h;
 wire();
}
function wire(){
 var title=document.getElementById("mvTitle"),date=document.getElementById("mvDate"),
     saveB=document.getElementById("mvSave"),crisis=document.getElementById("mvCrisis"),
     med=document.getElementById("mvMed"),chips=document.getElementById("mvChips");
 function check(){
   var v=title.value||"";
   if(isCrisisNow(v)){crisis.hidden=false;saveB.hidden=true;chips.hidden=true;return;}
   crisis.hidden=true;saveB.hidden=false;chips.hidden=false;
   var isMed=MED.test(v);med.hidden=!isMed;date.disabled=isMed;if(isMed)date.value="";
 }
 title.addEventListener("input",check);
 document.getElementById("mvOk").addEventListener("click",function(){title.value="";check();title.focus();});
 chips.addEventListener("click",function(e){var b=e.target.closest("[data-mv-ex]");if(!b)return;title.value=b.getAttribute("data-mv-ex");check();title.focus();});
 saveB.addEventListener("click",function(){
   var v=(title.value||"").trim();if(!v){title.focus();return;}
   if(isCrisisNow(v)){check();return;}
   var d=MED.test(v)?"":(date.value||"");
   var nowM=Date.now();data.items.push({id:nowM.toString(36)+Math.floor(Math.random()*1e4),t:v.slice(0,120),c:td,d:d,s:"dang",r:"",ts:nowM,u:nowM});
   save(data);render();
 });
 var clear=document.getElementById("mvClear");
 if(clear)clear.addEventListener("click",function(){if(confirm(t.clearAsk)){data.del=data.del||{};data.items.forEach(function(i){data.del[i.id]=Date.now();});data.clearAt=Date.now();data.items=[];save(data);render();}});
 box.querySelectorAll("[data-mv]").forEach(function(b){
   b.addEventListener("click",function(){
     var id=b.getAttribute("data-id"),act=b.getAttribute("data-mv");
     var it=data.items.filter(function(i){return i.id===id;})[0];if(!it)return;
     if(act==="del"){data.del=data.del||{};data.del[id]=Date.now();data.items=data.items.filter(function(i){return i.id!==id;});}
     else if(act==="ung"){it.s="ung";it.r=td;it.u=Date.now();}
     else if(act==="chua"){it.d=addDays(td,7);it.u=Date.now();}
     else if(act==="tell"){
       var input=document.getElementById("input");
       if(input){var fill=t.fill.replace("%s",it.t),cur=input.value||"";
         if(cur.trim()){if(cur.indexOf(fill)<0)input.value=cur.replace(/\s+$/,"")+"\n"+fill;}
         else input.value=fill;
         input.dispatchEvent(new Event("input",{bubbles:true}));
         input.scrollIntoView({behavior:"smooth",block:"center"});
         setTimeout(function(){input.focus();try{input.setSelectionRange(input.value.length,input.value.length);}catch(e){}},350);}
       return;
     }
     save(data);render();
   });
 });
}
function sessionId2105(){try{var s=localStorage.getItem("dhtl_session")||"";
 var a=JSON.parse(localStorage.getItem("dhtl_account")||"null");
 return {tok:s,email:(a&&a.email)?String(a.email).toLowerCase():""};}
 catch(e){return {tok:"",email:""};}}/*machViecDangXuat2105*/
var wasSession2105=sessionId2105();
function syncNoSave(){var now=noSave();
 if(now!==wasNoSave){wasNoSave=now;wasSession2105=sessionId2105();
  if(now)purgeMach();else data=load();render();return;}
 var sess=sessionId2105(),prev=wasSession2105;
 if(sess.tok!==prev.tok||sess.email!==prev.email){
  var sameAccount=sess.tok&&prev.email&&sess.email&&prev.email===sess.email;
  var emailAddedSameToken=prev.tok&&sess.tok===prev.tok&&!prev.email&&sess.email;
  wasSession2105=sess;
  if(prev.tok&&!sameAccount&&!emailAddedSameToken){purgeMach();render();return;}}
 try{if(!now&&adoptExternalMach())renderKeepDraftMach();}catch(e){}}
window.addEventListener("storage",function(e){if(!e||e.key==="dhtl_guest_nosave"||e.key===KEY||e.key==="dhtl_session"||e.key==="dhtl_account")syncNoSave();});
try{if(bcMach)bcMach.onmessage=function(){syncNoSave();};}catch(e){}/*machViecXoaDaTab2912*/
document.addEventListener("change",function(){setTimeout(syncNoSave,0);},true);
setInterval(syncNoSave,500);
render();
})();
