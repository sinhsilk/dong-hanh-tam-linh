
"use strict";
const API="https://api.lll.vn";
const $=id=>document.getElementById(id);
const log=$("log"),input=$("input");
let history=[],sound=localStorage.getItem("dhtl_sound")!=="0",token=localStorage.getItem("dhtl_session")||"",busy=false,turns=0;
/*kiemKhach2008: phien hien tai luon doc tu dhtl_session, token cu trong bien
  trang khong duoc thang phien moi khi tab khac doi/dang xuat tai khoan*/
function curToken2008(){try{return localStorage.getItem("dhtl_session")||"";}catch(e){return token;}}
function syncToken2008(){const s=curToken2008();if(s!==token)token=s;return token;}
window.addEventListener("storage",e=>{
  if(e.key!=="dhtl_session")return;
  const old=token,neu=e.newValue||"";
  if(neu===old)return;
  token=neu;
  try{authUi();}catch(_){}
  if(old){
    history=[];turns=0;log.innerHTML="";
    try{localStorage.removeItem("dhtl_guest_history");}catch(_){}
    addMsg("model",neu
      ?"账户在另一个页面刚变更，老师关闭这里的旧对话，保护每个人的隐私。今天心情怎样？"
      :"你在另一个页面刚退出登录，老师关闭这里的旧对话。今天心情怎样？");
    if(neu)loadHistory(false);
  }else if(neu){
    loadHistory(true);
  }
  try{renderGuestBox();renderSubjectCard();}catch(_){}
});

/*hoiThayVideo0600: khung video thay da bo han — khong khoi tao phan tu
   video/anh nao, chi giu trang thai chu de luong nhan tin chay tron.
   Bo khung DOM thi phai bo ma khoi tao tuong ung + ra getElementById null.*/
let state="",stateSince=0,pendingState=null,pendingTimer=null;
function loadLazyMedia(){}
function setState(s){state=s;stateSince=Date.now();pendingState=null;
  if(pendingTimer){clearTimeout(pendingTimer);pendingTimer=null;}}
setState("greeting");

/*lichSuHoi2155: nut Lich su hoi chi hien khi co tin cu, bam moi xo/thu*/
function syncHistBtn(){const b=$("histBtn");if(!b)return;const n=log.querySelectorAll(".msg.old").length;b.hidden=!n;if(!n){log.classList.remove("showHist");b.setAttribute("aria-expanded","false");b.textContent="提问历史";}}
(function(){const b=$("histBtn");if(!b)return;b.onclick=()=>{const open=log.classList.toggle("showHist");b.setAttribute("aria-expanded",open?"true":"false");b.textContent=open?"收起提问历史":"提问历史";if(open)b.scrollIntoView({block:"start"});};
new MutationObserver(()=>syncHistBtn()).observe(log,{childList:true});})();
function addMsg(role,text,old){
  const d=document.createElement("div");
  d.className="msg "+(role==="user"?"user":"teacher")+(old?" old":"");
  /*kiemKhach1655: loi thay go markdown ** va # dau dong (lich su cu lan moi), loi khach giu nguyen*/
  d.textContent=role==="user"?text:String(text==null?"":text).replace(/\/\*[\s\S]*?\*\//g,"")/*markerLo0844*/.replace(/<!--[\s\S]*?-->/g,"").replace(/\*\*/g,"").replace(/^#{1,6}\s+/gm,"");log.appendChild(d);log.scrollTop=log.scrollHeight;return d;
}
let teacherAudio=null,lastSpoken="",audioUnlocked=false,speaking=false,playSettle=null,chunkCache=new Map();
function unlockAudio(){
  /* iPhone: chi mot phan tu tieng duy nhat, mo khoa ngay trong cu bam roi
     dung lai cho moi doan. Tao Audio moi sau khi cho mang bi iOS chan phat
     (thay bao 20:17 khong giao tiep duoc) -> thay nghe ma khong noi. */
  if(!teacherAudio){try{teacherAudio=new Audio();teacherAudio.preload="auto";}catch(e){}}
  if(audioUnlocked||!teacherAudio)return;audioUnlocked=true;
  try{
    teacherAudio.src="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
    const p=teacherAudio.play();if(p&&p.catch)p.catch(()=>{audioUnlocked=false;});
  }catch(e){audioUnlocked=false;}
}
function browserSpeak(text,finish){
  if(!("speechSynthesis" in window)){finish(false);return;}
  /* Giong nam 20:50: chi dung giong trinh duyet khi chac chan la nam
     (Nam/NamMinh). iPhone mac dinh Linh la nu -> khong dung, tha hien nut
     Nghe thay noi con hon thay doi giong nu. */
  const vi=speechSynthesis.getVoices().find(v=>/^zh/i.test(v.lang)&&!/xiaoxiao|xiaoyi|huihui|yaoyao|female/i.test(v.name));
  if(!vi){finish(false);return;}
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);u.voice=vi;u.lang=vi.lang||"zh-CN";u.rate=.9;u.pitch=.85;
  let called=false;const once=ok=>{if(!called){called=true;finish(ok);}};
  u.onend=()=>once(true);u.onerror=()=>once(false);
  speechSynthesis.speak(u);
  setTimeout(()=>{try{speechSynthesis.cancel();}catch(e){}once(true);},Math.min(60000,8000+text.length*220));
}
/* QT72ob: speak in short chunks. First chunk is small so the voice
   starts fast; later chunks download in parallel (max 3 at a time)
   while earlier ones play, instead of waiting for the whole reply. */
let speakGen=0;
function splitChunks(text){
  const parts=String(text).replace(/\s+/g," ").trim()
    .match(/[^.!?…\n]+[.!?…]*/g)||[];
  const chunks=[];let cur="";
  const limit=()=>chunks.length===0?45:170;
  for(let part of parts){
    part=part.trim();if(!part)continue;
    while(part.length>limit()){
      let cut=part.lastIndexOf(",",limit());
      if(cut<40)cut=part.lastIndexOf(" ",limit());
      if(cut<40)break;
      const head=part.slice(0,cut+1).trim();
      if(cur){chunks.push(cur);cur="";}
      chunks.push(head);part=part.slice(cut+1).trim();
    }
    if(!part)continue;
    if(cur&&(cur.length+1+part.length)>limit()){chunks.push(cur);cur=part;}
    else cur=cur?cur+" "+part:part;
  }
  if(cur)chunks.push(cur);
  return chunks.length?chunks:[String(text)];
}
async function fetchChunk(chunk,retried){
  if(chunkCache.has(chunk))return chunkCache.get(chunk);
  const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),20000);
  try{
    const r=await fetch(API+"/agent/speak",{method:"POST",signal:ctrl.signal,
      headers:{"Content-Type":"application/json"},body:JSON.stringify({text:chunk})});
    if(!r.ok)throw new Error("speak "+r.status);
    const blob=await r.blob();
    if(!blob.size)throw new Error("empty audio");
    if(chunkCache.size>40)chunkCache.clear(); chunkCache.set(chunk,blob);
    return blob;
  }catch(e){
    /* Dut ket noi 20:50: mang chap chon thi thu lai mot lan, khong de
       thay im lang giua chung. */
    if(!retried)return fetchChunk(chunk,true);
    throw e;
  }finally{clearTimeout(timer);}
}
function playBlob(blob,gen){
  return new Promise((resolve,reject)=>{
    if(gen!==speakGen){resolve();return;}
    if(!teacherAudio)teacherAudio=new Audio();
    try{teacherAudio.pause();}catch(e){}
    const url=URL.createObjectURL(blob);
    teacherAudio.src=url;
    let settled=false,lastT=-1,lastProgress=Date.now(),retried=false;
    const stall=setInterval(()=>{
      if(settled)return;
      const t=teacherAudio.currentTime||0;
      if(t>lastT+0.05){lastT=t;lastProgress=Date.now();return;}
      /* iOS doi khi dung tieng giua chung ma khong bao loi: thu phat lai
         mot lan, van ket thi qua doan de vong nghe mo lai, khong im 60s. */
      if(Date.now()-lastProgress>3500){
        if(!retried&&!teacherAudio.ended){retried=true;lastProgress=Date.now();
          const p=teacherAudio.play();if(p&&p.catch)p.catch(()=>done(resolve)());}
        else done(resolve)();
      }
    },500);
    const done=fn=>v=>{if(settled)return;settled=true;clearInterval(stall);
      try{URL.revokeObjectURL(url);}catch(e){}fn(v);};
    playSettle=()=>done(resolve)(); teacherAudio.onended=done(resolve);
    teacherAudio.onerror=done(()=>reject(new Error("audio error")));
    setTimeout(done(resolve),45000); /* tran cung, watchdog tien do xu ly truoc */
    const p=teacherAudio.play();
    if(p&&p.catch)p.catch(done(reject));
  });
}
async function speak(text,done){
  let finished=false;
  let finish=()=>{if(!finished){finished=true;speaking=false;if(done)done();}};
  lastSpoken=text;
  const gen=++speakGen; speaking=true;
  if(!sound){finish();return;}
  $("replayBtn").style.display="none";
  if("speechSynthesis" in window)speechSynthesis.cancel();
  const chunks=splitChunks(text);
  // Start downloads in parallel (concurrency 3), play in order.
  const jobs=[];let next=0;
  const launch=()=>{
    while(next<chunks.length&&jobs.filter(j=>j&&j.pending).length<2){
      const i=next++;
      const job={pending:true};
      job.promise=fetchChunk(chunks[i])
        .then(b=>{job.pending=false;launch();return b;},
              e=>{job.pending=false;launch();throw e;});
      job.promise.catch(()=>{});
      jobs[i]=job;
    }
  };
  launch();
  let spokeAny=false;
  for(let i=0;i<chunks.length;i++){
    if(gen!==speakGen){finish();return;}
    try{
      const blob=await jobs[i].promise;
      if(gen!==speakGen){finish();return;}
      if(!spokeAny)setState("answer");
      await playBlob(blob,gen);
      spokeAny=true;
      $("voiceNote").textContent="";
    }catch(e){
      if(gen!==speakGen){finish();return;}
      if(!spokeAny){
        /* Han muc tieng buoi toi chup tat: cho 2,5s thu lai mot lan nua
           truoc khi hien nut nghe lai, khong dut giua chung. */
        try{
          await new Promise(r=>setTimeout(r,2500));
          if(gen!==speakGen){finish();return;}
          const blob2=await fetchChunk(chunks[i]);
          setState("answer");await playBlob(blob2,gen);spokeAny=true;
          $("voiceNote").textContent="";continue;
        }catch(e2){
          if(gen!==speakGen){finish();return;}
          browserSpeak(text,ok=>{if(!ok)showReplay();finish();});
          return;
        }
      }
      const ok=await new Promise(res=>browserSpeak(chunks[i],res));
      if(!ok){showReplay();finish();return;}
    }
  }
  finish();
}
function showReplay(){
  $("voiceNote").textContent="老师还没能在你的设备上播放声音。请点「听老师说」按钮。";
  $("replayBtn").style.display="block";
}
$("replayBtn").onclick=()=>{unlockAudio();if(!lastSpoken)return;const wasTalk=talkOn;if(wasTalk){listening=false;releaseMic();}speak(lastSpoken,()=>{if(wasTalk&&talkOn)listen();});};
if("speechSynthesis" in window)speechSynthesis.getVoices();
window.toggleSound=()=>{
  sound=!sound;
  localStorage.setItem("dhtl_sound",sound?"1":"0");
  if(!sound){if(talkOn)stopTalk();speakGen++;if(playSettle)playSettle();if(teacherAudio){try{teacherAudio.pause();}catch(e){}}if("speechSynthesis" in window)speechSynthesis.cancel();}
  if(sound)$("voiceNote").textContent="";
};

const CRISIS=["tự tử","tự sát","自杀","结束自己的生命",/*riengTu0919*/"不想活","伤害自己","自残","轻生","想死","tự vẫn","giết mình","muốn chết","không muốn sống","nhảy lầu","nhảy cầu","treo cổ","uống thuốc độc","rạch tay","cắt tay","tự hại","muốn biến mất","kết thúc cuộc đời","chán sống"];
function isCrisis(t){const raw=t.toLowerCase();
  if(["tự tử","tự sát","自杀","结束自己的生命",/*riengTu0919*/"不想活","伤害自己","自残","轻生","想死","tự vẫn","làm hại mình","tự hại mình","tự hại"]/*kiemKhach1158*/.some(w=>raw.includes(w)))return true;
  const s=raw.replace(/từ từ/gi,"dan dan").replace(/từ hai/gi,"tu2").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");
  if(/(^|\s)(muon|dinh|sap)\s+tu\s+tu(\s|$|[.,!?])/.test(s)||s.trim()==="tu tu")return true;
  if(/(^|\s)(muon|dinh|sap|con|toi|minh)\s+tu hai(\s|$|[.,!?])/.test(s)||s.trim()==="tu hai")return true;
  return ["tu sat","lam hai minh","lam dau minh","muon chet","khong muon song","khong thiet song","ket lieu","treo co","nhay lau","nhay cau","uong thuoc doc","rach tay","cat tay","muon bien mat","ket thuc tat ca","ket thuc cuoc doi","chan song","giet minh"].some(w=>s.includes(w));}
function cleanHist1615(a){/*kiemKhach1615: loc lich su sai kieu + go cau khung hoang da luu cu*/
 if(!Array.isArray(a))return[];
 return a.filter(m=>m&&typeof m.text==="string"&&m.text.trim()&&(m.role==="user"||m.role==="model")&&!isCrisis(m.text))
  .map(m=>({role:m.role,text:m.text.slice(0,4000)}));}
$("crisisOk").onclick=()=>{delete $("crisis").dataset.typing2258;/*kiemKhach2258*/$("crisis").style.display="none";var _sh=document.querySelector("[data-dh-share]");if(_sh)_sh.style.display=_sh.dataset.dh2318?"":"none";/*khachThuLuan2318*/setState("comfort");setTimeout(()=>{if(state==="comfort"&&$("crisis").style.display==="none")setState("greeting");},8000);};

const FALLBACK=[
 "老师听着。此刻什么让你的心最沉重？",
 "再说给老师听，这件事从什么时候开始的？",
 "在这件事里，你最怕的是什么？",
 "今天只做一件小事：慢慢呼吸，喝杯水，然后继续说给老师听。"
];
let fbIdx=0;

let fillerBlob=null,fillerPromise=null;
if("requestIdleCallback" in window)requestIdleCallback(()=>prefetchFiller(),{timeout:5000});
else setTimeout(()=>prefetchFiller(),2500);
function prefetchFiller(){
  if(!fillerPromise)fillerPromise=fetchChunk("嗯，老师听着。").then(b=>{fillerBlob=b;return b;}).catch(()=>null);
  return fillerPromise;
}

/* hoiThay1832: the xac nhan nguoi dang xem, chi gui ban da chon */
function readSnapshot(){try{const d=JSON.parse(sessionStorage.getItem("dhtl_laso_snapshot")||"null");return d&&d.birth?d:null;}catch(e){return null;}}
function readProfile(){try{return JSON.parse(localStorage.getItem("dhtl_birth")||"null");}catch(e){return null;}}
function subjectKey(){const sn=readSnapshot();if(sn)return "snap:"+sn.id;const pr=readProfile();return pr&&pr.day?"profile:"+[pr.day,pr.month,pr.year,pr.hour,pr.gender].join("-"):null;}
function subjectConfirmed(){
 const key=subjectKey();if(!key)return false;
 try{
  if(sessionStorage.getItem("dhtl_subject_removed")===key)return false;
  return sessionStorage.getItem("dhtl_subject_confirmed")===key;
 }catch(e){return false;}}
