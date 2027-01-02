
(function(){
var form=document.getElementById("queForm");
var qEl=document.getElementById("qText");var castVals=[],tossing=false,castDone=false;/*lucHaoThat1217*/
var note=document.getElementById("queNote"),btn=form.querySelector("button[type=submit]"),box=document.getElementById("queResult");
var busy=false,lastText="",thread=[],queNums=null,pendingRef=null,pendingQ="",fuBusy=false,fuChecking1549=false,fuConfirmQ=null,fuConfirmTk2018q=null,pendingTk2018q=null/*kiemKhach1549 kiemKhach2018q*/,lastMethod="",lastBasis="";var origAskedAt2155=null,queCode2155=null;var origTimeZone2252=null,origBasisMissing2252=false,consentSig2252=null;/*riengTuMaiHoa2252: quyen gui ho so gan dung cau hoi, mui gio goc giu nguyen*//*maiHoaDiemGio2155: giu gio + ma que goc tu cau dau, thu lai/hoi tiep khong lap que moi*/
/*docx19p2-kinhdich*/
function p2BasisHtml(){return '<p class="note">这件事的最初依据： <b>你摇的六次</b> 原样保留。同一件事重新打开页面，老师保留这个依据，不重摇；另一件事才摇新卦。</p>'
 +'<details style="margin:8px 0"><summary style="cursor:pointer;font-weight:700;min-height:48px">老师所用依据的详情（想看再打开）</summary><p class="note">'+esc(lastBasis)+'</p></details>';}
function p2ExplainHtml(){return '<details style="margin:12px 0"><summary style="cursor:pointer;font-weight:700;min-height:48px">表中专业名称说明（想看再打开）</summary>'
 +'<ul style="line-height:1.65">'
 +'<li><b>爻</b> 是卦中六爻之一； <b>动爻</b>（红线）是正在变化处。</li>'
 +'<li><b>世</b>（T）通常指你这一方或主事； <b>应</b>（Ư）指对方或事情的对象。</li>'
 +'<li><b>六亲</b> 是传统读法中事情里的角色、关系名称，不是真人姓名。</li>'
 +'<li><b>干支</b> 是每一爻的根本标记； <b>伏神</b> 是还隐藏、未显明的部分。</li>'
 +'<li><b>旬空</b> 是空着或未到时候处； <b>六兽</b> 是每一爻附带的色彩。</li>'
 +'<li><b>节气、干支</b> 在表头是起卦的时间标记。</li></ul>'
 +'<p class="note">这些名称只是供你想对照时看；下面用平实话的解读才是你要读的部分。</p></details>';}
function p2CheckHtml(){return '<section style="margin-top:16px;padding:14px 18px;background:#FFFBF3;border-radius:14px"><h3 style="margin:4px 0 10px">决定前逐方对照</h3><ul style="line-height:1.65">'
 +'<li><b>各方：</b>写清谁是你这一方、谁是对方、谁管钱、谁负责每部分工作。</li>'
 +'<li><b>目标：</b>每一方真正想要什么，什么条件对你不可或缺。</li>'
 +'<li><b>需核查的信号：</b> 验收点、交付期限、迟交会怎样。不清楚就直接问，不要从卦推断对方没诚意。</li>'
 +'<li><b>退路：</b>合适就先试小部分，在追加出资或签长约前保留退路和明确的停止节点。</li></ul>'
 +'<p class="note">这个结果老师在这台设备上保留30天，你重新打开仍看到同一卦和最初依据。另一件事就点为另一件事重摇，旧结果会从设备删除。</p>'
 +'<button type="button" id="p2ClearBtn" style="font:inherit;font-weight:700;background:#fffdf6;border:1.5px solid #A33E22;border-radius:10px;color:#A33E22;cursor:pointer;padding:12px 20px;min-height:52px">删除这台设备上保留的结果</button></section>';}
function p2Clear(){try{localStorage.removeItem("dhtl_p2_kinhdich");}catch(e){}}
function p2Save(){try{if(localStorage.getItem("dhtl_guest_nosave")==="1"){localStorage.removeItem("dhtl_p2_kinhdich");return;}}catch(e){}/*riengTu0925p2*/try{var clone=box.cloneNode(true);var fu=clone.querySelector("#fuBox");if(fu)fu.remove();
 var _sv=JSON.stringify({v:1,ts:Date.now(),q:qEl.value,cast:castVals.slice(),askedAt:origAskedAt2155,queCode:queCode2155,timeZone:origTimeZone2252,basis:lastBasis,method:lastMethod,text:lastText,thread:thread,html:clone.innerHTML});localStorage.setItem("dhtl_p2_kinhdich",_sv);if(localStorage.getItem("dhtl_p2_kinhdich")!==_sv)throw new Error("luu hong");}catch(e){var _ns=box.querySelectorAll(".note");for(var _i=0;_i<_ns.length;_i++){if(_ns[_i].textContent.indexOf("在这台设备上保留30天")>=0){_ns[_i].textContent="你的设备现在留不住这个结果（内存满或隐私浏览器），关页面就没了。截图或复制解读留存。";break;}}}}/*kiemKhach1405: luu hong bao that, khong hua giu 30 ngay*/
function p2BindClear(){var b=document.getElementById("p2ClearBtn");if(!b)return;
 b.addEventListener("click",function(){p2Clear();box.hidden=true;say("老师已删除这台设备上保留的结果。另一件事请重新摇。");});}
function p2Restore(){var s=null;try{s=JSON.parse(localStorage.getItem("dhtl_p2_kinhdich")||"null");}catch(e){}
 if(!s||typeof s.html!=="string"||typeof s.q!=="string"||!Array.isArray(s.cast)||s.cast.length!==6||!s.cast.every(function(v){return v===6||v===7||v===8||v===9;})||typeof s.ts!=="number"||!(s.ts>0)||s.ts>Date.now()+86400000||Date.now()-s.ts>2592000000){if(s)p2Clear();return;}/*kiemKhach1405: du lieu giu hong thi xoa, khong khoi phuc vo trang*/
 qEl.value=s.q;castVals=s.cast.slice();castDone=true;renderCast();
 var tb=document.getElementById("tossBtn");if(tb)tb.hidden=true;
 var cr=document.getElementById("castReset");if(cr)cr.hidden=false;
 var sb=document.getElementById("castSubmit");if(sb){sb.disabled=false;sb.style.opacity="1";sb.textContent="请老师解读这一卦 · 免费";}
 var cm=document.getElementById("coinMsg");if(cm)cm.textContent="这件事的六次摇卦老师已原样保留，你不用重摇。";
 origAskedAt2155=(typeof s.askedAt==="string"&&!isNaN(Date.parse(s.askedAt)))?s.askedAt:null;queCode2155=(typeof s.queCode==="string"&&s.queCode)?s.queCode:("cast:"+castVals.join("-"));origTimeZone2252=(typeof s.timeZone==="string"&&s.timeZone)?s.timeZone:null;origBasisMissing2252=!(origAskedAt2155&&queCode2155&&origTimeZone2252);consentSig2252=null;/*riengTuMaiHoa2252: que cu thieu gio/mui gio/ma goc thi bao ro, khong dung gio hien tai*/try{setBirthChoice2214(true);}catch(e){}lastBasis=typeof s.basis==="string"?s.basis:"";lastMethod=typeof s.method==="string"?s.method:"";lastText=typeof s.text==="string"?s.text:"";thread=Array.isArray(s.thread)?s.thread.filter(function(m){return m&&typeof m.role==="string"&&typeof m.text==="string";}):[];/*kiemKhach1405*/
 box.hidden=false;box.innerHTML=s.html+followupHtml("这是老师上次留在这台设备上的结果，重新打开不产生新卦。另一件事请点为另一件事重摇。");if(window.dhKinhDichSvgRestore)dhKinhDichSvgRestore(box,castVals,"cn");
 bindFollowup();bindA();p2BindClear();}

function say(msg,focusEl){/*kiemKhach2313: loi hien canh o sai*/if(qEl&&qEl!==focusEl){qEl.style.removeProperty("border");qEl.removeAttribute("aria-invalid");}if(focusEl===qEl){if(msg){qEl.style.border="3px solid #b3261e";qEl.setAttribute("aria-invalid","true");}else{qEl.style.removeProperty("border");qEl.removeAttribute("aria-invalid");}}/*kiemKhach1405: vien do dung o nhu Mai Hoa*/var qe=document.getElementById("qErr");if(qe)qe.textContent=(focusEl===qEl&&msg)?msg:"";if(note){note.textContent=(focusEl===qEl?"":msg);if(focusEl!==qEl&&msg){note.style.setProperty("color","#b3261e","important");note.style.fontWeight="700";}else{note.style.removeProperty("color");note.style.fontWeight="";}/*kiemKhach1108b: .note co color !important, inline thuong khong thang*/}/*kiemKhach1108: loi bao mau do ro, khong xanh xam nhu ghi chu*//*kiemKhach2313c*/if(focusEl)focusEl.focus();if(msg&&note)setTimeout(function(){note.scrollIntoView({behavior:"smooth",block:"center"});},60);}
function qCrisis2258(){/*kiemKhach2258: go khung hoang hien hop 115 + an chia se/ket qua ngay, sua an toan khoi phuc*/var cr=document.getElementById("qCrisis2258");if(!cr)return;var sh=document.querySelector("[data-dh-share]");if(crisis(qEl.value)){var was=cr.hidden;cr.hidden=false;if(sh)sh.style.display="none";if(!box.hidden)box.hidden=true;try{p2Clear();}catch(e){}if(was)cr.scrollIntoView({behavior:"smooth",block:"center"});}else if(!cr.hidden){cr.hidden=true;if(sh)sh.style.display="";}}qEl.addEventListener("input",qCrisis2258);function stale(){p2Clear();/*docx19p2-kinhdich-stale*/var _sh4=document.getElementById("dhShare0758");if(_sh4)_sh4.hidden=true;var _np4=document.getElementById("nap0758");if(_np4)_np4.hidden=true;/*khachThuLuan1704*/if(!box.hidden){box.hidden=true;say("你刚改了资料，老师已隐藏旧结果免得混淆。点重新查看。");}}[qEl].forEach(function(el){el.addEventListener("input",function(){stale();if(castDone||castVals.length)resetCast("你刚换了问题，老师已清除之前的掷卦。请为新事重掷。");/*kiemKhach1557*/});});/*lucHaoThat1217*/function show(html){box.hidden=false;box.innerHTML=html;box.scrollIntoView({behavior:"smooth",block:"start"});}

function queFigure(q){
 if(!q||!q.chu||!q.ho||!q.bien||![q.chu,q.ho,q.bien].every(function(h){return Array.isArray(h.lines)&&h.lines.length===6;}))return "";/*kiemKhach1549*/
 function col(h){
  var green=h.tone==="thuan";
  var lines=h.lines.slice().reverse().map(function(v,i){
   var pos=6-i, mv=(h===q.chu&&((q.movings&&q.movings.indexOf(pos)>=0)||pos===q.moving));/*lucHaoThat1217*/
   var bar=v?'<span style="display:block;height:7px;border-radius:3px;background:'+(mv?"#b3261e":"#2b2118")+'"></span>'
     :'<span style="display:flex;gap:8px"><i style="flex:1;height:7px;border-radius:3px;background:'+(mv?"#b3261e":"#2b2118")+'"></i><i style="flex:1;height:7px;border-radius:3px;background:'+(mv?"#b3261e":"#2b2118")+'"></i></span>';
   return '<div style="position:relative;margin:5px 0">'+bar+(mv?'<span style="position:absolute;right:-13px;top:-3px;color:#b3261e;font-size:13px">●</span>':"")+'</div>';
  }).join("");
  return '<div style="flex:1;min-width:0;background:'+(green?"#eef6ee":"#fdf0ee")+';border:1px solid '+(green?"#9dbf9d":"#dfa49d")+';border-radius:10px;padding:10px 12px">'
   +'<div style="font-weight:800;font-size:15px;color:#2b2118">'+esc(h.nhan||"")+'</div>'
   +'<div style="padding-right:12px">'+lines+'</div>'
   +'<div style="margin-top:7px;font-size:13px;font-weight:700;color:'+(green?"#1e6b2e":"#b3261e")+'">'+(green?"顺":"留意")+'</div></div>';
 }
 return '<div style="display:flex;gap:8px;margin:14px 0" role="img" aria-label="你的卦、内部与后续方向">'/*lucHaoThat1217*/
  +col(q.chu)+col(q.ho)+col(q.bien)+'</div>'
  +'<p class="note">红点是事情正在转向处。绿是顺，红是需留意处。三阶段是事情的根基，最后建议老师还结合你的问题和真实条件，可能与阶段颜色不同。</p>';/*kiemKhach1651*/
}

function canCu0610(q,dungThan){/*canCuQue0610: ten que + the/ung/dung than, can cu nguyen nhan*/try{
 if(!q)return "";
 var HEX0610=[["乾为天","天泽履","天火同人","天雷无妄","天风姤","天水讼","天山遁","天地否"],["泽天夬","兑为泽","泽火革","泽雷随","泽风大过","泽水困","泽山咸","泽地萃"],["火天大有","火泽睽","离为火","火雷噬嗑","火风鼎","火水未济","火山旅","火地晋"],["雷天大壮","雷泽归妹","雷火丰","震为雷","雷风恒","雷水解","雷山小过","雷地豫"],["风天小畜","风泽中孚","风火家人","风雷益","巽为风","风水涣","风山渐","风地观"],["水天需","水泽节","水火既济","水雷屯","水风井","坎为水","水山蹇","水地比"],["山天大畜","山泽损","山火贲","山雷颐","山风蛊","山水蒙","艮为山","山地剥"],["地天泰","地泽临","地火明夷","地雷复","地风升","地水师","地山谦","坤为地"]],TRI0610=["乾","兑","离","震","巽","坎","艮","坤"],EL0610=["金","金","火","木","木","水","土","土"],ELI0610=[0, 0, 3, 2, 2, 1, 4, 4];
 var TRIL=[[1,1,1],[1,1,0],[1,0,1],[1,0,0],[0,1,1],[0,1,0],[0,0,1],[0,0,0]];
 function triOf(l){for(var i=0;i<8;i++)if(TRIL[i].join("")===l.join(""))return i;return 7;}
 function nameOf(h){if(!h)return "";if(h.ten)return h.ten;if(!h.lines||h.lines.length!==6)return "";
  return HEX0610[triOf(h.lines.slice(3))][triOf(h.lines.slice(0,3))];}
 function esc0610(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
 var THAN0610={"Phụ Mẫu":"父母","Quan Quỷ":"官鬼","Thê Tài":"妻财","Tử Tôn":"子孙","Huynh Đệ":"兄弟"},ROLEY0610={"Phụ Mẫu":"文件、消息、靠山","Quan Quỷ":"工作、责任、压力","Thê Tài":"钱财、客户、你能握住的东西","Tử Tôn":"舒坦、解忧、喜悦","Huynh Đệ":"朋友、同事、一起分担的人"};
 var NORM0610={"父母":"Phụ Mẫu","官鬼":"Quan Quỷ","妻财":"Thê Tài","子孙":"Tử Tôn","兄弟":"Huynh Đệ"};
 function thanOf(s){return THAN0610[s]||s||"";}
 function normThan(s){return NORM0610[s]||s||"";}
 dungThan=normThan(dungThan);
 var paras=[];
 if(q.bang&&q.bang.chu){var b=q.bang,rows=(b.rows||[]).slice().sort(function(x,y){return x.pos-y.pos;});
  var dongs=rows.filter(function(r){return r.dong;});
  paras.push("<b>本卦:</b> "+esc0610(nameOf(b.chu))+" — "+(dongs.length?dongs.map(function(r){return "第{n}爻动".replace("{n}",r.pos);}).join(", "):"无动爻")+". <b>变卦（事情走向）:</b> "+esc0610(nameOf(b.bien))+".");
  var the=rows.filter(function(r){return r.the||/(^|[^A-Za-z])T([^A-Za-z]|$)|Thế|世/.test(r.tu||"");})[0];
  var ung=rows.filter(function(r){return r.ung||/Ư|Ứng|应/.test(r.tu||"");})[0];
  if(the&&the.than)paras.push("世爻在{line}，六亲{than}——世指你这一方，所以老师先看你在那里的力量。".replace("{line}","第{n}爻".replace("{n}",the.pos)).replace("{than}",esc0610(thanOf(the.than))));
  if(ung&&ung.than)paras.push("应爻在{line}，六亲{than}——应指对方或事情的对象，所以老师在那里看对方的态度。".replace("{line}","第{n}爻".replace("{n}",ung.pos)).replace("{than}",esc0610(thanOf(ung.than))));
  dongs.forEach(function(r){if(r.than)paras.push("动爻是{line}{than}{cc}，当前{vuong}；此爻变成{bthan}{bcc}，所以事情的转折就在那里。".replace("{line}","第{n}爻".replace("{n}",r.pos)).replace("{than}",esc0610(thanOf(r.than))).replace("{cc}",esc0610(r.canChi||"")).replace("{vuong}",esc0610(r.vuong||"")).replace("{bthan}",esc0610(thanOf(r.bThan||""))).replace("{bcc}",esc0610(r.bCanChi||"")));});
  if(dungThan){var dr=rows.filter(function(r){return normThan(r.than)===dungThan;});
   if(dr.length)paras.push("这件事的用神是{than}（{y}），在{where}；老师先按起卦的月日看它强弱，再下结论。".replace("{than}",esc0610(thanOf(dungThan))).replace("{y}",esc0610(ROLEY0610[dungThan]||"")).replace("{where}",dr.map(function(r){return "第{n}爻".replace("{n}",r.pos)+(r.vuong?" ("+esc0610(r.vuong)+")":"");}).join(", ")));
   else paras.push("这件事的用神是{than}（{y}），卦上不现（伏神在{line}），所以那一面还没显明，老师不在那里急着下结论。".replace("{than}",esc0610(thanOf(dungThan))).replace("{y}",esc0610(ROLEY0610[dungThan]||"")).replace("{line}",""));}
  else{var seen={},list=[];
   rows.forEach(function(r){if(r.than&&!seen[normThan(r.than)]){seen[normThan(r.than)]=1;list.push(esc0610(thanOf(normThan(r.than)))+" ("+esc0610(ROLEY0610[normThan(r.than)]||"")+") — "+"第{n}爻".replace("{n}",r.pos)+(r.vuong?", "+esc0610(r.vuong):""));}});
   if(list.length)paras.push("卦中各角色：{list}。老师对照哪个角色与你问的事相连、它强还是弱，然后才给下面的建议。".replace("{list}",list.join("; ")));}
 }else if(q.chu&&q.chu.lines){var mv=q.moving||0;
  paras.push("<b>本卦:</b> "+esc0610(nameOf(q.chu))+" — "+(mv?"第{n}爻动".replace("{n}",mv):"无动爻")+"."
   +(q.ho?" <b>互卦（中间隐藏的部分）:</b> "+esc0610(nameOf(q.ho))+".":"")
   +(q.bien?" <b>变卦（事情走向）:</b> "+esc0610(nameOf(q.bien))+".":""));
  if(mv){var loI=triOf(q.chu.lines.slice(0,3)),upI=triOf(q.chu.lines.slice(3));
   var dungI=mv<=3?loI:upI,theI=mv<=3?upI:loI;
   paras.push("体卦是{tri}，属{el}——体指你这一方。用卦是{tri2}，属{el2}——用指事情和对方。".replace("{tri}",TRI0610[theI]).replace("{el}",EL0610[theI]).replace("{tri2}",TRI0610[dungI]).replace("{el2}",EL0610[dungI]));
   var a=ELI0610[dungI],c=ELI0610[theI],REL0610={"sinh":"用生体：事情滋养你这一方，若真实条件清楚，老师倾向顺利。","khac":"用克体：事情压你这一方，老师劝你放慢并留好退路。","thesinh":"体生用：你耗力滋养事情，老师先权衡你的精力和时间。","thekhac":"体克用：你守纪律就能驾驭事情，老师倾向有控制地主动。","ngang":"体用同行：两边同节奏，开头说清就能推进。"},key="ngang";
   if(a!==c){if((a+1)%5===c)key="sinh";else if((a+2)%5===c)key="khac";else if((c+1)%5===a)key="thesinh";else key="thekhac";}
   paras.push(REL0610[key]);}
 }
 if(!paras.length)return "";
 paras.push("老师为什么这样结论：卦名、动爻和上面的角色就是依据；下面的解读从这个依据加上你说的真实情况而来，不是泛泛而谈。");
 return '<section data-can-cu0610="1" style="margin:14px 0;padding:14px 18px;background:#FFFBF3;border:1.5px solid #c9a45c;border-radius:14px;color:#2b2118"><h3 style="margin:4px 0 10px;font-size:20px;color:#173831">起卦依据</h3>'
  +paras.map(function(x){return '<p style="margin:8px 0;line-height:1.65;font-size:17px;color:#2b2118">'+x+"</p>";}).join("")+"</section>";
}catch(e){return "";}}
function bangHtml(q){ /* bangChiTiet2014: bang an que chi tiet thuat ngu nhu mau, thay duyet 20:14 */
 if(!q||!q.bang||!q.bang.rows||!q.bang.rows[0]||!q.bang.rows[0].than)return bangThuongHtml(q);
 var b=q.bang;
 function bar(yang,dong){var c=dong?"#b3261e":"#2b4a8a";
  return yang?'<span style="display:inline-block;width:40px;height:7px;border-radius:3px;background:'+c+';vertical-align:middle"></span>'
   :'<span style="display:inline-flex;gap:7px;width:40px;vertical-align:middle"><i style="flex:1;height:7px;border-radius:3px;background:'+c+'"></i><i style="flex:1;height:7px;border-radius:3px;background:'+c+'"></i></span>';}
 function col(h){return '<div style="flex:1;min-width:0;text-align:center"><div style="font-weight:800;color:#7b2d8b;font-size:19px;text-transform:uppercase">'+esc(h.ten)+'</div>'
  +'<div style="display:flex;flex-direction:column;gap:6px;align-items:center;margin:10px 0">'+h.lines.slice().reverse().map(function(v,i){return bar(v===1,h===b.chu&&b.rows[5-i]&&b.rows[5-i].dong);}).join("")+'</div>'
  +'<div style="color:#6b5a44;font-size:14px">'+esc(h.ho||"")+'</div></div>';}
 var td='style="padding:12px 6px;border-bottom:1px solid #e5d9b8;white-space:nowrap;font-size:17px;line-height:1.5;color:#2b2118;background:#fffdf6"';/*kiemKhach2132: o bang an que chot mau chu/nen*/
 var rows=b.rows.slice().reverse().map(function(r){
  var red=r.dong?' style="color:#b3261e;font-weight:800"':"";
  return '<tr><td '+td+'>'+bar(r.yang,r.dong)+'</td><td '+td+'>'+esc(r.tu||"")+'</td>'
   +'<td '+td+red+'>'+esc(r.than)+'</td><td '+td+red+'>'+esc(r.canChi)+'</td>'
   +'<td '+td+'>'+esc(r.phuc||"")+'</td><td '+td+'>'+esc(r.tk||"")+'</td>'
   +'<td '+td+'><b>'+esc(r.bThan)+'</b></td><td '+td+'>'+esc(r.bCanChi)+'</td>'
   +'<td '+td+'>'+esc(r.bTk||"")+'</td><td '+td+'>'+esc(r.than6||"")+'</td>'
   +'<td '+td+'>'+esc(r.bTu||"")+'</td><td '+td+'>'+bar(r.bYang,false)+'</td></tr>'
   +'<tr><td colspan="6" style="padding:12px 6px;border-bottom:1px solid #efe3c2;font-size:17px;line-height:1.5;color:#6b5a44">第'+r.pos+'爻：'+esc(r.canChi.split("-")[0])+' · '+esc(r.vuong||"")+(r.sat?" · "+esc(r.sat):"")+'</td>'
   +'<td colspan="6" style="padding:12px 6px;border-bottom:1px solid #efe3c2;font-size:17px;line-height:1.5;color:#6b5a44">'+esc(r.bCanChi.split("-")[0])+' · '+esc(r.bVuong||"")+(r.bSat?" · "+esc(r.bSat):"")+'</td></tr>';}).join("");
 return canCu0610(q)+'<section style="margin-top:16px;padding:14px 18px;background:#FFFBF3;border-radius:14px"><h3 style="margin:4px 0 10px;font-size:21px;color:#173831">卦表</h3>'/*kiemKhach2132*/
  +'<div style="background:#fffdf6;border:1px solid #e5d9b8;border-radius:12px;padding:16px;color:#2b2118;font-size:16px;line-height:1.6">'
  +'<p style="margin:2px 0"><b>起卦时间：</b> '+esc(b.thoiGian)+'</p>'
  +'<p style="margin:2px 0"><b>干支：</b> '+esc(b.canChi||"")+'</p>'
  +'<p style="margin:2px 0"><b>节气：</b> '+esc(b.nhatNguyet||"")+'</p>'
  +'<div style="display:flex;gap:16px;margin:16px 0">'+col(b.chu)+col(b.bien)+'</div>'
  +'<style>/*kiemKhach1222-1648: bang an que dien thoai xep 2 cot co nhan, khong vuot ngang, chu 17px*/.kk1648-table th,.kk1648-table td{font-size:17px!important}@media(max-width:640px){.kk1648-wrap{overflow-x:visible!important}.kk1648-table,.kk1648-table tbody{display:block;width:100%}.kk1648-table tr{display:grid;grid-template-columns:1fr 1fr}.kk1648-table tr:first-child{display:none}.kk1648-table td{display:block;box-sizing:border-box;white-space:normal!important;min-height:48px;padding:12px 8px!important;text-align:left;overflow-wrap:anywhere}.kk1648-table td[colspan]{grid-column:1/-1}.kk1648-table td:not([colspan])::before{display:block;font-weight:800;color:#173831;margin-bottom:2px}.kk1648-table td:not([colspan]):nth-child(1)::before{content:"本卦 · 爻"}.kk1648-table td:not([colspan]):nth-child(2)::before{content:"本卦 · 世/应"}.kk1648-table td:not([colspan]):nth-child(3)::before{content:"本卦 · 六亲"}.kk1648-table td:not([colspan]):nth-child(4)::before{content:"本卦 · 干支"}.kk1648-table td:not([colspan]):nth-child(5)::before{content:"本卦 · 伏神"}.kk1648-table td:not([colspan]):nth-child(6)::before{content:"本卦 · 旬空"}.kk1648-table td:not([colspan]):nth-child(7)::before{content:"变卦 · 六亲"}.kk1648-table td:not([colspan]):nth-child(8)::before{content:"变卦 · 干支"}.kk1648-table td:not([colspan]):nth-child(9)::before{content:"变卦 · 旬空"}.kk1648-table td:not([colspan]):nth-child(10)::before{content:"变卦 · 六兽"}.kk1648-table td:not([colspan]):nth-child(11)::before{content:"变卦 · 世/应"}.kk1648-table td:not([colspan]):nth-child(12)::before{content:"变卦 · 爻"}}</style><div class="kk1648-wrap" style="overflow-x:auto;-webkit-overflow-scrolling:touch"><table class="kk1648-table" aria-label="卦表" data-kk2303="1" style="border-collapse:collapse;width:100%">'
  +'<tr><th scope="col" '+td+'>爻</th><th scope="col" '+td+'>世/应</th><th scope="col" '+td+'>六亲</th><th scope="col" '+td+'>干支</th><th scope="col" '+td+'>伏神</th><th scope="col" '+td+'>旬空</th>'
  +'<th scope="col" '+td+'>六亲</th><th scope="col" '+td+'>干支</th><th scope="col" '+td+'>旬空</th><th scope="col" '+td+'>六兽</th><th scope="col" '+td+'>世/应</th><th scope="col" '+td+'>爻</th></tr>'
  +rows+'</table></div>'
  +'<p style="margin:12px 0 2px">红线是动爻。老师依据这张表和你的问题在下面解读。</p>'
  +"</div></section>";
}
function bangThuongHtml(q){ /* bangThuong1959: loi thuong mat khach, phuong phap chay sau */
 if(!q||!q.bang)return queFigure(q);
 var b=q.bang;
 function bar(yang,dong){var c=dong?"#b3261e":"#2b4a8a";
  return yang?'<span style="display:block;width:44px;height:7px;border-radius:3px;background:'+c+'"></span>'
   :'<span style="display:flex;gap:8px;width:44px"><i style="flex:1;height:7px;border-radius:3px;background:'+c+'"></i><i style="flex:1;height:7px;border-radius:3px;background:'+c+'"></i></span>';}
 function col(h,title){return '<div style="flex:1;min-width:0;text-align:center"><div style="font-size:15px;color:#6b5a44">'+title+'</div>'
  +'<div style="font-weight:800;color:#173831;font-size:19px;margin:2px 0">'+esc(h.ten)+'</div>'
  +'<div style="display:flex;flex-direction:column;gap:6px;align-items:center;margin:8px 0">'+h.lines.slice().reverse().map(function(v){return bar(v===1,false);}).join("")+'</div></div>';}
 var names={6:"最上一爻",5:"第五爻",4:"第四爻",3:"第三爻",2:"第二爻",1:"最下一爻"};
 var rows=b.rows.slice().reverse().map(function(r){
  return '<div style="display:flex;align-items:center;gap:12px;min-height:48px;padding:6px 0;border-bottom:1px solid #e5d9b8;font-size:17px">'
   +bar(r.yang,r.dong)+'<span>'+names[r.pos]+": "+(r.yang?"阳爻":"阴爻")
   +(r.dong?' — <b style="color:#b3261e">正在变化处</b>':"")+"</span></div>";}).join("");
 return canCu0610(q)+'<section class="banBSec" style="margin-top:16px;padding:14px 18px"><h3 style="margin:4px 0 10px;font-size:21px;color:#173831">'+(b.chuaLuan0515?"你的卦 — 解读还没加载出来":"老师已为你细看")+'</h3>'
  +'<div style="background:#fffdf6;border:1px solid #e5d9b8;border-radius:12px;padding:16px;color:#2b2118;font-size:17px;line-height:1.6">'
  +'<p style="margin:2px 0">'+(b.chuaLuan0515?"起卦原时间：":"老师为你看的时间 ")+esc(b.thoiGian)+'.</p>'
  +'<div style="display:flex;gap:16px;margin:14px 0">'+col(b.chu,"你此刻的事")+col(b.bien,"事情走向")+'</div>'
  +rows
  +'<p style="margin:12px 0 2px">'+(b.chuaLuan0515?"红线是正在变化处。这一卦的解读还没加载出来；点下面的重试，老师就解读这一原卦，不会重复扣点。":"红线是正在变化处。老师依据这六爻和你的问题在下面解读。")+'</p>'
  +"</div></section>";
}
function bangClient(){ /*kinhDichThuanKhon1510 lucHaoFallbackQt73ay: may chu ban van hien bang tu sau lan gieo tren may khach*/
 if(!castVals||castVals.length!==6)return "";
 var HEXC=[["乾为天","天泽履","天火同人","天雷无妄","天风姤","天水讼","天山遁","天地否"],["泽天夬","兑为泽","泽火革","泽雷随","泽风大过","泽水困","泽山咸","泽地萃"],["火天大有","火泽睽","离为火","火雷噬嗑","火风鼎","火水未济","火山旅","火地晋"],["雷天大壮","雷泽归妹","雷火丰","震为雷","雷风恒","雷水解","雷山小过","雷地豫"],["风天小畜","风泽中孚","风火家人","风雷益","巽为风","风水涣","风山渐","风地观"],["水天需","水泽节","水火既济","水雷屯","水风井","坎为水","水山蹇","水地比"],["山天大畜","山泽损","山火贲","山雷颐","山风蛊","山水蒙","艮为山","山地剥"],["地天泰","地泽临","地火明夷","地雷复","地风升","地水师","地山谦","坤为地"]];
 var TRI=[[1,1,1],[1,1,0],[1,0,1],[1,0,0],[0,1,1],[0,1,0],[0,0,1],[0,0,0]];
 function tri(ls){for(var i=0;i<8;i++)if(TRI[i].join("")===ls.join(""))return i;return 0;}
 var lines=castVals.map(function(v){return (v===7||v===9)?1:0;});
 var bien=castVals.map(function(v){return v===6?1:(v===9?0:((v===7)?1:0));});
 var pad=function(n){return (n<10?"0":"")+n;};/*ra6Nhom0515: mang loi hien gio lap que goc + mui gio goc, khong gio moi*/var _goc0515=origAskedAt2155?new Date(origAskedAt2155):null,_tz0515=origTimeZone2252||"",_tg0515="";try{if(_goc0515&&!isNaN(_goc0515.getTime()))_tg0515=new Intl.DateTimeFormat("en-GB",{timeZone:_tz0515||undefined,day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:false}).format(_goc0515).replace(","," -");}catch(e){_tg0515="";}
 var tenChuan0928=function(ls){try{if(typeof dhKinhDichSvg!=="undefined"&&dhKinhDichSvg.nameOf){var r0928=dhKinhDichSvg.nameOf(ls,"cn");if(typeof r0928==="string"&&r0928)return r0928;}}catch(e){}return HEXC[tri(ls.slice(3))][tri(ls.slice(0,3))];};/*tenQueChuan0928: bang du phong dung chung ten chuan kinh-dich-svg, bang HEXC chi la duong lui khi module thieu*/
 return bangHtml({bang:{thoiGian:_tg0515?(_tg0515+(_tz0515?" ("+_tz0515+")":"")):"—",chuaLuan0515:true,
  chu:{ten:tenChuan0928(lines),lines:lines},
  bien:{ten:tenChuan0928(bien),lines:bien},
  rows:castVals.map(function(v,i){return {pos:i+1,yang:lines[i]===1,dong:(v===6||v===9)};})}});
}
function esc(s){return s.replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function dhNgayChan1114(q,lang){/*kinhDichNgay1114 kinhDichCuPhap06542912: dung chung bo kiem ngay*/var s=String(q||""),m,re=/\b(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?\b/g;
 var _extra1114=[];var _mon1114={january:1,february:2,march:3,april:4,may:5,june:6,july:7,august:8,september:9,october:10,november:11,december:12,jan:1,feb:2,mar:3,apr:4,jun:6,jul:7,aug:8,sep:9,sept:9,oct:10,nov:11,dec:12};
 var _reEn1114=/\b(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept|sep|oct|nov|dec)\.?\s+(\d{1,2})(?:st|nd|rd|th)?(?:,?\s+(\d{4}))?\b/gi;
 while((m=_reEn1114.exec(s))!==null)_extra1114.push([m[0],+m[2],_mon1114[m[1].toLowerCase()],m[3]?+m[3]:null]);
 var _reZh1114=/(\d{4})\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*[日号號]|(\d{1,2})\s*月\s*(\d{1,2})\s*[日号號]/g;
 while((m=_reZh1114.exec(s))!==null){if(m[1])_extra1114.push([m[0],+m[3],+m[2],+m[1]]);else _extra1114.push([m[0],+m[5],+m[4],null]);}
 for(var _ei1114=0;_ei1114<_extra1114.length;_ei1114++){var _e1114=_extra1114[_ei1114],_d1114=_e1114[1],_mo1114=_e1114[2],_y1114=_e1114[3];
  var _nh1114=_y1114?((_y1114%4===0&&_y1114%100!==0)||_y1114%400===0):true;
  var _dm1114=[31,_nh1114?29:28,31,30,31,30,31,31,30,31,30,31][_mo1114-1];
  if(_mo1114<1||_mo1114>12||_d1114<1||_d1114>_dm1114){
   if(lang==="en")return "Let us pause on that date first: "+_e1114[0]+" does not exist on the calendar, so I cannot read from it yet. Please check the correct date (day/month/year) and send it again; I will not change it to another day for you.";
   if(lang==="zh")return "先停在这一天："+_e1114[0]+" 在日历上不存在，老师还不能按这一天来论。请你核对正确的日期（年/月/日）再发一次；老师不会替你改成别的日子。";
   return "Thầy dừng ở ngày này đã con: "+_e1114[0]+" không có trên lịch, nên thầy chưa luận theo ngày ấy được. Con kiểm lại giúp thầy ngày đúng (ngày/tháng/năm) rồi gửi lại nhé; thầy không tự đổi sang ngày khác cho con.";}}
 while((m=re.exec(s))!==null){var d=+m[1],mo=+m[2],y=m[3]?+m[3]:null;
  if(/^\s*(triệu|tỷ|vốn|tiền|%)/i.test(s.slice(m.index+m[0].length)))continue;
  var nhuan=y?((y%4===0&&y%100!==0)||y%400===0):true;
  var dm=[31,nhuan?29:28,31,30,31,30,31,31,30,31,30,31][mo-1];
  if(mo<1||mo>12||d<1||d>dm){
   if(lang==="en")return "Let us pause on that date first: "+m[0]+" does not exist on the calendar, so I cannot read from it yet. Please check the correct date (day/month/year) and send it again; I will not change it to another day for you.";
   if(lang==="zh")return "先停在这一天："+m[0]+" 在日历上不存在，老师还不能按这一天来论。请你核对正确的日期（年/月/日）再发一次；老师不会替你改成别的日子。";
   return "Thầy dừng ở ngày này đã con: "+m[0]+" không có trên lịch, nên thầy chưa luận theo ngày ấy được. Con kiểm lại giúp thầy ngày đúng (ngày/tháng/năm) rồi gửi lại nhé; thầy không tự đổi sang ngày khác cho con.";}}
 return null;}
var askSig1721=null;function sig1721(){return JSON.stringify([qEl.value,castVals.join(',')]);}/*kiemKhach1721: chu ky du kien luc gui, phan hoi muon lech thi khong hien/luu duoi du kien moi*/
function crisis(t){var raw=String(t||"").toLowerCase();if(["tự tử","tự sát","自杀","结束自己的生命",/*riengTu0919*/"不想活","伤害自己","自残","轻生","想死","tự vẫn","làm hại mình","tự hại mình","tự hại"].some(function(w){return raw.indexOf(w)>=0;}))return true;var s=raw.replace(/từ từ/g,"dan dan").replace(/từ hai/g,"tu2").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");if(/(^|\s)(muon|dinh|sap)\s+tu\s+tu(\s|$|[.,!?])/.test(s)||s.trim()==="tu tu")return true;if(/(^|\s)(muon|dinh|sap|con|toi|minh)\s+tu hai(\s|$|[.,!?])/.test(s)||s.trim()==="tu hai")return true;return ["tu sat","lam hai minh","muon chet","khong muon song","khong thiet song","ket lieu","treo co","nhay lau","nhay cau","uong thuoc doc","rach tay","cat tay","muon bien mat","ket thuc cuoc doi","chan song","giet minh"].some(function(w){return s.indexOf(w)>=0;});}
async function ask(text,retried){/*khoaGui0922: khoa tai ham gui, giu loi khach*/if(window.__dhTaiNheChanGui&&window.__dhTaiNheChanGui()){try{if(text&&typeof qEl!=="undefined"&&qEl&&!qEl.value)qEl.value=text;}catch(e){}return false;}if(!retried)askSig1721=sig1721();var mySig1721=askSig1721;/*kiemKhach1721*//*kiemKhach1108: loi tam tu thu lai mot lan nhu ba la/giac mo/con so, khach khong phai bam lai*/
 busy=true;btn.disabled=true;btn.textContent="老师正在为你看…";
 show("<h2>老师正在为你看</h2><p>请稍等老师一下…</p>");var _prog=setTimeout(function(){if(busy&&box&&!box.hidden)box.innerHTML="<h2>老师正在为你细看</h2><p>这件事老师需要看细一点，请再等几秒。这部分免费，不扣点。</p>";},8000);/*kiemKhach1815: cho lau phai co loi bao tien trinh, khong im lang*/
 try{
  var headers={"Content-Type":"application/json"};
  try{var tk=localStorage.getItem("dhtl_session");if(tk)headers.Authorization="Bearer "+tk;}catch(e){}
  var birth=birthForSend2214();/*riengTuHoSo2214*/
  var ctrl=new AbortController();var timer=setTimeout(function(){ctrl.abort();},25000);
  var r=await fetch("https://api.lll.vn/agent",{method:"POST",headers:headers,signal:ctrl.signal,
   body:JSON.stringify({history:[{role:"user",text:text}],birth:birth,useBirthProfile:!!birth,/*riengTuHaiTab2237*/method:lastMethod,cast:castVals,askedAt:(origAskedAt2155||(origAskedAt2155=new Date().toISOString())),queCode:queCode2155,origAskedAt:origAskedAt2155,timeZone:(origTimeZone2252||"")/*riengTuMaiHoa2252*/})});/*lucHaoThat1217*/
  var d=await r.json().catch(function(){return{};});clearTimeout(timer);/*kiemCheo1503*/
  if(!r.ok||!d.ok||typeof d.text!=="string"||!d.text.trim()||d.fallback)throw/*kiemKhach1549*/ new Error(d.error==="crisis"?"crisis":((d.error==="agent_busy"||d.error==="agent_unavailable"||d.fallback)?"busy":"agent")); /*kiemKhach0943d: fallback hoi nguoc la may chu ban, noi that khong do mang*//*kiemKhach0713: loi hoi nguoc du phong khong phai ket qua, bao loi that + Thu lai*/
  if(sig1721()!==mySig1721){show("<h2>老师已收到上一件事的解读</h2><p>老师看时你改了事实，所以老师不把旧解读放在新事实下面。请点重看新事，这部分免费。</p>");/*kiemKhach1721*/}else{thread=[{role:"user",text:text},{role:"model",text:d.text}];
  show("<h2>老师为你看</h2>"+p2BasisHtml()+bangHtml(d.que)+(window.dhKinhDichSvgHtml?dhKinhDichSvgHtml(castVals,"cn"):"")+p2ExplainHtml()+dhQueTien1418(qEl.value,renderA(d.text),"zh")+p2CheckHtml()+ /*lucHaoBangHien1947 bang an que giu hien nguyen, giai thich tuy chon sau bang*/
   "<p class=\"note\">读来参考，自己权衡。</p>"+followupHtml(""));
  bindFollowup();bindA();p2BindClear();p2Save();var _sh=document.getElementById("dhShare0758");if(_sh)_sh.hidden=false;var _np=document.getElementById("nap0758");if(_np)_np.hidden=false;} /*khachThuLuan0758*/
 }catch(e){
  if(sig1721()!==mySig1721){show("<h2>老师已收到上一件事的解读</h2><p>老师看时你改了事实，所以老师不把旧解读放在新事实下面。请点重看新事，这部分免费。</p>");/*kiemKhach1721*/}
  else if(!retried&&!(e&&e.message==="crisis")){clearTimeout(_prog);show("<h2>老师正在为你重试</h2><p>上一轮老师没收到，正在马上为你重看。请稍等，这部分免费。</p>");/*kiemKhach1815: tu thu lai phai bao ro*/await new Promise(function(res){setTimeout(res,1500);});return ask(text,true);}/*kiemKhach1108*/
  var _bang1510="";try{_bang1510=bangClient();}catch(_e1510){}show("<h2>老师还没能看</h2>"+_bang1510+(window.dhKinhDichSvgHtml?dhKinhDichSvgHtml(castVals,"cn"):"")+"<p>"+(e&&e.message==="busy"?"老师同时忙着看很多人。等几分钟再点重试，这部分免费。":"老师正忙着看很多人，还回答不了。")+" 你说的话还完整在上面的框里。你的六次掷还完整，不要重掷；点重试老师就解读这一卦。老师在这里，陪你继续解。</p>" /*luanDemBan1*/ /*kiemKhach0943*/+
   "<button class=\"btn\" type=\"button\" id=\"queRetry\">重试</button>");
  var rb=document.getElementById("queRetry");
  if(rb)rb.addEventListener("click",function(){if(!busy)ask(lastText);});
 }
 clearTimeout(_prog);/*kiemKhach1815*/busy=false;btn.disabled=false;btn.textContent="请老师解读这一卦 · 免费";/*lucHaoThat1217*/
}

/*tienAB0833: bo tinh tien A/B dung chung Kinh Dich/Tu Vi/Hoi thay va moi ban sao:
 tach von/luong/chi phi di lai doc lap tung phuong an, khong cong cheo A sang B;
 chuan hoa ky ve thang (nam/12, quy/3, tuan x52/12); chi phi di lai la chi phi
 cua phuong an do, khong doc thanh luong; thieu ky/thieu mot phia thi khong tu chot.*/
function dhTien0833Seg(seg){
 var s=" "+String(seg||"").toLowerCase()+" ";
 function amt(v,u){v=String(v);if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(v))v=v.replace(/\./g,"");
  var x=parseFloat(v.replace(",","."));if(!isFinite(x))return null;
  u=String(u||"triệu").toLowerCase();
  if(/tỷ|tỉ|billion/.test(u))x*=1000;else if(u==="亿")x*=100;else if(u==="万")x*=0.01;
  return Math.round(x*100)/100;}
 function kySau(idx){var w=s.slice(idx,idx+30);
  if(/^\s*(?:\/\s*năm|một năm|mỗi năm|hằng năm|hàng năm|theo năm|\/\s*year|a year|per year|every year|each year|annually|yearly|\/\s*年|每年|按年)/.test(w))return{name:"năm",f:1/12};
  if(/^\s*(?:\/\s*tuần|một tuần|mỗi tuần|hằng tuần|hàng tuần|theo tuần|\/\s*week|a week|per week|every week|each week|weekly|\/\s*周|每周|每星期|按周)/.test(w))return{name:"tuần",f:52/12};
  if(/^\s*(?:\/\s*quý|một quý|mỗi quý|hằng quý|hàng quý|theo quý|\/\s*quarter|a quarter|per quarter|every quarter|quarterly|\/\s*季|每季度|每季|按季度)/.test(w))return{name:"quý",f:1/3};
  if(/^\s*(?:\/\s*tháng|một tháng|mỗi tháng|hằng tháng|hàng tháng|theo tháng|\/\s*month|a month|per month|every month|each month|monthly|\/\s*月|每月|每个月|按月)/.test(w))return{name:"tháng",f:1};
  return null;}
 function kyTruoc(idx){var w=s.slice(Math.max(0,idx-36),idx);
  var m=w.match(/(mỗi năm|một năm|hằng năm|hàng năm|mỗi tuần|một tuần|mỗi tháng|một tháng|mỗi quý|một quý|per year|a year|per week|a week|per month|a month|每年|每周|每月|每季度)\s*(?:lương|thu nhập|salary|income|工资|收入)?\s*[:：]?\s*$/)||w.match(/(?:lương|thu nhập|salary|income|工资|收入)\s*(mỗi năm|một năm|hằng năm|hàng năm|mỗi tuần|một tuần|mỗi tháng|một tháng|mỗi quý|một quý|per year|a year|per week|a week|per month|a month|每年|每周|每月|每季度)\s*[:：]?\s*$/);
  if(!m)return null;var k=m[1];
  if(/năm|year|每年/.test(k))return{name:"năm",f:1/12};
  if(/tuần|week|每周/.test(k))return{name:"tuần",f:52/12};
  if(/quý|quarter|每季度/.test(k))return{name:"quý",f:1/3};
  return{name:"tháng",f:1};}
 var gopItems=[],gre=/(trả\s*góp|góp\s*thêm|góp\s*vốn|góp\s*tiền|góp|hùn\s*vốn|hùn|đầu\s*tư|bỏ\s*vào|bỏ\s*ra|đặt\s*cọc|cọc|đóng|nộp|chi\s*ra|contribute|invest|put\s*in|pay\s*in|chip\s*in|出资|投入|投资|入股)([^0-9.;,，。；]{0,28}?)([\d]+(?:[.,][\d]+)?)\s*(tỷ|tỉ|triệu|billion|million|亿|万)/g,m;
 while((m=gre.exec(s))!==null){
  var pre=s.slice(Math.max(0,m.index-28),m.index).replace(/\s+$/,"");
  if(/(không|chưa|đừng|chẳng|không quá|tối đa|trần|not|never|no more than|at most|没有|不用|不要)$/.test(pre))continue;
  var v=amt(m[3],m[4]);if(v==null||!(v>0))continue;
  if(kySau(m.index+m[0].length))continue;/*gop/tra gop co ky la chi dinh ky, khong phai von mot lan*/
  if(/(khoản|số|tiền|phần)$/.test(pre)&&gopItems.indexOf(v)>=0)continue;/*nhac lai khoan gop*/
  gopItems.push(v);
  var tail=s.slice(m.index+m[0].length),guard=0;
  while(guard++<4){var mm=tail.match(/^\s*(?:và|cộng thêm|cộng|thêm|\+|,|and another|and|plus|和|再|、)\s*(?:thêm\s*|another\s*)?([\d]+(?:[.,][\d]+)?)\s*(tỷ|tỉ|triệu|billion|million|亿|万)/);
   if(!mm)break;
   if(/^\s*(phí|chi phí|tiền thuê|học phí|tiền nhà|fee|fees|rent|tuition|费|租金|学费)/.test(tail.slice(mm[0].length,mm[0].length+24)))break;
   var av=amt(mm[1],mm[2]);if(av==null||!(av>0))break;
   gopItems.push(av);tail=tail.slice(mm[0].length);}
 }
 var gop=gopItems.length?Math.round(gopItems.reduce(function(a,x){return a+x;},0)*100)/100:null;
 var luongRaw=null,luongThang=null,kyLuong=null,thieuKyLuong=false;
 var lre=/(tiền lương|lương|thu nhập|salary|income|工资|薪水|收入)([^0-9.;,，。；]{0,32}?)([\d]+(?:[.,][\d]+)?)\s*(tỷ|tỉ|triệu|billion|million|亿|万)/g;
 while((m=lre.exec(s))!==null){
  if(/chi phí|phí|đi lại|di chuyển|thuê|học phí|cost|fee|rent|travel|commut|交通|通勤/.test(m[2]))continue;/*so sau nhan chi phi khong phai luong*/
  var lv=amt(m[3],m[4]);if(lv==null||!(lv>0))continue;
  luongRaw=lv;var ky=kySau(m.index+m[0].length)||kyTruoc(m.index+m[1].length+m[2].length)||kyTruoc(m.index);
  if(ky){kyLuong=ky.name;luongThang=Math.round(lv*ky.f*100)/100;}else thieuKyLuong=true;
  break;}
 var diLaiRaw=null,diLaiThang=null,kyDiLai=null,thieuKyDiLai=false;
 var dre=/(chi phí đi lại|phí đi lại|tiền đi lại|chi phí di chuyển|phí di chuyển|tiền xăng xe|chi phí xăng|transport(?:ation)?\s+(?:cost|fee)|travel\s+(?:cost|fee)|commuting\s+cost|交通费|通勤费)([^0-9.;,，。；]{0,28}?)([\d]+(?:[.,][\d]+)?)\s*(tỷ|tỉ|triệu|billion|million|亿|万)/g;
 while((m=dre.exec(s))!==null){
  var dv=amt(m[3],m[4]);if(dv==null||!(dv>0))continue;
  diLaiRaw=dv;var dky=kySau(m.index+m[0].length)||kyTruoc(m.index+m[1].length+m[2].length)||kyTruoc(m.index);
  if(dky){kyDiLai=dky.name;diLaiThang=Math.round(dv*dky.f*100)/100;}else thieuKyDiLai=true;
  break;}
 var rongThang=(luongThang!=null&&!thieuKyDiLai)?Math.round((luongThang-(diLaiThang||0))*100)/100:null;
 return{gop:gop,gopItems:gopItems,luongRaw:luongRaw,luongThang:luongThang,kyLuong:kyLuong,
  thieuKyLuong:thieuKyLuong,diLaiRaw:diLaiRaw,diLaiThang:diLaiThang,kyDiLai:kyDiLai,
  thieuKyDiLai:thieuKyDiLai,rongThang:rongThang};}
function dhTienAB0833(story){
 var t=String(story||"");
 var re=/(?:^|[.;,，。；\n]\s*|\s)(đường|phương án|lựa chọn|công việc|việc|option|path|plan|choice|scenario|track|方案|路线)\s*[:：]?\s*([ab甲乙])(?=\s*(?:[:：.,;]|$)|\s+(?=[a-zà-ỹ])|\s*(?:工资|收入|出资|投入|投资))|(?:^|[.;,，。；\n]\s*)([ab])\s*(?:là|:|：)(?=\s)|(?:^|[.;,，。；\n]\s*)([ab])\s+(?=(?:góp|lương|thu nhập|hùn|đầu tư|đóng|nộp|cọc|giữ|đi làm|làm việc)(?=[\s.,;:：]|$))/gi;
 var marks=[],m;
 while((m=re.exec(t))!==null){
  var lab=(m[2]||m[3]||m[4]||"").toLowerCase();
  if(lab==="甲")lab="a";if(lab==="乙")lab="b";
  if(lab!=="a"&&lab!=="b")continue;
  marks.push({lab:lab,idx:m.index,end:m.index+m[0].length});}
 function segOf(lab){
  var cands=[];
  for(var i=0;i<marks.length;i++){if(marks[i].lab!==lab)continue;
   var end=(i+1<marks.length)?marks[i+1].idx:t.length;
   cands.push(t.slice(marks[i].end,end));}
  if(!cands.length)return null;
  var _joined0856=cands.join(" ; ");/*noiTien0856 marker lap cung phia*/
  return{txt:_joined0856,p:dhTien0833Seg(_joined0856)};}
 var sa=segOf("a"),sb=segOf("b"),coAB=!!(sa&&sb);
 var A=sa?sa.p:dhTien0833Seg(""),B=sb?sb.p:dhTien0833Seg("");
 var chung=dhTien0833Seg(marks.length?t.slice(0,marks[0].idx):"");
 A.luongChung=false;B.luongChung=false;
 if(coAB){
  if(A.gop==null&&chung.gop!=null)A.gop=chung.gop;/*khoan gop ke truoc nhan A/B la khoan duong A theo quy uoc cu*/
  if(A.luongRaw==null&&chung.luongRaw!=null){A.luongRaw=chung.luongRaw;A.luongThang=chung.luongThang;A.kyLuong=chung.kyLuong;A.thieuKyLuong=chung.thieuKyLuong;A.luongChung=true;
   A.rongThang=(A.luongThang!=null&&!A.thieuKyDiLai)?Math.round((A.luongThang-(A.diLaiThang||0))*100)/100:null;}
  if(A.diLaiRaw==null&&chung.diLaiRaw!=null){A.diLaiRaw=chung.diLaiRaw;A.diLaiThang=chung.diLaiThang;A.thieuKyDiLai=chung.thieuKyDiLai;
   A.rongThang=(A.luongThang!=null&&!A.thieuKyDiLai)?Math.round((A.luongThang-(A.diLaiThang||0))*100)/100:null;}
  if(B.diLaiRaw==null&&chung.diLaiRaw!=null&&A.diLaiRaw===chung.diLaiRaw){B.diLaiRaw=chung.diLaiRaw;B.diLaiThang=chung.diLaiThang;B.thieuKyDiLai=chung.thieuKyDiLai;
   B.rongThang=(B.luongThang!=null&&!B.thieuKyDiLai)?Math.round((B.luongThang-(B.diLaiThang||0))*100)/100:null;}
 }
 var ownA=coAB&&!A.luongChung&&A.luongRaw!=null,ownB=coAB&&B.luongRaw!=null;
 var thieuKy=!!(coAB&&((ownA&&A.thieuKyLuong)||(ownB&&B.thieuKyLuong)||A.thieuKyDiLai||B.thieuKyDiLai));
 var thieuMotPhia=!!(coAB&&ownA!==ownB);
 var chenh=(ownA&&ownB&&A.rongThang!=null&&B.rongThang!=null)?Math.round(Math.abs(A.rongThang-B.rongThang)*100)/100:null;
 var chon=(chenh!=null&&chenh>0)?(A.rongThang>B.rongThang?"A":"B"):null;
 return{coAB:coAB,A:A,B:B,chung:chung,segA:sa?sa.txt:"",segB:sb?sb.txt:"",
  thieuKy:thieuKy,thieuMotPhia:thieuMotPhia,chenhRongThang:chenh,chon:chon};}
try{window.dhTienAB0833=dhTienAB0833;window.dhTien0833Seg=dhTien0833Seg;}catch(e){}/*tienAB0833*/
function dhDongTienChung0910(story,lang){/*tuViDongTienChung0910 traGopTinhDoi1018: mot bo tinh dong tien chung Tu Vi/Kinh Dich/Hoi thay - tach von ban dau (gop mot lan, nhieu khoan cong don) / khoan chi dinh ky tra gop (quy thang, khong cong vao von, tru mot lan vao dong tien thang) / tien hua nhan (tinh rieng, chua ve tay); thu/chi/phi/hua quy thang theo ky gan so nhat, phi phu dinh khong tru, rong am khong khuyen gop dua hua tuong lai*/
 var t=" "+String(story||"").toLowerCase()+" ";
 var _ab0833=dhTienAB0833(story);/*noiTien0856 tach A/B, khong cong cheo*/
 function num(v){v=String(v);if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(v))v=v.replace(/\./g,"");return parseFloat(v.replace(",","."));}
 function bounds(i,seps){var a=0;seps.forEach(function(c){a=Math.max(a,t.lastIndexOf(c,i));});
  var b=t.length;seps.forEach(function(c){var j=t.indexOf(c,i);if(j>=0)b=Math.min(b,j);});
  return [a,b];}
 function clauseAt(i){var b=bounds(i,[".",";","\n","。","；"]);return t.slice(b[0],b[1]);}
 function segAt(i){var b=bounds(i,[",",";",".","，","。","；"]);return t.slice(b[0],i);}
 function kyGan0758(idx,amtIdx){
  var KY0758=[[1/3,/(mỗi quý|một quý|hằng quý|hàng quý|theo từng quý|từng quý|theo quý|\/\s*quý|every quarter|each quarter|per quarter|quarterly|a quarter|每季度|每季|按季度)/g],
   [1/12,/(mỗi năm|một năm|hằng năm|hàng năm|theo từng năm|từng năm|theo năm|\/\s*năm|every year|each year|per year|a year|annually|yearly|每年|按年)/g],
   [52/12,/(mỗi tuần|một tuần|hằng tuần|hàng tuần|theo từng tuần|từng tuần|theo tuần|\/\s*tuần|every week|each week|per week|a week|weekly|每周|每星期|按周)/g],
   [365/12,/(mỗi ngày|hằng ngày|hàng ngày|theo từng ngày|từng ngày|theo ngày|\/\s*ngày|every day|each day|per day|daily|每天|按天)/g],
   [1,/(mỗi tháng|một tháng|hằng tháng|hàng tháng|theo từng tháng|từng tháng|theo tháng|\/\s*tháng|every month|each month|per month|a month|monthly|每月|每个月|按月)/g]];
  function pc(from){var k=t.lastIndexOf(",",from);while(k>0&&/[0-9]/.test(t.charAt(k-1))&&/[0-9]/.test(t.charAt(k+1)))k=t.lastIndexOf(",",k-1);return k;}
  function nc(from){var k=t.indexOf(",",from);while(k>0&&/[0-9]/.test(t.charAt(k-1))&&/[0-9]/.test(t.charAt(k+1)))k=t.indexOf(",",k+1);return k;}
  function segA(i){return Math.max(t.lastIndexOf(".",i-1),t.lastIndexOf(";",i-1),t.lastIndexOf("\n",i-1),t.lastIndexOf("。",i-1),t.lastIndexOf("；",i-1),pc(i-1),t.lastIndexOf("，",i-1))+1;}
  function segB(i){var e=[t.indexOf(".",i),t.indexOf(";",i),t.indexOf("\n",i),t.indexOf("。",i),t.indexOf("；",i),nc(i),t.indexOf("，",i)].filter(function(x){return x>=0});return e.length?Math.min.apply(null,e):t.length;}
  var a=segA(idx),b=segB(amtIdx);
  function pureKy(seg){var x=seg;KY0758.forEach(function(k){x=x.replace(new RegExp(k[1].source,"g")," ");});
   x=x.replace(/(tính|theo|là|thì|per|every|each|按)/g," ").replace(/[^a-zà-ỹ0-9\u4e00-\u9fff]/gi,"");
   return x.length===0&&KY0758.some(function(k){return new RegExp(k[1].source).test(seg);});}
  if(a>1&&(t.charAt(a-1)===","||t.charAt(a-1)==="，")){var pa=segA(a-1),ps=t.slice(pa,a-1);
   if(ps.trim().length<=24&&!/[0-9]/.test(ps)&&pureKy(ps))a=pa;}
  if(b<t.length-1&&(t.charAt(b)===","||t.charAt(b)==="，")){var nb=segB(b+1),ns=t.slice(b+1,nb);
   if(ns.trim().length<=24&&!/[0-9]/.test(ns)&&pureKy(ns))b=nb;}
  var win=t.slice(a,b),best=1,bd=1e9;
  KY0758.forEach(function(k){var re=new RegExp(k[1].source,"g"),m;
   while((m=re.exec(win))!==null){var d=Math.abs((a+m.index)-amtIdx);
    if(d<bd){bd=d;best=k[0];}}});
  return best;}
 function quyThang0758(amt,idx,amtIdx){return Math.round(amt*kyGan0758(idx,amtIdx)*100)/100;}

 var thu=0,chi=0,chiLoai="",items=[];
 function addItem(ten,amt,idx,total,amtIdx){
  var cl=clauseAt(idx),after=t.slice(idx,idx+90);
  var _segPhi0758=after.split(/[,;。；.，]/);if(/một lần|ban đầu|đầu vào|one[- ]time|upfront|一次性|首付/.test(String(_segPhi0758[0]).split(/\s+(?:và|rồi|đồng thời|kèm theo|and then|and)\s+/)[0]))return;/*tuViDongTienChung0910 mot lan viec khac sau lien tu khong nuot phi*/if(_segPhi0758[1]&&/^\s*(một lần|trả một lần|one[- ]time|一次性)\s*$/.test(_segPhi0758[1]))return;
  if(/trả góp|trả dần|đóng góp|góp định kỳ|installment|loan repayment|分期|还款/.test(ten)&&/(người khác|bạn của con|bạn|anh ấy|chị ấy|họ|đối tác|khách hàng|khách|bên kia|người mua|chủ mới|partner|customer|client|buyer|对方|客户|伙伴)\s*(của con\s*)?(sẽ\s*|đã\s*|hứa\s*)?$/.test(segAt(idx)))return;/*traGopTinhDoi1018 nguoi khac tra gop khong phai chi cua con*/
  var f=kyGan0758(idx,amtIdx==null?idx:amtIdx);
  var scope=/hiện tại|hiện nay|đang phải trả|đang trả|dù không góp|kể cả đường b|không góp vẫn|currently|already pay|现在|目前/.test(cl)?"both":"A";
  amt=Math.round(amt*f*100)/100;
  if(!(amt>0))return;
  if(items.some(function(x){return x.ten===ten&&x.amt===amt&&x.scope===scope;}))return;
  items.push({ten:ten,amt:amt,scope:scope,total:!!total,cl:cl,idx:idx,loai:/trả góp|trả dần|đóng góp|góp định kỳ|installment|loan repayment|分期|还款/.test(ten)?"tra-gop":"phi"});/*traGopTinhDoi1018*/
 }
 if(lang==="en"){
  var m1=t.match(/(?:income|salary)[^0-9.;,]{0,24}?([\d]+(?:[.,][\d]+)?)\s*(billion|million)/);
  if(m1&&!/promis|expected|hoped/.test(segAt(m1.index)))thu=quyThang0758(num(m1[1])*(m1[2]==="billion"?1000:1),m1.index,m1.index+m1[0].indexOf(m1[1]));
  var m2=t.match(/(?:fixed (?:costs?|expenses?)|rent)[^0-9.;,]{0,24}?([\d]+(?:[.,][\d]+)?)\s*(billion|million)/);
  if(m2){chi=quyThang0758(num(m2[1])*(m2[2]==="billion"?1000:1),m2.index,m2.index+m2[0].indexOf(m2[1]));chiLoai=/rent/.test(m2[0])?"rent":"fixed";}
  var re=/(extra fees?|additional (?:fees?|costs?)|total fees?|warehouse fee|storage fee|transport(?:ation)? fee|staff costs?|operating costs?|monthly fees?|installment payments?|installments?|loan repayment|interest payment|tuition)[^0-9.;,]{0,28}?([\d]+(?:[.,][\d]+)?)\s*(billion|million)/g,m;
  while((m=re.exec(t))!==null){
   var seg=segAt(m.index);
   if(/\b(no|not|without|never|free of)\b[^,;]*$/.test(seg))continue;
   if(/^\s*(?::|is)?\s*(none|no|free)\b/.test(t.slice(m.index+m[1].length,m.index+m[1].length+16)))continue;
   addItem(m[1],num(m[2])*(m[3]==="billion"?1000:1),m.index,/extra|additional|total/.test(m[1]),m.index+m[0].indexOf(m[2]));
  }
 }else if(lang==="zh"){
  var z1=t.match(/(?:收入|工资)[^0-9。；，]{0,16}?([\d]+(?:[.,][\d]+)?)\s*(亿|万)/);
  if(z1&&!/承诺|预计|希望/.test(segAt(z1.index)))thu=quyThang0758(num(z1[1])*(z1[2]==="亿"?100:1),z1.index,z1.index+z1[0].indexOf(z1[1]));
  var z2=t.match(/(?:固定支出|固定开支|房租)[^0-9。；，]{0,16}?([\d]+(?:[.,][\d]+)?)\s*(亿|万)/);
  if(z2){chi=quyThang0758(num(z2[1])*(z2[2]==="亿"?100:1),z2.index,z2.index+z2[0].indexOf(z2[1]));chiLoai=/房租/.test(z2[0])?"rent":"fixed";}
  var zre=/(额外费用|总费用|仓储费|仓库费|运输费|人工费|运营费用|每月费用|分期付款|分期还款|分期|还款|利息|学费)[^0-9。；，]{0,16}?([\d]+(?:[.,][\d]+)?)\s*(亿|万)/g,zm;
  while((zm=zre.exec(t))!==null){
   if(/没有|无|不用|免/.test(segAt(zm.index)))continue;
   addItem(zm[1],num(zm[2])*(zm[3]==="亿"?100:1),zm.index,/额外|总/.test(zm[1]),zm.index+zm[0].indexOf(zm[2]));
  }
 }else{
  var v1,tries=/(?:lương|thu nhập|tiền lương|kiếm được|làm ra|thu về)[^0-9.;,]{0,24}?([\d]+(?:[.,][\d]+)?)\s*(tỷ|triệu)/g;
  while((v1=tries.exec(t))!==null){
   if(/hứa|hẹn|dự kiến|kỳ vọng|mong/.test(segAt(v1.index)))continue;
   thu=quyThang0758(num(v1[1])*(v1[2]==="tỷ"?1000:1),v1.index,v1.index+v1[0].indexOf(v1[1]));break;
  }
  var v2=t.match(/(?:chi cố định|chi tiêu cố định|chi hàng tháng|chi mỗi tháng)[^0-9.;,]{0,24}?([\d]+(?:[.,][\d]+)?)\s*(tỷ|triệu)/)
        ||t.match(/(?:tiền thuê nhà|thuê nhà|tiền thuê|tiền nhà)[^0-9.;,]{0,24}?([\d]+(?:[.,][\d]+)?)\s*(tỷ|triệu)/);
  if(v2){chi=quyThang0758(num(v2[1])*(v2[2]==="tỷ"?1000:1),v2.index,v2.index+v2[0].indexOf(v2[1]));chiLoai=/thuê|tiền nhà/.test(v2[0])?"rent":"fixed";}
  var vre=/(phí thêm|chi thêm|khoản chi thêm|chi phí thêm|tổng phí|phí phát sinh|chi phát sinh|phí kho lạnh|phí kho|phí thuê kho|phí vận chuyển|phí nhân công|phí mặt bằng|phí điện nước|phí quản lý|phí kiểm nghiệm|phí bảo hiểm|phí gửi hàng|phí giao hàng|chi phí vận hành|chi phí hàng tháng|trả góp|trả dần|đóng góp định kỳ|góp định kỳ|tiền lãi|lãi vay|học phí|trả thêm|tốn thêm|phát sinh thêm|tiền kho|tiền vận chuyển|tiền nhân công|phí [a-zà-ỹ]+(?: [a-zà-ỹ]+)?)[^0-9.;,]{0,28}?([\d]+(?:[.,][\d]+)?)\s*(tỷ|triệu)/g,vm;
  while((vm=vre.exec(t))!==null){
   var vseg=segAt(vm.index);
   if(/(không phải|không cần|chẳng phải)\s*$/.test(vseg)||/(không có|không phải trả|không tốn|không mất|không phát sinh|không cần trả|chưa có|chẳng có|miễn)\s+(?:phải\s+)?(?:trả\s+)?$/.test(vseg.trim()+" ")||/(không có|không phải trả|không tốn|không mất|không phát sinh|không cần trả|chưa có|chẳng có|miễn)[^,;]{0,24}$/.test(vseg))continue;
   if(/^\s*(?::|là|thì)?\s*(không có|không phát sinh|miễn|0)\b/.test(t.slice(vm.index+vm[1].length,vm.index+vm[1].length+20)))continue;
   addItem(vm[1],num(vm[2])*(vm[3]==="tỷ"?1000:1),vm.index,/thêm|tổng|phát sinh/.test(vm[1]),vm.index+vm[0].indexOf(vm[2]));
  }
  var rre=/([\d]+(?:[.,][\d]+)?)\s*(tỷ|triệu)\s*(phí thêm|chi thêm|tiền phí|phí kho|phí vận chuyển)(?:\s|\/|$)/g,rm;
  while((rm=rre.exec(t))!==null){
   if(/(không có|không phải trả|miễn|chẳng có)[^,;]{0,24}$/.test(segAt(rm.index)))continue;
   addItem(rm[3],num(rm[1])*(rm[2]==="tỷ"?1000:1),rm.index,/thêm/.test(rm[3]),rm.index);
  }
 }
 if(lang==="zh"){var zre2=/(每季度|每季|按季度|每年|按年|每周|每星期|每月|每个月|按月)\s*([\d]+(?:[.,][\d]+)?)\s*(亿|万)\s*(额外费用|总费用|仓储费|仓库费|运输费|人工费|运营费用|每月费用|分期付款|分期还款|分期|还款|利息|学费)/g,zm2;while((zm2=zre2.exec(t))!==null){if(/没有|无|不用|免/.test(segAt(zm2.index)))continue;addItem(zm2[4],num(zm2[2])*(zm2[3]==="亿"?100:1),zm2.index,/额外|总/.test(zm2[4]),zm2.index+zm2[0].indexOf(zm2[2]));}}if(lang==="vi"||!lang){var vre2=/(?:cộng thêm|kèm thêm|cộng với)\s+(?:tiền\s+|khoản\s+)?(bảo hiểm|vận chuyển|nhân công|mặt bằng|điện nước|quản lý|kiểm nghiệm|gửi hàng|giao hàng|kho lạnh|kho)\s+([\d]+(?:[.,][\d]+)?)\s*(tỷ|triệu)/g,vm2;while((vm2=vre2.exec(t))!==null){addItem(vm2[1],num(vm2[2])*(vm2[3]==="tỷ"?1000:1),vm2.index,false,vm2.index+vm2[0].indexOf(vm2[2]));}} if(_ab0833.coAB){/*noiTien0856 loc theo phia + luong/phi chung sau dau cham khong phai cua B + zh x100*/
  var _sc0856=lang==="zh"?100:1;
  var _bRieng0856=function(re){var _sb=_ab0833.segB||"";var _mi=_sb.search(re);if(_mi<0)return false;var _pre=_sb.slice(0,_mi);if(/;\s*$/.test(_pre))return true;var _last=_pre.slice(Math.max(_pre.lastIndexOf(";"),0));return _last.indexOf(".")<0&&_last.indexOf("。")<0;};
  var _luongBRieng0856=_ab0833.B.luongRaw!=null&&_bRieng0856(/lương|thu nhập|salary|income|工资|收入/i);
  var _diLaiBRieng0856=_ab0833.B.diLaiRaw!=null&&_bRieng0856(/đi lại|di chuyển|transport|travel|commut|交通费|通勤费/i);
  if(_ab0833.A.luongThang!=null)thu=Math.round(_ab0833.A.luongThang*_sc0856*100)/100;
  else if(_ab0833.A.luongRaw!=null&&_ab0833.A.thieuKyLuong)thu=0;
  else if(_ab0833.A.luongRaw==null&&_luongBRieng0856)thu=0;
  else if(_ab0833.A.luongRaw==null&&_ab0833.B.luongThang!=null)thu=Math.round(_ab0833.B.luongThang*_sc0856*100)/100;/*luong chung*/
  items=items.filter(function(x){return !/đi lại|di chuyển|transport|travel|commut/.test(x.ten);});
  var _phiDiLai0856=_ab0833.A.diLaiThang!=null?_ab0833.A.diLaiThang:(!_diLaiBRieng0856?_ab0833.B.diLaiThang:null);
  if(_phiDiLai0856!=null)
   items.push({ten:"chi phí đi lại",amt:Math.round(_phiDiLai0856*_sc0856*100)/100,scope:"A",total:false,cl:"",idx:0,loai:"phi"});}
 var totals=items.filter(function(x){return x.total;});
 var used=totals.length?items.filter(function(x){return x.total||/ngoài ra|cộng thêm|thêm nữa|in addition|另外|此外/.test(x.cl)||(x.loai==="tra-gop"&&!totals.some(function(tot){return x.idx>tot.idx&&/(gồm|bao gồm|including|包含|包括)/.test(t.slice(tot.idx,x.idx));}));}):items;/*traGopTinhDoi1018 tra gop rieng khong bi tong phi nuot*/
 var phiA=0,phiB=0;
 used.forEach(function(x){phiA+=x.amt;if(x.scope==="both")phiB+=x.amt;});
 phiA=Math.round(phiA*100)/100;phiB=Math.round(phiB*100)/100;
 var coSo=!!(thu&&(chi||phiA||phiB));
 var netA=coSo?Math.round((thu-chi-phiA)*100)/100:null;
 var netB=coSo?Math.round((thu-chi-phiB)*100)/100:null;
 /*tuViDongTienChung0910: gop nhieu khoan cong don cua chinh con, khong dem trung tong/gom/nhac lai/muc tran/nguoi khac gop cho con*/
 var gopItems=[],gopTong=0,traRaw1018=[];/*traGopTinhDoi1018 khoan chi dinh ky tach khoi von*/
 (function(){
  function amtOf(v,u){var x=(typeof dhSoTien1813==="function")?dhSoTien1813(v,u):NaN;
   if(!isFinite(x)){x=num(v)*(/tỷ|tỉ|billion/.test(u)?1000:u==="亿"?100:u==="万"?0.01:1);}return x;}
  var re,raw=[];
  if(lang==="en"){
   re=/(pay in installments?|installment payments?|installments?|loan repayment|contribute|contributed|invest|invested|put in|pay in|chip in|add|put down|deposit)([^0-9.;,]{0,28}?)([\d]+(?:[.,][\d]+)?)\s*(billion|million)/g;
  }else if(lang==="zh"){
   re=/(分期付款|分期还款|分期|追加出资|再出资|追加投入|追加|出资|投入|投资|入股)([^0-9。；，]{0,12}?)([\d]+(?:[.,][\d]+)?)\s*(亿|万)/g;
  }else{
   re=/(trả\s*góp|trả\s*dần|đóng\s*góp\s*định\s*kỳ|góp\s*định\s*kỳ|góp\s*thêm|góp\s*vốn|góp\s*tiền|góp|hùn\s*vốn|hùn|đầu\s*tư|rót\s*(?:vốn|tiền)|bỏ\s*(?:vốn|ra|vào)|xuống\s*(?:tiền|vốn)|ứng\s*(?:tiền|trước)|tạm\s*ứng|đặt\s*cọc|cọc|đóng|nộp|chi\s*ra)([^0-9.;,]{0,28}?)([\d]+(?:[.,][\d]+)?)\s*(tỷ|tỉ|triệu)/g;
  }
  var m;
  while((m=re.exec(t))!==null){
   var verb=m[1],mid=m[2]||"",idx=m.index,amt=amtOf(m[3],m[4]);
   if(!(amt>0))continue;
   var segStart=Math.max(t.lastIndexOf(".",idx-1),t.lastIndexOf(";",idx-1),t.lastIndexOf("\n",idx-1),t.lastIndexOf("。",idx-1),t.lastIndexOf("；",idx-1),t.lastIndexOf(",",idx-1),t.lastIndexOf("，",idx-1))+1;
   var pre=t.slice(segStart,idx),preTail=pre.slice(-48);
   var after=t.slice(idx+m[0].length,idx+m[0].length+64);
   /*phu dinh, muc tran, giam con: khong phai khoan gop that*/
   if(/(không|chưa|đừng|chẳng|chớ)\s*(?:phải\s*|muốn\s*|cần\s*)?$/.test(preTail.replace(/\s+$/,"")))continue;/*traGopTinhDoi1018 khong phai tra gop*/
   if(/\b(not|never|no|no longer|don't|do not|won't)\b[^,;]{0,16}$/.test(preTail))continue;
   if(/(没有|不用|不要|不|未)\s*$/.test(preTail))continue;
   if(/(giảm|hạ|bớt)\s*$/.test(preTail.replace(/\s+$/,""))||/^\s*(giảm|hạ)\b/.test(mid))continue;
   if(/(không quá|tối đa|mức|trần|chỉ nên|nên giữ|giảm còn|giảm xuống|hạ còn|hạ xuống|at most|no more than|maximum|cap of)\s*$/.test(preTail.replace(/\s+$/,"")))continue;
   if(/(không quá|tối đa|at most|no more than)\s*$/.test((preTail+verb).replace(/\s+$/,"")))continue;
   if(/^\s*(?:giảm\s*)?(?:còn|xuống)\b/.test(mid)&&/(giảm|hạ|bớt|chỉ|không quá)/.test(preTail+verb))continue;
   /*traGopTinhDoi1018: tra gop/installment/fenqi hoac gop co ky ro gan so tien la chi dinh ky, khong vao von ban dau*/
   var _ky1018=/(mỗi|hằng|hàng|theo từng|từng)\s*(tháng|quý|năm|tuần|ngày)|\/\s*(tháng|quý|năm|tuần)|\b(a month|per month|monthly|every month|each month|a quarter|per quarter|quarterly|every quarter|a year|per year|annually|yearly|every year|a week|per week|weekly|every week)\b|每月|每个月|每季度|每季|每年|每周|每星期|按月|按季度|按年|按周/;
   var _afterSeg1018=after.split(/[,;。；.，\d]/)[0];
   var _dinhKy1018=_ky1018.test(_afterSeg1018)||_ky1018.test(mid)||/(mỗi|hằng|hàng|theo từng|từng)\s*(tháng|quý|năm|tuần|ngày)\s*(sẽ|đều)?\s*$|\b(monthly|quarterly|annually|yearly|weekly)\s*$|每月\s*$|每个月\s*$|每季度\s*$|每季\s*$|每年\s*$|每周\s*$/.test(preTail);/*ky truoc dong tu phai sat dong tu, ky hua menh de truoc khong lay*/
   var _traGop1018=/trả\s*góp|trả\s*dần|định\s*kỳ|installment|loan repayment|分期/.test(verb)||_dinhKy1018;
   /*nhac lai danh tu: khoan/so/tien gop X (tru khi them/moi/thu tu la khoan rieng); khoan tra gop thi van ghi chi dinh ky*/
   if(!_traGop1018&&/(khoản|số|tiền|phần)\s*$/.test(preTail.replace(/\s+$/,""))&&!/thêm|mới|nữa|đầu tiên|thứ|tiếp|sau/.test(verb+mid+after.slice(0,24)))continue;
   if(/\b(the|that|this)\s+(contribution|investment)\s*(?:of\s*)?$/.test(preTail))continue;
   /*nguoi khac gop: chu the nguoi than/doi tac dung truoc dong tu, khong co con/minh; hoac gop cho con/vao quan con la thu*/
   var subjOther=/(người khác|bạn của con|bạn|anh ấy|chị ấy|chị họ|anh họ|em họ|cô họ|chú họ|dì họ|bác họ|chị gái|anh trai|em gái|em trai|đối tác|khách hàng|khách|bên kia|người mua|chủ mới|partner|customer|client|buyer|sister|brother|aunt|uncle|对方|客户|伙伴|姐姐|哥哥)\s*(?:của con\s*)?(?:sẽ\s*|đã\s*|hứa\s*)?$/.test(preTail.replace(/\s+$/,""));
   if(subjOther&&!(/(^|\s)(con|mình|tôi|i|we|我)\s*(sẽ\s*)?$/.test(preTail.replace(/\s+$/,""))&&!/của con\s*$/.test(preTail)))continue;/*traGopTinhDoi1018*/
   if(/(cho con|về phía con|vào quán con|vào quầy con|vào tiệm con|to me|for me|给我)/.test(after.slice(0,40))&&subjOther)continue;
   if(_traGop1018){var _f1018=_dinhKy1018?kyGan0758(idx,idx+m[0].length):1;
    traRaw1018.push({v:amt,quy:Math.round(amt*_f1018*100)/100,f:_f1018,idx:idx});
    continue;}/*traGopTinhDoi1018 khong cong vao von, khong noi chuoi va/thêm*/
   var isTotal=/(tổng cộng|tổng|total of|total|in total|一共|总共|合计)/.test(preTail+verb+mid);
   raw.push({v:amt,idx:idx,total:isTotal,after:after,them:/thêm|nữa|mới|tiếp|đợt|thứ\s*(hai|2|ba|3)|another|more|additional|追加|再/.test(verb+mid+preTail)});
   /*gop 100 va 50 / gop 100, 50 nua / contribute 100 and another 50 / chuoi so cung menh de*/
   var tail=after,guard=0;
   while(guard++<4){
    var mm=tail.match(/^\s*(?:và|cộng thêm|cộng|thêm|\+|,|and another|and|plus|和|再|、)\s*(?:thêm\s*|another\s*)?([\d]+(?:[.,][\d]+)?)\s*(tỷ|tỉ|triệu|billion|million|亿|万)/);
    if(!mm)break;
    var rest=tail.slice(mm[0].length,mm[0].length+32);
    if(/^\s*(phí|tiền thuê|học phí|tiền nhà|fee|fees|rent|tuition|费|租金|学费)/.test(rest))break;
    var av=amtOf(mm[1],mm[2]);if(!(av>0))break;
    raw.push({v:av,idx:idx+m[0].length+(after.length-tail.length),total:false,part:true,after:rest});
    tail=tail.slice(mm[0].length);
   }
  }
  /*nhac lai cung so khong co them/nua/moi: dem mot lan (gop 120 ... duong A gop 120)*/
  var _seen0910={};
  raw=raw.filter(function(x){
   if(x.part||x.them||x.total)return true;
   var k=Math.round(x.v*100);
   if(_seen0910[k])return false;
   _seen0910[k]=1;return true;});
  /*tong gom muc con: giu tong mot lan, bo cac phan sau gom/bao gom khi tong khop*/
  var totals=raw.filter(function(x){return x.total;});
  var usedGop=raw;
  if(totals.length){
   var tot=totals[0],parts=raw.filter(function(x){return x!==tot&&x.idx>tot.idx;});
   var sumParts=parts.reduce(function(a,x){return a+x.v;},0);
   if(parts.length&&Math.abs(sumParts-tot.v)<0.01)usedGop=[tot];
   else if(/(gồm|bao gồm|including|包含|包括)/.test(tot.after.slice(0,32))&&parts.length)usedGop=[tot].concat(raw.filter(function(x){return x.idx<tot.idx;}));
  }
  gopItems=usedGop.map(function(x){return Math.round(x.v*100)/100;});
  if(_ab0833.coAB&&(_ab0833.A.gop!=null||_ab0833.B.gop!=null))gopItems=_ab0833.A.gop!=null?[_ab0833.A.gop]:[];/*noiTien0856 khong cong cheo von B vao A*/
  gopTong=Math.round(gopItems.reduce(function(a,x){return a+x;},0)*100)/100;
 })();
 /*traGopTinhDoi1018: mot du lieu tra gop thong nhat - phi scan va gop scan cung mot khoan chi dem mot lan;
    khoan gop scan thay ma phi scan chua tru (dong gop/gop moi thang) thi cong vao phiA dung mot lan;
    tong phi gom tra gop thi phiA da chua khoan ay, khong cong lai*/
 var traGopItems1018=[],traGopThang1018=0;
 (function(){
  var _don1018=lang==="zh"?100:1;
  used.forEach(function(x){if(x.loai==="tra-gop")traGopItems1018.push({v:x.amt/_don1018,quy:x.amt/_don1018,f:1,idx:x.idx,daTru:true});});
  traRaw1018.forEach(function(x){
   var _trung1018=traGopItems1018.some(function(y){return Math.abs(y.quy-x.quy)<0.005&&Math.abs(y.idx-x.idx)<96;});
   if(_trung1018){var _y1018=traGopItems1018.filter(function(y){return Math.abs(y.quy-x.quy)<0.005&&Math.abs(y.idx-x.idx)<96;})[0];
    if(_y1018&&x.f!==1){_y1018.v=x.v;_y1018.f=x.f;}return;}
   var _trongTong1018=totals.some(function(tot){return x.idx>tot.idx&&/(gồm|bao gồm|including|包含|包括)/.test(t.slice(tot.idx,x.idx));});
   traGopItems1018.push({v:x.v,quy:x.quy,f:x.f,idx:x.idx,daTru:_trongTong1018});
   if(!_trongTong1018){phiA=Math.round((phiA+x.quy*_don1018)*100)/100;
    used.push({ten:"trả góp",amt:Math.round(x.quy*_don1018*100)/100,scope:"A",total:false,cl:clauseAt(x.idx),idx:x.idx,loai:"tra-gop"});}
  });
  traGopThang1018=Math.round(traGopItems1018.reduce(function(a,x){return a+x.quy;},0)*_don1018*100)/100;
  if(traGopThang1018>phiA)traGopThang1018=phiA;
  coSo=!!(thu&&(chi||phiA||phiB));
  netA=coSo?Math.round((thu-chi-phiA)*100)/100:null;
  netB=coSo?Math.round((thu-chi-phiB)*100)/100:null;
 })();
 if(_ab0833.coAB&&coSo){/*noiTien0856 net tung phuong an*/
  var _scB0856=lang==="zh"?100:1;netB=(_ab0833.B.luongThang!=null&&!_ab0833.B.thieuKyDiLai)?Math.round((_ab0833.B.luongThang*_scB0856-chi-phiB-(_ab0833.B.diLaiThang||0)*_scB0856)*100)/100:null;}
 var _hp0910=null;try{_hp0910=(typeof dhHuaTra1314==="function")?dhHuaTra1314(story):null;}catch(e){}
 var huaThang=_hp0910&&_hp0910.monthlyEq?_hp0910.monthlyEq:0;
 var _phiTrieu0910=lang==="zh"?phiA/100:phiA,_phiBTrieu0910=lang==="zh"?phiB/100:phiB;
 var R0910=Math.round((huaThang-(_phiTrieu0910-_phiBTrieu0910))*100)/100;
 var hoanVonRong=(gopTong>0&&R0910>0)?Math.round(gopTong/R0910*10)/10:null;
 var amA0910=!!(coSo&&(netA<0||(netA===0&&phiA>0)));
 function f0910(x){return String(Math.round(x*10)/10).replace(".",lang==="vi"||!lang?",":".");}
 function netTxt0910(x){return x<0?(lang==="en"?"minus "+f0910(-x):lang==="zh"?"负"+f0910(-x):"âm "+f0910(-x)):f0910(x);}
 var phiThuong1018=Math.max(0,Math.round((phiA-traGopThang1018)*100)/100);
 function _tien1018(x){return lang==="zh"?f0910(x)+"万":lang==="en"?f0910(x)+" million":f0910(x)+" triệu";}
 function _traGopTxt1018(){
  if(!(traGopThang1018>0))return "";
  var _don1018=lang==="zh"?100:1,_ds1018=traGopItems1018.map(function(x){
   var _goc1018=_tien1018(Math.round(x.v*_don1018*100)/100),_quy1018=_tien1018(Math.round(x.quy*_don1018*100)/100);
   if(lang==="en")return x.f===1/3?_goc1018+" every quarter, which works out to "+_quy1018+" a month":x.f===1/12?_goc1018+" a year, which works out to "+_quy1018+" a month":x.f===52/12?_goc1018+" a week, which works out to "+_quy1018+" a month":_quy1018+" a month";
   if(lang==="zh")return x.f===1/3?"每季度"+_goc1018+"，折合每月"+_quy1018:x.f===1/12?"每年"+_goc1018+"，折合每月"+_quy1018:x.f===52/12?"每周"+_goc1018+"，折合每月"+_quy1018:"每月"+_quy1018;
   return x.f===1/3?_goc1018+" mỗi quý, quy ra "+_quy1018+" mỗi tháng":x.f===1/12?_goc1018+" mỗi năm, quy ra "+_quy1018+" mỗi tháng":x.f===52/12?_goc1018+" mỗi tuần, quy ra "+_quy1018+" mỗi tháng":_quy1018+" mỗi tháng";
  }).join(lang==="zh"?"、":", ");
  if(lang==="en")return "installment payments of "+_ds1018;
  if(lang==="zh")return "分期付款"+_ds1018;
  return "trả góp "+_ds1018;}
 var traGopTxt1018="";
 if(traGopThang1018>0){
  var _von1018=lang==="zh"?f0910(gopTong*100)+"万":_tien1018(gopTong);
  if(lang==="en")traGopTxt1018=(gopTong>0?"Kept separate: upfront capital "+_von1018+" once; the ":"The ")+_traGopTxt1018()+" is a recurring cost counted separately in the monthly cash flow"+(gopTong>0?", not added to the upfront capital":"")+".";
  else if(lang==="zh")traGopTxt1018=(gopTong>0?"分开算：期初投入"+_von1018+"，一次投入；":"")+_traGopTxt1018()+"是每月固定支出，单独算进每月现金流"+(gopTong>0?"，不加到期初投入里":"")+"。";
  else traGopTxt1018=(gopTong>0?"Thầy tách rõ: vốn ban đầu "+_von1018+" một lần; khoản ":"Khoản ")+_traGopTxt1018()+" là chi định kỳ tính riêng vào dòng tiền tháng"+(gopTong>0?", không cộng vào vốn ban đầu":"")+".";
 }
 var txt0910="";
 if(coSo){
  var _phiTxt1018=(traGopThang1018>0?(lang==="en"?" and "+_traGopTxt1018():lang==="zh"?"，"+_traGopTxt1018():" và "+_traGopTxt1018()):"")
   +(phiThuong1018>0?(lang==="en"?" and extra fees are "+f0910(phiThuong1018)+" million":lang==="zh"?"，额外费用"+f0910(phiThuong1018)+"万":" và phí thêm "+f0910(phiThuong1018)+" triệu")
    :(phiA>0?"":(lang==="en"?" and there are no extra fees to deduct":lang==="zh"?"，没有额外费用要扣":" và không có phí thêm nào phải trừ")));
  var _huaTxt1018=huaThang>0?(lang==="en"?"; the promised "+f0910(huaThang)+" million a month is not in your hands yet, so the teacher counts it separately and does not add it to money actually received"
    :lang==="zh"?"；承诺的每月"+f0910(huaThang*100)+"万还没到手，老师单独算，不算进实际收到的钱"
    :"; tiền hứa "+f0910(huaThang)+" triệu mỗi tháng chưa về tay con, thầy tính riêng, không cộng vào tiền thực nhận"):"";
  if(lang==="en")txt0910="Monthly cash flow, kept separate: money actually received is "+f0910(thu)+" million; fixed costs are "+f0910(chi)+" million"+_phiTxt1018+"; the monthly net is "+netTxt0910(netA)+" million before any promised money"+_huaTxt1018+(amA0910?", so the teacher does not advise putting money in on the strength of a future promise; promised money that has not arrived cannot fill a negative net":"")+".";
  else if(lang==="zh")txt0910="每月现金流分开算：实际收到的钱是"+f0910(thu)+"万；固定支出"+f0910(chi)+"万"+_phiTxt1018+"；在算承诺的钱之前，每月净额是"+netTxt0910(netA)+"万"+_huaTxt1018+(amA0910?"，所以老师不建议靠未来的承诺出资；还没到手的承诺钱填不上负的净额":"")+"。";
  else txt0910="Tách dòng tiền mỗi tháng cho rõ: tiền thực nhận là "+f0910(thu)+" triệu; chi cố định "+f0910(chi)+" triệu"+_phiTxt1018+"; ròng mỗi tháng là "+netTxt0910(netA)+" triệu ngay cả trước khi tính tiền hứa"+_huaTxt1018+(amA0910?", nên thầy không khuyên góp dựa vào tiền hứa tương lai; tiền hứa chưa về tay không lấp được chỗ ròng âm này":"")+".";
 }
 if(traGopTxt1018)txt0910+=(txt0910?" ":"")+traGopTxt1018;/*traGopTinhDoi1018 luan tach von/tra gop/hua cung mot du lieu*/
 var _abTxt0856="";/*noiTien0856 cau tach A/B + luong quy thang, caller dua vao loi luan qua gopTxt*/
 if(_ab0833.coAB&&_ab0833.A.gop!=null&&_ab0833.B.gop!=null){
  _abTxt0856=lang==="en"?"Kept separate by option: option A puts in "+f0910(_ab0833.A.gop)+" million and option B puts in "+f0910(_ab0833.B.gop)+" million; the two are not added together, and each option is weighed on its own money."
   :lang==="zh"?"两个方案分开算：方案甲投入"+f0910(_ab0833.A.gop*100)+"万，方案乙投入"+f0910(_ab0833.B.gop*100)+"万；两者不相加，每个方案按自己的钱来算。"
   :"Thầy tách riêng từng phương án: phương án A góp "+f0910(_ab0833.A.gop)+" triệu, phương án B góp "+f0910(_ab0833.B.gop)+" triệu; hai khoản không cộng chéo vào nhau, mỗi phương án tính trên số tiền của chính nó.";}
 if(_ab0833.coAB&&_ab0833.A.luongThang!=null&&_ab0833.B.luongThang!=null&&_ab0833.chon){
  var _luongTxt0856=lang==="en"?"Pay converted to the same monthly footing: option A is "+f0910(_ab0833.A.rongThang)+" million a month and option B is "+f0910(_ab0833.B.rongThang)+" million a month, so option "+_ab0833.chon+" is higher by "+f0910(_ab0833.chenhRongThang)+" million a month."
   :lang==="zh"?"收入按每月折算：方案甲每月"+f0910(_ab0833.A.rongThang*100)+"万，方案乙每月"+f0910(_ab0833.B.rongThang*100)+"万，方案"+(_ab0833.chon==="A"?"甲":"乙")+"每月高"+f0910(_ab0833.chenhRongThang*100)+"万。"
   :"Lương quy hết về mỗi tháng: phương án A là "+f0910(_ab0833.A.rongThang)+" triệu mỗi tháng, phương án B là "+f0910(_ab0833.B.rongThang)+" triệu mỗi tháng, nên phương án "+_ab0833.chon+" cao hơn "+f0910(_ab0833.chenhRongThang)+" triệu mỗi tháng.";
  _abTxt0856+=(_abTxt0856?" ":"")+_luongTxt0856;}
 else if(_ab0833.coAB&&_ab0833.thieuKy&&_ab0833.A.luongRaw!=null&&_ab0833.B.luongRaw!=null){
  var _thieuTxt0856=lang==="en"?"The teacher is not settling option A against option B on pay yet: one side is missing its pay, or a pay/travel figure has no period, so the teacher will not guess the period."
   :lang==="zh"?"老师先不定甲乙哪个方案的收入高低：有一边缺收入数字，或收入/交通费没有写周期，老师不猜周期。"
   :"Thầy chưa chốt phương án A hay B theo lương vội: một phía còn thiếu số lương, hoặc có khoản lương/chi phí đi lại chưa rõ kỳ, nên thầy không đoán kỳ.";
  _abTxt0856+=(_abTxt0856?" ":"")+_thieuTxt0856;}
 var gopTxt0910=_abTxt0856||"";/*noiTien0856*/
 if(!gopTxt0910&&gopItems.length>1){
  var _ds0910=gopItems.map(function(x){return lang==="zh"?f0910(x*100)+"万":lang==="en"?f0910(x)+" million":f0910(x)+" triệu";}).join(" + ");
  var _tong0910=lang==="zh"?f0910(gopTong*100)+"万":lang==="en"?f0910(gopTong)+" million":f0910(gopTong)+" triệu";
  gopTxt0910=(lang==="en"?"The amounts you put in add up: "+_ds0910+" = "+_tong0910+" in total.":lang==="zh"?"你投入的几笔要加起来算："+_ds0910+"，一共"+_tong0910+"。":"Các khoản con góp phải cộng dồn: "+_ds0910+" = "+_tong0910+".");
  txt0910+=(txt0910?" ":"")+gopTxt0910;
 }
 return {thu:thu,chi:chi,chiLoai:chiLoai,phiA:phiA,phiB:phiB,phiThuong:phiThuong1018,items:used,coSo:coSo,netA:netA,netB:netB,
  amA:amA0910,gopItems:gopItems,gopTong:gopTong,vonBanDau:gopTong,traGopItems:traGopItems1018,traGopThang:traGopThang1018,chiDinhKyThang:traGopThang1018,
  huaThang:huaThang,R:R0910,hoanVonRong:hoanVonRong,
  gopA:_ab0833.coAB?_ab0833.A.gop:null,gopB:_ab0833.coAB?_ab0833.B.gop:null,
  thuA:_ab0833.coAB?_ab0833.A.luongThang:null,thuB:_ab0833.coAB?_ab0833.B.luongThang:null,
  diLaiA:_ab0833.coAB?_ab0833.A.diLaiThang:null,diLaiB:_ab0833.coAB?_ab0833.B.diLaiThang:null,
  thieuKyAB0833:_ab0833.thieuKy,chonLuongAB0833:_ab0833.chon,coAB:_ab0833.coAB,abTxt:gopTxt0910,/*noiTien0856*/
  khuyenGop:coSo?!amA0910:null,txt:txt0910,gopTxt:gopTxt0910,traGopTxt:traGopTxt1018};/*tuViDongTienChung0910 traGopTinhDoi1018*/
}
try{window.dhDongTienChung0910=dhDongTienChung0910;}catch(e){}/*tuViDongTienChung0910 dung chung qua cac IIFE*/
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

function dhHuaTra1314(text){
 var t=" "+String(text||"").toLowerCase()+" ";
 var KY=[["once",/(một lần|1 lần|một lượt duy nhất|one-time|one time|\bonce\b|lump sum|一次性|一次)/],
  ["quarter",/(mỗi quý|một quý|hằng quý|hàng quý|theo quý|\/\s*quý|every quarter|each quarter|per quarter|quarterly|每季度|每季|按季度)/],
  ["year",/(mỗi năm|một năm|hằng năm|hàng năm|theo năm|\/\s*năm|every year|each year|per year|a year|annually|每年|按年)/],
  ["week",/(mỗi tuần|một tuần|hằng tuần|hàng tuần|theo tuần|\/\s*tuần|every week|each week|per week|a week|weekly|每周|每星期|按周)/],
  ["month",/(mỗi tháng|một tháng|hằng tháng|hàng tháng|theo tháng|\/\s*tháng|every month|each month|per month|a month|monthly|每月|每个月|按月)/]];
 var LABEL={once:"một lần",month:"mỗi tháng",quarter:"mỗi quý",year:"mỗi năm",week:"mỗi tuần"};
 var FACTOR={month:1,quarter:1/3,year:1/12,week:52/12};
 var OTHER=/(?:^|[\s,;:.!?，。；、(])(em gái|em trai|chị gái|anh trai|con gái|con trai|chị họ|anh họ|em họ|anh rể|chị dâu|em rể|em dâu|chị chồng|anh chồng|em chồng|anh vợ|chị vợ|em vợ|hàng xóm|bạn thân|bạn học|bạn|đối tác|đồng nghiệp|sếp|giám đốc|trưởng phòng|quản lý|chủ nhà|người quen|người ta|bố|mẹ|cha|vợ|chồng|chú|bác|cô|dì|cậu|mợ|thím|dượng|anh ấy|chị ấy|ông ấy|bà ấy|họ|nó)(?=[\s,;:.!?，。；、]|$)|(?:^|[^a-zà-ỹ])(grandmother|grandfather|sister|brother|daughter|son|mother|father|parents|wife|husband|uncle|aunt|cousin|friend|partner|colleague|coworker|neighbor|neighbour|boss|manager|landlord|roommate|classmate|he|she|they)(?=[^a-zà-ỹ]|$)|(妹妹|弟弟|姐姐|哥哥|女儿|儿子|妈妈|爸爸|叔叔|阿姨|姑姑|朋友|同事|合伙人|邻居|老板|同学|室友|房东|他们|她们|他|她)/g;
 var SELF=/(?:^|[\s,;:.!?，。；、(])(con|mình|tôi|tớ)(?=[\s,;:.!?，。；、]|$)|(?:^|[^a-zà-ỹ])(i|me)(?=[^a-zà-ỹ]|$)|(我)/g;
 function segBounds(i){/*hoanVon1518 phay thap phan khong phai ranh menh de*/function prevComma(from){var k=t.lastIndexOf(",",from);while(k>0&&/[0-9]/.test(t.charAt(k-1))&&/[0-9]/.test(t.charAt(k+1)))k=t.lastIndexOf(",",k-1);return k;}
  function nextComma(from){var k=t.indexOf(",",from);while(k>0&&/[0-9]/.test(t.charAt(k-1))&&/[0-9]/.test(t.charAt(k+1)))k=t.indexOf(",",k+1);return k;}
  var a=Math.max(t.lastIndexOf(".",i-1),t.lastIndexOf(";",i-1),t.lastIndexOf("!",i-1),t.lastIndexOf("?",i-1),t.lastIndexOf("\n",i-1),t.lastIndexOf("。",i-1),t.lastIndexOf("；",i-1),prevComma(i-1),t.lastIndexOf("，",i-1))+1;
  var ends=[t.indexOf(".",i),t.indexOf(";",i),t.indexOf("!",i),t.indexOf("?",i),t.indexOf("\n",i),t.indexOf("。",i),t.indexOf("；",i),nextComma(i),t.indexOf("，",i)].filter(function(x){return x>=0});
  return[a,ends.length?Math.min.apply(null,ends):t.length];}
 function periodNear(start,end,amtStart){
  var b=segBounds(start),lo=b[0],hi=b[1];
  /* mo rong qua dau phay neu doan ke chi la cum ky (vd "moi quy, ban hua tra 5 trieu") */
  if(lo>1&&(t.charAt(lo-1)===","||t.charAt(lo-1)==="，")){var pb=segBounds(lo-2),pseg=t.slice(pb[0],lo-1);if(pseg.trim().length<=24&&!/[0-9]/.test(pseg)&&KY.some(function(k){return k[1].test(pseg);}))lo=pb[0];}
  if(hi<t.length-1&&(t.charAt(hi)===","||t.charAt(hi)==="，")){var nb=segBounds(hi+2),nseg=t.slice(hi+1,nb[1]);if(nseg.trim().length<=24&&!/[0-9]/.test(nseg)&&KY.some(function(k){return k[1].test(nseg);}))hi=nb[1];}
  var win=t.slice(lo,hi),best=null,bestDist=1e9;
  KY.forEach(function(k){var re=new RegExp(k[1].source,"g"),m;while((m=re.exec(win))!==null){
   var d=Math.abs((lo+m.index)-amtStart);if(d<bestDist){bestDist=d;best=k[0];}}});
  return best;}
 function payerOf(verbStart,promise){/*khachThuLuan1658: chu ngu tinh luoc sau phay ke thua chu ngu menh de truoc (chi ho con ru con gop..., hua chia = chi ho hua); con la so huu/tan ngu (anh re con, ru con) khong phai nguoi hua; chu ngu sat dong tu thang*/
  var sent=0;['.',';','!','?','\n','。','；'].forEach(function(c){var k=t.lastIndexOf(c,verbStart-1);if(k+1>sent)sent=k+1;});
  var before=t.slice(sent,verbStart),ev=[],m;
  var reO=new RegExp(OTHER.source,"g");while((m=reO.exec(before))!==null){
   if(m[0]==="他"&&before.charAt(m.index-1)==="其")continue;
   ev.push({kind:"other",i:m.index,end:m.index+m[0].length,txt:m[0]});}
  var reS=new RegExp(SELF.source,"g");while((m=reS.exec(before))!==null){
   var pre=before.slice(Math.max(0,m.index-10),m.index),post=before.slice(m.index+m[0].length,m.index+m[0].length+8);
   if(/của\s*$/.test(pre)||/(rủ|mời|nhờ|hẹn|bảo|cho|cùng|với|gặp|invited|asked|urged)\s*$/.test(pre)||/(đề nghị|yêu cầu)\s*$/.test(pre)||/^\s*(gái|trai|rể|dâu)\b/.test(post))continue;
   if(m[0]==="我"&&/^(妹|姐|哥|弟|儿|女|妈|爸|朋|同|合|邻|老|房|室)/.test(post))continue;
   /*so huu sau than toc: anh re con / chi ho con - con khong phai chu ngu*/
   var poss=ev.some(function(e){return e.kind==="other"&&e.end<=m.index&&/^\s*$/.test(before.slice(e.end,m.index));});
   if(poss)continue;
   ev.push({kind:"self",i:m.index,end:m.index+m[0].length,txt:m[0]});}
  ev.sort(function(a,b){return a.i-b.i;});
  if(!ev.length)return promise?"other":"unknown";
  var adj=ev[ev.length-1];
  if(/^(\s*(sẽ|đã|cũng|lại|vẫn|mới))?\s*$/.test(before.slice(adj.end)))return adj.kind;
  /*phia ben kia ru/moi con gop roi hua: nguoi ru la nguoi hua du con dung truoc trong cau ke*/
  for(var k=0;k<ev.length;k++){if(ev[k].kind==="other"&&/^\s*(con\s+)?(rủ|mời|đề nghị|yêu cầu|invited|asked)(?=[ \s,.:;]|$)/.test(before.slice(ev[k].end,ev[k].end+24)))return"other";}
  return ev[0].kind;}
 var pats=[
  {promise:true,re:/(hứa\s*(trả|chia)|hứa|promis\w*(?:\s+to)?(?:\s+(pay|share|repay))?|承诺|答应)([^0-9]{0,48}?)([0-9]+(?:[.,][0-9]+)*)\s*(tỷ|tỉ|triệu|tr(?![a-zà-ỹ])|billion|million|亿|万|đồng|vnđ|vnd|nghìn|ngàn|đ(?![a-zà-ỹ]))/g},
  {promise:false,re:/(trả lại|hoàn lại|trả(?!\s*lời|\s*góp)|chia(?!\s*sẻ)|repay|pay back|pay|share|dividend|payout|分红|支付|退还|返还|退|返|还|reimburse|refund|chuyển lại|chuyển khoản lại|gửi lại|send back|wire back|transfer back|寄回|汇回|转回)([^0-9]{0,24}?)([0-9]+(?:[.,][0-9]+)*)\s*(tỷ|tỉ|triệu|tr(?![a-zà-ỹ])|billion|million|亿|万|đồng|vnđ|vnd|nghìn|ngàn|đ(?![a-zà-ỹ]))/g}];
 var cands=[];
 pats.forEach(function(p){var m;while((m=p.re.exec(t))!==null){
  var verb=m[1],between=m[m.length-3]||"",amtRaw=m[m.length-2],unit=m[m.length-1];
  if(/trả lời|reply|答复|góp|đầu tư|contribute|invest|出资|投入|installment|trả góp|trả dần|分期/.test(between)&&!(p.promise&&/góp|installment|分期/.test(between)))continue;/*traGopTinhDoi1018 hua tra gop cua ben kia la tien hua nhan, tra gop cua con khong phai*/
  if(verb==="还"&&/^款/.test(between))continue;
  if(/^(hứa|promis|承诺|答应)/.test(verb)&&/^(trả lời|reply)/.test(between.trim()))continue;
  var amtStart=m.index+m[0].indexOf(amtRaw);
  var payer=payerOf(m.index,p.promise);
  if(!p.promise&&/(cho (con|tôi|mình|tớ|chúng con|chúng tôi|chúng mình|tụi con|gia đình con|nhà con|vợ con|bố mẹ con)|to me|pay me|repay me|pay us|give me|give us|my family|my parents|our family|给我|家人|我家|还我|还给我|还给我们)/.test(verb+between+" "+t.slice(m.index+m[0].length,m.index+m[0].length+28)))payer="other";
  var _clause1918=t.slice(Math.max(t.lastIndexOf(",",m.index-1),t.lastIndexOf("，",m.index-1))+1,m.index);
  if(!p.promise&&payer!=="other"&&_clause1918.trim().length>=2&&!/^(con|mình|tôi|tớ|i|we|自己|我们|本人|我自己|咱们|每月|đem|nhanh|then|will|later|monthly|each|mỗi|tháng nào|đều|cứ|每个月|随后|然后|rồi|sau|và|and|tự|sẽ|chính|vội|hằng|vay|mượn|nợ|borrow|loan|贷款|借款)/.test(_clause1918.trim()))payer="other";

  if(payer!=="other"&&/((vay|mượn|nợ)[^.;,]{0,30}(con|tôi|mình|tớ)(?=[\s,;:.!?]|$)|(vay|mượn|nợ)[^.;]{0,80}(từ|của)\s+(phía\s+)?(con|tôi|mình)|owes[^.;]{0,60}me|(borrowed|loan)[^.;]{0,40}from me|从我[^.;]{0,6}借|借了我的|借走我的|向我借|欠我|欠着我)/.test(t.slice(Math.max(0,m.index-100),m.index+m[0].length)))payer="other";
  if(payer==="self")continue; /*con tra/hua tra la khoan con phai tra, khong phai tien hua nhan*/
  /*khachThuLuan1918: hua gop von/dat coc/thue/mua va con tu tra no vay khong phai tien hua nhan; chi nguoi khac hua tra/chia loi nhuan moi hoi ky*/
  var _win1918=verb+between+' '+t.slice(m.index+m[0].length,m.index+m[0].length+40);
  if(/(chia sẻ|hoàn thành|trả lời|share[^.;]{0,20}(premises|shop|space))/.test(_win1918))continue;
  if(/(tiền thuê|tiền cọc|tiền điện|tiền lương|tiền hàng|tiền thuế|nợ thẻ|nhà cung cấp|chủ nợ|ngân hàng|chủ nhà|rent|landlord|bank|salaries|salary|supplier|taxes|credit card|share[^.;]{0,15}costs|房贷|银行|房租|水电费|信用卡)/.test(verb+between)&&!/(cho (con|tôi|mình|chúng con)|to me|to us|pay me|pay us|my parents|my family|给我|还我|还给我|还给我们)/.test(_win1918))continue;
  if(/(cho|to|给)\s*(chủ nợ|ngân hàng|chủ nhà|nhà cung cấp|the bank|the landlord|银行|房东)/.test(t.slice(m.index+m[0].length,m.index+m[0].length+40)))continue;
  if(p.promise&&/^(cho|to|for)/.test(between.trim())&&/(dì|cô|mẹ|bố|cha|chú|bác|aunt|uncle|mother|father|hỗ trợ|support|sinh hoạt|trợ cấp)/.test(t.slice(Math.max(0,m.index-60),m.index+m[0].length+28)))continue;
  var _after1918=t.slice(m.index+m[0].length,m.index+m[0].length+60);
  var _recip1918=/(cho (con|tôi|mình|chúng con|chúng tôi|tụi con|gia đình con|nhà con|vợ con|bố mẹ con)|to me|to us|pay me|pay us|my family|my parents|our family|给我|还我|还给我|还给我们|家人|我家)/.test(_win1918);
  if(!_recip1918&&/(cho|to|给)\s*[a-zà-ỹ]|给[一-鿿]{2}/.test(_after1918)&&!/(lợi nhuận|profit|分红)/.test(_win1918))continue;
  if(!_recip1918&&/^\s*(phí|in rent|rent|chi phí)/.test(_after1918))continue;
  var _obj1918=between.replace(/(lại|cho|to|me|us|con|tôi|mình|góp|the|a|of|for|每|月)/g,'').replace(/[^a-zà-ỹ一-鿿]/g,'');
  if(!_recip1918&&/(trả|chia|pay|share|repay|还|分)/.test(verb+between.slice(0,4))&&_obj1918.length>=2&&!/(lợi nhuận|profit|分红|mua lại|buy|repurchase|deposit|押金|定金|保证金|hoàn|return|refund|back|退|返)/.test(_win1918))continue;
  if(/(deposit|押金|定金|保证金)/.test(t.slice(Math.max(0,m.index-60),m.index+m[0].length+80))&&!/(cho (con|tôi|mình)|to me|给我|还我|trả lại|hoàn|refund|return|pay back|back|reimburse|hand back|give back|退|返|交还|归还|退回|退给)/.test(between+' '+t.slice(m.index+m[0].length,m.index+m[0].length+28)))continue;
  var _ctx1918=t.slice(Math.max(0,m.index-100),m.index+m[0].length+28);
  var _bare1918=/^(hứa|promis\w*(?:\s+to)?|承诺|答应)$/.test(verb);
  if(p.promise&&_bare1918&&between.trim().length>=2&&!/^(cho|to|for)(?=[\s,;:.!?]|$)/.test(between.trim())&&!/(trả|chia|hoàn|pay|share|repay|return|refund|reimburse|pay back|give back|hand back|chuyển lại|chuyển khoản lại|gửi lại|send back|wire back|transfer back|send[^.;]{0,20}back|寄回|汇回|转回|mua lại|chuộc lại|thu mua|buy out|purchase[^.;]{0,20}back|sang nhượng|chuyển nhượng|mua[^.;]{0,30}lại|acquire[^.;]{0,20}(stake|shares)|buy[^.;]{0,20}back|repurchase|take over|回购|买回|收购|还|分|退|返|交还|归还)/.test(between+' '+t.slice(m.index+m[0].length,m.index+m[0].length+28)))continue;
  var _sent1918=t.slice(Math.max(t.lastIndexOf(".",m.index-1),t.lastIndexOf(";",m.index-1),t.lastIndexOf("\n",m.index-1),t.lastIndexOf("。",m.index-1))+1,m.index+m[0].length+28);
  if(!p.promise&&payer!=="other"&&/(vay|nợ|lãi|trả góp|ngân hàng|loan|borrow|debt|mortgage|interest|贷款|借款|利息)/.test(_sent1918)&&!/(cho con|to me|给我)/.test(t.slice(m.index+m[0].length,m.index+m[0].length+28))&&!/^\s*(anh|chị|em|ông|bà|mr\.?|mrs\.?|he|she|他|她)(?=[\s,;:.!?]|$)/.test(t.slice(t.lastIndexOf(",",m.index-1)+1,m.index))&&!(t.lastIndexOf("，",m.index-1)>=0&&/^\s*[一-鿿]{2,4}(还|分|支付)/.test(t.slice(t.lastIndexOf("，",m.index-1)+1,m.index+4))))continue;
  var amount=dhSoTien1813(amtRaw,unit);
  var after=t.slice(m.index+m[0].length,m.index+m[0].length+16);
  var ambiguous=/khoảng|tầm|chừng|about|around|大约|左右/.test(between)||/^\s*(?:[-–—~]|hoặc|or|到)\s*[0-9]/.test(after);
  var period=periodNear(m.index,m.index+m[0].length,amtStart);
  cands.push({found:true,index:m.index,amount:amount,period:period,label:period?LABEL[period]:"",
   monthlyEq:period&&FACTOR[period]?amount*FACTOR[period]:0,
   verb:/chia|share|dividend|payout|分红/.test(verb)?"chia":"trả",
   payer:payer,payerKnown:payer==="other",ambiguous:ambiguous,promise:p.promise});
 }});
 if(!cands.length){
  /* hua tra/chia co nhac tien ma khong doc duoc so ro (vd khoang 5-6 trieu, hua tra mot khoan) */
  var mm=t.match(/(hứa[^.;。；]{0,80}?(trả|chia|hoàn|gửi lại|chuyển lại|thanh toán)|promis\w*[^.;。；]{0,80}?\b(pay|share|repay|return|refund|reimburse|send back|give back|wire back|transfer back)\b|(承诺|答应)[^。；]{0,60}?(还|分|退|返|寄回|汇回|转回|补偿))[^.;。；]{0,40}?(triệu|tỷ|million|billion|万|亿)|(hứa|promis\w*|承诺|答应)[^.;。；]{0,30}?(triệu|tỷ|million|billion|万|亿)[^.;。；]{0,40}?(trả|chia|hoàn|pay|share|repay|return|还|分|退|返)/);
  if(mm&&!dhHuaDaHuy1036(t,mm.index)&&!/trả lời|reply|答复/.test(mm[0])&&!(/(deposit|押金|定金)/.test(t.slice(mm.index,mm.index+mm[0].length+28))&&!/(cho (con|tôi|mình)|to me|给我|还我|trả lại|hoàn|refund|return|pay back|back|reimburse|hand back|give back|退|返|交还|归还|退回|退给)/.test(mm[0]))&&!(/(góp|hùn|đầu tư|đặt cọc|thuê|mua|contribute|invest|buy|purchase|rent|lease|order|deposit|出资|投入|入股|买|租|订|押金|定金)/.test(mm[0])&&!/(trả|chia|hoàn|gửi lại|chuyển lại|thanh toán|pay|share|repay|return|refund|reimburse|send back|give back|wire back|transfer back|还|分|退|返|寄回|汇回|转回|补偿)/.test(mm[0]))&&!/(chia sẻ|hoàn thành|trả lời|share[^.;]{0,20}(premises|shop|space)|tiền thuê|tiền cọc|tiền điện|tiền lương|tiền hàng|nợ thẻ|nhà cung cấp|chủ nợ|ngân hàng|rent|bank|salaries|salary|supplier|taxes|credit card|share[^.;]{0,15}costs|房贷|银行|水电费|信用卡|con trả|i pay|我还|trả tiền|trả phí|chia chi phí|pay utilities|pay wages|share the expenses|还工资|还税款|cho người|to the|deposit)/.test(t.slice(mm.index,mm.index+mm[0].length+80))/*khachThuLuan1918*/&&payerOf(mm.index,true)!=="self")return{found:true,index:mm.index,amount:null,period:periodNear(mm.index,mm.index+mm[0].length,mm.index),label:"",monthlyEq:0,verb:/chia|share/.test(mm[0])?"chia":"trả",payer:"other",payerKnown:true,ambiguous:true,promise:true};
  return null;}
 cands=cands.filter(function(c){return !dhHuaDaHuy1036(t,c.index);});if(!cands.length)return null;/*ngayTranhHuyHua10362912*/
 cands.sort(function(a,b){return a.index-b.index;});
 return cands[0];
}
function dhHuaHopLe1314(hp,gop){return!!(hp&&hp.amount!=null&&hp.amount>0&&hp.period&&hp.payerKnown&&!hp.ambiguous&&!(hp.period==="once"&&gop!=null&&hp.amount<gop));}
function dhHuaThieu1314(hp,gop,lang){
 var out=[];if(!hp)return out;
 var L={vi:{amt:"số tiền hứa trả/chia rõ ràng, không phải một khoảng mơ hồ",ky:"kỳ hứa trả/chia (một lần, mỗi tháng, mỗi quý, mỗi năm hay mỗi tuần)",ai:"ai là người hứa trả/chia khoản ấy, phía bên kia hay chính con",conLai:"phần vốn còn lại sau khoản trả/chia một lần ấy sẽ được trả/chia thế nào, kỳ nào"},
  en:{amt:"a clear promised payment/share amount, not a vague range",ky:"the promised payment period (once, monthly, quarterly, yearly or weekly)",ai:"who promises to pay/share that amount, the other side or you yourself",conLai:"how and on what period the remaining capital after that one-time payment will be paid/shared"},
  zh:{amt:"明确的承诺还款/分红金额，不要一个模糊的范围",ky:"承诺还款/分红的周期（一次、每月、每季度、每年还是每周）",ai:"是谁承诺还/分这笔钱，对方还是你自己",conLai:"那笔一次性款项之后剩余的本金将如何、按什么周期还/分"}}[lang||"vi"]||{};
 if(hp.amount==null||hp.ambiguous)out.push(L.amt);
 if(!hp.period)out.push(L.ky);
 if(!hp.payerKnown)out.push(L.ai);
 if(hp.period==="once"&&gop!=null&&hp.amount!=null&&hp.amount<gop)out.push(L.conLai);
 return out;}

/*kinhHoanVon1418: Kinh Dich/Mai Hoa/Lien Hoa dung chung bo tinh hoan von moi dhHuaTra1314 (tuViHoanVon1314) ba tieng; thieu ky/ai tra/so mo ho/phan con lai mot lan thi chi hoi bo sung, cam quay cong thuc cu gia dinh moi thang*/
function dhHoanVon1418(story,gop,lang){
 var hp=dhHuaTra1314(story);if(!hp)return null;
 var KY={vi:{once:"một lần",month:"mỗi tháng",quarter:"mỗi quý",year:"mỗi năm",week:"mỗi tuần"},
  en:{once:"once",month:"a month",quarter:"every quarter",year:"a year",week:"a week"},
  zh:{once:"一次",month:"每月",quarter:"每季度",year:"每年",week:"每周"}}[lang||"vi"];
 var thieu=dhHuaThieu1314(hp,gop,lang||"vi");
 var hopLe=dhHuaHopLe1314(hp,gop);
 return {hp:hp,thieu:thieu,hopLe:hopLe,kyTxt:hp.period?KY[hp.period]:"",
  hoanVon:(hopLe&&hp.period!=="once"&&gop&&hp.monthlyEq)?gop/hp.monthlyEq:0,
  onceOk:!!(hopLe&&hp.period==="once")};}
function dhThieuQue1418Txt(thieu,lang){
 if(lang==="en")return "Before the teacher can settle this for you, please add these details: "+thieu.join("; ")+". The teacher does not guess the payment period or who pays, so no path is chosen and no payback is worked out from an assumed figure yet. Add the missing details to the box above, then ask the teacher to read again.";
 if(lang==="zh")return "老师要为你定下来之前，请先补上这些："+thieu.join("；")+"。老师不猜还款周期，也不猜是谁还，所以现在还不定方向，也不按猜的数字算回本。请把缺的补进上面的框里，再请老师重看。";
 return "Trước khi thầy chốt cho con, con bổ sung giúp thầy: "+thieu.join("; ")+". Thầy không đoán kỳ "+ "trả/chia, cũng không đoán ai là người trả/chia, nên thầy chưa chốt đường nào và chưa tính hoàn vốn theo số đoán. Con ghi thêm phần còn thiếu vào ô ở trên rồi nhờ thầy xem lại nhé.";}
function dhEsc1418(x){return String(x==null?"":x).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function dhGop1418(story,lang){
 var _ab0833=dhTienAB0833(story);if(_ab0833.coAB&&_ab0833.A.gop!=null)return _ab0833.A.gop;if(_ab0833.coAB&&_ab0833.B.gop!=null)return 0;/*tienAB0833*/
 var t=String(story||"").toLowerCase(),m;
 if(lang==="en"){m=t.match(/(?:contribute|invest|put in|pay in|chip in)[^0-9]{0,24}([0-9]+(?:[.,][0-9]+)*)\s*(billion|million)/);
  return m?dhSoTien1813(m[1],m[2]):0;}
 if(lang==="zh"){m=t.match(/(?:出资|投入|投资)[^0-9]{0,12}([0-9]+(?:[.,][0-9]+)*)\s*(亿|万)/);
  return m?dhSoTien1813(m[1],m[2]):0;}
 m=t.match(/(?:hùn vốn|hùn|góp vốn|góp|đóng|nộp|đầu tư|bỏ vào|đặt cọc|cọc|chi ra)[^0-9]{0,20}([0-9]+(?:[.,][0-9]+)*)\s*(tỷ|tỉ|triệu|đồng|vnđ|vnd)/);
 return m?dhSoTien1813(m[1],m[2]):0;}

/*kinhKyTien0758: moi khoan thu/chi/phi/hua/payer quy ve thang theo ky gan so nhat, hoan von va phan du dung so quy thang, 12 trieu/quy la 4/thang o moi doan*/
/*kinhDongTien0721: tach thuc nhan/hua/chi tung phuong an, kiem dong tien rong truoc loi khuyen, rong am khong khuyen gop dua tien hua tuong lai, phu dinh phi (khong co phi kho) khong tru phi do*/
function dhDongTien0721(story,lang){
 var t=" "+String(story||"").toLowerCase()+" ";
 var _ab0833=dhTienAB0833(story);/*noiTien0856 tach A/B, khong cong cheo*/
 function num(v){v=String(v);if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(v))v=v.replace(/\./g,"");return parseFloat(v.replace(",","."));}
 function bounds(i,seps){var a=0;seps.forEach(function(c){a=Math.max(a,t.lastIndexOf(c,i));});
  var b=t.length;seps.forEach(function(c){var j=t.indexOf(c,i);if(j>=0)b=Math.min(b,j);});
  return [a,b];}
 function clauseAt(i){var b=bounds(i,[".",";","\n","。","；"]);return t.slice(b[0],b[1]);}
 function segAt(i){var b=bounds(i,[",",";",".","，","。","；"]);return t.slice(b[0],i);}
 function kyGan0758(idx,amtIdx){
  var KY0758=[[1/3,/(mỗi quý|một quý|hằng quý|hàng quý|theo quý|\/\s*quý|every quarter|each quarter|per quarter|quarterly|a quarter|每季度|每季|按季度)/g],
   [1/12,/(mỗi năm|một năm|hằng năm|hàng năm|theo năm|\/\s*năm|every year|each year|per year|a year|annually|yearly|每年|按年)/g],
   [52/12,/(mỗi tuần|một tuần|hằng tuần|hàng tuần|theo tuần|\/\s*tuần|every week|each week|per week|a week|weekly|每周|每星期|按周)/g],
   [1,/(mỗi tháng|một tháng|hằng tháng|hàng tháng|theo tháng|\/\s*tháng|every month|each month|per month|a month|monthly|每月|每个月|按月)/g]];
  function pc(from){var k=t.lastIndexOf(",",from);while(k>0&&/[0-9]/.test(t.charAt(k-1))&&/[0-9]/.test(t.charAt(k+1)))k=t.lastIndexOf(",",k-1);return k;}
  function nc(from){var k=t.indexOf(",",from);while(k>0&&/[0-9]/.test(t.charAt(k-1))&&/[0-9]/.test(t.charAt(k+1)))k=t.indexOf(",",k+1);return k;}
  function segA(i){return Math.max(t.lastIndexOf(".",i-1),t.lastIndexOf(";",i-1),t.lastIndexOf("\n",i-1),t.lastIndexOf("。",i-1),t.lastIndexOf("；",i-1),pc(i-1),t.lastIndexOf("，",i-1))+1;}
  function segB(i){var e=[t.indexOf(".",i),t.indexOf(";",i),t.indexOf("\n",i),t.indexOf("。",i),t.indexOf("；",i),nc(i),t.indexOf("，",i)].filter(function(x){return x>=0});return e.length?Math.min.apply(null,e):t.length;}
  var a=segA(idx),b=segB(amtIdx);
  function pureKy(seg){var x=seg;KY0758.forEach(function(k){x=x.replace(new RegExp(k[1].source,"g")," ");});
   x=x.replace(/(tính|theo|là|thì|per|every|each|按)/g," ").replace(/[^a-zà-ỹ0-9\u4e00-\u9fff]/gi,"");
   return x.length===0&&KY0758.some(function(k){return new RegExp(k[1].source).test(seg);});}
  if(a>1&&(t.charAt(a-1)===","||t.charAt(a-1)==="，")){var pa=segA(a-1),ps=t.slice(pa,a-1);
   if(ps.trim().length<=24&&!/[0-9]/.test(ps)&&pureKy(ps))a=pa;}
  if(b<t.length-1&&(t.charAt(b)===","||t.charAt(b)==="，")){var nb=segB(b+1),ns=t.slice(b+1,nb);
   if(ns.trim().length<=24&&!/[0-9]/.test(ns)&&pureKy(ns))b=nb;}
  var win=t.slice(a,b),best=1,bd=1e9;
  KY0758.forEach(function(k){var re=new RegExp(k[1].source,"g"),m;
   while((m=re.exec(win))!==null){var d=Math.abs((a+m.index)-amtIdx);
    if(d<bd){bd=d;best=k[0];}}});
  return best;}
 function quyThang0758(amt,idx,amtIdx){return Math.round(amt*kyGan0758(idx,amtIdx)*100)/100;}

 var thu=0,chi=0,chiLoai="",items=[];
 function addItem(ten,amt,idx,total,amtIdx){
  var cl=clauseAt(idx),after=t.slice(idx,idx+90);
  var _segPhi0758=after.split(/[,;。；.，]/);if(/một lần|ban đầu|đầu vào|one[- ]time|upfront|一次性|首付/.test(_segPhi0758[0]))return;if(_segPhi0758[1]&&/^\s*(một lần|trả một lần|one[- ]time|一次性)\s*$/.test(_segPhi0758[1]))return;
  var f=kyGan0758(idx,amtIdx==null?idx:amtIdx);
  var scope=/hiện tại|hiện nay|đang phải trả|đang trả|dù không góp|kể cả đường b|không góp vẫn|currently|already pay|现在|目前/.test(cl)?"both":"A";
  amt=Math.round(amt*f*100)/100;
  if(!(amt>0))return;
  if(items.some(function(x){return x.ten===ten&&x.amt===amt&&x.scope===scope;}))return;
  items.push({ten:ten,amt:amt,scope:scope,total:!!total,cl:cl});
 }
 if(lang==="en"){
  var m1=t.match(/(?:income|salary)[^0-9.;,]{0,24}?([\d]+(?:[.,][\d]+)?)\s*(billion|million)/);
  if(m1&&!/promis|expected|hoped/.test(segAt(m1.index)))thu=quyThang0758(num(m1[1])*(m1[2]==="billion"?1000:1),m1.index,m1.index+m1[0].indexOf(m1[1]));
  var m2=t.match(/(?:fixed (?:costs?|expenses?)|rent)[^0-9.;,]{0,24}?([\d]+(?:[.,][\d]+)?)\s*(billion|million)/);
  if(m2){chi=quyThang0758(num(m2[1])*(m2[2]==="billion"?1000:1),m2.index,m2.index+m2[0].indexOf(m2[1]));chiLoai=/rent/.test(m2[0])?"rent":"fixed";}
  var re=/(extra fees?|additional (?:fees?|costs?)|total fees?|warehouse fee|storage fee|transport(?:ation)? fee|staff costs?|operating costs?|monthly fees?|loan repayment|interest payment|tuition)[^0-9.;,]{0,28}?([\d]+(?:[.,][\d]+)?)\s*(billion|million)/g,m;
  while((m=re.exec(t))!==null){
   var seg=segAt(m.index);
   if(/\b(no|not|without|never|free of)\b[^,;]*$/.test(seg))continue;
   if(/^\s*(?::|is)?\s*(none|no|free)\b/.test(t.slice(m.index+m[1].length,m.index+m[1].length+16)))continue;
   addItem(m[1],num(m[2])*(m[3]==="billion"?1000:1),m.index,/extra|additional|total/.test(m[1]),m.index+m[0].indexOf(m[2]));
  }
 }else if(lang==="zh"){
  var z1=t.match(/(?:收入|工资)[^0-9。；，]{0,16}?([\d]+(?:[.,][\d]+)?)\s*(亿|万)/);
  if(z1&&!/承诺|预计|希望/.test(segAt(z1.index)))thu=quyThang0758(num(z1[1])*(z1[2]==="亿"?100:1),z1.index,z1.index+z1[0].indexOf(z1[1]));
  var z2=t.match(/(?:固定支出|固定开支|房租)[^0-9。；，]{0,16}?([\d]+(?:[.,][\d]+)?)\s*(亿|万)/);
  if(z2){chi=quyThang0758(num(z2[1])*(z2[2]==="亿"?100:1),z2.index,z2.index+z2[0].indexOf(z2[1]));chiLoai=/房租/.test(z2[0])?"rent":"fixed";}
  var zre=/(额外费用|总费用|仓储费|仓库费|运输费|人工费|运营费用|每月费用|还款|利息|学费)[^0-9。；，]{0,16}?([\d]+(?:[.,][\d]+)?)\s*(亿|万)/g,zm;
  while((zm=zre.exec(t))!==null){
   if(/没有|无|不用|免/.test(segAt(zm.index)))continue;
   addItem(zm[1],num(zm[2])*(zm[3]==="亿"?100:1),zm.index,/额外|总/.test(zm[1]),zm.index+zm[0].indexOf(zm[2]));
  }
 }else{
  var v1,tries=/(?:lương|thu nhập|tiền lương|kiếm được|làm ra|thu về)[^0-9.;,]{0,24}?([\d]+(?:[.,][\d]+)?)\s*(tỷ|triệu)/g;
  while((v1=tries.exec(t))!==null){
   if(/hứa|hẹn|dự kiến|kỳ vọng|mong/.test(segAt(v1.index)))continue;
   thu=quyThang0758(num(v1[1])*(v1[2]==="tỷ"?1000:1),v1.index,v1.index+v1[0].indexOf(v1[1]));break;
  }
  var v2=t.match(/(?:chi cố định|chi tiêu cố định|chi hàng tháng|chi mỗi tháng)[^0-9.;,]{0,24}?([\d]+(?:[.,][\d]+)?)\s*(tỷ|triệu)/)
        ||t.match(/(?:tiền thuê nhà|thuê nhà|tiền thuê|tiền nhà)[^0-9.;,]{0,24}?([\d]+(?:[.,][\d]+)?)\s*(tỷ|triệu)/);
  if(v2){chi=quyThang0758(num(v2[1])*(v2[2]==="tỷ"?1000:1),v2.index,v2.index+v2[0].indexOf(v2[1]));chiLoai=/thuê|tiền nhà/.test(v2[0])?"rent":"fixed";}
  var vre=/(phí thêm|chi thêm|khoản chi thêm|chi phí thêm|tổng phí|phí phát sinh|chi phát sinh|phí kho lạnh|phí kho|phí thuê kho|phí vận chuyển|phí nhân công|phí mặt bằng|phí điện nước|phí quản lý|phí kiểm nghiệm|phí bảo hiểm|phí gửi hàng|phí giao hàng|chi phí vận hành|chi phí hàng tháng|trả góp|tiền lãi|lãi vay|học phí|trả thêm|tốn thêm|phát sinh thêm|tiền kho|tiền vận chuyển|tiền nhân công|phí [a-zà-ỹ]+(?: [a-zà-ỹ]+)?)[^0-9.;,]{0,28}?([\d]+(?:[.,][\d]+)?)\s*(tỷ|triệu)/g,vm;
  while((vm=vre.exec(t))!==null){
   var vseg=segAt(vm.index);
   if(/(không có|không phải trả|không tốn|không mất|không phát sinh|không cần trả|chưa có|chẳng có|miễn)\s+(?:phải\s+)?(?:trả\s+)?$/.test(vseg.trim()+" ")||/(không có|không phải trả|không tốn|không mất|không phát sinh|không cần trả|chưa có|chẳng có|miễn)[^,;]{0,24}$/.test(vseg))continue;
   if(/^\s*(?::|là|thì)?\s*(không có|không phát sinh|miễn|0)\b/.test(t.slice(vm.index+vm[1].length,vm.index+vm[1].length+20)))continue;
   addItem(vm[1],num(vm[2])*(vm[3]==="tỷ"?1000:1),vm.index,/thêm|tổng|phát sinh/.test(vm[1]),vm.index+vm[0].indexOf(vm[2]));
  }
  var rre=/([\d]+(?:[.,][\d]+)?)\s*(tỷ|triệu)\s*(phí thêm|chi thêm|tiền phí|phí kho|phí vận chuyển)(?:\s|\/|$)/g,rm;
  while((rm=rre.exec(t))!==null){
   if(/(không có|không phải trả|miễn|chẳng có)[^,;]{0,24}$/.test(segAt(rm.index)))continue;
   addItem(rm[3],num(rm[1])*(rm[2]==="tỷ"?1000:1),rm.index,/thêm/.test(rm[3]),rm.index);
  }
 }
 if(lang==="zh"){var zre2=/(每季度|每季|按季度|每年|按年|每周|每星期|每月|每个月|按月)\s*([\d]+(?:[.,][\d]+)?)\s*(亿|万)\s*(额外费用|总费用|仓储费|仓库费|运输费|人工费|运营费用|每月费用|还款|利息|学费)/g,zm2;while((zm2=zre2.exec(t))!==null){if(/没有|无|不用|免/.test(segAt(zm2.index)))continue;addItem(zm2[4],num(zm2[2])*(zm2[3]==="亿"?100:1),zm2.index,/额外|总/.test(zm2[4]),zm2.index+zm2[0].indexOf(zm2[2]));}}if(lang==="vi"||!lang){var vre2=/(?:cộng thêm|kèm thêm|cộng với)\s+(?:tiền\s+|khoản\s+)?(bảo hiểm|vận chuyển|nhân công|mặt bằng|điện nước|quản lý|kiểm nghiệm|gửi hàng|giao hàng|kho lạnh|kho)\s+([\d]+(?:[.,][\d]+)?)\s*(tỷ|triệu)/g,vm2;while((vm2=vre2.exec(t))!==null){addItem(vm2[1],num(vm2[2])*(vm2[3]==="tỷ"?1000:1),vm2.index,false,vm2.index+vm2[0].indexOf(vm2[2]));}} if(_ab0833.coAB){/*noiTien0856 loc theo phia + luong/phi chung sau dau cham khong phai cua B + zh x100*/
  var _sc0856=lang==="zh"?100:1;
  var _bRieng0856=function(re){var _sb=_ab0833.segB||"";var _mi=_sb.search(re);if(_mi<0)return false;var _pre=_sb.slice(0,_mi);if(/;\s*$/.test(_pre))return true;var _last=_pre.slice(Math.max(_pre.lastIndexOf(";"),0));return _last.indexOf(".")<0&&_last.indexOf("。")<0;};
  var _luongBRieng0856=_ab0833.B.luongRaw!=null&&_bRieng0856(/lương|thu nhập|salary|income|工资|收入/i);
  var _diLaiBRieng0856=_ab0833.B.diLaiRaw!=null&&_bRieng0856(/đi lại|di chuyển|transport|travel|commut|交通费|通勤费/i);
  if(_ab0833.A.luongThang!=null)thu=Math.round(_ab0833.A.luongThang*_sc0856*100)/100;
  else if(_ab0833.A.luongRaw!=null&&_ab0833.A.thieuKyLuong)thu=0;
  else if(_ab0833.A.luongRaw==null&&_luongBRieng0856)thu=0;
  else if(_ab0833.A.luongRaw==null&&_ab0833.B.luongThang!=null)thu=Math.round(_ab0833.B.luongThang*_sc0856*100)/100;/*luong chung*/
  items=items.filter(function(x){return !/đi lại|di chuyển|transport|travel|commut/.test(x.ten);});
  var _phiDiLai0856=_ab0833.A.diLaiThang!=null?_ab0833.A.diLaiThang:(!_diLaiBRieng0856?_ab0833.B.diLaiThang:null);
  if(_phiDiLai0856!=null)
   items.push({ten:"chi phí đi lại",amt:Math.round(_phiDiLai0856*_sc0856*100)/100,scope:"A",total:false,cl:"",idx:0,loai:"phi"});}
 var totals=items.filter(function(x){return x.total;});
 var used=totals.length?items.filter(function(x){return x.total||/ngoài ra|cộng thêm|thêm nữa|in addition|另外|此外/.test(x.cl);}):items;
 var phiA=0,phiB=0;
 used.forEach(function(x){phiA+=x.amt;if(x.scope==="both")phiB+=x.amt;});
 phiA=Math.round(phiA*100)/100;phiB=Math.round(phiB*100)/100;
 var coSo=!!(thu&&(chi||phiA||phiB));
 var netA=coSo?Math.round((thu-chi-phiA)*100)/100:null;
 var netB=coSo?Math.round((thu-chi-phiB)*100)/100:null;
 return {thu:thu,chi:chi,chiLoai:chiLoai,phiA:phiA,phiB:phiB,items:used,coSo:coSo,netA:netA,netB:netB,
  amA:!!(coSo&&(netA<0||(netA===0&&phiA>0)))};
}
function dhDongTienTxt0721(dt,lang,huaThang){/*traGopTinhDoi1018 tach tra gop khoi phi them*/var _tg1018=dt&&dt.traGopThang?dt.traGopThang:0,_pt1018=Math.max(0,Math.round(((dt?dt.phiA:0)-_tg1018)*100)/100);function _phi1018(en,zh,vi){return _tg1018>0?(lang==="en"?en[0]+f(_tg1018)+en[1]+(_pt1018>0?en[2]+f(_pt1018)+en[3]:""):lang==="zh"?zh[0]+f(_tg1018)+zh[1]+(_pt1018>0?zh[2]+f(_pt1018)+zh[3]:""):vi[0]+f(_tg1018)+vi[1]+(_pt1018>0?vi[2]+f(_pt1018)+vi[3]:"")):null;}
 if(!dt||!dt.coSo)return "";
 function f(x){return String(Math.round(x*10)/10).replace(".",lang==="vi"?",":".");}
 function net(x){return x<0?(lang==="en"?"minus "+f(-x):lang==="zh"?"负"+f(-x):"âm "+f(-x)):f(x);}
 if(lang==="en")return "Monthly cash flow, kept separate: money actually received is "+f(dt.thu)+" million"
  +(huaThang?"; the promised "+f(huaThang)+" million a month is not in your hands yet, so the teacher does not add it to money received":"")
  +"; path A costs are fixed costs "+f(dt.chi)+(_phi1018([" million plus installment payments of "," million a month"," and extra fees "," million"],[],[])||" million plus extra fees "+f(dt.phiA)+" million")+", so path A nets "+net(dt.netA)+" million a month; path B "
  +(dt.phiB?"still carries "+f(dt.phiB)+" million of those fees and nets "+net(dt.netB)+" million a month":"does not incur the extra fees of this venture and nets "+net(dt.netB)+" million a month")
  +" before other costs you have not mentioned"+(dt.amA?"; the net is already negative before any promised money, so the teacher does not advise putting money in on the strength of a future promise":"")+".";
 if(lang==="zh")return "每月现金流分开算：实际收到的钱是"+f(dt.thu)+"万"
  +(huaThang?"；承诺的每月"+f(huaThang)+"万还没到你手里，老师不把它算进实际收到的钱":"")
  +"；A路支出是固定支出"+f(dt.chi)+(_phi1018([],["万加分期付款每月","万","，额外费用","万"],[])||"万加额外费用"+f(dt.phiA)+"万")+"，A路每月净额是"+net(dt.netA)+"万；B路"
  +(dt.phiB?"仍要承担其中"+f(dt.phiB)+"万费用，每月净额是"+net(dt.netB)+"万":"不产生这件事的额外费用，每月净额是"+net(dt.netB)+"万")
  +"（还没算你没提到的其他支出）"+(dt.amA?"；在算承诺的钱之前净额已经是负的，所以老师不建议靠未来的承诺出资":"")+"。";
 return "Tách dòng tiền mỗi tháng cho rõ: tiền thực nhận là "+f(dt.thu)+" triệu"
  +(huaThang?"; tiền hứa "+f(huaThang)+" triệu mỗi tháng chưa về tay con nên thầy không cộng vào tiền thực nhận":"")
  +"; chi đường A gồm chi cố định "+f(dt.chi)+(_phi1018([],[],[" triệu và trả góp "," triệu mỗi tháng"," và phí thêm "," triệu"])||" triệu và phí thêm "+f(dt.phiA)+" triệu")+", ròng đường A là "+net(dt.netA)+" triệu mỗi tháng; đường B "
  +(dt.phiB?"vẫn chịu phí "+f(dt.phiB)+" triệu trong số ấy nên ròng là "+net(dt.netB)+" triệu mỗi tháng":"không phát sinh phí thêm của việc này, ròng là "+net(dt.netB)+" triệu mỗi tháng")
  +" trước các chi khác con chưa kể"+(dt.amA?"; ròng đã âm ngay cả trước khi tính tiền hứa, nên thầy không khuyên góp dựa vào tiền hứa tương lai":"")+".";
}

function dhQueTien1418(story,html,lang,daCoThe){
 /* duong may chu generic (en/cn + vi khi the tat dinh khong dung): co khoan hua tra/chia thi bo tinh moi thay than may chu, thieu thi chi hoi bo sung; da co the tat dinh thi bo than may chu de khong con cong thuc cu song song */
 var hp=dhHuaTra1314(story);if(!hp)return html;
 if(daCoThe)return "";
 var gop=dhGop1418(story,lang);var _dt0910=((typeof dhDongTienChung0910==="function")?dhDongTienChung0910:window.dhDongTienChung0910)(story,lang);if(_dt0910.coAB&&(_dt0910.gopA!=null||_dt0910.gopB!=null)){gop=_dt0910.gopA||0;if(typeof conLai!=="undefined"&&typeof danh!=="undefined")conLai=danh-gop;if(typeof tyLe!=="undefined"&&typeof danh!=="undefined")tyLe=danh?gop/danh*100:0;}/*noiTien0856*/else if((_dt0910.gopItems.length>1||_dt0910.traGopThang>0)&&_dt0910.gopTong>0)gop=_dt0910.gopTong;/*traGopTinhDoi1018*/var hv=dhHoanVon1418(story,gop||null,lang);/*tuViDongTienChung0910 gop cong don generic*/
 function fmt(x){return String(Math.round(x*10)/10).replace(".",lang==="vi"?",":".");}
 function tien(x){return lang==="zh"?fmt(x*100)+"万":lang==="en"?fmt(x)+" million":fmt(x)+" triệu";}
 var paras;
 if(hv.thieu.length){paras=[dhThieuQue1418Txt(hv.thieu,lang)];}
 else if(lang==="en"){paras=["The teacher works it out from the figures you gave: the promised "+tien(hp.amount)+" "+hv.kyTxt+(hv.onceOk?", received in full in that one payment, covers the amount you put in":gop?", against the "+tien(gop)+" you put in, takes about "+fmt(hv.hoanVon)+" months to pay back":"")+", and that promised money is not in your hands yet, so it does not count as money you already have. The teacher reads as fully as your details allow, never with complete certainty; please keep the promise in writing with its amount, its period and the way out if the work does not go on."];}
 else if(lang==="zh"){paras=["老师按你说的数字算：承诺的"+tien(hp.amount)+"（"+hv.kyTxt+"）"+(hv.onceOk?"，一次收足就够覆盖你投入的金额":gop?"，相对你投入的"+tien(gop)+"，大约要"+fmt(hv.hoanVon)+"个月才回本":"")+"，而这笔承诺的钱还没到你手里，不能算作已经有的钱。老师按你说的尽量看满，但从不说百分之百确定；请把承诺写下来，写清金额、周期和做不下去时的退出办法。"];}
 else{paras=["Thầy tính ngay số con kể: số hứa "+hp.verb+" "+tien(hp.amount)+" "+hv.kyTxt+(hv.onceOk?", nhận đủ một lần ấy là hoàn vốn khoản con bỏ ra":gop?", so với khoản "+tien(gop)+" con bỏ ra, phải khoảng "+fmt(hv.hoanVon)+" tháng mới hoàn vốn":"")+", và tiền hứa ấy chưa về tay con, chưa tính là tiền đã có. Thầy luận tối đa theo điều con kể, không chắc 100%; con giữ điều đã hứa trên giấy rõ số tiền, kỳ "+hp.verb+" và đường rút lui khi việc không đi tiếp."];}
 if(hp.period&&hp.period!=="month"&&hp.period!=="once"&&hp.monthlyEq&&!hv.thieu.length){if(lang==="en")paras[0]+=" That is "+fmt(hp.monthlyEq)+" million a month in monthly terms.";else if(lang==="zh")paras[0]+="折合每月"+fmt(hp.monthlyEq*100)+"万。";else paras[0]+=" Quy ra mỗi tháng là "+fmt(hp.monthlyEq)+" triệu.";}var _dt0721=dhDongTien0721(story,lang);if((_dt0721.coSo&&(_dt0721.phiA>0||_dt0721.amA)||_dt0910.traGopThang>0)&&!hv.thieu.length)paras.push(dhDongTienTxt0721(_dt0910.traGopThang>0?_dt0910:_dt0721,lang,/*traGopTinhDoi1018 mot du lieu*/hp.monthlyEq?(lang==="zh"?hp.monthlyEq*100:hp.monthlyEq):0));/*kinhDongTien0721*/
 if(_dt0910.traGopTxt&&!hv.thieu.length)paras.push(_dt0910.traGopTxt);/*traGopTinhDoi1018*/if(_dt0910.gopTxt&&!hv.thieu.length)paras.push(_dt0910.gopTxt);if(_dt0910.huaThang>0&&_dt0910.R<=0&&_dt0910.phiA>0&&!hv.thieu.length)paras.push(lang==="en"?"After the extra fees, the promised monthly amount is not positive, so that promise cannot pay the money back; the teacher does not advise putting money in on the strength of a future promise.":lang==="zh"?"扣掉额外费用后，承诺的每月金额不是正数，这笔承诺还不了本；老师不建议靠未来的承诺出资。":"Số hứa quy ra mỗi tháng trừ phí thêm không còn dương, dòng hứa này không hoàn được vốn góp; thầy không khuyên góp dựa vào tiền hứa tương lai.");/*tuViDongTienChung0910 generic R*/
 var ai=lang==="en"?"Drafted with support from artificial intelligence.":lang==="zh"?"本文由人工智能辅助起草。":"Nền tảng trí tuệ nhân tạo hỗ trợ soạn thảo.";
 return '<section style="margin:16px 0;padding:16px 18px;background:#FFFBF3;border:2px solid #A33E22;border-radius:14px">'
  +paras.concat([ai]).map(function(x){return "<p>"+dhEsc1418(x)+"</p>";}).join("")+"</section>";}

function renderA(text){
 text=String(text||"").replace(/\/\*[\s\S]*?\*\//g,"")/*markerLo0844*/.replace(/<!--[\s\S]*?-->/g,"");
 var paras=text.split(/\n+/).map(function(x){return x.trim().replace(/\*\*/g,"").replace(/([?!])\.(?=\s+[A-Z\u00c0-\u1ef8])/g,"$1\u201d").replace(/([?!])\.(?=[\u201d"\s]|$)/g,"$1").replace(/(^|[.!?]\s+)([a-z\u00e0-\u1ef9])/g,function(m,a,b){return a+b.toUpperCase();});})/*kiemKhach0003: chuan dau cau + viet hoa dau cau*/.filter(function(x){return x&&!/Thầy trả lời ngay bằng lời thường|Thầy mở đầu phần luận|Thầy luôn ở đây để đồng hành và giúp con giữ kín/.test(x);});/*kiemKhach1651: go markdown + loc echo chi dan*/
 function isHead(x){return x.length<=48&&!/[.!?…:;]$/.test(x)&&!/^Thầy khuyên con/.test(x);}
 var intro=[],secs=[],cur=null;
 paras.forEach(function(x){
  if(isHead(x)){cur={title:x,body:[]};secs.push(cur);}
  else if(cur)cur.body.push(x);else intro.push(x);
 });
 if(!secs.length)return paras.map(function(x){return "<p>"+esc(x)+"</p>";}).join("");
 var hoi=null,dAn=null;
 secs=secs.filter(function(x){if(/^Thầy hỏi con/.test(x.title)){hoi=x;return false;}return true;});
 if(hoi)secs.push(hoi);
 var sum=intro.length?intro:[secs[0].body[0]||""];
 var html='<div class="banBSum"><p><b>老师为你总结</b></p>'+sum.map(function(x){return "<p>"+esc(x)+"</p>";}).join("")+"</div>"
  +'<div class="banBProg"><i id="banBProgBar"></i></div>'
  +'<div class="banBChips">'+secs.map(function(x,i){return '<button type="button" data-banbsec="'+i+'">'+esc(x.title)+"</button>";}).join("")+"</div>"
  +secs.map(function(x,i){
    var cls=/thuận|nên làm|việc nhỏ|hôm nay/i.test(x.title)?" thuan":(/tránh|lưu ý|chậm/i.test(x.title)?" luuy":"");
    return '<details class="banBSec'+cls+'" id="banBSec'+i+'"'+(i<2?" open":"")+'><summary>'+esc(x.title)+"</summary>"
     +x.body.map(function(y){return "<p>"+esc(y)+"</p>";}).join("")+"</details>";
   }).join("");
 return html;
}
function bindA(){
 Array.prototype.forEach.call(box.querySelectorAll("[data-banbsec]"),function(b){
  b.addEventListener("click",function(){
   var el=document.getElementById("banBSec"+b.getAttribute("data-banbsec"));
   if(el){el.open=true;el.scrollIntoView({behavior:"smooth",block:"start"});}
  });
 });
 var bar=document.getElementById("banBProgBar");
 if(bar)document.onscroll=function(){
  var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
  if(max>0)bar.style.width=Math.min(100,Math.round(h.scrollTop/max*100))+"%";
 };
}
function soDiem1549(v){return (typeof v==="number"&&isFinite(v)&&v>=0)?v:null;}/*kiemKhach1549: so diem sai kieu khong in len hop xac nhan*/
function balanceKnown(){try{if(!localStorage.getItem("dhtl_session"))return null;/*kinhDichTarot1915: phien het thi khong hien so du cu luu tren may*/var a=JSON.parse(localStorage.getItem("dhtl_account")||"null");return a?soDiem1549(a.points):null;}catch(e){return null;}}
function saveBalance(n){n=soDiem1549(n);if(n===null)return;try{/*kiemKhach1549*/var a=JSON.parse(localStorage.getItem("dhtl_account")||"null")||{};a.points=n;localStorage.setItem("dhtl_account",JSON.stringify(a));
 var b=document.getElementById("authBtn");if(b&&a.email)b.textContent="你的账户 · "+a.email+" · "+n+" 点";}catch(e){}}
/*riengTuHoSo2214: lua chon khong gui ho so giu suot phien/ket qua, tai lai van ton trong; chi gui khi khach chu dong bo dau*/
function curSig2252(){try{var q=document.getElementById("qText"),a=document.getElementById("qNum1"),b=document.getElementById("qNum2");return [(q?q.value:""),(a?a.value:""),(b?b.value:""),(typeof castVals!=="undefined"&&castVals?castVals.join("-"):"")].join("|");}catch(e){return "";}}
function birthChoice2214(){/*riengTuMaiHoa2252: cau moi tro ve Khong gui, chi giu quyen khi thu lai/hoi tiep cung mot viec*/var els=["noBirth","fuNoBirth"].map(function(id){return document.getElementById(id);}).filter(Boolean);if(!els.length)return true;if(els.some(function(el){return el.checked;}))return true;return consentSig2252===null||consentSig2252!==curSig2252();}
function birthForSend2214(){if(birthChoice2214())return null;try{return JSON.parse(localStorage.getItem("dhtl_birth")||"null");}catch(e){return null;}}
function setBirthChoice2214(noSend){/*riengTuMaiHoa2252: dong y chi cho dung cau dang hoi, cau moi reset*/consentSig2252=noSend?null:curSig2252();["noBirth","fuNoBirth"].forEach(function(id){var el=document.getElementById(id);if(el)el.checked=noSend;});}
(function(){function init2214(){var nb=document.getElementById("noBirth");if(!nb||nb.dataset.riengTu2214)return;nb.dataset.riengTu2214="1";nb.checked=true;/*riengTuHaiTab2237: mac dinh khong dinh moi luot xem moi*/nb.addEventListener("change",function(){setBirthChoice2214(nb.checked);});["qText","qNum1","qNum2"].forEach(function(id){var el=document.getElementById(id);if(el)el.addEventListener("input",function(){if(consentSig2252!==null&&consentSig2252!==curSig2252())setBirthChoice2214(true);});});}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init2214);else init2214();})();
function followupHtml(note){
 var bal=balanceKnown();
 var sugg=["这件事什么时候该进、什么时候该慢？","这件事里我最该留意谁？","这周我该先做什么？"];
 var tk0=null;try{tk0=localStorage.getItem("dhtl_session");}catch(e){}
 var loginHtml=tk0?"":'<div class="banBLogin"><p><b style="font-size:20px">登录追问</b></p><p>登录或新注册，老师赠30点。追问每轮10点 = 10.000越南盾。</p><a href="/cn/tai-khoan">登录</a><a class="alt" href="/cn/tai-khoan?dang=ky">新注册 · 赠30点</a></div>';
 return '<div id="fuBox" style="border-top:1px solid #ddd2bf;margin-top:18px;padding-top:16px">'
  +'<h3 style="margin:0 0 8px">你想追问老师什么？</h3>'+loginHtml
  +'<p class="note" style="margin:0 0 10px">每轮追问扣 <b>10点 = 10.000越南盾</b>。新用户赠30点，可问3轮。'
  +(bal!==null?' 你还剩 <b>'+bal+'点</b>。':(tk0?'':' 登录后查看点数余额。'))+'</p>'
  +(note?'<p class="note" style="margin:0 0 10px">'+note+'</p>':"")
  +'<div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">'
  +sugg.map(function(q){return '<button type="button" class="fuSugg" data-q="'+esc(q)+'" style="text-align:left;color:#2b2118;line-height:1.5;background:#fffdf6;/*kiemkhach1748*/border:1px solid #cbbd8f;border-radius:10px;padding:12px 14px;font:inherit;font-size:17px;min-height:54px;cursor:pointer">'+esc(q)+' · 10点 = 10.000越南盾</button>';}).join("")
  +'</div>'
  +'<label for="fuText" style="margin-top:0">或自己问最纠结的事</label>'
  +'<textarea id="fuText" maxlength="1200" placeholder="例如：如果我再等一个月会怎样？" style="min-height:72px" autocomplete="off" data-kk0143="1" enterkeyhint="enter" data-kk0343="1"></textarea>'
  +'<div id="fuMsg" aria-live="polite"></div>'
  +'<label style="display:flex;gap:10px;align-items:center;min-height:48px;margin:10px 0"><input type="checkbox" id="fuNoBirth" '+(birthChoice2214()?"checked ":"")+'style="width:32px;height:32px;flex:0 0 auto">不附带发送出生资料</label>'
  +'<button class="btn" type="button" id="fuBtn" style="min-height:60px;font-size:19px">追问老师 · 10点 = 10.000越南盾</button></div>';
}
function bindFollowup(){
 var btn=document.getElementById("fuBtn");if(!btn)return;var _fnb=document.getElementById("fuNoBirth");if(_fnb){_fnb.checked=birthChoice2214();_fnb.addEventListener("change",function(){setBirthChoice2214(_fnb.checked);if(document.getElementById("fuGo")){fuConfirmQ=null;fuSay("你刚更改了出生资料的发送选择，旧的确认已取消，尚未扣点。请再点追问老师重新确认。");}});}/*riengTuHoSo2214*/
 btn.addEventListener("click",function(){var t=document.getElementById("fuText");sendFu(t?t.value.trim():"");});
 var _ft=document.getElementById("fuText");
 function fuEdited1140(){var t=document.getElementById("fuText");if(crisis(t?t.value:"")){/*kiemKhach2258*/fuCrisis1549(true);var _m=document.getElementById("fuMsg");if(_m&&_m.dataset.crisis2258!=="1"){_m.dataset.crisis2258="1";fuSay('<p role="alert" style="background:#3a1710;color:#f5efe4;border:1px solid #b3543f;border-radius:12px;padding:14px 16px;line-height:1.55"><strong>老师在这里陪你。</strong> 请马上拨打 <a href="tel:115" style="display:inline-flex;align-items:center;justify-content:center;min-height:56px;background:#f5efe4;color:#7c2415;font-weight:800;border-radius:999px;padding:12px 22px;margin:10px 8px 0 0;text-decoration:none">115</a> ，或打电话请一位亲人此刻来到你身边。此刻不要一个人待着。</p>');}return;}var _m2=document.getElementById("fuMsg");if(_m2&&_m2.dataset.crisis2258==="1"){delete _m2.dataset.crisis2258;_m2.innerHTML="";}fuCrisis1549(false);/*kiemKhach1549*/
  if(t){t.style.removeProperty("border");t.removeAttribute("aria-invalid");}
  if(fuConfirmQ!==null&&t&&t.value.trim()!==fuConfirmQ){fuConfirmQ=null;
   fuSay("你刚改了问题，老师已取消旧确认框。点追问老师确认新问题，还没扣点。");}
  else{var m=document.getElementById("fuMsg");if(m&&m.querySelector("[data-fu-err]"))m.innerHTML="";}}
 if(_ft)_ft.addEventListener("input",fuEdited1140);/*kiemKhach1140*/
 Array.prototype.forEach.call(document.querySelectorAll(".fuSugg"),function(b){
  b.addEventListener("click",function(){var q=b.getAttribute("data-q");var t=document.getElementById("fuText");if(t){t.value=q;fuEdited1140();t.focus();t.scrollIntoView({behavior:"smooth",block:"center"});}/*kiemKhach1557 chip ghi vao nhap, khong gui ngay*/});});
}
function fuSay(html){var m=document.getElementById("fuMsg");if(m){m.innerHTML=html;if(html)m.scrollIntoView({behavior:"smooth",block:"center"});}}
function fuCrisis1549(on){/*kiemKhach1549: hop 115 an luan cu, sua het khung hoang thi hien lai*/Array.prototype.forEach.call(box.children,function(el){if(el.id==="fuBox")return;if(on){if(el.dataset.crisis1549===undefined)el.dataset.crisis1549=el.style.display||"";el.style.display="none";}else if(el.dataset.crisis1549!==undefined){el.style.display=el.dataset.crisis1549;delete el.dataset.crisis1549;}});}

function fuTk2018qq(){try{return localStorage.getItem("dhtl_session");}catch(e){return null;}}/*kiemKhach2018q*/
window.addEventListener("storage",function(e){if(e.key!=="dhtl_session")return;/*kiemKhach2018q: doi/dang xuat o tab khac thi bo xac nhan + ma luot cua tai khoan truoc*/
 if(fuConfirmQ!==null&&fuTk2018qq()!==fuConfirmTk2018q){fuConfirmQ=null;fuConfirmTk2018q=null;fuSay("设备上的账户刚换，老师已取消旧确认轮，还没扣点。点追问老师确认当前登录账户，问题还完整在这里。");}
 if(pendingRef&&fuTk2018qq()!==pendingTk2018q){pendingRef=null;pendingTk2018q=null;}});
function basisMissingMsg2252(){var l=(document.documentElement.lang||"vi").slice(0,2);if(l==="en")return "This saved reading is missing its original time, time zone or reading code, so I cannot continue it honestly. Please start a new reading above; this follow-up has not been sent and no points were taken.";if(l==="zh")return "这份保存的卦缺少原来的时间、时区或卦码，无法如实继续追问。请在上方重新起卦；本次追问尚未发送，也未扣点。";return "Quẻ đã giữ này thiếu giờ gốc, múi giờ gốc hoặc mã quẻ gốc nên thầy không hỏi tiếp cho đúng căn cứ được. Con lập quẻ mới ở trên giúp thầy nhé; lượt hỏi tiếp này chưa gửi và chưa trừ điểm đâu.";}
async function sendFu(q){/*khoaGui0922: khoa tai ham hoi tiep/tru diem, giu loi khach*/if(window.__dhTaiNheChanGui&&window.__dhTaiNheChanGui()){try{var _t0922=document.getElementById("fuText");if(_t0922&&q&&!_t0922.value)_t0922.value=q;}catch(e){}return false;}if(origBasisMissing2252){fuSay(basisMissingMsg2252());return;}/*riengTuMaiHoa2252*/
 if(fuBusy||fuChecking1549)return;/*kiemKhach1549: dang xem so du thi khong mo luot xac nhan chong*/
 if(q.split(/\s+/).filter(Boolean).length<4&&!crisis(q)){var t=document.getElementById("fuText");
  fuSay('<p data-fu-err="1" style="color:#A33E22!important;font-weight:700;line-height:1.6">'+(q?"请再多写一点：什么最让你纠结。写满一短句老师就能答对你的事。":"请写下想追问的事。")+"</p>");
  if(t){t.style.setProperty("border","3px solid #A33E22","important");t.setAttribute("aria-invalid","true");t.focus({preventScroll:true});t.scrollIntoView({behavior:"smooth",block:"center"});}return;}/*kiemKhach1140*/
 if(crisis(q)){fuCrisis1549(true);fuSay("老师在这里陪你。请马上拨打115，或打电话请一位亲人此刻来到你身边。");return;}/*kiemKhach1549*/
 var _ngayChanFu1114=dhNgayChan1114(q,"zh");/*kinhDichNgay1114*/if(_ngayChanFu1114){fuSay('<p data-fu-err="1" style="color:#A33E22!important;font-weight:700;line-height:1.6">'+esc(_ngayChanFu1114)+"</p>");return;}
 var tk=null;try{tk=localStorage.getItem("dhtl_session");}catch(e){}
 var tEl=document.getElementById("fuText");if(tEl&&tEl.value.trim()!==q)tEl.value=q;
 if(!tk){try{if(localStorage.getItem("dhtl_guest_nosave")==="1"){localStorage.removeItem("dhtl_fu_pending");}else localStorage.setItem("dhtl_fu_pending"/*riengTu0925*/,JSON.stringify({q:q,page:location.pathname.split("/").pop(),kind:"fu",lang:(location.pathname.indexOf("/en/")===0?"en":location.pathname.indexOf("/cn/")===0?"zh":"vi"),ctx:"fu-page:"+location.pathname,ts:Date.now()/*riengTu1141*/}));}catch(e){}/*kiemKhach1557 mot hop dang nhap duy nhat*/
   var _lb=document.querySelector("#fuBox .banBLogin");if(_lb){fuSay(localStorage.getItem("dhtl_guest_nosave")==="1"?"你已开启不保存，所以老师没有保留这个问题。请在上面的框里登录，再重新写下问题。":"你的问题老师已保留。请在上面的框里登录。");/*riengTu1141*/_lb.scrollIntoView({behavior:"smooth",block:"center"});_lb.style.outline="3px solid #A33E22";setTimeout(function(){_lb.style.outline="";},2500);return;}
   fuSay('<div class="banBLogin"><p><b style="font-size:20px">登录追问</b></p><p>登录或新注册，老师赠30点追问。'+(function(){try{return localStorage.getItem("dhtl_guest_nosave")==="1"?"你已开启不保存，所以老师没有保留这个问题，登录后请重新写下。":"你的问题老师已原样保留。";}catch(e){return "你的问题老师已原样保留。";}})()+'</p><a href="/cn/tai-khoan">登录</a><a class="alt" href="/cn/tai-khoan?dang=ky">新注册 · 赠30点</a></div>');return;}
 fuChecking1549=true;/*kiemKhach1549*/
 fuSay("老师正在看你的点数…");
 var bal=null;
 try{
  var r=await fetch("https://api.lll.vn/me",{signal:(function(){var c=new AbortController();setTimeout(function(){c.abort();},10000);return c.signal;})()/*kiemKhach1338-me*/,headers:{"Authorization":"Bearer "+tk}});
  var d=await r.json().catch(function(){return null;});
  bal=(d&&d.ok&&d.user)?soDiem1549(d.user.points):null;
 }catch(e){}
 fuChecking1549=false;/*kiemKhach1549: chi so du that tu /me, hong thi bao chua xem duoc*/
 if(fuTk2018qq()!==tk){fuConfirmQ=null;fuConfirmTk2018q=null;fuSay("设备上的账户刚换，老师已取消旧确认轮，还没扣点。点追问老师确认当前登录账户，问题还完整在这里。");return;}/*kiemKhach2018q: so du tai khoan truoc khong ghi de tai khoan moi*/
 var _tNow=document.getElementById("fuText");
 if(_tNow&&_tNow.value.trim()!==q){fuConfirmQ=null;fuSay("你刚改了问题，老师已取消旧确认轮。点追问老师确认新问题，还没扣点。");return;}/*kiemKhach1549: sua nhap luc xem so du*/
 if(bal===null){fuSay("老师还没能看到你的点数，所以还没发送问题，也没扣点。请重试，问题还完整在这里。");return;}
 saveBalance(bal);
 if(bal<10){fuSay("你还剩 "+bal+" 点，不够这一轮的10点。在<a href=\"diem\">点数页</a>领取免费点数再接着问老师，你的问题还在这里。");return;}
 fuSay('<div class="banBConfirm"><p><b>'+esc(q)+'</b></p><p>这一轮扣10点 = 10.000越南盾。你还有 '+bal+' 点，发送后你还剩 '+(bal-10)+'点。'+(birthChoice2214()?"这一轮不附带发送出生资料。":"这一轮会按你的选择附带发送出生资料。")+'</p><button type="button" class="go" id="fuGo">发送问老师</button><button type="button" class="edit" id="fuEdit">修改问题</button><p>没点发送就没扣点。</p></div>');
 var go=document.getElementById("fuGo"),ed=document.getElementById("fuEdit");
 if(ed)ed.addEventListener("click",function(){fuConfirmQ=null;fuSay("");var t=document.getElementById("fuText");if(t){t.value=q;t.focus();t.scrollIntoView({behavior:"smooth",block:"center"});}});
 fuConfirmQ=q;fuConfirmTk2018q=tk;/*kiemKhach1140 kiemKhach2018q*/if(go)go.addEventListener("click",function(){doSendFu(q,tk);});
}
async function doSendFu(q,tkConfirm2018){/*khoaGui0922: khoa tai ham hoi tiep/tru diem, giu loi khach*/if(window.__dhTaiNheChanGui&&window.__dhTaiNheChanGui()){try{var _t0922=document.getElementById("fuText");if(_t0922&&q&&!_t0922.value)_t0922.value=q;}catch(e){}return false;}if(origBasisMissing2252){fuSay(basisMissingMsg2252());return;}/*riengTuMaiHoa2252*//*kiemKhach2018q*/
 if(fuBusy)return;var fuSig1721=sig1721();/*kiemKhach1721*/
 if(q.split(/\s+/).filter(Boolean).length<4&&!crisis(q)){var t=document.getElementById("fuText");
  fuSay('<p data-fu-err="1" style="color:#A33E22!important;font-weight:700;line-height:1.6">'+(q?"请再多写一点：什么最让你纠结。写满一短句老师就能答对你的事。":"请写下想追问的事。")+"</p>");
  if(t){t.style.setProperty("border","3px solid #A33E22","important");t.setAttribute("aria-invalid","true");t.focus({preventScroll:true});t.scrollIntoView({behavior:"smooth",block:"center"});}return;}/*kiemKhach1140*/
 if(crisis(q)){fuCrisis1549(true);fuSay("老师在这里陪你。请马上拨打115，或打电话请一位亲人此刻来到你身边。");return;}/*kiemKhach1549*/
 var _ngayChanFu1114=dhNgayChan1114(q,"zh");/*kinhDichNgay1114*/if(_ngayChanFu1114){fuSay('<p data-fu-err="1" style="color:#A33E22!important;font-weight:700;line-height:1.6">'+esc(_ngayChanFu1114)+"</p>");return;}
 var tk=null;try{tk=localStorage.getItem("dhtl_session");}catch(e){}
 if(!tk){try{if(localStorage.getItem("dhtl_guest_nosave")==="1"){localStorage.removeItem("dhtl_fu_pending");}else localStorage.setItem("dhtl_fu_pending"/*riengTu0925*/,JSON.stringify({q:q,page:location.pathname.split("/").pop(),kind:"fu",lang:(location.pathname.indexOf("/en/")===0?"en":location.pathname.indexOf("/cn/")===0?"zh":"vi"),ctx:"fu-page:"+location.pathname,ts:Date.now()/*riengTu1141*/}));}catch(e){}/*kiemKhach1557*/
   fuSay('<span style="display:block;background:#fff7e0;border:2px solid #d9a94f;border-radius:10px;padding:16px;color:#2b2118"><b style="font-size:20px">登录追问</b><br>登录或新注册，老师赠30点追问。'+(function(){try{return localStorage.getItem("dhtl_guest_nosave")==="1"?"你已开启不保存，所以老师没有保留这个问题，登录后请重新写下。":"你的问题老师已原样保留。";}catch(e){return "你的问题老师已原样保留。";}})()+'<br><a href="/cn/tai-khoan" style="display:inline-block;margin:10px 8px 0 0;background:#8c2f22;color:#fff;padding:14px 22px;border-radius:10px;font-weight:800;text-decoration:none">登录</a><a href="/cn/tai-khoan?dang=ky" style="display:inline-block;margin-top:10px;background:#d9a94f;color:#2b2118;padding:14px 22px;border-radius:10px;font-weight:800;text-decoration:none">新注册 · 赠30点</a></span>');return;}
 if(tkConfirm2018&&tk!==tkConfirm2018){fuConfirmQ=null;fuConfirmTk2018q=null;fuSay("设备上的账户刚换，老师已取消旧确认轮，还没扣点。点追问老师确认当前登录账户，问题还完整在这里。");return;}/*kiemKhach2018q: khong tru diem tai khoan moi theo so du da xac nhan cua tai khoan truoc*/
 if(pendingRef&&(pendingQ!==q||pendingTk2018q!==tk))pendingRef=null;/*kiemKhach2018q: ma luot chi dung lai dung tai khoan*/
 if(!pendingRef){pendingQ=q;pendingTk2018q=tk;pendingRef="fu"+Date.now().toString(36)+Math.random().toString(36).slice(2,10);}
 fuBusy=true;
 var btn=document.getElementById("fuBtn");if(btn){btn.disabled=true;btn.textContent="老师正在回答你…";}
 fuSay("");
 try{
  var birth=birthForSend2214();/*riengTuHoSo2214*/
  var ctrl=new AbortController();var timer=setTimeout(function(){ctrl.abort();},35000);
  var r=await fetch("https://api.lll.vn/agent",{method:"POST",signal:ctrl.signal,
   headers:{"Content-Type":"application/json","Authorization":"Bearer "+tk},
   body:JSON.stringify({history:thread.concat([{role:"user",text:q}]),birth:birth,useBirthProfile:!!birth,/*riengTuHaiTab2237*/followupRef:pendingRef,cast:castVals,method:lastMethod,askedAt:(origAskedAt2155||(origAskedAt2155=new Date().toISOString())),queCode:queCode2155,origAskedAt:origAskedAt2155,timeZone:(origTimeZone2252||"")/*riengTuMaiHoa2252*/})});/*lucHaoThat1217*/
  var d=await r.json().catch(function(){return{};});clearTimeout(timer);/*kiemCheo1503*/
  if(fuTk2018qq()!==tk){pendingRef=null;pendingTk2018q=null;fuConfirmQ=null;fuConfirmTk2018q=null;fuSay("老师回答时设备上的账户刚变更，所以不在这里显示之前账户的答复。如果这一轮已扣点，点扣在发送问题的账户；重新登录那个账户再接着问老师。");/*kiemKhach2018q: dap an/so du ve muon lech phien bo qua*/}
  else if(r.status===409||d.error==="insufficient"){
   if(soDiem1549(d.balance)!==null)saveBalance(d.balance);/*kiemKhach1549*/
   fuSay((soDiem1549(d.balance)!==null?"你还剩 "+soDiem1549(d.balance)+" 点，还没":"你还")+"不够这一轮的10点。去<a href=\"diem\">点数页</a>领取免费点数或试充值再接着问老师，你的问题还在这里。");
   pendingRef=null;
  }else if(r.status===401||d.error==="auth_required"){
   fuSay('你的登录会话已过期。你 <a href="/cn/tai-khoan">重新登录</a> ，问题还在这里。');
   pendingRef=null;
  }else if(!r.ok||!d.ok||typeof d.text!=="string"||!d.text.trim()||d.fallback){/*kiemKhach1549: luan rong/sai kieu/fallback khong hien nhu loi thay da tru diem*/
   throw new Error(d.fallback?"busy":"agent");
  }else{
   thread.push({role:"user",text:q});thread.push({role:"model",text:d.text});
   if(soDiem1549(d.balance)!==null)saveBalance(d.balance);/*kiemKhach1549*/
   var paras=dhQueTien1418(q,renderA(d.text),"zh");/*kinhHoanVon1418 fu*/
   var fu=document.getElementById("fuBox");
   var div=document.createElement("div");
   div.innerHTML='<h3 style="margin:18px 0 6px">你追问： '+esc(q)+"</h3>"+paras
    +'<p class="note">'+(d.charged?"已扣10点。 ":"")+(soDiem1549(d.balance)!==null?"你还剩 "+soDiem1549(d.balance)+" 点。":"")/*kiemKhach1549*/+"</p>";
   if(sig1721()!==fuSig1721){div.innerHTML+='<p class="note">你在老师回答时改了主要资料，所以老师让这个答复对应你已发送的问题，不把它存在新资料下面。</p>';box.parentNode.insertBefore(div,box.nextSibling);}else if(fu)box.insertBefore(div,fu);/*kiemKhach1721: bai da tru diem van doc duoc dung cau hoi, khong luu lech du kien*/
   pendingRef=null;fuConfirmQ=null;
   try{var _pd=JSON.parse(localStorage.getItem("dhtl_fu_pending")||"null");
    if(_pd&&_pd.kind==="fu"&&_pd.q===q)localStorage.removeItem("dhtl_fu_pending");}catch(e){}/*kiemKhach1140*/
   if(fu){fu.outerHTML=followupHtml("");bindFollowup();}if(sig1721()===fuSig1721)p2Save();/*kiemKhach1721*/
   div.scrollIntoView({behavior:"smooth",block:"start"});
  }
 }catch(e){
  fuSay((e&&e.message==="busy"?'老师同时忙着看很多人，这一轮还回答不了。 ':'老师正忙着看很多人，还没收到答复。 ')+'老师还确认不了/*kiemKhach1549*/ 这一轮扣点没有，所以老师不保证没扣。点重试，系统用旧轮次码核查，不产生新轮次。 <button type="button" id="fuRetry" style="font:inherit;font-weight:700;background:#fffdf6;border:1.5px solid #A33E22;border-radius:10px;color:#A33E22;cursor:pointer;padding:12px 20px;min-height:52px">重试</button>');
  var rb=document.getElementById("fuRetry");
  if(rb)rb.addEventListener("click",function(){if(fuTk2018qq()!==tk){pendingRef=null;pendingTk2018q=null;fuSay("设备上的账户刚换，老师已取消旧确认轮，还没扣点。点追问老师确认当前登录账户，问题还完整在这里。");return;}doSendFu(q,tk);});/*kiemKhach2018q*/
 }
 fuBusy=false;
 var b2=document.getElementById("fuBtn");if(b2){b2.disabled=false;b2.textContent="追问老师 · 10点 = 10.000越南盾";}
}
/*lucHaoThat1217: gieo xu that, mat ngua=3 mat sap=2, 6/9 dong, 7/8 tinh*/
function linePlain(v){return v===9?"阳爻正在变":v===7?"阳爻静":v===8?"阴爻静":"阴爻正在变";}
function renderCast(){
 var boxL=document.getElementById("castLines");if(!boxL)return;
 var html="";
 for(var i=castVals.length-1;i>=0;i--){var v=castVals[i],yang=(v===7||v===9),mv=(v===6||v===9);
  html+='<div class="cl'+(mv?" mv":"")+'">'+(yang?'<span class="bar"></span>':'<span class="split"><i></i><i></i></span>')+(mv?'<span class="dot">●</span>':"")+"</div>";}
 boxL.innerHTML=html;
}
function resetCast(msg){p2Clear();/*docx19p2-kinhdich-reset*/var _sh5=document.getElementById("dhShare0758");if(_sh5)_sh5.hidden=true;var _np5=document.getElementById("nap0758");if(_np5)_np5.hidden=true;/*khachThuLuan1704*/
 castVals=[];castDone=false;renderCast();
 [0,1,2].forEach(function(i){var c=document.getElementById("coin"+i);c.textContent="?";c.className="coin";});
 var tb=document.getElementById("tossBtn");tb.hidden=false;tb.disabled=false;tb.textContent="摇铜钱 · 第 1/6 次";
 document.getElementById("castReset").hidden=true;
 var sb=document.getElementById("castSubmit");sb.disabled=true;sb.style.opacity=".55";sb.textContent="摇满6次后老师解读 · 免费";
 document.getElementById("coinMsg").textContent=msg||"点击下面的按钮摇第一次。";
}
function tossCoins(){
 if(tossing||castVals.length>=6)return;
 var q=qEl.value.trim();
 if(!q){say("先简短说纠结的事，再为那件事掷卦。",qEl);return;}
 if(crisis(q)){show("<h2>老师在这里陪你</h2><p>请马上拨打急救电话（越南 115），或打电话请一位亲人此刻来到你身边。此刻不要一个人待着。</p>");return;}
 if(q.split(/\s+/).filter(Boolean).length<4){say("请说清楚一点：什么事、你在犹豫什么。说满一句话老师就能贴合你的事看。",qEl);return;}/*kiemKhach0235*/
 tossing=true;var tossQ1721=q;/*kiemKhach1721*/
 var tb=document.getElementById("tossBtn");tb.disabled=true;
 var faces=[];
 for(var i=0;i<3;i++){var c=document.getElementById("coin"+i);c.classList.remove("toss");void c.offsetWidth;c.classList.add("toss");}
 setTimeout(function(){
  if(qEl.value.trim()!==tossQ1721){tossing=false;resetCast("掷卦时你换了问题，老师已取消那次掷。请为新事重掷。");return;}/*kiemKhach1721: xu roi sau khi doi viec thi khong tinh cho viec moi*/
  var sum=0;
  for(var i=0;i<3;i++){
   var r=new Uint32Array(1);crypto.getRandomValues(r);
   var ngua=(r[0]%2===0);faces.push(ngua);sum+=ngua?3:2;
   var c=document.getElementById("coin"+i);
   c.textContent=ngua?"正面":"反面";c.className="coin"+(ngua?"":" sap");
  }
  castVals.push(sum);renderCast();window.dhtlBusy=castVals.length<6;/*mattPocock1955*/
  var n=castVals.length;
  var nguaN=faces.filter(Boolean).length;
  document.getElementById("coinMsg").textContent="第"+n+": "+nguaN+" 正面，"+(3-nguaN)+" 反面 — "+linePlain(sum)+".";
  tossing=false;
  if(n<6){tb.disabled=false;tb.textContent="掷硬币 · 第"+(n+1)+"/6";}
  else{
   castDone=true;tb.hidden=true;
   document.getElementById("castReset").hidden=false;
   var sb=document.getElementById("castSubmit");sb.disabled=false;sb.style.opacity="1";sb.textContent="请老师解读这一卦 · 免费";
   document.getElementById("coinMsg").textContent="六次够了。点下面的按钮，老师为你解读这件事。";
   sb.scrollIntoView({behavior:"smooth",block:"center"});
  }
 },680);
}
document.getElementById("tossBtn").addEventListener("click",tossCoins);
document.getElementById("castReset").addEventListener("click",function(){resetCast();box.hidden=true;qEl.value="";qEl.focus();});/*khachThuLuan0038: viec khac thi xoa cau hoi cu*/
p2Restore();/*docx19p2-kinhdich-restore*/
form.addEventListener("submit",function(e){
 e.preventDefault();
 if(busy)return;
 var q=qEl.value.trim();
 if(!q){say("先简短说纠结的事，再为那件事掷卦。",qEl);return;}
 if(crisis(q)){show("<h2>老师在这里陪你</h2><p>请马上拨打急救电话（越南 115），或打电话请一位亲人此刻来到你身边。此刻不要一个人待着。</p>");return;}
 var _ngayChan1114=dhNgayChan1114(q,"zh");/*kinhDichNgay1114*/if(_ngayChan1114){say(_ngayChan1114,qEl);return;}
 if(q.split(/\s+/).filter(Boolean).length<4){say("请说清楚一点：什么事、你在犹豫什么。说满一句话老师就能贴合你的事看。",qEl);return;}/*kiemKhach0235*/
 if(castVals.length!==6){say("请掷满六次，还剩"+(6-castVals.length)+" 次。");document.getElementById("tossBtn").focus();return;}/*lucHaoThat1217*/
 say("");
 lastMethod=form.getAttribute("data-kind")||"看卦";queNums=null;pendingRef=null;origAskedAt2155=new Date().toISOString();origTimeZone2252=(Intl.DateTimeFormat().resolvedOptions().timeZone||"");origBasisMissing2252=false;/*riengTuMaiHoa2252*/queCode2155="cast:"+castVals.join("-");
 lastBasis="你说的事：\u201c"+q+"\u201d；你摇的六次从下到上是 "+castVals.map(linePlain).join(", ")+"；你掷的时刻是 "+new Date().toLocaleString("zh-CN")+"。老师只用这些事实。同这件事重开页面，老师保留原依据，不重掷；别的事改问题再重掷";
 lastText=q;/*lucHaoLo2023: chi gui viec con ke, loi dan nam o may luan*/
 ask(lastText);
});
})();