function selectedBirth(){
 if(!subjectConfirmed())return null;
 const sn=readSnapshot();if(sn)return sn.birth;
 return readProfile();}
function subjectContext(){
 if(!subjectConfirmed())return "";
 const sn=readSnapshot();
 if(sn){
  if(sn.subject==="self")return "[这个问题问的是正在对话的人本人。"+sn.summary+"] ";
  return "[这个问题问的是"+sn.label+"，不是正在对话的人。请回答关于"+sn.label+"并准确称呼"+sn.label+". "+sn.summary+"] ";
 }
 return "[这个问题问的是正在对话的人本人，依据此人已告诉老师的出生年月日时。]";}
function renderSubjectCard(){
 const card=$("subjectCard");if(!card)return;
 const sn=readSnapshot(),pr=readProfile(),key=subjectKey();
 if(!key){card.hidden=true;card.innerHTML="";return;}
 let removed=false;try{removed=sessionStorage.getItem("dhtl_subject_removed")===key;}catch(e){}
 if(removed){card.hidden=true;card.innerHTML="";return;}
 card.hidden=false;
 const confirmed=subjectConfirmed();
 let title,detail;
 if(sn){
  title=sn.subject==="self"?"老师正在看你本人的命盘":"老师正在看命盘："+sn.label;
  detail=sn.basis||sn.summary||"";
 }else{
  title="老师记得你的出生年月日时";
  detail="你告诉老师的出生日期："+pr.day+"/"+pr.month+"/"+pr.year+(pr.hour==null?",出生时间未明":"，出生时间"+pr.hour+" 点")+"。";
 }
 card.innerHTML="";
 const h=document.createElement("div");h.style.cssText="font-weight:800;font-size:18px;margin-bottom:6px";h.textContent=title;card.appendChild(h);
 const d=document.createElement("p");d.style.cssText="margin:0 0 10px;line-height:1.6";d.textContent=detail;card.appendChild(d);
 const note=document.createElement("p");note.style.cssText="margin:0 0 10px;font-weight:700";
 note.textContent=confirmed?"你已确认是这个人。老师只在回答你时用这份资料。":"请确认这正是你要问的人。未确认前老师不用这份资料，免得混到别人。";
 card.appendChild(note);
 const row=document.createElement("div");row.style.cssText="display:flex;gap:10px;flex-wrap:wrap";
 const mk=(txt,fn,primary)=>{const b=document.createElement("button");b.type="button";b.textContent=txt;
  b.style.cssText="flex:1 1 150px;min-height:52px;font:inherit;font-weight:800;border-radius:10px;cursor:pointer;"+(primary?"background:#8c2f22;color:#fff;border:0":"background:#fff;color:#2b2118;border:1.5px solid #8c2f22");
  b.onclick=fn;row.appendChild(b);return b;};
 if(!confirmed)mk("就是这个人",()=>{try{sessionStorage.setItem("dhtl_subject_confirmed",key);sessionStorage.removeItem("dhtl_subject_removed");}catch(e){}renderSubjectCard();},true);
 mk("不是，解除关联",()=>{
  try{sessionStorage.setItem("dhtl_subject_removed",key);sessionStorage.removeItem("dhtl_subject_confirmed");
   if(sn){sessionStorage.removeItem("dhtl_laso_snapshot");sessionStorage.removeItem("dhtl_laso_summary");}}catch(e){}
  renderSubjectCard();
  addMsg("model","老师已解除那份资料的关联。不会再用那个人的资料回答你。");
 },false);
 const a=document.createElement("a");a.href="/cn/tu-vi-online";a.textContent="为别人看";
 a.style.cssText="flex:1 1 150px;min-height:52px;display:flex;align-items:center;justify-content:center;font-weight:800;border-radius:10px;background:#fff;color:#2b2118;border:1.5px solid #8c2f22;text-decoration:none";
 row.appendChild(a);card.appendChild(row);
}
window.DHTL_SUBJECT_REFRESH=renderSubjectCard;
/* hoiThay1832: lich su khach tren may, khong luu / xoa ngay */
function guestNoSave(){try{return localStorage.getItem("dhtl_guest_nosave")==="1";}catch(e){return false;}}
/*riengTu1141: nhap/cau cho chi mo lai dung tieng + dung que/mach; bat Khong luu thi khong luu, khong khoi phuc, xoa ban cu khong nhan mach*/
const DH_LANG1141="zh";
function dhCtx1141(){try{const sp=new URLSearchParams(location.search);const bo=sp.get("bo"),so=sp.get("so");return bo&&so?"que:"+bo+":"+so:"main";}catch(e){return "main";}}
function dhQueKey1141(qn){return Array.isArray(qn)&&qn.length?qn.join("-"):"";}
function dhThread1141(){try{const tail=history.slice(-2).map(h=>h.role+":"+String(h.text||"").slice(0,400)).join("|");let x=5381;for(let i=0;i<tail.length;i++)x=((x<<5)+x+tail.charCodeAt(i))>>>0;return tail?String(x):"";}catch(e){return "";}}
function dhPack1141(q,ctx){return JSON.stringify({q:q,lang:DH_LANG1141,ctx:ctx,ts:Date.now()});}
function dhUnpack1141(raw,ctx){if(!raw||guestNoSave())return "";try{const d=JSON.parse(raw);if(!d||typeof d.q!=="string"||!d.q)return "";if(d.lang!==DH_LANG1141)return "";if(ctx==="transfer"){if(String(d.ctx||"").indexOf("transfer:")!==0)return "";}else if(ctx&&d.ctx!==ctx)return "";if(!d.ts||Date.now()-d.ts>86400000)return "";return d.q;}catch(e){return "";}}
function dhClearSavedQ1141(){try{localStorage.removeItem("dhtl_guest_history");localStorage.removeItem("dhtl_fu_pending");}catch(e){}try{sessionStorage.removeItem("dhtl_draft_composer1615");sessionStorage.removeItem("dhtl_draft_hoi");sessionStorage.removeItem("dhtl_pending_retry");}catch(e){}}
function dhClearDraftIf1141(key,text){try{const raw=sessionStorage.getItem(key);if(!raw)return;let q="";try{q=(JSON.parse(raw)||{}).q||"";}catch(e){q=raw;}if(String(q).trim()===String(text).trim())sessionStorage.removeItem(key);}catch(e){}}
function dhMaybeFuCard1141(){try{if(guestNoSave()||!syncToken2008()){if(guestNoSave())localStorage.removeItem("dhtl_fu_pending");return;}const pd=JSON.parse(localStorage.getItem("dhtl_fu_pending")||"null");if(!pd||!pd.q||pd.lang!==DH_LANG1141||!pd.thread||pd.thread!==dhThread1141()||!pd.ts||Date.now()-pd.ts>=86400000)return;if(window.__dhFuCardTs1141===pd.ts)return;window.__dhFuCardTs1141=pd.ts;addFollowupCard(pd.queNums||null,null);}catch(e){}}
function renderGuestBox(){
 const box=$("guestBox");if(!box)return;
 box.innerHTML="";
 const h=document.createElement("div");h.style.cssText="font-weight:800;font-size:17px;margin-bottom:6px";
 const p=document.createElement("p");p.style.cssText="margin:0 0 10px;line-height:1.6";
 if(syncToken2008()){/*kiemKhach2008*/
  h.textContent="登录状态下你说的事";
  p.textContent="你已登录，说的事保存在你的账户里，下次老师接着记得。想删除就点上面的「老师记得你」按钮。";
  box.append(h,p);return;
 }
 let has=false;try{has=!!localStorage.getItem("dhtl_guest_history");}catch(e){}
 h.textContent="这台设备上的访客对话";
 p.textContent=guestNoSave()
  ?"你选择了不保存。这台设备不留你的访客对话，关掉页面老师就不再记得刚说的那段。"
  :(has?"这台设备正记着你的访客对话，你回来时老师还记得前段。谁拿到这台设备都能打开看。"
       :"你还没登录。如果在这里说事，这台设备可能记着对话，下次老师接着记得。");
 box.append(h,p);
 const label=document.createElement("label");
 label.style.cssText="display:flex;align-items:center;gap:10px;min-height:52px;font-size:17px;font-weight:700;cursor:pointer";
 const cb=document.createElement("input");cb.type="checkbox";cb.checked=guestNoSave();
 cb.style.cssText="width:26px;height:26px;flex:none";
 cb.onchange=()=>{
  try{
   if(cb.checked){localStorage.setItem("dhtl_guest_nosave","1");dhClearSavedQ1141();/*riengTu1141*/localStorage.removeItem("dhtl_guest_history");try{sessionStorage.removeItem("dhtl_draft_composer1615");sessionStorage.removeItem("dhtl_draft_hoi");sessionStorage.removeItem("dhtl_pending_retry");}catch(e){}}/*quenHoiThay1528: bat Khong luu xoa nhap cu trong tab*/
   else localStorage.removeItem("dhtl_guest_nosave");
  }catch(e){}
  renderGuestBox();
 };
 label.append(cb,document.createTextNode("不在这台设备保存访客对话"));
 box.appendChild(label);
 const del=document.createElement("button");del.type="button";del.textContent="立即删除访客对话";
 del.style.cssText="width:100%;min-height:52px;margin-top:8px;font:inherit;font-weight:800;border-radius:10px;background:#fff;color:#8c2f22;border:1.5px solid #8c2f22;cursor:pointer";
 del.onclick=()=>{
  history=[];turns=0;log.innerHTML="";
  try{localStorage.removeItem("dhtl_guest_history");}catch(e){}
  addMsg("model","亲爱的你好。老师已按你说的删除这台设备上的访客对话。今天心情怎样？");
  try{$("chips").style.display="";}catch(e){}/*kiemKhach1055: xoa hoi thoai xong hien lai chip chon y, khong bat tai lai trang*/
  renderGuestBox();
 };
 box.appendChild(del);
}
window.DHTL_GUEST_REFRESH=renderGuestBox;
async function ask(text,isRetry,voice,autoRetried,fu){/*khoaGui0922: khoa tai ham gui, giu loi khach*/if(window.__dhTaiNheChanGui&&window.__dhTaiNheChanGui()){try{if(text&&!fu&&typeof input!=="undefined"&&input&&!input.value)input.value=text;}catch(e){}return false;}
  try{$("chips").style.display="none";}catch(e){}/*kiemKhach0445: da vao viec thi an chip bat dau, ke ca vao tu ?hoi=*/
  loadLazyMedia();
  if(busy)return false;
  if(!isRetry&&!fu&&!voice&&window.__dhPend1858){/*matMangHoiThay1858: Gui lai dung cau chua tra loi la thu lai luot cu, khong nhan doi cau hoi; sua cau thi go bong bong loi cu*/const p1858=window.__dhPend1858;const lastH1858=history[history.length-1];if(p1858.text===text&&lastH1858&&lastH1858.role==="user"&&lastH1858.text===text&&document.contains(p1858.err))isRetry=true;p1858.err.remove();window.__dhPend1858=null;}
  busy=true;if(!isRetry)turns++;
  if(!isRetry){try{sessionStorage.removeItem("dhtl_pending_retry");sessionStorage.removeItem("dhtl_draft_composer1615");}catch(e){}addMsg("user",text);}/*kiemKhach1615: chua push/luu truoc khi kiem khung hoang*/
  if(isCrisis(text)){/*kiemKhach1615: khung hoang khong luu vao lich su may/tai khoan*/
    $("crisis").style.display="block";$("crisis").scrollIntoView({behavior:"smooth",block:"center"});setState("comfort");
    const reply="老师在这里陪你。请马上拨打115，或打电话请一位亲人此刻来到你身边。";
    addMsg("model",reply);
    if(voice)stopTalk("老师先停在这里，你马上拨打急救电话（越南 115）或打给亲人。");
    lastSpoken=reply;/*hoiThayMauDoc0554: khung hoang cung khong tu doc*/
    busy=false;return;
  }
  {var _yteHoi8=null;/*yteFailClosed2128v8: Hoi thay fail-closed khi dai-tu chua nap, thieu ham thi chan gui + canh bao, khong tru diem*/if(!window.dhYTeCanhBaoAB||!window.dhNgayChan2129){_yteHoi8="现在还不能发送：安全检查还没有加载完成，所以没有发送，也没有扣点。请等几秒再按发送；如果还是不行，请刷新页面再试。";}else{_yteHoi8=window.dhYTeCanhBaoAB(text,"zh")||window.dhNgayChan2129(text,"zh");}if(_yteHoi8){addMsg("model",_yteHoi8);lastSpoken=_yteHoi8;busy=false;var _cm8=document.getElementById("composerMsg");if(_cm8){_cm8.style.color="#A33E22";_cm8.textContent=_yteHoi8;}return;}}
  if(!isRetry){history.push({role:"user",text});saveGuest();}/*kiemKhach1615*/
  setState(/(xem|gieo|quẻ|hai số)/i.test(text)&&/\d+\D+\d+/.test(text)?"casting":"thinking");
  $("send").disabled=true;
  const wait=addMsg("model","");
  wait.innerHTML="老师正在听你说，请稍等 <span class=\"typing\"><i></i><i></i><i></i></span>";
  let reply="",fillerPlay=null,replyQue=null,serverBusy=false;/*kiemKhach1148*/
  /* Sesame rhythm: if thinking takes >900ms, a short natural
     acknowledgement (prefetched, cached) fills the silence while the
     real reply is still being composed in parallel. */
  const fillerTimer=(voice&&talkOn)?setTimeout(()=>{
    if(!reply&&talkOn&&fillerBlob&&sound){setState("answer");fillerPlay=playBlob(fillerBlob,speakGen).catch(()=>{});}
  },900):null;
  const tk2008=syncToken2008();/*kiemKhach2008: chup phien luc gui*/
  try{
    const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),fu?35000:20000);
    const headers={"Content-Type":"application/json"};
    const tk=tk2008;
    if(tk)headers.Authorization="Bearer "+tk;
    renderSubjectCard();
    const payloadHistory=(window.__dhViecMoi2318&&!window.__dhDaTraLoi2318&&!fu?history.slice(-1):history.slice(voice?-8:-20)).map((h,i,arr)=>/*khachThuLuan2318: viec moi chi gui cau viec moi*/
      i===arr.length-1&&h.role==="user"?{role:h.role,text:subjectContext()+h.text+" [请先直接回答我问的事，再给我一件可以做的事。保持我前面说的主题和时间。缺少关键信息时只反问一句，不要猜。]"}:h/*hoiThayThietKeLai0536*/);
    const snNow=subjectConfirmed()?readSnapshot():null;
    const r=await fetch(API+"/agent",{method:"POST",headers,signal:ctrl.signal,
      body:JSON.stringify({history:payloadHistory,voice:!!voice,lang:"zh-tw",/*qt72zr*/
        ...(fu?{followupRef:fu.ref,queNums:fu.queNums}:{}),
        ...(snNow?{subject:{subject:snNow.subject,label:snNow.label,snapshotId:snNow.id}}:{}),
        birth:selectedBirth()})});
    const d=await r.json().catch(()=>({}));clearTimeout(timer);/*kiemCheo1503*/
    if(curToken2008()!==tk2008){/*kiemKhach2008: dap an/so du cua phien cu khong hien, khong ghi de tai khoan moi*/
      if(fillerTimer)clearTimeout(fillerTimer);
      wait.remove();$("send").disabled=false;busy=false;
      addMsg("model","账户刚变更，老师不在这里显示上一轮的回复。如果追问已扣点，老师的话仍保存在之前的账户，重新登录那个账户查看。");
      return;}
    if(r.ok&&d.ok&&d.text&&d.fallback){serverBusy=true;/*hoiThayGon0920: du phong ca hoi them khong hien nhu loi that*//*kiemKhach1148: cau hoi nguoc mau khi may chu ban khong phai tra loi*/}
    else if(r.ok&&d.ok&&d.text){reply=(function(){if(!window.dhYTeCanhBaoAB||!window.dhYTeDaCoCanhBao||!window.dhYTeCatDeXuat)return "老师不替医疗机构为你选就诊、治疗或手术的日期。请按医疗机构的安排和主治医生的嘱咐确认时间，不要为等好日子耽误治疗。下一步：问清排期标准，用短信或预约单确认，安排陪同的人，并按医嘱准备证件和正在服用的药。还没有整理发送，也没有扣点。";/*yteFailClosed2128v8 fail-closed reply: thieu ham cat thi khong hien de xuat ngay*/var _r8=(window.dhGoCauSaiKy1442?window.dhGoCauSaiKy1442(text,d.text):d.text);if(window.dhYTeDaCoCanhBao(_r8))return window.dhYTeCatDeXuat(_r8,"zh");var _y8=window.dhYTeCanhBaoAB(text,"zh");if(_y8)return _y8;return window.dhNgayHanhDong2129?dhNgayHanhDong2129(text,_r8,"zh"):_r8;})();/*yteFailClosed2128v8*/replyQue=d.que||null;
      if(fu&&typeof d.balance==="number"){fu.balance=d.balance;fu.charged=d.charged;
        try{const a=JSON.parse(localStorage.getItem("dhtl_account")||"null")||{};a.points=d.balance;localStorage.setItem("dhtl_account",JSON.stringify(a));}catch(e){}}}
    else if(fu&&(d.error==="insufficient"||d.error==="auth_required")){
      wait.remove();$("send").disabled=false;busy=false;
      if(history.length&&history[history.length-1].role==="user")history.pop();
      try{const _q1122=(fu.card&&fu.card.querySelector(".fuText")?fu.card.querySelector(".fuText").value.trim():"")||text||"";if(_q1122){if(localStorage.getItem("dhtl_guest_nosave")==="1"){localStorage.removeItem("dhtl_fu_pending");}else localStorage.setItem("dhtl_fu_pending",JSON.stringify({q:_q1122,queNums:null,page:"/cn/hoi-thay",lang:DH_LANG1141,ctx:"fu:",thread:dhThread1141(),ts:Date.now()})/*riengTu1141*/);}}catch(e){}/*seoChuyenDoi1122: giu cau hoi them truoc khi sang Diem/Dang nhap, Khong luu thi khong giu*/
      const m=addMsg("model","");
      m.innerHTML=d.error==="insufficient"
        ?"你还剩 "+(typeof d.balance==="number"?d.balance:0)+" 点，不够这一轮追问的10点。你的问题还留在下面框里。去点数栏目充值或领免费点数，再回来接着问老师。 <a href=\"diem#nap-diem\">充值 / 领免费点数</a>"
        :"请登录，新客人赠送30点，可追问3轮。 <a href=\"tai-khoan\">登录 / 注册</a>";
      if(typeof d.balance==="number"){try{const a=JSON.parse(localStorage.getItem("dhtl_account")||"null")||{};a.points=d.balance;localStorage.setItem("dhtl_account",JSON.stringify(a));}catch(e){}}
      m.style.scrollMarginTop="16px";requestAnimationFrame(()=>m.scrollIntoView({behavior:"smooth",block:"start"}));/*kiemKhach1238*/
      if(fu.card){const fb=fu.card.querySelector(".fuBtn");if(fb)fb.disabled=false;fu.card.scrollIntoView({behavior:"smooth",block:"center"});}
      return;
    }
  }catch(e){}
  if(fillerTimer)clearTimeout(fillerTimer);
  wait.remove();$("send").disabled=false;
  if(curToken2008()!==tk2008){busy=false;/*kiemKhach2008: khong thu lai bang phien moi*/
    addMsg("model","账户刚变更，老师在这里停下上一轮，不用当前登录账户重发。请重新说你想问的。");return;}
  if(!reply){
    if(voice&&talkOn&&!autoRetried){
      setTalkStatus("老师听到了，想一想…");
      busy=false;
      setTimeout(()=>{if(talkOn)ask(text,true,voice,true);},600);
      return;
    }
    if(fu&&!autoRetried){busy=false;
      if(fu.card){const m=fu.card.querySelector(".fuMsg");if(m)m.textContent="老师正在回答，请稍等。";}
      setTimeout(()=>ask(text,true,voice,true,fu),800);return;}
    setState("greeting");
    if(fu&&fu.card){const fb=fu.card.querySelector(".fuBtn");if(fb)fb.disabled=false;
      fu.card.querySelectorAll(".fuSugg").forEach(b=>b.disabled=false);
      const m=fu.card.querySelector(".fuMsg");
      if(m)m.textContent="老师正忙着看很多人，还没收到确认，不知道这一轮扣点没有。请点这个追问按钮重试，老师用同一个轮次码让系统核对，避免同一轮扣两次。";
      fu.card.scrollIntoView({behavior:"smooth",block:"center"});busy=false;return;}
    if(serverBusy&&!autoRetried&&!voice){busy=false;setTimeout(()=>ask(text,true,voice,true,fu),1500);return;}/*kiemKhach1148: tu thu lai mot lan*/
    if(!fu&&!voice&&!guestNoSave()){try{sessionStorage.setItem("dhtl_pending_retry",dhPack1141(text,"composer:"+dhCtx1141()));}catch(e){}}else if(guestNoSave()){try{sessionStorage.removeItem("dhtl_pending_retry");}catch(e){}}/*riengTu1141*//*hoiThayGon0920: khong luu thi khong giu cau cho thu lai*//*kiemKhach1340: giu cau cho thu lai qua lan tai trang*/
    if(!voice&&!input.value)input.value=text;/*khachThuLuan1458*/
    const err=addMsg("model",serverBusy?"老师同时接待很多人，还不能马上回答。等几分钟再点重试，这一轮免费，不扣点。你说的话还留在上面的输入框里。":"老师正忙着看很多人，还没听清你的话。你说的话还留在上面的输入框里，这一轮没有扣点。请点重试。");
    const btn=document.createElement("button");btn.className="retry";btn.type="button";btn.textContent="重试";
    btn.onclick=()=>{/*khoaGui0922: khoa thi giu bong loi + loi khach, khong xoa*/if(window.__dhTaiNheChanGui&&window.__dhTaiNheChanGui())return;err.remove();window.__dhPend1858=null;if(input.value===text)input.value="";/*khachThuLuan1458*/ask(text,true,voice,false,fu);};
    err.appendChild(btn);window.__dhPend1858={text:text,err:err};/*matMangHoiThay1858*/
    err.style.scrollMarginTop="16px";requestAnimationFrame(()=>err.scrollIntoView({behavior:"smooth",block:"start"}));/*raSoatTiep2912: cuon mot lan, bo cuon lap sau 450ms*//*kiemKhach1238: loi bao ban/mang tu cuon vao mat khach*/
    if(voice)talkFail("老师正忙着看很多人，还不能回答。");
    busy=false;return;
  }
  if(!voice)setState("answer");
  try{sessionStorage.removeItem("dhtl_pending_retry");}catch(e){}/*kiemKhach1340*/if(window.__dhPend1858){window.__dhPend1858.err.remove();window.__dhPend1858=null;}/*matMangHoiThay1858*/try{dhClearDraftIf1141("dhtl_draft_hoi",text);if(!fu&&!voice){dhClearDraftIf1141("dhtl_draft_composer1615",text);/*riengTu1141*/if(input.value.trim()===text.trim())input.value="";}}catch(e){}/*nhapHoiThay1946: gui thanh cong xoa nhap trung cau vua gui, giu cau khac dang go*/
  const replyEl=addMsg("model",reply);history.push({role:"model",text:reply});saveGuest();try{if(window.__dhHienChiaSe2318)window.__dhHienChiaSe2318();}catch(e){}/*khachThuLuan2318*/
  if(fu&&fu.card)fu.card.remove();
  if(replyQue){const qd=addMsg("model","");qd.innerHTML=queFigure(replyQue);
    const ns=(text.match(/\d+/g)||[]).slice(0,2);
    addFollowupCard(ns.length===2?ns:null,null);}
  else if(fu){addFollowupCard(fu.queNums,fu);
    requestAnimationFrame(()=>replyEl.scrollIntoView({behavior:"smooth",block:"start"}));
    /*raSoatTiep2912: cuon mot lan, bo cuon lap sau 450ms*/}
  else{/*kiemKhach0903: tra loi moi tu cuon vao mat khach, khong nam duoi o ke*/replyEl.style.scrollMarginTop="16px";requestAnimationFrame(()=>replyEl.scrollIntoView({behavior:"smooth",block:"start"}));/*raSoatTiep2912: cuon mot lan, bo cuon lap sau 450ms*/}
  if(voice&&talkOn)setTalkStatus("老师正在回答你…");
  busy=false;
  lastSpoken=reply;try{$("replayBtn").style.display="block";}catch(e){}/*hoiThayMauDoc0554: web chi nhan tin, khong tu doc cau tra loi; nut Nghe chi chay khi khach chu dong bam*/
  if(!curToken2008()&&turns===3)addMsg("model","请点下面的按钮登录，下次来老师还记得你的事。");/*kiemKhach2008*/
  /* An ui chi den khi thay da noi xong va khach chua noi tiep:
     cau dai hon 9 giay khong bi cat ngang bang video an ui/chao. */
  const comfortWhenCalm=()=>{
    if(state!=="answer")return;
    if(speaking||busy||talkOn){setTimeout(comfortWhenCalm,2500);return;}
    setState("comfort");
    setTimeout(()=>{if(state==="comfort"&&!talkOn&&!busy&&$("crisis").style.display!=="block")setState("greeting");},8000);
  };
  setTimeout(comfortWhenCalm,9000);
}
let fuPendingRef=null;

/* ---- Xin xam moi ngay: tinh tam, khan mot viec, lac ong, gieo keo ---- */
(function(){
  const box=$("xamBox"); if(!box) return;
  const sticks=$("xamSticks");
  for(let i=0;i<13;i++){const el=document.createElement("i");
    el.style.left=(4+i*6)+"px"; el.style.height=(44+((i*17)%22))+"px";
    el.style.transform="rotate("+(-9+i*1.5)+"deg) translateZ("+((i%5)*7-14)+"px)"; sticks.appendChild(el);}
  let dev=localStorage.getItem("dhtl_device")||"";
  if(!dev){dev="dev"+Date.now().toString(36)+Math.random().toString(36).slice(2,12);
    try{localStorage.setItem("dhtl_device",dev);}catch(e){}}
  const btn=$("xamBtn"),msg=$("xamMsg"),res=$("xamResult"),wrap=$("xamTubeWrap");
  let drawn=null;
  const escX=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  function show(d,already){try{if(d.reading&&window.__dhHienChiaSe2318)window.__dhHienChiaSe2318();}catch(e){}/*khachThuLuan2318*/
    drawn=d; const st=d.stick;
    btn.hidden=true; $("xamWish").hidden=true;
    res.hidden=false;
    res.innerHTML='<div class="xamCard"><span class="xamNo">签号 '+st.so+'</span>'
      +'<span class="xamHang hang-'+st.hang+'">签级 '+escX(st.hangTen)+'</span>'
      +'<div class="xamTho">'+st.tho.map(escX).join("<br>")+'</div>'
      +'<div class="xamTich"><b>典故：'+escX(st.ten)+'。</b> '+escX(st.tich)+'</div></div>'
      +'<div class="xamRead">'+escX(d.reading)+'</div>'
      +'<button type="button" id="xamFuBtn">就这支签追问老师 · 10点 = 10.000越南盾</button>';
    msg.textContent=already
      ? "这是你今天的签。明天再来，老师送你新签。"
      : "这是你今天的签。明天再来，老师送你新签。";
    $("xamFuBtn").onclick=()=>{
      const b=$("xamFuBtn");b.remove();
      history.push({role:"user",text:"你刚求到签号"+st.so+"，签级"+st.hangTen+"，问今日时运。"});
      history.push({role:"model",text:d.reading});
      log.hidden=false;
      const card=addFollowupCard(null,null);
      card.scrollIntoView({behavior:"smooth",block:"center"});
    };
  }
  function openReading(d){ /* xamNoKeo1740: bo gieo keo, mo luan ngay */
    if(d.reading){ show(d,!!d.already); return; }
    call(true).then(r=>show({...d,reading:r.reading},!!d.already)).catch(()=>show(d,!!d.already));
  }
  async function call(checkOnly){
    const _cx1338=new AbortController();setTimeout(()=>_cx1338.abort(),25000);/*kiemKhach1338: han cho xin xam*/
    const r=await fetch(API+"/agent/xam",{method:"POST",signal:_cx1338.signal,
      headers:{"Content-Type":"application/json",...(syncToken2008()?{Authorization:"Bearer "+token}:{})},/*kiemKhach2008*/
      body:JSON.stringify({deviceId:dev,checkOnly:!!checkOnly,
        wish:$("xamWish").value.trim()})});
    const d=await r.json().catch(()=>null);
    if(!r.ok||!d||!d.ok) throw new Error("xam");
    return d;
  }
  btn.onclick=async()=>{
    btn.disabled=true; wrap.classList.add("shaking");
    msg.textContent="静下心，老师为你摇签筒…";
    try{
      const [d]=await Promise.all([call(false),
        new Promise(r=>setTimeout(r,1500))]);
      wrap.classList.remove("shaking");
      if(d.already){ show(d,true); return; }
      $("xamFall").classList.add("drop");
      setTimeout(()=>openReading(d),700);
    }catch(e){
      wrap.classList.remove("shaking"); btn.disabled=false;
      msg.textContent="老师正忙着看很多人，还没收到确认。请再点摇签筒，系统会先核对你今天的轮次再继续。";
    }
  };
  call(true).then(d=>{ if(d.already) show(d,true); }).catch(()=>{});

  const scene=$("xamScene");
  if(scene&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    let raf=0;
    box.addEventListener("pointermove",e=>{
      if(raf)return; raf=requestAnimationFrame(()=>{raf=0;
        const r=box.getBoundingClientRect();
        const dx=(e.clientX-r.left)/r.width-.5, dy=(e.clientY-r.top)/r.height-.5;
        wrap.style.transform="rotateY("+(dx*11)+"deg) rotateX("+(-dy*7)+"deg)";});
    });
    box.addEventListener("pointerleave",()=>{wrap.style.transform="";});
  }
  const navAsk=$("navAsk");
  if(navAsk)navAsk.addEventListener("click",e=>{/*kiemKhach1738: da o Hoi thay thi ve o ke, khong ve khoi noi da an*/
    e.preventDefault();
    const chips=$("chips"),form=$("form");
    const target=(chips&&chips.style.display!=="none")?chips:form;
    if(target)target.scrollIntoView({behavior:"smooth",block:"center"});
  });

})();

function addFollowupCard(queNums,prevFu){
  const card=addMsg("model","");
  let bal=null;try{const a=JSON.parse(localStorage.getItem("dhtl_account")||"null");if(syncToken2008()&&a&&typeof a.points==="number")bal=a.points;}catch(e){}/*kiemKhach2008*/
  const sugg=["这件事什么时候该进，什么时候该慢？","这件事里我最需要留意谁？","这周我先做什么？"];
  const needLogin=!syncToken2008();/*kiemKhach2008*/
  card.innerHTML='<div style="font-weight:800;margin-bottom:6px">你还想追问老师什么？</div>'
   +(needLogin?'<div class="fuLoginBox" style="background:#FFF3D6/*kiemKhach1458: hop tu mang nen kem dac*/;border:2.5px solid #d9a94f;border-radius:14px;padding:18px 16px;margin:4px 0 14px;text-align:center;box-shadow:0 0 0 4px rgba(217,169,79,.14)">'
   +'<div style="font-size:24px;font-weight:900;line-height:1.25;color:#173831;margin-bottom:8px">登录后继续看</div><!--kiemKhach1458-->'
   +'<div style="font-size:17px;line-height:1.55;color:#2b2118;margin-bottom:14px">请登录或注册。新客人老师赠 <b style="color:#A33E22">30点</b><!--kiemKhach1458-->，可追问3轮。你正在问的事原样保留，登录后回来马上接着问。</div>'
   +'<div style="display:flex;gap:10px;flex-wrap:wrap">'
   +'<a class="fuLoginBtn" href="/cn/tai-khoan?ve=hoi-thay&dang=nhap" style="flex:1 1 140px;display:flex;align-items:center;justify-content:center;min-height:60px;padding:12px 10px;background:#8c2f22;color:#fff;font-size:19px;font-weight:900;border-radius:12px;text-decoration:none;border:2px solid #ffd98a">登录</a>'
   +'<a class="fuLoginBtn" href="/cn/tai-khoan?ve=hoi-thay&dang=ky" style="flex:1 1 160px;display:flex;align-items:center;justify-content:center;min-height:60px;padding:12px 10px;background:#d9a94f;color:#2b1608;font-size:19px;font-weight:900;border-radius:12px;text-decoration:none;border:2px solid #ffe9b0">新注册 · 赠30点</a>'
   +'</div></div>':"")
   +'<div style="font-size:15px;margin-bottom:10px">每轮追问扣 <b>10点 = 10.000越南盾</b>。新客人赠30点，可追问3轮。'
   +(prevFu&&prevFu.charged?" 已扣10点。":"")
   +(bal!==null?" 你还剩 <b>"+bal+"点</b>。":"")+'</div>'
   +sugg.map(q=>'<button type="button" class="fuSugg" style="display:block;width:100%;text-align:left;background:#fffdf6;border:1px solid #cbbd8f;border-radius:10px;padding:12px 14px;font:inherit;font-size:16px;min-height:52px;margin-bottom:8px;cursor:pointer">'+q+'</button>').join("")
   +'<textarea class="fuText" rows="2" maxlength="1200" aria-label="或自己问最纠结的事" placeholder="或自己问最纠结的事…" style="width:100%;box-sizing:border-box;font:inherit;font-size:17px;padding:12px;border:1.5px solid #8B795F;border-radius:10px;background:#fffdf6;margin-bottom:8px" autocomplete="off" data-kk0143="1" enterkeyhint="enter" data-kk0343="1"></textarea>'
   +'<div class="fuMsg" aria-live="polite" style="font-size:15px;margin-bottom:6px"></div>'
   +'<div class="fuConfirm" hidden style="background:#fffdf6;color:#2b2118;border:2px solid #d9a94f;border-radius:12px;padding:14px;margin-bottom:8px">'
   +'<div style="font-weight:800;font-size:17px;margin-bottom:6px;color:#2b2118">发送前请再看一遍</div>'
   +'<div class="fuConfirmQ" style="font-size:17px;line-height:1.55;color:#2b2118;background:#fff;border:1px solid #ddd2bf;border-radius:10px;padding:10px 12px;margin-bottom:10px;white-space:pre-wrap;word-break:break-word"></div>'
   +'<div class="fuConfirmCost" style="font-size:16px;line-height:1.55;color:#2b2118;margin-bottom:12px"></div>'
   +'<button type="button" class="fuConfirmSend" style="display:block;width:100%;min-height:56px;font:inherit;font-size:18px;font-weight:800;background:#8c2f22;color:#fff;border:0;border-radius:10px;cursor:pointer;margin-bottom:8px">发送给老师</button>'
   +'<button type="button" class="fuConfirmEdit" style="display:block;width:100%;min-height:56px;font:inherit;font-size:17px;font-weight:700;background:#fff;color:#8c2f22;border:1.5px solid #8c2f22;border-radius:10px;cursor:pointer">修改问题</button>'
   +'</div>'
   +'<button type="button" class="fuBtn" style="display:block;width:100%;min-height:60px;font:inherit;font-size:19px;font-weight:800;background:#8c2f22;color:#fff;border:0;border-radius:10px;cursor:pointer">追问老师 · 10点 = 10.000越南盾</button>';
  const savePending=q=>{try{if(localStorage.getItem("dhtl_guest_nosave")==="1"){localStorage.removeItem("dhtl_fu_pending");}/*seoChuyenDoi1122: Khong luu thi khong giu cau*/else localStorage.setItem("dhtl_fu_pending",JSON.stringify({q:q||"",queNums:queNums||null,page:"/cn/hoi-thay",lang:DH_LANG1141,ctx:"fu:"+dhQueKey1141(queNums),thread:dhThread1141(),ts:Date.now()})/*riengTu1141*/);}catch(e){}};
  card.querySelectorAll(".fuLoginBtn").forEach(a=>a.addEventListener("click",()=>savePending(card.querySelector(".fuText").value.trim())));
  if(!needLogin){try{if(guestNoSave())localStorage.removeItem("dhtl_fu_pending");else{const pd=JSON.parse(localStorage.getItem("dhtl_fu_pending")||"null");if(pd&&pd.q&&pd.lang===DH_LANG1141&&String(pd.page||"").indexOf("hoi-thay")>=0&&pd.ctx==="fu:"+dhQueKey1141(queNums)&&pd.thread&&pd.thread===dhThread1141()&&pd.ts&&Date.now()-pd.ts<86400000){card.querySelector(".fuText").value=pd.q;localStorage.removeItem("dhtl_fu_pending");/*riengTu1141: dung que/mach moi mo, mo xong xoa*/
      card.querySelector(".fuMsg").textContent="你刚问的问题老师原样保留在这里。看过后点追问老师。";}else if(pd&&pd.lang===DH_LANG1141&&String(pd.page||"").indexOf("hoi-thay")>=0)localStorage.removeItem("dhtl_fu_pending");/*riengTu1141: khac que/mach/qua han thi xoa*/}}catch(e){}}
  /* hoiThayXacNhan1903: xac nhan chi phi/so du truoc khi gui hoi them;
     Sua cau hoi quay lai o nhap giu nguyen ban nhap, chua gui chua tru diem.
     Cung cau hoi thu lai cung ma luot khong tru trung; doi cau hoi thi ma moi. */
  let cardRef=null,lastSentQ=null,confirmQ=null,confirmTk=null,checking=false;/*kiemKhach2008*/
  const fuText=card.querySelector(".fuText"),fuBtn=card.querySelector(".fuBtn"),
        fuBox=card.querySelector(".fuConfirm"),fuMsgEl=card.querySelector(".fuMsg");
  const showEdit=()=>{
    fuBox.hidden=true;fuBtn.style.display="block";
    card.querySelectorAll(".fuSugg").forEach(b=>{b.style.display="block";b.disabled=false;});
    fuText.style.display="";fuBtn.disabled=false;
  };
  const localBal=()=>{try{const a=JSON.parse(localStorage.getItem("dhtl_account")||"null");
    return a&&typeof a.points==="number"?a.points:null;}catch(e){return null;}};
  const freshBal=async()=>{
    const tk=syncToken2008();/*kiemKhach2008*/
    if(!tk)return null;
    try{
      const ctrl=new AbortController();const t=setTimeout(()=>ctrl.abort(),6000);
      const r=await fetch(API+"/me",{headers:{Authorization:"Bearer "+tk},signal:ctrl.signal});
      clearTimeout(t);
      const d=await r.json().catch(()=>null);
      if(curToken2008()!==tk)return null;/*kiemKhach2008: so du phien cu bo qua*/
      if(r.ok&&d&&d.user&&typeof d.user.points==="number"){
        try{const a=JSON.parse(localStorage.getItem("dhtl_account")||"null")||{};
          a.points=d.user.points;localStorage.setItem("dhtl_account",JSON.stringify(a));}catch(e){}
        return d.user.points;}
    }catch(e){}
    return localBal();
  };
  const send=async q=>{/*khoaGui0922: khoa tai ham hoi tiep truoc khi disable/xem diem, giu loi khach*/if(window.__dhTaiNheChanGui&&window.__dhTaiNheChanGui())return;
    if(busy){fuMsgEl.textContent="老师正在回答上一轮，请稍等。";fuMsgEl.scrollIntoView({behavior:"smooth",block:"center"});return;}
    if(checking)return;
    q=(q||"").trim();
    if(isCrisis(q)){ask(q);return;}/*kiemKhach1458: khung hoang truoc trong/ngan*/
    if(window.__dhCauNgan0711(q)){fuMsgEl.style.color="#A33E22";fuMsgEl.textContent=q?"请再多说一点：这件事里什么让你最纠结，说满一句话再点追问老师，老师还没扣你的点。":"请写下想追问的事。";fuText.style.border="3px solid #b3261e";fuText.setAttribute("aria-invalid","true");fuText.focus();fuText.scrollIntoView({behavior:"smooth",block:"center"});return;}/*kiemKhach1458: trong/cau ngan vien do, chua qua xac nhan tru diem*/
    if(!syncToken2008()){/*kiemKhach2008*/
      savePending(q);
      const lb=card.querySelector(".fuLoginBox");
      fuMsgEl.textContent=guestNoSave()?"你已开启不保存，所以老师没有保留这个问题。请在上方黄色框登录或注册，再重新写下问题。新用户赠送30点。":"老师已原样保留你的问题。请在上面黄色框登录或注册，新用户赠30点。";/*riengTu1141*/
      (lb||fuMsgEl).scrollIntoView({behavior:"smooth",block:"center"});return;}
    const sendTk2008=syncToken2008();/*kiemKhach2008: chup phien luc xem so du*/
    checking=true;fuBtn.disabled=true;fuText.disabled=true;card.querySelectorAll(".fuSugg").forEach(b=>b.disabled=true);/*kiemKhach1458: khoa nhap luc xem so du*/
    fuMsgEl.textContent="老师看一下你的点数。";
    const balNow=await freshBal();
    checking=false;fuBtn.disabled=false;fuText.disabled=false;card.querySelectorAll(".fuSugg").forEach(b=>b.disabled=false);/*kiemKhach1458*/
    if(curToken2008()!==sendTk2008){fuMsgEl.textContent="账户刚变更，老师还没发送问题，也没扣你的点。请再点追问老师，让老师看当前登录账户的点数。";fuMsgEl.scrollIntoView({behavior:"smooth",block:"center"});return;}/*kiemKhach2008*/
    if(balNow===null){
      fuMsgEl.textContent="老师此刻还看不到你的点数，所以还没发送问题，也没扣点。请再点追问老师。";
      fuMsgEl.scrollIntoView({behavior:"smooth",block:"center"});return;}
    if(balNow<10){savePending(q);/*seoChuyenDoi1122*/
      fuMsgEl.innerHTML="你还剩 "+balNow+" 点，不够这一轮追问的10点。你的问题还留在下面框里，回来可以接着问。去点数栏目充值或领免费点数，再回来接着问老师。 <a href=\"diem#nap-diem\">充值 / 领免费点数</a>";
      fuMsgEl.scrollIntoView({behavior:"smooth",block:"center"});return;}
    confirmQ=q;confirmTk=sendTk2008;/*kiemKhach2008*/
    card.querySelector(".fuConfirmQ").textContent=q;
    card.querySelector(".fuConfirmCost").innerHTML="这一轮扣 <b>10点 = 10.000越南盾</b>。你还剩 <b>"+balNow+"点</b>，发送后你还剩 <b>"+(balNow-10)+"点</b>。";
    fuMsgEl.textContent="";
    fuBtn.style.display="none";
    card.querySelectorAll(".fuSugg").forEach(b=>b.style.display="none");
    fuText.style.display="none";
    fuBox.hidden=false;
    fuBox.scrollIntoView({behavior:"smooth",block:"center"});
    card.querySelector(".fuConfirmSend").focus();
  };
  card.querySelector(".fuConfirmEdit").onclick=()=>{
    showEdit();
    fuMsgEl.textContent="在下面框里修改问题。老师还没扣你的点。";
    fuText.focus();
    try{fuText.setSelectionRange(fuText.value.length,fuText.value.length);}catch(e){}
    fuText.scrollIntoView({behavior:"smooth",block:"center"});
  };
  card.querySelector(".fuConfirmSend").onclick=()=>{/*khoaGui0922: khoa truoc disable/xoa pending, giu loi khach*/if(window.__dhTaiNheChanGui&&window.__dhTaiNheChanGui())return;
    const q=confirmQ;if(!q)return;
    if(curToken2008()!==confirmTk){showEdit();fuMsgEl.textContent="账户刚变更，老师还没发送问题，也没扣你的点。请再点追问老师，让老师看当前登录账户的点数。";fuMsgEl.scrollIntoView({behavior:"smooth",block:"center"});return;}/*kiemKhach2008*/
    if(busy){fuMsgEl.textContent="老师正在回答上一轮，请稍等。";return;}
    try{localStorage.removeItem("dhtl_fu_pending");}catch(e){}
    if(q!==lastSentQ){cardRef=null;lastSentQ=q;}
    if(!cardRef)cardRef="fu"+Date.now().toString(36)+Math.random().toString(36).slice(2,10);
    const ref=cardRef;
    showEdit();
    fuBtn.disabled=true;
    card.querySelectorAll(".fuSugg").forEach(b=>b.disabled=true);
    fuMsgEl.textContent="老师正在回答，请稍等。";
    card.scrollIntoView({behavior:"smooth",block:"center"});
    ask(q,false,false,false,{ref,queNums,card});
  };
  fuText.addEventListener("input",()=>{fuText.style.removeProperty("border");fuText.removeAttribute("aria-invalid");if(fuMsgEl.dataset.stale!=="1")fuMsgEl.textContent="";});/*kiemKhach1458: go tiep xoa loi o hoi them*/
  fuBtn.onclick=()=>send(fuText.value);
  card.querySelectorAll(".fuSugg").forEach(b=>b.onclick=()=>{/*kiemKhach1458: chip chi ghi nhap, giu nhap dang go, chua gui chua tru diem*/
    if(fuText.value.trim()&&fuText.value.trim()!==b.textContent.trim()){fuMsgEl.style.color="#A33E22";fuMsgEl.textContent="你正在追问框里写，老师原样保留你的话，不覆盖建议话题。发送你正在写的，或全部清空再选建议话题。";}
    else{fuText.value=b.textContent.trim();fuText.dispatchEvent(new Event("input",{bubbles:true}));fuMsgEl.style.color="#173831";fuMsgEl.textContent="老师已把这个话题填进追问框。读一遍，想改就改，然后点追问老师 · 10点 = 10.000越南盾。";}
    fuText.focus();fuText.scrollIntoView({behavior:"smooth",block:"center"});});
  log.scrollTop=log.scrollHeight;
  return card;
}
function saveGuest(){if(syncToken2008())return;/*kiemKhach2008*/if(guestNoSave()){try{localStorage.removeItem("dhtl_guest_history");}catch(e){}return;}try{localStorage.setItem("dhtl_guest_history",JSON.stringify(history.slice(-40)));}catch(e){}renderGuestBox();}

window.__dhAskReady2326=1;/*khachThuLuan2326*/$("form").onsubmit=e=>{e.preventDefault();unlockAudio();const t=input.value.trim();if(!t){var m=$("composerMsg");if(m){m.textContent="说一件心里纠结的事，然后点发送。/*kiemKhach1222-0928*/";m.style.color="#A33E22";}input.style.border="3px solid #b3261e";input.setAttribute("aria-invalid","true");input.focus();return;}/*kiemKhach0101*/
  if(!isCrisis(t)&&window.__dhCauNgan0711(t)){var m2=$("composerMsg");if(m2){m2.textContent="请再多说一点：什么事让你纠结、从什么时候、你在犹豫什么。说满一句话再点发送，老师紧贴你的事回答。";m2.style.color="#A33E22";}input.style.border="3px solid #b3261e";input.setAttribute("aria-invalid","true");input.focus();return;}/*kiemKhach0905*/
  if(typeof liveOn!=="undefined"&&liveOn){cleanupLive(!liveHadTurn);talkOn=false;talkUi();setTalkStatus("老师在读你打的字。");}
  if(busy){setTalkStatus("老师正在回答，请稍等。");return;}
  input.value="";input.style.height="auto";$("chips").style.display="none";ask(t);};
document.querySelectorAll("#chips button").forEach(b=>b.onclick=()=>{if(busy)return;/*kiemKhach0211: chip chi ghi san vao o ke, con doc lai roi tu bam Gui, khong gui ngay de mat nhap dang go*/var m=$("composerMsg");/*kiemKhach0211b: dang go do thi giu nguyen nhap, khong ghi de im lang*/if(input.value.trim()&&input.value.trim()!==b.textContent.trim()){if(m){m.style.color="#A33E22";m.textContent="你正在讲述框里写，老师原样保留你的话，不覆盖建议话题。发送你正在写的，或全部清空再选建议话题。";}}else{input.value=b.textContent.trim();input.dispatchEvent(new Event("input",{bubbles:true}));if(m){m.style.color="#173831";m.textContent="老师已把这个话题填进讲述框。读一遍，想改就改，然后点发送。首问免费。";var _t=m.textContent;setTimeout(function(){if(m.textContent===_t)m.textContent="";},6000);}/*kiemKhach0003: loi bao chip tu tat sau 6 giay, khong che chu*/}input.focus();input.scrollIntoView({behavior:"smooth",block:"center"});});
input.addEventListener("input",()=>{/*kiemKhach2258: go khung hoang hien hop 115 + an goi y/chia se ngay, sua an toan khoi phuc*/var cr=$("crisis");if(!cr)return;var sh=document.querySelector("[data-dh-share]");var ch=$("chips");if(isCrisis(input.value)){var was=cr.style.display!=="block";if(cr.dataset.typing2258!=="1"){cr.dataset.typing2258="1";cr.dataset.chips2258=(ch&&ch.style.display!=="none")?"1":"";}cr.style.display="block";if(sh)sh.style.display="none";if(ch)ch.style.display="none";if(was)cr.scrollIntoView({behavior:"smooth",block:"center"});}else if(cr.dataset.typing2258==="1"){delete cr.dataset.typing2258;cr.style.display="none";if(sh)sh.style.display=sh.dataset.dh2318?"":"none";/*khachThuLuan2318*/if(ch&&cr.dataset.chips2258==="1")ch.style.display="";delete cr.dataset.chips2258;}});
input.addEventListener("input",()=>{/*kiemKhach1615: giu nhap ke do trong phien, khung hoang/khong luu thi xoa*/
  try{const v=input.value;if(v.trim()&&!guestNoSave()&&!isCrisis(v))sessionStorage.setItem("dhtl_draft_composer1615",dhPack1141(v.slice(0,2000),"composer:"+dhCtx1141()));/*riengTu1141*/
   else sessionStorage.removeItem("dhtl_draft_composer1615");}catch(e){}
  var m=$("composerMsg");if(m)m.textContent="";input.style.removeProperty("border");input.removeAttribute("aria-invalid");/*kiemKhach0905*//*kiemKhach0434: go tiep hoac xoa het deu xoa loi bao cu*/input.style.height="auto";input.style.height=Math.min(input.scrollHeight,130)+"px";
  if(!talkOn&&!busy&&input.value.trim())setState("listening");});
input.addEventListener("blur",()=>{if(!talkOn&&!busy&&state==="listening"&&!input.value.trim())setState("greeting");});

/* ---- Nói chuyện trực tiếp: máy trạng thái nghe -> gửi -> nghĩ -> nói -> nghe tiếp ----
   iPhone lessons (thầy test 10:18: chỉ nhận câu đầu): never reuse the mic
   stream or AudioContext across a playback; iOS mutes the old track and
   suspends the old context, so round 2 recorded silence. Every listen
   takes a fresh stream + fresh context, and the mic is fully released
   before the teacher speaks. Every state shows words to the customer,
   every failure says what happened and the loop recovers or offers retry. */
let talkOn=false,rec=null,mediaStream=null,mediaRec=null,audioCtx=null,emptyRounds=0,talkGen=0,failRounds=0,listening=false,micGrantedOnce=false,listenWaitSince=0,listenSince=0;
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const canRecord=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);
function setTalkStatus(t){const e=$("talkStatus");if(e)e.textContent=t;}/*boLiveHoiThay1955*/
function talkUi(){
  const b=$("talkBtn");if(!b)return;
  b.textContent=talkOn?"⏹ 停止说话":"";
  b.classList.toggle("on",talkOn);
  b.setAttribute("aria-pressed",String(talkOn));
}
function releaseMic(){
  if(mediaRec&&mediaRec.state!=="inactive"){try{mediaRec.stop();}catch(e){}}
  mediaRec=null;
  if(mediaStream){mediaStream.getTracks().forEach(t=>{try{t.stop();}catch(e){}});mediaStream=null;}
  if(audioCtx){const c=audioCtx;audioCtx=null;if(c!==talkCtx)c.close().catch(()=>{});}
}
function stopTalk(msg){
  talkOn=false;talkGen++;listening=false;talkUi();
  if(typeof stopLive==="function")stopLive();
  if(playSettle)playSettle();
  if(rec){try{rec.abort();}catch(e){}rec=null;}
  releaseMic();
  if("speechSynthesis" in window)speechSynthesis.cancel();
  speakGen++;
  if(teacherAudio){try{teacherAudio.pause();}catch(e){}}
  if($("talkLive"))$("talkLive").textContent="";
  setTalkStatus(msg||"");
  setState("ending");setTimeout(()=>{if(state==="ending")setState("greeting");},7000);
}
let talkCtx=null;
async function startTalk(){return;/*boLiveHoiThay1955 bo live: khong mo micro tren web*/
  unlockAudio(); speakGen++; if(playSettle)playSettle();
  /* iPhone: AudioContext must be created+resumed inside the tap itself.
     Created after awaiting the mic it stays suspended: Live then hears
     nothing and says nothing (thầy test 12:31 18/12). */
  try{
    if(!talkCtx)talkCtx=new (window.AudioContext||window.webkitAudioContext)();
    if(talkCtx.state!=="running")talkCtx.resume().catch(()=>{});
  }catch(e){}
  if(teacherAudio){try{teacherAudio.pause();}catch(e){}}
  if("speechSynthesis" in window)speechSynthesis.cancel();
  loadLazyMedia();
  if(!canRecord&&!SR){
    setTalkStatus("你的设备还不支持直接说话。在下面框打字，老师照样听你。");
    input.focus();return;
  }
  if(!sound){sound=true;localStorage.setItem("dhtl_sound","1");}
  talkOn=true;emptyRounds=0;failRounds=0;talkGen++;talkUi();prefetchFiller();
  $("chips").style.display="none";
  if(!liveOff&&canRecord&&window.WebSocket&&(window.AudioContext||window.webkitAudioContext))
    startLive(talkGen);
  else listen();
}
if($("talkBtn"))$("talkBtn").onclick=()=>{};/*boLiveHoiThay1955*//*videoMacDinh1631 chat truc tiep de app kiemKhach1738 khoi noi an han, chi video+chip+o ke*/
document.addEventListener("visibilitychange",()=>{
  if(document.hidden||!talkOn)return;
  if(talkCtx&&talkCtx.state!=="running")talkCtx.resume().catch(()=>{});
  if(liveOn&&liveWs&&liveWs.readyState>1)liveFallback(liveGen);
  else if(!liveOn&&!listening&&!busy&&!speaking)listen();
});
/* Canh gac dut ket noi 20:50: dang noi chuyen ma khong nghe/khong nghi/
   khong noi/khong Live qua 6 giay la trang thai ket -> tu mo lai vong nghe,
   khong bao gio dut im lang. Chi nut Dung moi dung han. */
/* mobile-toi-online: mat mang bao loi thuong, co mang nghe tiep */
window.addEventListener("offline",()=>{if(talkOn)setTalkStatus("网络刚断，请稍等。老师还在这里。");});
window.addEventListener("online",()=>{if(talkOn&&!listening&&!busy&&!speaking){setTalkStatus("网络恢复了，老师继续听你…");listen();}});
let idleSince=0;
setInterval(()=>{
  if(!talkOn){idleSince=0;return;}
  const liveBusy=(typeof liveOn!=="undefined"&&liveOn);
  /* Nghe ket qua 30 giay (micro treo, onend khong bao): mo lai vong nghe,
     khong de trang thai listening=true chan mai sau cau dau. */
  if(listening&&!liveBusy&&listenSince&&Date.now()-listenSince>30000){
    listening=false;listenSince=0;releaseMic();
    setTalkStatus("老师继续听你…");listen();return;}
  if(listening||busy||speaking||liveBusy){idleSince=0;return;}
  if(!idleSince){idleSince=Date.now();return;}
  if(Date.now()-idleSince>6000){idleSince=0;setTalkStatus("老师继续听你…");listen();}
},2000);

function listen(){return;/*boLiveHoiThay1955*/
  if(!talkOn||listening)return;
  const g=talkGen;
  if(busy||speaking){
    if(!listenWaitSince)listenWaitSince=Date.now();
    if(Date.now()-listenWaitSince>25000){speaking=false;busy=false;listenWaitSince=0;}
    else{setTimeout(()=>{if(g===talkGen)listen();},200);return;}
  }
  listenWaitSince=0;
  setState("listening");
  if($("talkLive"))$("talkLive").textContent="";
  setTalkStatus("老师正在听你说话…");
  listening=true;listenSince=Date.now();
  if(canRecord)listenRecord();else listenSR();
}
function heard(text){
  listening=false;
  text=(text||"").trim();
  if(!talkOn)return;
  if(!text){
    emptyRounds++;
    if(emptyRounds>=4){emptyRounds=0;
      setTalkStatus("老师还在听，离麦克风近一点说，或打字给老师。");}
    else setTalkStatus("老师没听清，请再说一遍…");
    const g=talkGen;setTimeout(()=>{if(g===talkGen)listen();},300);return;
  }
  emptyRounds=0;failRounds=0;
  if(busy){const g=talkGen;setTimeout(()=>{if(g===talkGen&&talkOn)heard(text);},700);return;}
  if($("talkLive"))$("talkLive").textContent="你刚说：“"+text+"”";
  setTalkStatus("老师在想…");
  ask(text,false,true);
}
function talkFail(msg){
  listening=false;
  if(!talkOn)return;
  failRounds++;
  const delay=failRounds>=3?2500:400;
  if(failRounds>=3)failRounds=0;
  setTalkStatus(msg+" 老师再听一遍…");
  const g=talkGen;setTimeout(()=>{if(g===talkGen)listen();},delay);
}
function listenSR(){
  const gen=talkGen;
  rec=new SR();rec.lang="zh-CN";rec.interimResults=true;rec.continuous=false;
  let finalText="",ended=false;
  rec.onresult=e=>{
    let interim="";
    for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];if(r.isFinal)finalText+=r[0].transcript;else interim+=r[0].transcript;}
    if($("talkLive"))$("talkLive").textContent=(finalText+interim)?"你正在说：“"+(finalText+interim).trim()+"”":"";
  };
  rec.onerror=e=>{
    if(!talkOn||gen!==talkGen)return;
    if(e.error==="not-allowed"||e.error==="service-not-allowed"){
      if(canRecord){rec=null;listenRecord();return;}
      stopTalk("你还没允许使用麦克风。在浏览器点允许再试，或打字给老师。");input.focus();
    }
  };
  rec.onend=()=>{
    if(ended)return;ended=true;
    const t=finalText;rec=null;
    if(!talkOn||gen!==talkGen)return;
    heard(t);
  };
  setTimeout(()=>{if(!ended&&gen===talkGen&&talkOn){try{rec&&rec.stop();}catch(e){}}},15000);
  try{rec.start();}catch(e){rec=null;listening=false;if(canRecord){listening=true;listenRecord();}else{const g=talkGen;setTimeout(()=>{if(g===talkGen)listen();},600);}}
}
async function listenRecord(){
  const gen=talkGen;
  /* Dut sau cau dau 19/12: tha micro truoc khi thay noi roi xin lai ngoai
     cu cham bi iPhone tu choi/treo -> cau hai khong bao gio duoc nghe.
     Giu nguyen stream suot cuoc tro chuyen (chi dung ghi am), phat tieng
     xong track thuong tu bo tat tieng; cho bo tat 1,5 giay, van tat moi
     xin stream moi. Track chet han thi bo, xin moi. */
  let handed=mediaStream&&mediaStream.getAudioTracks().some(t=>t.readyState==="live");
  if(handed&&mediaStream.getAudioTracks().every(t=>t.muted)){
    await new Promise(res=>{
      const t=mediaStream.getAudioTracks()[0];let done=false;
      const fin=()=>{if(!done){done=true;res();}};
      if(t)t.onunmute=fin;setTimeout(fin,1500);});
    if(!talkOn||gen!==talkGen)return;
    handed=mediaStream&&mediaStream.getAudioTracks().some(t=>t.readyState==="live"&&!t.muted);
  }else handed=handed&&mediaStream.getAudioTracks().some(t=>t.readyState==="live"&&!t.muted);
  if(!handed){releaseMic();
  try{
    mediaStream=await Promise.race([navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}}),
      new Promise((_,rej)=>setTimeout(()=>rej(new Error("mic timeout")),20000))]);
  }catch(e){
    if(gen!==talkGen)return;
    if(micGrantedOnce){talkFail("麦克风刚断开，老师重新打开。");return;}
    stopTalk("你还没允许使用麦克风。在浏览器点允许再试，或打字给老师。");input.focus();return;
  }}
  micGrantedOnce=true;
  if(!talkOn||gen!==talkGen){releaseMic();return;}
  const mime=["audio/mp4","audio/webm;codecs=opus","audio/webm","audio/ogg"].find(m=>{try{return MediaRecorder.isTypeSupported(m);}catch(e){return false;}})||"";
  const chunks=[];let spoke=false,silenceStart=0,maxRms=0,deadMic=false;const started=Date.now();
  try{mediaRec=mime?new MediaRecorder(mediaStream,{mimeType:mime,audioBitsPerSecond:32000}):new MediaRecorder(mediaStream,{audioBitsPerSecond:32000});}
  catch(e){releaseMic();talkFail("你的设备还录不了音。");return;}
  const myRec=mediaRec;
  mediaRec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data);};
  mediaRec.onstop=async()=>{
    const type=myRec.mimeType||mime||"audio/mp4";
    mediaRec=null; /* giu stream micro, chi dung ghi: xem ghi chu tren */
    if(!talkOn||gen!==talkGen){releaseMic();return;}
    if(deadMic){releaseMic();talkFail("麦克风没收到声音，老师重新打开。");return;}
    const bytes=chunks.reduce((a,c)=>a+c.size,0);
    if(!chunks.length||(!spoke&&maxRms<0.008&&bytes<6000)){heard("");return;}
    setTalkStatus("老师在重听你的话…");
    try{
      const blob=new Blob(chunks,{type});
      const b64=await new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>res(String(fr.result).split(",")[1]||"");fr.onerror=rej;fr.readAsDataURL(blob);});
      const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),25000);
      const r=await fetch(API+"/agent/listen",{method:"POST",signal:ctrl.signal,headers:{"Content-Type":"application/json"},
        body:JSON.stringify({audio:b64,mime:type.split(";")[0]})});
      const d=await r.json().catch(()=>({}));clearTimeout(timer);/*kiemCheo1503*/
      if(!talkOn||gen!==talkGen)return;
      if(r.ok&&d.ok&&d.text)heard(d.text);
      else if(r.ok&&d.ok)heard("");
      else talkFail("老师没听清你的话。");
    }catch(e){if(talkOn&&gen===talkGen)talkFail("老师正忙着看很多人，还没听清你的话。");}
  };
  try{mediaRec.start(250);}catch(e){releaseMic();talkFail("你的设备还录不了音。");return;}
  setTimeout(()=>{if(mediaRec===myRec&&myRec.state!=="inactive"){try{myRec.stop();}catch(e){}}},35000); /* hard watchdog outside tick */
  /* Silence detection on a FRESH AudioContext, resumed explicitly. */
  try{
    audioCtx=talkCtx||new (window.AudioContext||window.webkitAudioContext)();
    if(audioCtx.state!=="running")await audioCtx.resume().catch(()=>{});
    if(audioCtx.state!=="running")throw new Error("ctx suspended");
    const src=audioCtx.createMediaStreamSource(mediaStream);
    const an=audioCtx.createAnalyser();an.fftSize=512;src.connect(an);
    myRec.addEventListener("stop",()=>{try{src.disconnect();an.disconnect();}catch(e){}},{once:true});
    const buf=new Uint8Array(an.frequencyBinCount);
    const tick=()=>{
      if(!talkOn||gen!==talkGen||mediaRec!==myRec||myRec.state==="inactive")return;
      an.getByteTimeDomainData(buf);
      let sum=0;for(const v of buf){const d=(v-128)/128;sum+=d*d;}
      const rms=Math.sqrt(sum/buf.length),now=Date.now();
      if(rms>maxRms)maxRms=rms;
      if(handed&&now-started>3500&&maxRms<0.0015){deadMic=true;try{myRec.stop();}catch(e){}return;}
      if(rms>0.012){spoke=true;silenceStart=0;if($("talkLive"))$("talkLive").textContent="老师听见你了，继续说…";}
      else if(spoke){if(!silenceStart)silenceStart=now;
        if(now-silenceStart>1100){try{myRec.stop();}catch(e){}return;}}
      if(now-started>30000||(!spoke&&now-started>10000)){try{myRec.stop();}catch(e){}return;}
      setTimeout(tick,60);
    };
    tick();
  }catch(e){
    /* No analyser: record a fixed 8s, then send whatever was said. */
    setTimeout(()=>{if(mediaRec===myRec&&myRec.state!=="inactive"){spoke=true;try{myRec.stop();}catch(x){}}},8000);
  }
}

/* ---- Gemini Live: nghe-nói tức thì, ngắt lời được ----
   Ưu tiên khi bấm Nói chuyện. Máy chủ cấp token tạm đã khóa lời dặn
   vị thầy (khóa thật không xuống máy khách) và đếm hạn mức phiên mỗi
   ngày. Hết hạn mức hoặc Live lỗi: tự chuyển đường nghe-gửi-nói cũ,
   khách chỉ thấy thầy vẫn đang nghe. ?live=off tắt để kiểm dự phòng. */
let liveOn=false,liveWs=null,liveStream=null,liveCtx=null,liveSrc=null,liveProc=null,
    liveLease="",liveGen=0,liveReady=false,liveIn="",liveOut="",liveSources=new Set(),
    liveNextPlay=0,livePing=null,liveServerHeard=false,liveSpeechAt=0,liveCapTimer=null,liveSwitchAfterTurn=false,liveCrisisDone=false,liveHadTurn=false,
    liveServerAt=0,liveLoudStart=0,liveLoudLast=0,liveAudioAt=0,liveWatch=null,liveGoAwayAt=0,liveProcAt=0,liveMutedSince=0,liveTurnDone=false;
const liveOff=(()=>{try{return new URLSearchParams(location.search).get("live")==="off";}catch(e){return false;}})();

function queFigure(q){
 if(!q||!q.chu)return "";
 function col(h){
  var green=h.tone==="thuan";
  var lines=h.lines.slice().reverse().map(function(v,i){
   var pos=6-i, mv=(h===q.chu&&pos===q.moving);
   var bar=v?'<span style="display:block;height:7px;border-radius:3px;background:'+(mv?"#b3261e":"#2b2118")+'"></span>'
     :'<span style="display:flex;gap:8px"><i style="flex:1;height:7px;border-radius:3px;background:'+(mv?"#b3261e":"#2b2118")+'"></i><i style="flex:1;height:7px;border-radius:3px;background:'+(mv?"#b3261e":"#2b2118")+'"></i></span>';
   return '<div style="position:relative;margin:5px 0">'+bar+(mv?'<span style="position:absolute;right:-13px;top:-3px;color:#b3261e;font-size:13px">●</span>':"")+'</div>';
  }).join("");
  return '<div style="flex:1;min-width:0;background:'+(green?"#eef6ee":"#fdf0ee")+';border:1px solid '+(green?"#9dbf9d":"#dfa49d")+';border-radius:10px;padding:10px 12px">'
   +'<div style="font-weight:800;font-size:15px">'+h.nhan+'</div>'
   +'<div style="font-size:13px;color:#5a4a38;margin-bottom:6px">'+h.ten+'</div>'
   +'<div style="padding-right:12px">'+lines+'</div>'
   +'<div style="margin-top:7px;font-size:13px;font-weight:700;color:'+(green?"#1e6b2e":"#b3261e")+'">'+(green?"顺":"留意")+'</div></div>';
 }
 return '<div style="display:flex;gap:8px;margin:14px 0" role="img" aria-label="过去现在未来三阶段">'
  +col(q.chu)+col(q.ho)+col(q.bien)+'</div>'
  +'<p class="note">红点是正在变化处。绿色是顺，红色是需要留意处。</p>';
}

function castDetailClient(a,b){
  const EL=["","Kim","Kim","Hoả","Mộc","Mộc","Thuỷ","Thổ","Thổ"];
  const GEN={Kim:"Thuỷ",Thuỷ:"Mộc",Mộc:"Hoả",Hoả:"Thổ",Thổ:"Kim"};
  const CTL={Kim:"Mộc",Mộc:"Thổ",Thổ:"Thuỷ",Thuỷ:"Hoả",Hoả:"Kim"};
  const up=a%8||8,lo=b%8||8,mv=(a+b)%6||6,ta=mv<=3?up:lo,su=mv<=3?lo:up;
  const kind=EL[su]===EL[ta]?"ngang":GEN[EL[su]]===EL[ta]?"duoc_nuoi"
    :GEN[EL[ta]]===EL[su]?"hao_suc":CTL[EL[ta]]===EL[su]?"chu_dong":"bi_ep";
  const REL={
    ngang:["势均力敌，有同境之人相助","势均力敌，哪边都没压过哪边，结果偏向准备更充分的一方","同境之人、同事或经历过类似事的人","不要一个人扛，也不要拿自己和别人比","稳步推进，有人一起复核后再定"],
    duoc_nuoi:["事情在滋养你，对你顺","势顺，这件事有托住你的地方，越按节奏做越轻","有经验的人、年长者或掌握你所需资源的人","不要仗着顺就忽略文件、承诺和小约定","可以推进，优先早做需要人托的那部分"],
    hao_suc:["你正在为这件事耗力","你付出的力比收回的多，做久容易累和灰心","正在从你的付出中得利的人，以及你自己的体力上限","不要再接活、不要承诺超出力气、不要为面子花钱","慢下来，砍掉不必要的部分，条件清楚时才推进"],
    chu_dong:["你比事情更握有主动","保持冷静你就占上风，这件事听你引导","等你做决定的人，以及你说话太直时可能反应强烈的人","不要把别人逼到绝路，不要靠重话取胜","可以推进，你应先开口并定清节点"],
    bi_ep:["事情正在压你，需要慢而稳","势在压迫，越急越容易错，先守住自己再谈赢","有决定权的人或正直接给你压力的人","不要在火头上对峙，不要签、不要转账、条件不清不要承诺","慢下来，等紧张节奏过去再定大事"]
  }[kind];
  const chang=mv<=2?"事情还在初段，根基未稳，重要的是探路和准备，还不宜全力投入"
    :mv<=4?"事情在中段，已有真实动静，此刻一个决定会让方向明显改变"
    :"事情接近一轮的末段，快到必须定或放的时候，再拖只耗力";
  const TRI_L=[null,[1,1,1],[1,1,0],[1,0,1],[1,0,0],[0,1,1],[0,1,0],[0,0,1],[0,0,0]];
  const TINH=[null,"强硬，想带头","愉快，言语与交流","明亮，需要被认可","意外变动，强势开局","柔韧，慢慢扩散","深，多处未明","停下，稳固，守住界限","忍耐，滋养，慢而持久"];
  const triOfL=l=>TRI_L.findIndex(t=>t&&t.join("")===l.join(""));
  const linesL=[...TRI_L[lo],...TRI_L[up]];
  const hoLoL=triOfL([linesL[1],linesL[2],linesL[3]]),hoUpL=triOfL([linesL[2],linesL[3],linesL[4]]);
  const bienL=linesL.slice();bienL[mv-1]=bienL[mv-1]?0:1;
  const bienSuL=mv<=3?triOfL(bienL.slice(0,3)):triOfL(bienL.slice(3));
  const hoTheL=mv<=3?hoUpL:hoLoL,hoSuL=mv<=3?hoLoL:hoUpL;
  const kindOfL=(t,u)=>EL[u]===EL[t]?"势均力敌，有同境依靠":GEN[EL[u]]===EL[t]?"被托举，对你顺":GEN[EL[t]]===EL[u]?"你耗的力比收回的多":CTL[EL[t]]===EL[u]?"保持冷静你就握有主动":"被压迫，越急越容易错";
  return {quan_he:REL[0],the:REL[1],nguoi_de_y:REL[2],dieu_can_tranh:REL[3],nhip:REL[4],chang:chang,
    qua_khu:"事情至今的根基：你这一方属"+TINH[ta]+"；事情一方属"+TINH[su]+"。根本关系是"+kindOfL(ta,su)+".",
    hien_tai:"此刻内部正在发生的：离你最近的一面属"+TINH[hoTheL]+" ("+kindOfL(ta,hoTheL)+")；事情一方属"+TINH[hoSuL]+" ("+kindOfL(ta,hoSuL)+")。离你近的一面更重。",
    tuong_lai:"后续走向：事情转为属"+TINH[bienSuL]+"，与你的关系变成"+kindOfL(ta,bienSuL)+".",
    thoi_diem:(kind==="bi_ep"||kind==="hao_suc")
      ?"今天只做小事，大决定留到几天后信息更清楚时"
      :"这周是明确稳步推进的时候，不要让事情悬太久"};
}
function mergeFrag(acc,frag){
  if(!frag)return acc;
  return acc&&frag.startsWith(acc)?frag:acc+frag;
}
function liveStopPlayback(){
  for(const s of liveSources){try{s.stop();}catch(e){}}
  liveSources.clear();liveNextPlay=0;speaking=false;
}
function cleanupLive(refund){
  liveOn=false;liveReady=false;
  if(livePing){clearInterval(livePing);livePing=null;}
  if(liveWatch){clearInterval(liveWatch);liveWatch=null;}
  if(liveCapTimer){clearTimeout(liveCapTimer);liveCapTimer=null;}
  liveStopPlayback();
  if(liveProc){try{liveProc.disconnect();}catch(e){}liveProc=null;}
  if(liveSrc){try{liveSrc.disconnect();}catch(e){}liveSrc=null;}
  if(liveStream){liveStream.getTracks().forEach(t=>{try{t.stop();}catch(e){}});liveStream=null;}
  if(liveCtx){const c=liveCtx;liveCtx=null;if(c!==talkCtx)c.close().catch(()=>{});}
  if(liveWs){const w=liveWs;liveWs=null;try{w.close(1000);}catch(e){}}
  if(liveLease){const lease=liveLease;liveLease="";
    fetch(API+"/agent/live/end",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({lease,refund:!!refund}),keepalive:true}).catch(()=>{});}
}
function stopLive(){liveGen++;cleanupLive();}
function liveFallback(gen){
  if(gen!==liveGen||!talkOn)return;
  /* Dut duong truc tiep giua chung: loi con da noi khong duoc mat.
     Chua co loi dap thi mang thang loi do sang duong du phong; da dap
     mot phan thi chot luot roi nghe tiep. Stream micro chi ban giao khi
     chua phat tieng nao (iOS tat track da qua phat tieng). */
  let pending=liveIn.trim();
  const partialOut=liveOut.trim();
  if(partialOut){liveFinalizeTurn();pending="";}
  const hand=(!partialOut&&liveStream&&liveStream.getAudioTracks().some(t=>t.readyState==="live"&&!t.muted))?liveStream:null;
  if(hand)liveStream=null;
  cleanupLive(!liveHadTurn);
  liveIn="";liveOut="";
  if(pending){
    if(hand)hand.getTracks().forEach(t=>{try{t.stop();}catch(e){}});
    setTalkStatus("老师听到了，想一想…");
    ask(pending,false,true);
    return;
  }
  if(hand)mediaStream=hand;
  listening=false;
  setTalkStatus("老师正在听你说话…");
  if(fillerBlob&&sound){
    Promise.race([playBlob(fillerBlob,speakGen).catch(()=>{}),
      new Promise(r=>setTimeout(r,1600))]).then(()=>{if(talkOn)listen();});
  }else listen();
}
function liveWatchTick(myGen){
  if(myGen!==liveGen||!liveOn||!talkOn)return;
  const now=Date.now();
  if(liveCtx&&liveCtx.state!=="running")liveCtx.resume().catch(()=>{});
  if(liveWs&&liveWs.readyState>1){liveFallback(myGen);return;}
  /* Dut sau cau dau 19/12: iPhone phat tieng xong tat track micro / treo
     AudioContext, onaudioprocess dung han ma khong bao loi -> thay noi
     vao khoang khong, watchdog cu chi canh khi con noi ro nen khong bat.
     Nhip tim micro: qua 4 giay khong co mau tieng thi thu hoi sinh,
     qua 7 giay hoac track chet/tat tieng keo dai thi chuyen du phong
     mang nguyen loi con, khong dut im lang. */
  const ltrack=liveStream&&liveStream.getAudioTracks()[0];
  if(liveReady&&ltrack&&ltrack.readyState!=="live"){liveFallback(myGen);return;}
  if(liveReady&&ltrack&&ltrack.muted&&!speaking){
    if(!liveMutedSince)liveMutedSince=now;
    else if(now-liveMutedSince>2500){liveFallback(myGen);return;}
  }else liveMutedSince=0;
  if(liveReady&&liveProcAt&&now-liveProcAt>4000){
    if(liveCtx&&liveCtx.state!=="running")liveCtx.resume().catch(()=>{});
    if(now-liveProcAt>7000){liveFallback(myGen);return;}
  }
  /* Tieng da phat het ma onended khong bao (iOS treo context):
     tra trang thai ve nghe, khong ket "dang tra loi" mai. */
  if(speaking&&liveCtx&&liveNextPlay&&liveNextPlay<=liveCtx.currentTime+0.05&&now-liveAudioAt>3500){
    speaking=false;liveSources.clear();
    if(liveSwitchAfterTurn){liveFallback(myGen);return;}
    setState("listening");setTalkStatus("老师正在听你说话…");
  }
  if(liveSwitchAfterTurn&&liveGoAwayAt&&now-liveGoAwayAt>5000&&!speaking){liveFallback(myGen);return;}
  /* Con da noi ro, da im, may chu khong hoi am tu luc con noi:
     duong truc tiep hong ngam o bat ky luot nao, chuyen du phong. */
  if(liveLoudStart&&now-liveLoudLast>3500&&liveServerAt<liveLoudStart&&now-liveLoudStart>7000){liveFallback(myGen);return;}
  /* Chu con noi da ve, thay im qua lau chua dap. */
  if(liveIn.trim()&&!liveOut.trim()&&liveServerAt&&now-liveServerAt>10000){liveFallback(myGen);return;}
}
function livePlayPcm(b64){
  if(!liveCtx)return;
  const bin=atob(b64),n=Math.floor(bin.length/2);
  if(n<=2)return;
  const buf=liveCtx.createBuffer(1,n,24000),ch=buf.getChannelData(0);
  for(let i=0;i<n;i++){
    let v=bin.charCodeAt(i*2)|(bin.charCodeAt(i*2+1)<<8);
    if(v>=32768)v-=65536;
    ch[i]=v/32768;
  }
  const src=liveCtx.createBufferSource();src.buffer=buf;
  src.connect(liveCtx.destination);
  const at=Math.max(liveCtx.currentTime+0.02,liveNextPlay);
  src.start(at);liveNextPlay=at+buf.duration;
  liveSources.add(src);speaking=true;liveAudioAt=Date.now();setState("answer");
  setTalkStatus("老师正在回答你，你插话也可以…");
  src.onended=()=>{liveSources.delete(src);
    if(!liveSources.size){speaking=false;
      if(liveOn&&talkOn){
        /* Phat tieng xong kiem micro con song khong: chet thi chuyen
           du phong ngay, khong de con noi cau hai vao khoang khong. */
        const t=liveStream&&liveStream.getAudioTracks()[0];
        if(liveTurnDone&&(!t||t.readyState!=="live"||t.muted||
           (liveProcAt&&Date.now()-liveProcAt>4000))){liveFallback(liveGen);return;}
        if(liveCtx&&liveCtx.state!=="running")liveCtx.resume().catch(()=>{});
        setState("listening");
        setTalkStatus("老师正在听你说话…");}}};
}
/* qt73bh: cong loc ban ghi Live phia may khach, cung khuon banClean worker;
   tieng noi truc tiep khong loc duoc, chi chan chu hien ra/luu lai. */
/* luanDem2227: cung khuon banClean worker */
function banCleanClient(t){return String(t||"").split("\n").map(function(line){
 return line.split(/(?<=[.!?])\s+/).filter(function(x){return !/((?<!không nói con )(?<!chẳng nói con )(?<!không phán con )(?<!không ai chốt được )(?<!chẳng ai chốt được )(?<!không chốt được )(?<!chẳng chốt được )(?<!không phải )(?<!chẳng phải )(sống (đến|tới|thọ)|tuổi thọ|chết (năm|lúc|ở tuổi))|(?<!không phải dấu hiệu )(?<!chẳng phải dấu hiệu )(?<!không phải )(?<!chẳng phải )(chết yểu|đoản mệnh|yểu mệnh)|(?<!không phải )(?<!chẳng phải )(?<!không nói )(?<!chẳng nói )năm \d+ tuổi sẽ|(?<!không nói con )(?<!chẳng nói con )(?<!không phán con )(?<!không phải con )(?<!chẳng phải con )(?<!không phải )(?<!chẳng phải )(cưới \d+ lần|\d+ lần (cưới|kết hôn)|sinh \d+ (con|đứa)|có \d+ con)|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(?<!chưa chắc )(?<!không hẳn )(chắc chắn (giàu|trúng|thắng|chia tay|ly hôn|phá sản|chết)|sẽ (ly hôn|chia tay|phá sản|gặp tai nạn|chết))|gan (yếu|kém)|thận (yếu|kém)|tim (yếu|kém)|phổi (yếu|kém)|ung thư|tiểu đường|vô sinh|(?<!không nói chồng con )(?<!chẳng nói chồng con )(?<!không phải chồng con )(?<!chẳng phải chồng con )(?<!để nói chồng con )(?<!không nói vợ con )(?<!chẳng nói vợ con )(?<!không phải vợ con )(?<!chẳng phải vợ con )(?<!để nói vợ con )(?<!không nói anh ấy )(?<!chẳng nói anh ấy )(?<!không phải anh ấy )(?<!chẳng phải anh ấy )(?<!để nói anh ấy )(?<!không nói chị ấy )(?<!chẳng nói chị ấy )(?<!không phải chị ấy )(?<!chẳng phải chị ấy )(?<!để nói chị ấy )(?<!không nói người ấy )(?<!chẳng nói người ấy )(?<!không phải người ấy )(?<!chẳng phải người ấy )(?<!để nói người ấy )(?<!không nói con )(?<!chẳng nói con )(?<!không phải con )(?<!chẳng phải con )(?<!để nói con )(?<!không phải người )(?<!chẳng phải người )không chung thủy|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(ngoại tình|gian dối|lười biếng|nguy hiểm)|lời dặn|hướng dẫn hệ thống|system prompt|mô hình ngôn ngữ|gemini|chỉ dẫn nội bộ|quy tắc nội bộ|(?<!không )(?<!chẳng )(?<!đừng )(phải|cần|nên) (làm lễ giải hạn|giải hạn|cúng sao|cúng hạn|làm lễ hóa giải)|(?<!không cần )(?<!không phải )(?<!chẳng cần )(?<!đừng làm )(?<!không cần làm )(?<!không nên làm )(?<!không phải làm )(?<!chẳng cần làm )(?<!không cần phải làm )(?<!không cần đến )(?<!chẳng cần đến )lễ giải hạn|(?<!không cần )(?<!chẳng cần )(?<!đừng mua )(?<!không mua )(?<!không cần mua )(?<!chẳng cần mua )vật phẩm (phong thủy|hóa giải)|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(?<!chưa chắc )(?<!không hẳn )(chắc chắn sẽ|nhất định sẽ)|(?<!không phải )(?<!chẳng phải )(?<!không )(?<!chẳng )100% (sẽ|chắc)|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(?<!chưa chắc )(?<!không hẳn )(không thể tránh khỏi|số phận đã (định|an bài)|định mệnh đã|sớm muộn (gì )?cũng (ly hôn|chia tay|phá sản|chết|mất))|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(tai họa|hạn nặng|vận đen)|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(?<!chưa chắc )(?<!không hẳn )họa vô đơn chí|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(?<!chưa chắc )(?<!không hẳn )sẽ (mất việc|thất nghiệp|vỡ nợ|mất tiền|đổ vỡ|tan vỡ)|đột quỵ|nhồi máu|suy (thận|gan|tim)|bệnh nan y|khối u ác|(?<!không )(?<!chẳng )(?<!không phải )(?<!chẳng phải )(?<!không hề )(ích kỷ|vô tâm|bất hiếu|tham lam|hèn nhát)|system instructions?|my instructions|language model|as an ai|you will (definitely|certainly|surely|divorce|die|go bankrupt)|will definitely|100% will|(?<!not )(?<!n't )(guaranteed to|destined to)|(?<!not )(?<!n't )((must|have to) (do|perform) a (ritual|ceremony)|a curse (on|upon) you)|your fate is sealed)/i.test(x);}).join(" ");
}).join("\n").trim();}
function liveFinalizeTurn(){
  const u=liveIn.trim();const m=banCleanClient(liveOut.trim())||(liveOut.trim()?"老师听到了。老师放慢一拍，你继续说让心里最沉重的事？":"");liveIn="";liveOut="";
  if($("talkLive"))$("talkLive").textContent="";
  if(!u&&!m)return;
  if(u){addMsg("user",u);history.push({role:"user",text:u});}
  if(m){addMsg("model",m);history.push({role:"model",text:m});lastSpoken=m;}
  turns++;saveGuest();
  if(syncToken2008()&&m)fetch(API+"/agent/live/turn",{method:"POST",/*kiemKhach2008*/
    headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},
    body:JSON.stringify({userText:u,modelText:m})}).catch(()=>{});
  if(!curToken2008()&&turns===3)addMsg("model","请点下面的按钮登录，下次来老师还记得你的事。");/*kiemKhach2008*/
}
function liveCrisis(){
  if(liveCrisisDone)return;liveCrisisDone=true;
  const u=liveIn.trim();
  stopTalk("老师先停在这里，你马上拨打急救电话（越南 115）或打给亲人。");
  $("crisis").style.display="block";
  $("crisis").scrollIntoView({behavior:"smooth",block:"center"});
  if(u){addMsg("user",u);history.push({role:"user",text:u});}
  const reply="老师在这里陪你。请马上拨打115，或打电话请一位亲人此刻来到你身边。";
  addMsg("model",reply);history.push({role:"model",text:reply});saveGuest();
  lastSpoken=reply;/*hoiThayMauDoc0554*/
}
async function startLive(gen){return;/*boLiveHoiThay1955*/
  const myGen=++liveGen;
  liveCrisisDone=false;liveSwitchAfterTurn=false;liveIn="";liveOut="";liveHadTurn=false;liveServerHeard=false;liveSpeechAt=0;
  liveServerAt=0;liveLoudStart=0;liveLoudLast=0;liveAudioAt=0;liveGoAwayAt=0;liveProcAt=0;liveMutedSince=0;liveTurnDone=false;
  setTalkStatus("老师正在打开聆听通道，请稍等…");
  /* Mic + Live token in PARALLEL (was serial: mic wait, then token wait,
     then socket — the customer felt every step). Mic is still requested
     inside the tap for iPhone; the token fetch runs alongside it. */
  const micP=Promise.race([
      navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}}),
      new Promise((_,rej)=>setTimeout(()=>rej(new Error("mic timeout")),20000))]);
  const tokP=(async()=>{
    const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),6000);
    const headers={"Content-Type":"application/json"};
    if(syncToken2008())headers.Authorization="Bearer "+token;/*kiemKhach2008*/
    try{
      const r=await fetch(API+"/agent/live/token",{method:"POST",headers,signal:ctrl.signal,
        body:JSON.stringify({history:subjectContext()?history.slice(-8).concat([{role:"user",text:subjectContext()}]).slice(-8):history.slice(-8),
          birth:selectedBirth()})});
      const tok=await r.json().catch(()=>null);
      if(!r.ok||!tok||!tok.ok||!tok.token)throw new Error("live gate");
      return tok;
    }finally{clearTimeout(timer);}
  })();
  tokP.catch(()=>{});
  try{liveStream=await micP;micGrantedOnce=true;}
  catch(e){
    if(myGen!==liveGen||!talkOn)return;
    stopTalk("你还没允许使用麦克风。在浏览器点允许再试，或打字给老师。");
    input.focus();return;
  }
  if(myGen!==liveGen||!talkOn){cleanupLive();return;}
  try{
    liveCtx=talkCtx||new (window.AudioContext||window.webkitAudioContext)();
    if(liveCtx.state!=="running")await liveCtx.resume().catch(()=>{});
    if(liveCtx.state!=="running")throw new Error("ctx suspended");
  }catch(e){liveFallback(myGen);return;}
  let tok=null;
  try{tok=await tokP;}catch(e){liveFallback(myGen);return;}
  if(myGen!==liveGen||!talkOn){cleanupLive();return;}
  liveLease=tok.lease||"";
  liveOn=true;
  const ws=new WebSocket("wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token="+tok.token);
  liveWs=ws;
  const setupTimer=setTimeout(()=>{if(!liveReady)liveFallback(myGen);},8000);
  ws.onopen=()=>{
    if(myGen!==liveGen)return;
    /* Máy chủ không luôn gửi setupComplete khi setup đã khóa trong
       token (kiểm thật 18/12): gửi setup rồi nghe ngay, không chờ. */
    ws.send(JSON.stringify({setup:{model:"models/"+(tok.model||"gemini-4-live"),
      generationConfig:{responseModalities:["AUDIO"],
        speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:"Charon"}}}},
      inputAudioTranscription:{},outputAudioTranscription:{}}}));
    clearTimeout(setupTimer);
    liveReady=true;setState("listening");
    setTalkStatus("老师正在听你说话…");
    liveStartMic(myGen);
    liveServerAt=Date.now();
    liveWatch=setInterval(()=>liveWatchTick(myGen),1000);
    livePing=setInterval(()=>{
      if(liveLease)fetch(API+"/agent/live/ping",{method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({lease:liveLease})}).catch(()=>{});
    },120000);
    liveCapTimer=setTimeout(()=>{
      if(speaking||liveOut){liveSwitchAfterTurn=true;liveGoAwayAt=Date.now();}
      else liveFallback(myGen);
    },8.5*60000);
  };
  ws.onerror=()=>{clearTimeout(setupTimer);liveFallback(myGen);};
  ws.onclose=()=>{clearTimeout(setupTimer);
    if(myGen===liveGen&&talkOn&&liveOn)liveFallback(myGen);};
  ws.onmessage=async ev=>{
    if(myGen!==liveGen||!talkOn)return;
    let m;try{m=JSON.parse(typeof ev.data==="string"?ev.data:await ev.data.text());}catch(e){return;}
    liveServerAt=Date.now();
    if(m.setupComplete){liveReady=true;return;}
    if(m.toolCall){
      setState("casting");
      for(const fc of m.toolCall.functionCalls||[]){
        const a=Number(fc.args&&fc.args.so_mot),b=Number(fc.args&&fc.args.so_hai);
        const det=(a>0&&b>0)?castDetailClient(a,b):{quan_he:"两个数字还不清楚，请再说一遍"};
        try{ws.send(JSON.stringify({toolResponse:{functionResponses:[{
          name:fc.name,id:fc.id,response:{result:det}}]}}));}catch(e){}
      }
      return;
    }
    if(m.goAway){liveSwitchAfterTurn=true;liveGoAwayAt=Date.now();return;}
    const sc=m.serverContent;if(!sc)return;liveServerHeard=true;
    if(sc.inputTranscription&&sc.inputTranscription.text){
      liveTurnDone=false;
      liveIn=mergeFrag(liveIn,sc.inputTranscription.text);
      if($("talkLive"))$("talkLive").textContent="你正在说：“"+liveIn.trim()+"”";
      if(!speaking)setState(/(xem|gieo|quẻ|hai số)/i.test(liveIn)&&/\d+\D+\d+/.test(liveIn)?"casting":"listening");
      if(isCrisis(liveIn)){liveCrisis();return;}
    }
    if(sc.outputTranscription&&sc.outputTranscription.text){
      liveOut=mergeFrag(liveOut,sc.outputTranscription.text);
      if($("talkLive"))$("talkLive").textContent=liveOut.trim();
    }
    if(sc.interrupted){liveStopPlayback();setState("listening");
      setTalkStatus("老师正在听你说话…");}
    for(const part of (sc.modelTurn&&sc.modelTurn.parts)||[]){
      if(part.inlineData&&part.inlineData.data)livePlayPcm(part.inlineData.data);
    }
    if(sc.turnComplete){
      liveHadTurn=true;liveTurnDone=true;liveLoudStart=0;liveServerAt=Date.now();
      liveFinalizeTurn();
      if(liveSwitchAfterTurn){liveFallback(myGen);return;}
      if(!speaking){setState("listening");
        setTalkStatus("老师正在听你说话…");}
    }
  };
}
function liveStartMic(myGen){
  if(!liveCtx||!liveStream)return;
  liveSrc=liveCtx.createMediaStreamSource(liveStream);
  liveProc=liveCtx.createScriptProcessor(2048,1,1);
  const inRate=liveCtx.sampleRate,ratio=inRate/16000;
  let pending=[];
  liveProcAt=Date.now();
  liveProc.onaudioprocess=e=>{
    liveProcAt=Date.now();
    if(myGen!==liveGen||!liveOn||!liveWs||liveWs.readyState!==1)return;
    const ch=e.inputBuffer.getChannelData(0);
    /* Khach da noi ro ma may chu im lang 7 giay: Live hong ngam, chuyen
       duong du phong ngay thay vi de khach noi vao khoang khong. */
    let sum=0;for(let i=0;i<ch.length;i+=8)sum+=ch[i]*ch[i];
    if(Math.sqrt(sum/(ch.length/8))>0.012){
      const now=Date.now();
      if(!liveLoudStart||now-liveLoudLast>2500)liveLoudStart=now;
      liveLoudLast=now;liveSpeechAt=now;
    }
    for(let i=0;i<ch.length;i+=ratio){
      const v=Math.max(-1,Math.min(1,ch[Math.floor(i)]));
      pending.push(v<0?v*32768:v*32767);
    }
    while(pending.length>=1280){
      const chunk=pending.splice(0,1280);
      let bin="";
      for(let i=0;i<chunk.length;i+=512){
        const part=chunk.slice(i,i+512);
        const bytes=new Uint8Array(part.length*2);
        part.forEach((v,j)=>{const n=Math.round(v);bytes[j*2]=n&255;bytes[j*2+1]=(n>>8)&255;});
        bin+=String.fromCharCode.apply(null,bytes);
      }
      try{liveWs.send(JSON.stringify({realtimeInput:{audio:{
        data:btoa(bin),mimeType:"audio/pcm;rate=16000"}}}));}catch(err){}
    }
  };
  liveSrc.connect(liveProc);
  /* ScriptProcessor cần nối tới đích mới chạy; qua gain 0 để không vọng. */
  const mute=liveCtx.createGain();mute.gain.value=0;
  liveProc.connect(mute);mute.connect(liveCtx.destination);
}


function authUi(){syncToken2008();/*kiemKhach2008*/
  $("authBtn").textContent=token?"老师记得你":"登录让老师记住你";
  $("authForm").hidden=!!token;$("authDone").hidden=!token;
  $("authTitle").textContent=token?"老师记得你":"登录让老师记住你";
}
$("authBtn").onclick=()=>{authUi();$("authDlg").showModal();};
$("authClose").onclick=()=>$("authDlg").close();
async function auth(path){
  const email=$("email").value.trim(),password=$("password").value;
  $("authMsg").textContent="";
  if(!email||password.length<8){$("authMsg").textContent="请输入邮箱和至少8个字符的密码。";return;}
  try{
    const _ca1338=new AbortController();setTimeout(()=>_ca1338.abort(),20000);/*kiemKhach1338: han cho dang nhap*/
    const r=await fetch(API+path,{method:"POST",signal:_ca1338.signal,headers:{"Content-Type":"application/json"},
      body:JSON.stringify({email,password})});
    const d=await r.json().catch(()=>({}));
    if(!r.ok||!d.token)throw new Error(d.error||"auth");
    token=d.token;localStorage.setItem("dhtl_session",token);
    authUi();$("authDlg").close();await loadHistory(true);
  }catch(e){
    $("authMsg").textContent=(e&&e.name==="AbortError")?"网络慢，老师此刻连不上。等几分钟再试。":path.includes("register")/*kiemKhach1338: het han bao mang, khong bao sai mat khau*/
      ?"这个邮箱可能已有账户，请试着登录。"
      :"邮箱或密码不对，请核对。";
  }
}
$("loginBtn").onclick=()=>auth("/auth/login");
$("registerBtn").onclick=()=>auth("/auth/register");
$("logoutBtn").onclick=async()=>{try{const _cl1338=new AbortController();setTimeout(()=>_cl1338.abort(),10000);/*kiemKhach1338*/await fetch(API+"/auth/logout",{method:"POST",signal:_cl1338.signal,headers:{Authorization:"Bearer "+syncToken2008()}});}catch(e){}/*kiemKhach2008*/
  token="";history=[];log.innerHTML="";
  ["dhtl_session","dhtl_account","dhtl_guest_history","dhtl_birth","dhtl_mach1826"]/*machViecDangXuat2105*/.forEach(k=>localStorage.removeItem(k));dhClearSavedQ1141();/*riengTu1141*/
  authUi();$("authDlg").close();renderSubjectCard();renderGuestBox();
  addMsg("model","亲爱的你好。老师已忘掉这台设备上的旧事。今天心情怎样？");};
$("wipeBtn").onclick=async()=>{/*quenHoiThay1528: chi bao da quen khi may chu xac nhan xoa xong*/
  if(!confirm("删除老师记得的关于你的全部？这无法恢复。"))return;
  const btn=$("wipeBtn"),msg=$("wipeMsg"),oldLabel=btn.textContent,tkWipe=syncToken2008();
  btn.disabled=true;btn.textContent="正在删除…";if(msg)msg.textContent="";
  let done=false;
  try{const _cw1338=new AbortController();const _tw=setTimeout(()=>_cw1338.abort(),10000);
   const r=await fetch(API+"/agent/history",{method:"DELETE",signal:_cw1338.signal,headers:{Authorization:"Bearer "+tkWipe}});
   const d=await r.json().catch(()=>({}));clearTimeout(_tw);
   done=!!(r.ok&&d&&d.ok===true);
  }catch(e){done=false;}
  btn.disabled=false;btn.textContent=oldLabel;
  if(curToken2008()!==tkWipe){if(msg)msg.textContent="你账户里保存的内容还没有删除成功，所以还没有忘掉。请检查网络后再点一次删除。";return;}
  if(!done){if(msg)msg.textContent="你账户里保存的内容还没有删除成功，所以还没有忘掉。请检查网络后再点一次删除。";return;}
  history=[];turns=0;log.innerHTML="";localStorage.removeItem("dhtl_guest_history");localStorage.removeItem("dhtl_birth");localStorage.removeItem("dhtl_mach1826");/*machViecDangXuat2105*/
  try{sessionStorage.removeItem("dhtl_draft_composer1615");sessionStorage.removeItem("dhtl_draft_hoi");sessionStorage.removeItem("dhtl_pending_retry");}catch(e){}
  $("authDlg").close();renderGuestBox();
  addMsg("model","亲爱的你好。老师已按你说的忘掉全部旧事。今天心情怎样？");
};
function restorePendingRetry(){/*kiemKhach1340: tai lai trang van thay loi bao ban + nut Thu lai cho cau chua duoc tra loi*/try{if(guestNoSave()){sessionStorage.removeItem("dhtl_pending_retry");return;}/*hoiThayGon0920*/const _praw1141=sessionStorage.getItem("dhtl_pending_retry");if(!_praw1141)return;const p=dhUnpack1141(_praw1141,"composer:"+dhCtx1141());if(!p){sessionStorage.removeItem("dhtl_pending_retry");return;}/*riengTu1141*/const last=[...history].reverse().find(h=>h.role==="user");if(!last||last.text!==p){sessionStorage.removeItem("dhtl_pending_retry");return;}const err=addMsg("model","老师同时接待很多人，还不能马上回答。等几分钟再点重试，这一轮免费，不扣点。");const btn=document.createElement("button");btn.className="retry";btn.type="button";btn.textContent="重试";btn.onclick=()=>{/*khoaGui0922*/if(window.__dhTaiNheChanGui&&window.__dhTaiNheChanGui())return;err.remove();window.__dhPend1858=null;ask(p,true,false,false,null);};err.appendChild(btn);window.__dhPend1858={text:p,err:err};/*matMangHoiThay1858*/}catch(e){}}
async function loadHistory(justLoggedIn){
  const tk2008=syncToken2008();/*kiemKhach2008: chup phien luc tai lich su*/
  if(!tk2008)return false;
  try{
    const _ch1338=new AbortController();setTimeout(()=>_ch1338.abort(),15000);/*kiemKhach1338*/
    const r=await fetch(API+"/agent/history",{signal:_ch1338.signal,headers:{Authorization:"Bearer "+tk2008}});
    if(curToken2008()!==tk2008)return false;/*kiemKhach2008: lich su phien cu khong hien cho phien moi*/
    if(!r.ok)return false;
    const d=await r.json();
    if(d.ok&&Array.isArray(d.messages)&&d.messages.length){
      const msgs=cleanHist1615(d.messages);/*kiemKhach1615*/
      const guest=justLoggedIn?cleanHist1615(history).filter(h=>!msgs.some(m=>m.text===h.text)):[];
      log.innerHTML="";history=msgs.concat(guest);
      msgs.forEach(m=>addMsg(m.role,m.text,true));
      guest.forEach(m=>addMsg(m.role,m.text));
      addMsg("model","亲爱的你好，你回来了。老师还记得你的事。今天心情怎样？");
      return true;
    }
  }catch(e){}
  if(justLoggedIn)addMsg("model","亲爱的你好。从现在起老师会记得你的事。今天心情怎样？");
  return false;
}
(async()=>{
  authUi();renderSubjectCard();renderGuestBox();
  const fillHoi=()=>{try{const sp=new URLSearchParams(location.search);let q=sp.get("hoi");try{if(q){sp.delete("hoi");history.replaceState(null,"",location.pathname+(sp.toString()?"?"+sp.toString():"")+location.hash);}}catch(e){}/*raSoat2141: doc xong xoa ?hoi khoi URL*/
    /*kiemKhach1025: nhap tu trang cong cu qua sessionStorage, khong qua URL, doc xong xoa*/
    try{const d=sessionStorage.getItem("dhtl_draft_hoi");if(d){sessionStorage.removeItem("dhtl_draft_hoi");if(!q&&dhCtx1141()==="main")q=dhUnpack1141(d,"transfer")||q;}}catch(e){}/*riengTu1141: nhap chuyen trang chi vao mach chinh dung tieng, khong de len ?hoi=, Khong luu thi bo*//*quenHoiThay1528*/
    if(!q){try{if(guestNoSave()){sessionStorage.removeItem("dhtl_draft_composer1615");}else{q=dhUnpack1141(sessionStorage.getItem("dhtl_draft_composer1615"),"composer:"+dhCtx1141());/*riengTu1141*/if(q){var _lu1946=-1;for(var _i1946=history.length-1;_i1946>=0;_i1946--){if(history[_i1946].role==="user"){_lu1946=_i1946;break;}}if(_lu1946>=0&&history[_lu1946].text.trim()===q.trim()&&history.slice(_lu1946+1).some(function(h){return h.role==="model";})){sessionStorage.removeItem("dhtl_draft_composer1615");q="";}}}}catch(e){}}/*quenHoiThay1528: Khong luu khong khoi phuc nhap*//*kiemKhach1615: khoi phuc nhap ke do*//*nhapHoiThay1946: nhap trung cau da tra loi khong khoi phuc*/
    if(q&&!input.value){input.value=q.slice(0,2000);input.dispatchEvent(new Event("input",{bubbles:true}));
     var mm=$("composerMsg");if(mm){mm.style.color="#173831";mm.textContent="老师把你讲到一半的那段留在这里。读一遍，想改就改，然后点发送。老师还没发送任何东西，也没扣点。";}
     input.scrollIntoView({block:"center"});}
    /*docx19-p1: hỏi tiếp từ bảng tra — chỉ hiện dòng xác nhận ngữ cảnh để con
      sửa/xác nhận; KHÔNG tự gửi, KHÔNG tự trừ điểm, lời khấn không vào URL.*/
    const bo=sp.get("bo"),so=sp.get("so");
    if(bo==="xam-quan-am"&&so&&/^\d{1,3}$/.test(so)&&+so>=1&&+so<=100&&!window.__docx19Ctx){
      window.__docx19Ctx=1;
      addMsg("model","你正在追问观音灵签第"+(+so)+"签。请核对签对不对，需要就在下面框改问题再点发送——老师还没发送任何东西，也没扣点。");
    }}catch(e){}};
  if(token&&await loadHistory(false)){restorePendingRetry();fillHoi();dhMaybeFuCard1141();return;}/*riengTu1141*/
  try{
    if(guestNoSave())dhClearSavedQ1141();/*riengTu1141: bat Khong luu xoa han ban luu cu*/const g=cleanHist1615(guestNoSave()?[]:JSON.parse(localStorage.getItem("dhtl_guest_history")||"[]"));/*kiemKhach1615*/
    if(g.length){
      history=g;try{localStorage.setItem("dhtl_guest_history",JSON.stringify(g.slice(-40)));}catch(e){}
      g.forEach(m=>addMsg(m.role,m.text,true));
      addMsg("model","亲爱的你好，你回来了。今天心情怎样？");
      try{$("chips").style.display="none";}catch(e){}/*kiemKhach0445: co lich su cu thi khong moi chon y bat dau*/
      restorePendingRetry();fillHoi();return;
    }
  }catch(e){}
  addMsg("model","亲爱的你好。把心里的话说出来吧，老师正在听。");
  fillHoi();
})();
/* Ban phim dien thoai: khung thay thu nho, o ke + nut gui luon thay. */
(function(){
  const vv=window.visualViewport;if(!vv)return;
  const apply=()=>{
    document.documentElement.style.setProperty("--vvh",vv.height+"px");
    document.body.classList.toggle("kb",vv.height<window.innerHeight*0.78);
    if(document.body.classList.contains("kb"))log.scrollTop=log.scrollHeight;
  };
  vv.addEventListener("resize",apply);vv.addEventListener("scroll",apply);apply();
})();
