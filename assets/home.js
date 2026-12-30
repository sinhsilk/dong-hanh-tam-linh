/*pagespeedTrietDe1358: ma trang chu tach khoi ./, tai song song + nho dem, thu tu chay giu nguyen*/

"use strict";
const API="https://api.lll.vn";
const $=id=>document.getElementById(id);
const log=$("log"),input=$("input");
let history=[],sound=localStorage.getItem("dhtl_sound")!=="0",token=localStorage.getItem("dhtl_session")||"",busy=false,turns=0;

const videos={greeting:$("vGreeting"),listening:$("vListening"),thinking:$("vThinking"),casting:$("vCasting"),answer:$("vAnswer"),comfort:$("vComfort"),ending:$("vEnding")};
function mediaUrl(key){
  const b64=(window.TEACHER_MEDIA||{})[key];if(!b64)return "";
  const bin=atob(b64),bytes=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
  return URL.createObjectURL(new Blob([bytes],{type:"video/mp4"}));
}
/* QT72ob: greeting video (553KB) loads lazily after the page is shown
   (poster image is inline and paints first), on idle or first
   interaction. Weak network / data saver: keep the static poster. */
function weakNet(){const c=navigator.connection;return !!(c&&(c.saveData||/(^|-)2g$/.test(c.effectiveType||"")));}
const reduceMotion=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
const mediaLoaded={},mediaLoading={},mediaQueue=[];
let mediaBusy=false;
/* Tai tuan tu theo uu tien trang thai dang can: 3 video cung luc (~1,7MB)
   tranh bang thong voi tieng noi; trang thai hien tai nhay len dau hang. */
function loadMedia(k){
  if(!document.querySelector(".stage"))return;
  if(mediaLoaded[k]||mediaLoading[k]||weakNet()||reduceMotion)return;
  if(state===k)mediaQueue.unshift(k);else if(!mediaQueue.includes(k))mediaQueue.push(k);
  pumpMedia();
}
function pumpMedia(){
  if(mediaBusy||!mediaQueue.length)return;
  const k=mediaQueue.shift();
  if(mediaLoaded[k]||mediaLoading[k]){pumpMedia();return;}
  mediaBusy=true;mediaLoading[k]=true;
  const sc=document.createElement("script");
  sc.src="assets/teacher/media-"+k+".js?v=20261221videoThay1629";
  sc.onload=()=>{mediaBusy=false;mediaLoaded[k]=true;videos[k].src=mediaUrl(k+".mp4");
    if(state===k)applyState(k);pumpMedia();};
  sc.onerror=()=>{mediaBusy=false;mediaLoading[k]=false;
    if(state===k)showStill(stillFor[k]||"front");pumpMedia();};
  document.head.appendChild(sc);
}
function loadGreeting(){loadMedia("greeting");}
function scheduleGreeting(){
  if("requestIdleCallback" in window)requestIdleCallback(loadGreeting,{timeout:3000});
  else setTimeout(loadGreeting,1200);
}
if(document.readyState==="complete")scheduleGreeting();
else window.addEventListener("load",scheduleGreeting,{once:true});
["pointerdown","keydown","focusin"].forEach(ev=>document.addEventListener(ev,loadGreeting,{once:true,passive:true}));
let lazyLoaded=false;
function loadLazyMedia(){
  if(lazyLoaded||weakNet())return;lazyLoaded=true;
  for(const k of ["listening","thinking","answer","comfort","ending"])loadMedia(k);
}
["focus","pointerdown","keydown"].forEach(ev=>input.addEventListener(ev,loadLazyMedia,{once:true}));
document.querySelectorAll("#chips button").forEach(b=>b.addEventListener("pointerdown",loadLazyMedia,{once:true}));
/* Bo anh chuan 4 goc (thay gui 15:46): chinh dien poster + ba phan tu +
   nghieng + toan canh dinh. Anh goc tai luoi luc ranh; man cho luan phien
   chuyen canh mem, moi trang thai mot goc anh khop khi video chua san sang
   hoac mang yeu. Khong chan vong noi. */
const stillEls={front:$("poster"),threeQuarter:$("stillThreeQuarter"),side:$("stillSide"),wide:$("stillWide")};
const stillFor={greeting:"front",listening:"threeQuarter",thinking:"side",casting:"side",answer:"front",comfort:"threeQuarter",ending:"wide"};
let stillsReady=false,stillsLoading=false,slideIdx=0,slideTimer=null;
const slideOrder=["front","threeQuarter","side","wide"];
function showStill(key){
  for(const k of Object.keys(stillEls))stillEls[k].classList.toggle("on",k===key);
}
function loadStills(){
  if(!document.querySelector(".stage"))return;
  if(stillsReady||stillsLoading||weakNet())return;stillsLoading=true;
  const sc=document.createElement("script");
  sc.src="assets/teacher/stills.js?v=20261218c";
  sc.onload=()=>{stillsReady=true;const d=window.TEACHER_STILLS||{};
    stillEls.threeQuarter.src=d.threeQuarter||"";stillEls.side.src=d.side||"";stillEls.wide.src=d.wide||"";
    startSlideshow();};
  sc.onerror=()=>{stillsLoading=false;};
  document.head.appendChild(sc);
}
function videoShowing(){return Object.values(videos).some(v=>v.classList.contains("on"));}
function startSlideshow(){
  if(slideTimer||!stillsReady)return;
  slideTimer=setInterval(()=>{
    if(reduceMotion||state!=="greeting"||videoShowing()||document.hidden)return;
    slideIdx=(slideIdx+1)%slideOrder.length;showStill(slideOrder[slideIdx]);
  },7000);
}
if("requestIdleCallback" in window)requestIdleCallback(loadStills,{timeout:4000});
else setTimeout(loadStills,1800);
let state="",stateSince=0,pendingState=null,pendingTimer=null;
/* Chuyen canh doi that (thay gop y 16:42): crossfade 1,05s chong hai lop,
   chi doi trang thai o diem yen (ranh gioi nhip ~2,4s) sau khi giu toi thieu
   2,6s, khong cat giua cu dong, khong nhay lien tuc. Chen loi/khung hoang
   duoc uu tien hon (giu toi thieu 0,7s) nhung van mem. Video ra tiep tuc
   chay suot crossfade roi moi dung; toc do phat tu nhien 1x; lap mem o
   cuoi doan bang giam sang nhe truoc diem noi. */
const URGENT={listening:700,thinking:800,casting:800,answer:800,comfort:700,ending:700};
function applyState(s){
  state=s;stateSince=Date.now();loadMedia(s);
  for(const k of Object.keys(videos)){
    const v=videos[k],on=k===s;
    v.playbackRate=1;
    if(on&&reduceMotion){v.classList.remove("on");showStill(stillFor[s]||"front");}
    else if(on&&v.readyState>=2){v.classList.add("on");showStill("__none__");v.play().catch(()=>{});}
    else if(on){showStill(stillFor[s]||"front");
      v.addEventListener("canplay",()=>{if(state===k){v.classList.add("on");showStill("__none__");v.play().catch(()=>{});}},{once:true});
      v.addEventListener("error",()=>{if(state===k)showStill(stillFor[k]||"front");v.classList.remove("on");},{once:true});}
    else if(v.classList.contains("on")){v.classList.remove("on");
      setTimeout(()=>{if(state!==k)v.pause();},1150);}
  }
}
function setState(s){
  if(s===state){pendingState=null;if(pendingTimer){clearTimeout(pendingTimer);pendingTimer=null;}loadMedia(s);return;}
  pendingState=s;loadMedia(s);
  if(pendingTimer)return;
  const tick=()=>{
    pendingTimer=null;
    if(!pendingState||pendingState===state)return;
    const held=Date.now()-stateSince,minHold=URGENT[pendingState]||2600;
    const phase=held%2400,calm=phase<450||held>=5200;
    if(held>=minHold&&(calm||URGENT[pendingState])){
      const next=pendingState;pendingState=null;applyState(next);return;
    }
    pendingTimer=setTimeout(tick,Math.min(450,Math.max(80,minHold-held)));
  };
  tick();
}
for(const v of Object.values(videos)){
  v.addEventListener("timeupdate",()=>{
    if(!v.duration||!v.classList.contains("on"))return;
    const left=v.duration-v.currentTime;
    v.style.opacity=left<0.55?"0.72":"";
  });
}
setState("greeting");
/* Khung thay cuon khoi man hinh hoac tab an: dung video tiet kiem pin,
   quay lai thi chay tiep dung trang thai dang hien. */
let stageVisible=true;
function syncVideoPlayback(){
  const v=videos[state];if(!v)return;
  if(document.hidden||!stageVisible){if(!v.paused)v.pause();}
  else if(v.classList.contains("on")&&v.paused)v.play().catch(()=>{});
}
document.addEventListener("visibilitychange",syncVideoPlayback);
if("IntersectionObserver" in window){
  new IntersectionObserver(es=>{stageVisible=es[0].isIntersecting;syncVideoPlayback();},
    {threshold:0.15}).observe(document.querySelector(".stage")||document.body);
}

function addMsg(role,text,old){
  const d=document.createElement("div");
  d.className="msg "+(role==="user"?"user":"teacher")+(old?" old":"");
  d.textContent=text;log.appendChild(d);log.scrollTop=log.scrollHeight;return d;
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
  const vi=speechSynthesis.getVoices().find(v=>/^vi/i.test(v.lang)&&/nam|minh/i.test(v.name)&&!/hoai|linh|nu/i.test(v.name));
  if(!vi){finish(false);return;}
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);u.voice=vi;u.lang=vi.lang||"vi-VN";u.rate=.9;u.pitch=.85;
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
  $("voiceNote").textContent="Thầy chưa phát được tiếng trên máy của con. Con bấm nút Nghe thầy nói nhé.";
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

const CRISIS=["tự tử","tự sát","tự vẫn","giết mình","muốn chết","không muốn sống","nhảy lầu","nhảy cầu","treo cổ","uống thuốc độc","rạch tay","cắt tay","tự hại","muốn biến mất","kết thúc cuộc đời","chán sống"];
function isCrisis(t){const raw=t.toLowerCase();
  if(["tự tử","tự sát","làm hại mình","tự hại mình"].some(w=>raw.includes(w)))return true;
  const s=raw.replace(/từ từ/gi,"dan dan").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");
  if(/(^|\s)(muon|dinh|sap)\s+tu\s+tu(\s|$|[.,!?])/.test(s)||s.trim()==="tu tu")return true;
  return ["tu sat","lam hai minh","muon chet","khong muon song","khong thiet song","ket lieu","treo co","nhay lau","nhay cau","uong thuoc doc","rach tay","tu hai","muon bien mat","ket thuc cuoc doi","chan song","giet minh"].some(w=>s.includes(w));}
function cleanHist1624(a){/*kiemKhach1624: loc lich su sai kieu + go cau khung hoang da luu cu*/
 if(!Array.isArray(a))return[];
 return a.filter(m=>m&&typeof m.text==="string"&&m.text.trim()&&(m.role==="user"||m.role==="model")&&!isCrisis(m.text))
  .map(m=>({role:m.role,text:m.text.slice(0,4000)}));}
let crisisHidden1624=[],crisisXamOpen1624=false;
function showCrisis1624(){/*kiemKhach1624: hop 115 truoc goi y, an ket qua/goi y cu, lich su sach*/
 history=cleanHist1624(history);saveGuest();
 crisisXamOpen1624=document.body.classList.contains("xamOpen");
 document.body.classList.remove("xamOpen");
 crisisHidden1624=[];
 document.querySelectorAll("#chips,#xamResult,.fuSugg,.fuBtn,.fuText,.fuLoginBox").forEach(el=>{
  if(el.style.display!=="none"){crisisHidden1624.push([el,el.style.display,el.hidden]);el.style.display="none";el.hidden=true;}});
 const c=$("crisis");c.style.display="block";c.scrollIntoView({behavior:"smooth",block:"center"});setState("comfort");}
function hideCrisis1624(){/*kiemKhach1624: da on hon thi khoi phuc dung phan da an*/
 $("crisis").style.display="none";
 crisisHidden1624.forEach(([el,d,h])=>{el.style.display=d;el.hidden=h;});crisisHidden1624=[];
 if(crisisXamOpen1624)document.body.classList.add("xamOpen");crisisXamOpen1624=false;}
$("crisisOk").onclick=()=>{hideCrisis1624();setState("comfort");setTimeout(()=>{if(state==="comfort"&&$("crisis").style.display==="none")setState("greeting");},8000);};

const FALLBACK=[
 "Thầy nghe con đây. Điều gì đang làm lòng con nặng nhất lúc này?",
 "Con kể thêm cho thầy nghe, chuyện này bắt đầu từ khi nào?",
 "Trong chuyện này, điều con sợ nhất là gì?",
 "Hôm nay con chỉ cần làm một việc nhỏ thôi: thở chậm, uống một ly nước, rồi kể thầy nghe tiếp nhé."
];
let fbIdx=0;

let fillerBlob=null,fillerPromise=null;
/*banTho3D2017-raDu: bo tai tieng dem luc ranh, Hoi thay chi nhan tin*/
function prefetchFiller(){
  if(!fillerPromise)fillerPromise=fetchChunk("Ừ, thầy nghe con đây.").then(b=>{fillerBlob=b;return b;}).catch(()=>null);
  return fillerPromise;
}
async function ask(text,isRetry,voice,autoRetried,fu){
  loadLazyMedia();
  if(busy)return false;busy=true;if(!isRetry)turns++;
  if(!isRetry)addMsg("user",text);/*kiemKhach1624: chua push/luu truoc khi kiem khung hoang*/
  if(isCrisis(text)){/*kiemKhach1624: khung hoang khong luu, khong gui vong luan thuong*/
    showCrisis1624();
    const reply="Thầy ở đây với con. Xin con gọi 115 ngay, hoặc gọi một người thân tới bên con lúc này nhé.";
    addMsg("model",reply);
    if(voice)stopTalk("Thầy dừng nghe ở đây để con gọi 115 hoặc người thân ngay nhé.");
    speak(reply);
    busy=false;return;
  }
  if(!isRetry){history.push({role:"user",text});saveGuest();}/*kiemKhach1624*/
  setState(/(xem|gieo|quẻ|hai số)/i.test(text)&&/\d+\D+\d+/.test(text)?"casting":"thinking");
  $("send").disabled=true;
  const wait=addMsg("model","");
  wait.innerHTML="Thầy đang lắng nghe, con chờ thầy một chút <span class=\"typing\"><i></i><i></i><i></i></span>";
  let reply="",fillerPlay=null,replyQue=null;
  /* Sesame rhythm: if thinking takes >900ms, a short natural
     acknowledgement (prefetched, cached) fills the silence while the
     real reply is still being composed in parallel. */
  const fillerTimer=(voice&&talkOn)?setTimeout(()=>{
    if(!reply&&talkOn&&fillerBlob&&sound){setState("answer");fillerPlay=playBlob(fillerBlob,speakGen).catch(()=>{});}
  },900):null;
  try{
    const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),fu?35000:20000);
    const headers={"Content-Type":"application/json"};
    const tk=token||localStorage.getItem("dhtl_session")||"";
    if(tk)headers.Authorization="Bearer "+tk;
    const r=await fetch(API+"/agent",{method:"POST",headers,signal:ctrl.signal,
      body:JSON.stringify({history:cleanHist1624(history).slice(voice?-8:-20),voice:!!voice,/*kiemKhach1624*/
        ...(fu?{followupRef:fu.ref,queNums:fu.queNums}:{}),
        birth:null/*riengTuHoSo2214: mac dinh khong gui ho so ngay sinh, trang chu khong co o dong y*/})});
    const d=await r.json().catch(()=>({}));clearTimeout(timer);/*kiemCheo1503*/
    if(r.ok&&d.ok&&d.text){reply=d.text;replyQue=d.que||null;
      if(fu&&typeof d.balance==="number"){fu.balance=d.balance;fu.charged=d.charged;
        try{const a=JSON.parse(localStorage.getItem("dhtl_account")||"null")||{};a.points=d.balance;localStorage.setItem("dhtl_account",JSON.stringify(a));}catch(e){}}}
    else if(fu&&(d.error==="insufficient"||d.error==="auth_required")){
      wait.remove();$("send").disabled=false;busy=false;
      if(history.length&&history[history.length-1].role==="user")history.pop();
      const m=addMsg("model","");
      m.innerHTML=d.error==="insufficient"
        ?"Con còn "+(typeof d.balance==="number"?d.balance:0)+" điểm, chưa đủ 10 điểm cho lượt hỏi thêm này. Con vào mục Điểm xem số dư và nhận điểm miễn phí rồi hỏi thầy tiếp nhé. <a href=\"diem\">Vào mục Điểm</a>"
        :"Con đăng nhập giúp thầy nhé, khách mới được tặng 30 điểm để hỏi thêm, hỏi được 3 lượt. <a href=\"tai-khoan\">Đăng nhập / Đăng ký</a>";
      if(fu.card){const fb=fu.card.querySelector(".fuBtn");if(fb)fb.disabled=false;fu.card.scrollIntoView({behavior:"smooth",block:"center"});}
      return;
    }
  }catch(e){}
  if(fillerTimer)clearTimeout(fillerTimer);
  wait.remove();$("send").disabled=false;
  if(!reply){
    if(voice&&talkOn&&!autoRetried){
      setTalkStatus("Thầy nghe con rồi, thầy nghĩ lại một chút…");
      busy=false;
      setTimeout(()=>{if(talkOn)ask(text,true,voice,true);},600);
      return;
    }
    if(fu&&!autoRetried){busy=false;
      if(fu.card){const m=fu.card.querySelector(".fuMsg");if(m)m.textContent="Thầy đang trả lời, con chờ thầy một chút nhé.";}
      setTimeout(()=>ask(text,true,voice,true,fu),800);return;}
    setState("greeting");
    if(fu&&fu.card){const fb=fu.card.querySelector(".fuBtn");if(fb)fb.disabled=false;
      fu.card.querySelectorAll(".fuSugg").forEach(b=>b.disabled=false);
      const m=fu.card.querySelector(".fuMsg");
      if(m)m.textContent="Thầy đang bận xem cho nhiều người, thầy chưa trả lời được. Con bấm nút hỏi thêm để thử lại nhé, lượt này chưa trừ thêm điểm.";
      fu.card.scrollIntoView({behavior:"smooth",block:"center"});busy=false;return;}
    const err=addMsg("model","Thầy đang bận xem cho nhiều người, thầy chưa nghe được lời con. Con bấm thử lại nhé.");
    const btn=document.createElement("button");btn.className="retry";btn.type="button";btn.textContent="Thử lại";
    btn.onclick=()=>{err.remove();ask(text,true,voice,false,fu);};
    err.appendChild(btn);
    if(voice)talkFail("Thầy đang bận xem cho nhiều người, thầy chưa trả lời được.");
    busy=false;return;
  }
  if(!voice)setState("answer");
  const replyEl=addMsg("model",reply);history.push({role:"model",text:reply});saveGuest();
  if(fu&&fu.card)fu.card.remove();
  if(replyQue){const qd=addMsg("model","");qd.innerHTML=queFigure(replyQue);
    const ns=(text.match(/\d+/g)||[]).slice(0,2);
    addFollowupCard(ns.length===2?ns:null,null);}
  else if(fu){addFollowupCard(fu.queNums,fu);
    requestAnimationFrame(()=>replyEl.scrollIntoView({behavior:"smooth",block:"start"}));
    setTimeout(()=>replyEl.scrollIntoView({behavior:"smooth",block:"start"}),450);}
  if(voice&&talkOn)setTalkStatus("Thầy đang trả lời con…");
  busy=false;
  if(voice&&!talkOn){/* khách đã dừng: không phát tiếng nữa */}
  else{
    const go=()=>speak(reply,()=>{if(voice&&talkOn){const g=talkGen;setTimeout(()=>{if(g===talkGen)listen();},120);}});
    if(fillerPlay)Promise.race([fillerPlay,new Promise(r=>setTimeout(r,1600))]).then(go);else go();
  }
  if(!token&&turns===3)addMsg("model","Con đăng nhập ở nút phía dưới nhé, để lần sau ghé lại thầy vẫn nhớ chuyện của con.");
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
  for(let i=sticks.children.length?13:0;i<13;i++){const el=document.createElement("i"); /*ongDuPhong0717 que dung san inline*/
    el.style.left=(4+i*6)+"px"; el.style.height=(44+((i*17)%22))+"px";
    el.style.transform="rotate("+(-9+i*1.5)+"deg) translateZ("+((i%5)*7-14)+"px)"; sticks.appendChild(el);}
  let dev=localStorage.getItem("dhtl_device")||"";
  if(!dev){dev="dev"+Date.now().toString(36)+Math.random().toString(36).slice(2,12);
    try{localStorage.setItem("dhtl_device",dev);}catch(e){}}
  const btn=$("xamBtn"),msg=$("xamMsg"),res=$("xamResult"),wrap=$("xamTubeWrap");
  let drawn=null,xamPhase="ritual",xamLockY=0; /* xamHero1733: khai bao xamLockY, thieu la heroShow chet giua chung duoi use strict */ /* xamPhase1601: ritual|drawing|hero|keo|show - cham canh khong bao gio rut lai khi dang xem que/luan */
  /* An ket qua hoan toan toi khi xong xin xam (thay phe 10:29):
     thap nhang khan lac que gieo keo ung moi hien luan + hoi them. */
  function hideResult(){ try{hideStick();}catch(e){} document.body.classList.remove("xamShowResult"); document.body.classList.remove("xamOpen"); res.hidden=true; res.innerHTML=""; const xc=document.querySelector(".xamControls"); if(xc){xc.style.position="";xc.style.display="";} const xh=document.querySelector(".xamHint"); if(xh)xh.hidden=false; }
  const escX=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  /*xamThieuQueNhaO2043: may chu bao ok ma khong tra que thi truoc day heroShow
    nem loi d.stick.so, catch goi openReading(drawn) nem tiep, man hinh ket
    "Thay dang lac ong xam...". Nay kiem que hop le truoc khi hien: so 1-100,
    ten, hang, tho, tich. Thieu que: dung du phong dung que da rut tren may
    neu co; khong co thi mo nut Thu lai dung luot nay, khong rut ngau nhien
    doi que mien phi trong ngay, khong tru diem hai lan (ma ref giu nguyen).*/
  function xamStickOk2043(st){ return !!(st&&Number.isInteger(+st.so)&&+st.so>=1&&+st.so<=100
    &&String(st.ten||"").trim()&&String(st.hangTen||"").trim()
    &&Array.isArray(st.tho)&&st.tho.length&&String(st.tich||"").trim()); }
  function xamDataOk2043(d){ return !!(d&&d.ok&&xamStickOk2043(d.stick)
    &&(d.reading==null||typeof d.reading==="string")); }
  let xamWatch2105=0; /*xamKet2105*/
  function xamRetryDraw2043(){ drawing=false; xamPhase="ritual"; wrap.classList.remove("shaking");
    clearTimeout(xamWatch2105); try{unlockScroll();}catch(e){} try{hideStick();}catch(e){}
    try{$("xamFall").classList.remove("drop");}catch(e){}
    try{const xc=document.querySelector(".xamControls"); if(xc){xc.style.display="";xc.style.position="";} $("xamWish").hidden=false;}catch(e){}
    btn.hidden=false; btn.disabled=false; btn.textContent="Thử lại xin quẻ hôm nay · Miễn phí";
    btn.onclick=()=>drawXam();
    msg.textContent="Thầy chưa mở được quẻ của con lúc này. Quẻ miễn phí hôm nay của con thầy giữ nguyên, chưa đổi quẻ và không trừ điểm đâu. Con bấm Thử lại giúp thầy nhé.";
    try{btn.scrollIntoView({behavior:"smooth",block:"center"});}catch(e){} }
  /* xamRetry1444 19/12 14:44 thay: lac khong ra que, mang chap chon.
     Tu thu lai nhieu duong truoc khi bao loi: JSON+phien, roi text/plain
     khong phien (yeu cau don gian, khong kiem tra truoc CORS - trinh duyet
     trong app Facebook hay chan buoc kiem tra nay), roi no-store.
     Rut xam mien phi idempotent theo thiet bi/ngay, gieo keo theo ma ref,
     xin que khac theo ma ref: thu lai khong dot luot, khong tru trung. */
  async function xamFetch(path,payload,opt){
    /* xamMobile1632: goi song song hai duong, duong nao ve truoc lay
       duong do (rut xam idempotent theo thiet bi/ngay, gieo keo va xin
       que khac theo ma ref nen song song khong dot luot/tru trung).
       Dot hai co duong GET don gian khong kiem tra truoc CORS cho
       trinh duyet trong app chan POST. Tuan tu 5 duong x 12 giay la
       khach cho hon phut roi bao mang chap chon (thay 16:32). */
    opt=opt||{}; const needAuth=!!opt.needAuth, timeout=opt.timeout||12000;
    const one=t=>new Promise((resolve,reject)=>{
      const ctrl=new AbortController();
      const timer=setTimeout(()=>ctrl.abort(),timeout);
      const done=(fn,v)=>{clearTimeout(timer);fn(v);};
      let url=API+path, init={signal:ctrl.signal,cache:t.ns?"no-store":"default",credentials:"omit"};
      if(t.get){
        const q=new URLSearchParams();
        if(payload.deviceId)q.set("deviceId",payload.deviceId);
        if(payload.ref)q.set("ref",payload.ref);
        if(payload.checkOnly)q.set("checkOnly","1");
        url+="?"+q.toString(); init.method="GET";
      }else{
        init.method="POST";
        init.headers={"Content-Type":t.ct,...(t.auth&&token?{Authorization:"Bearer "+token}:{})};
        init.body=JSON.stringify(payload);
      }
      fetch(url,init).then(async r=>{
        const d=await r.json().catch(()=>null);
        if(d&&d.ok&&!xamStickOk2043(d.stick))done(reject,new Error("xamThieuQue2043")); /*xamThieuQueNhaO2043*/
        else if(d&&(d.ok||d.error==="insufficient"||d.error==="auth_required"))done(resolve,d);
        else done(reject,new Error(d&&d.error||("http"+r.status)));
      }).catch(e=>done(reject,e));
    });
    /* xamLocal1728 19/12 17:28 thay quay video iPhone: lac 1-2 giay da
       bao mang chap chon, ca hai dot deu hong nhanh tren may thay du may
       chu tot. Goi lech nhip ba duong cung luc (JSON+phien, text/plain
       khong phien, GET don gian), duong nao ve truoc lay duong do; hong
       het thi rut que ngay tren may khach (xamLocalDraw), khong bao loi. */
    const paths=needAuth
      ? [{ct:"application/json",auth:true},{ct:"text/plain;charset=UTF-8",auth:true},
         {ct:"application/json",auth:true,ns:true}]
      : [{ct:"application/json",auth:!!token},{ct:"text/plain;charset=UTF-8",auth:false},
         {get:true,ns:true},{ct:"application/json",auth:false,ns:true}];
    let settled=false; /* xamHero1733 */
    const staggered=paths.map((t,i)=>new Promise((resolve,reject)=>{
      setTimeout(()=>{ if(settled)return; if(i>0&&opt.onRetry)opt.onRetry(i);
        one(t).then(v=>{settled=true;resolve(v);},reject); },i*700);
    }));
    try{ return await Promise.any(staggered); }
    catch(e){ throw (e&&e.errors&&e.errors[0])||e||new Error("xam"); }
  }
  function xamWarm(){ try{ fetch(API+"/health",{cache:"no-store",credentials:"omit"}).catch(()=>{}); }catch(e){} }
  setTimeout(xamWarm,3000); /*tocDo0659 hoan health*/

  function xamArt(st){
    /* Anh that chi tiet tung dien tich (thay lenh 14:01 19/12/2026: dung
       anh that, go SVG phang toan bo). Du 100 que anh that 1280x720 tai
       api.lll.vn/xam-img/<so>.webp, eye-check tung anh. */
    const CAP=["Chung Ly buông công danh, đắc đạo nơi núi", "Tô Tần đóng cửa khổ học sau khi bất đệ", "Tiên nữ dệt vải giúp Đổng Vĩnh trả nợ", "Ngọc Liên và Thập Bằng đoàn tụ như gương vỡ lại lành", "Lưu Thần hái thuốc lạc vào chốn tiên", "Tiết Nhân Quý giỏi cung nơi quê nghèo chờ minh chủ", "Tô Nương lặn lội qua đường hiểm tìm nơi nương thân", "Diêu Năng bền chí như tùng bách, gặp tiên trưởng chỉ điểm", "Khổng Minh điểm tướng, giao việc theo tài đức", "Bàng Quyên cầm quân nơi chiến trường", "Gia Cát Lượng thu nhận Khương Duy trẻ tuổi", "Vũ Cát lui về nơi vắng, gặp thầy chỉ đường", "La Thông bái sư học võ trong nhà quyền quý", "Tử Nha bỏ quan, ẩn cư bên sông Vị", "Tô Tần đeo ấn tướng sáu nước, vinh hiển đắc chí", "Diệp Mộng Hùng vào chầu, được vua chú ý", "Tào Tháo nói rừng mơ phía trước để quân đỡ khát", "Tào Quốc Cữu bỏ vinh hoa theo tiên trưởng tu hành", "Quách Tử Nghi chờ sóng lặng mới qua ghềnh", "Khương Thái Công câu cá, Văn Vương đích thân đến mời", "Lý Đán kết duyên xứng đôi như rồng gặp phượng", "Lục Lang được cứu như mưa rào giữa mùa hạn", "Hoài Đức được chọn kết duyên, đội hoa vinh hiển", "Ân Giao bái tiên trưởng làm thầy, nhận bảo vật", "Lý Quảng cho quân cởi yên nghỉ, địch nghi có phục binh", "Chung Quỳ thành thần trừ yêu, bảo vệ người lành", "Lưu Cơ can gián vua, tính toán kỹ trước sau", "Lý Hậu mắt lòa kêu oan trước Bao Công", "Triệu Tử Long ôm A Đẩu một mình phá vây", "Hội cờ lớn, mỗi nước đi phải cân nhắc", "Phật Ấn và Đông Pha uống trà luận thơ", "Lưu Bị ba lần đến lều cỏ cầu Gia Cát Lượng", "Trình Giảo Kim đến thôn dã mời Nhân Quý ra giúp nước", "Lưu Quan Trương kết nghĩa vườn đào", "Đường Tăng cùng đồ đệ vượt đường xa thỉnh kinh", "Hàn Tương Tử buông danh lợi, đắc đạo thong dong", "Lý Tịnh tuổi cao lui về núi ở ẩn", "Hà Văn Tú gặp nạn oan như trăng bị mây che", "Khương Nữ khóc tìm chồng nơi chân thành", "Võ Tắc Thiên lên ngôi nữ hoàng", "Đổng Trác dùng ngựa quý vàng bạc thu phục Lữ Bố", "Mục Liên làm lễ Vu Lan cứu mẹ", "Tôn Hành Giả tu sửa tâm tính, đắc đạo thành Phật", "Khương Duy và Đặng Ngải đối trận ngang tài", "Nhân Tông đón mẹ Lý phi về phụng dưỡng", "Khương Tử Nha ngồi câu bên sông Vị chờ thời", "Lương Hạo tuổi cao mới đỗ đạt đăng khoa", "Hàn Tín chịu nhục nơi chợ trước khi bái tướng", "Vương Tường nằm trên băng cầu cá chép cho mẹ", "Phạm Lãi lui về Ngũ Hồ, thong dong tự tại", "Gia Cát Lượng theo Lưu Bị vào đất Thục", "Lý Bạch say vớt bóng trăng dưới nước", "Lưu Bị sang Đông Ngô cầu thân", "Mã Siêu cưỡi ngựa truy đuổi Tào Tháo", "Chu Vũ Vương đăng cơ mở triều Chu", "An Lộc Sơn dấy binh mưu phản", "Họ Đổng lặn lội tìm người thân thất lạc", "Chu Văn Vương hỏi quẻ trước việc lớn", "Trương Lương lui về núi ở ẩn", "Thuyền Tào Tháo cháy rụi ở Xích Bích", "Tô Tiểu Muội ra câu đối thử tài chồng", "Đường Tăng thỉnh kinh đắc đạo", "Nữ Oa luyện đá ngũ sắc vá trời", "Chu Mãi Thần đổ nước khó hốt lại", "Tôn Tẫn bày mưu vây khốn Bàng Quyên", "Hạng Vũ đường cùng bên bờ Ô Giang", "Kim Tinh hóa thân thử lòng người ham học", "Quách Tử Nghi mừng thọ giữa con cháu", "Cây mai già nở hoa lần nữa khi xuân về", "Lý Mật phản Đường dấy binh riêng", "Trác Văn Quân cùng Tương Như bán rượu", "Vương Mãng chiêu mộ hiền tài", "Triệu Khuông Dẫn được tôn lên ngôi ở Trần Kiều", "Ba tướng Tần bị bắt trong vòng vây", "Ngũ Tử Tư trốn qua ải Thiều Quan", "Chu Nguyên Chương thuở nhỏ chăn trâu", "Lạn Tương Như giữ ngọc bích về Triệu", "Người giỏi nghề kịp cứu giá vua", "Người qua nạn nhớ lời nguyện xưa", "Trí Viễn được mời ra giúp việc nước", "Vương Bột thuận gió tới Đằng Vương Các", "Gia Cát Lượng phóng hỏa Hồ Lô Cốc", "Lý Uyên đăng vị lập nhà Đường", "Trang Tử giả chết thử lòng vợ", "Hàn Dũ gặp tuyết lớn ở Lam Quan", "Thương Lộ liên tiếp đỗ Tam nguyên", "Trình Giảo Kim xuống hang sâu thăm dò", "Bàng Hồng chùn bước trước Bao Công", "Mọi người chờ xem hoa quỳnh nở", "Vi Bội trên đường gặp tiên chỉ lối", "Tam Anh cưỡi ngựa đấu Lữ Bố ở Hổ Lao", "Thái Khanh trao lễ vật báo ân", "Cao Quân Bảo được chiêu thân trọng dụng", "Bá Nha gảy đàn cho Chung Tử Kỳ nghe", "Tào Phi phế Hán xưng đế lập nhà Ngụy", "Đậu Vũ Quân tích thiện dạy năm con thành danh", "Gia Cát Lượng sáu lần ra Kỳ Sơn", "Cát Bình gặp nạn như chim sa lưới", "Đào Tam Xuân treo ấn soái cầm quân", "Ba nhà Nho Thích Đạo cùng đàm đạo"];
    const cap=CAP[st.so-1]||st.ten;
    return '<figure style="margin:0 0 10px;position:relative">'
      +'<img src="https://api.lll.vn/xam-img/'+st.so+'.webp" alt="Tranh điển tích '+escX(st.ten)+': '+escX(cap)+'" loading="lazy" style="display:block;width:100%;height:auto;border-radius:10px">'
      +'<span style="position:absolute;top:0;left:0;right:0;padding:7px 14px;background:rgba(43,33,24,.72);color:#f7e8c9;font-family:Lora,\'Be Vietnam Pro\',\'Noto Serif SC\',\'Noto Serif\',serif;font-size:16px;font-weight:700;border-radius:10px 10px 0 0">Xăm số '+st.so+' · Hạng '+escX(st.hangTen)+' · '+escX(st.ten)+'</span>'
      +'<figcaption style="font-size:14.5px;line-height:1.5;color:#5c4a36;margin-top:6px;text-align:center">'+escX(cap)+'</figcaption></figure>';
  }
  /*hinhThiDiem0908: the xam SVG thay tranh webp vuot tran (thi diem, do doi chung).
     Duong lui: doi 2 cho goi xamArtThiDiem ve xamArt + bo script xam-card o index.html.
     Module hong/khong tai duoc/du kien hong thi tu quay ve tranh cu, khong vo trang.*/
  function xamArtThiDiem(st){ try{ if(window.DhXamCard){ var _c=DhXamCard.cardHtml(st,"vi"); if(_c)return _c; } }catch(e){} return xamArt(st); }
  function xamCardBindThiDiem(st){ try{ if(window.DhXamCard)DhXamCard.bind(res,st,"vi"); }catch(e){} }
  function lockScroll(){ if(document.body.classList.contains("xamLock"))return;
    xamLockY=window.scrollY; document.body.classList.add("xamLock");
    document.body.style.top=(-xamLockY)+"px"; }
  function unlockScroll(){ const was=document.body.classList.contains("xamLock");
    document.body.classList.remove("xamLock"); document.body.style.top=""; /*cuonLuan0802*/
    if(was)window.scrollTo(0,xamLockY); }
  function stickOverlay(st){ let o=$("xamStick");
    if(!o){ o=document.createElement("div"); o.id="xamStick"; document.body.appendChild(o); }
    o.hidden=false;
    o.innerHTML='<div class="xsNo">Xăm số '+st.so+'</div><div class="xsTen">'+escX(st.ten)+'</div>'
      +'<span class="xsHang">Hạng '+escX(st.hangTen)+'</span>'
      +'<div class="xsTho">'+st.tho.map(escX).join("<br>")+'</div>'; }
  function hideStick(){ const o=$("xamStick"); if(o)o.hidden=true; }
  function heroShow(d,next,ms){ if(!xamDataOk2043(d)){xamRetryDraw2043();return;} xamPhase="hero"; /*xamThieuQueNhaO2043*/ hideResult(); stickOverlay(d.stick);
    /* xamHero1733 19/12 17:32 thay chup: the que 92 de canh, nut ket
       "dang lac", khong luan duoi. Hen gio buoc tiep truoc, cuon/khoa
       boc try rieng: loi hieu ung khong bao gio chan gieo keo/luan. */
    btn.disabled=true; btn.textContent="Quẻ đã rơi ra, con xem tên quẻ nhé";
    msg.textContent="Quẻ xăm của con đây: số "+d.stick.so+", "+d.stick.ten+", hạng "+d.stick.hangTen+".";
    setTimeout(()=>{try{next();}catch(e){xamRetryDraw2043();}},window.matchMedia("(prefers-reduced-motion: reduce)").matches?900:(ms||4600)); /*xamKet2105*/
    try{ document.getElementById("xamScene").scrollIntoView({behavior:"auto",block:"center"}); }catch(e){}
    try{ lockScroll(); }catch(e){}
    try{ dispatchEvent(new CustomEvent("dhtl-xam-hero",{detail:d.stick})); }catch(e){} }

  /* xamLuanA1918: tach luan 8 phan hien thi phuong an A */
  const XA_TITLES=[["Thầy dặn con","Thầy dặn","xaFrameSec",["Lời thầy dặn"]],["Lời xăm nói gì","Lời xăm","",[]],["Thời vận hôm nay","Thời vận","",[]],["Công việc và tiền bạc","Công việc","",[]],["Gia đạo và tình cảm","Gia đạo","",[]],["Sức khoẻ và đi lại","Sức khoẻ","",["Sức khỏe và đi lại","Sức khoẻ","Sức khỏe"]],["Việc nên làm hôm nay","Nên làm","xaThuan",["Việc nên làm"]],["Điều cần tránh","Cần tránh","xaLuuy",["Việc cần tránh"]],["Thầy hỏi con","Thầy hỏi","",["Thầy hỏi"]]]; /*nhapHien0702: tieu de muc cung dong van tach, tung phan dong san nhap moi hien*/
  function xamSplitReading(text){
    const t=String(text||"").trim(); if(!t)return[];
    const hits=[];
    XA_TITLES.forEach((x,i)=>{
      [x[0]].concat(x[3]||[]).forEach(tt=>{
        const re=new RegExp("(^|\\n|[.!?…]\\s+)\\s*(?:#{1,3}\\s*)?(?:\\*\\*)?(?:\\d+\\s*[.)]\\s*)?"+tt.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?:\\*\\*)?(?:\\s*[:：]\\s*|\\s*(?=\\n|$))","g");
        let m; while((m=re.exec(t))){ hits.push({i:i,at:m.index+m[1].length,end:m.index+m[0].length}); }
      });
    });
    hits.sort((a,b)=>a.at-b.at);
    const seen=new Set(),uniq=hits.filter(h=>{if(seen.has(h.i))return false;seen.add(h.i);return true;});
    if(uniq.length<3){
      const paras=t.split(/\n\s*\n|\n/).map(x=>x.trim()).filter(Boolean);
      const chunks=paras.length>=3?paras:t.split(/(?<=[.!?…])\s+/).reduce((a,c)=>{if(!a.length||a[a.length-1].length>420)a.push(c);else a[a.length-1]+=" "+c;return a;},[]);
      if(chunks.length>=2)return chunks.map((b,k)=>({i:-1,title:"Phần "+(k+1),short:"Phần "+(k+1),cls:"",body:b}));
      return[{i:-1,title:"Lời luận của thầy",short:"Lời luận",cls:"",body:t}];
    }
    const parts=[];
    uniq.forEach((h,k)=>{
      const body=t.slice(h.end,k+1<uniq.length?uniq[k+1].at:t.length).trim();
      if(body)parts.push({i:h.i,at:h.at,title:XA_TITLES[h.i][0],short:XA_TITLES[h.i][1],cls:XA_TITLES[h.i][2],body:body});
    });
    return parts.length?parts:[{i:-1,title:"Lời luận của thầy",short:"Lời luận",cls:"",body:t}];
  }
  function xamLuanA(st,reading,skipSum1907){ /*nhomA1907*/
    const parts=xamSplitReading(reading||"Thầy đang mở lời luận cho con, con chờ một chút rồi bấm hỏi thầy thêm ở dưới nhé.");
    const nen=parts.find(p=>p.i===6);
    const cauNen=nen?nen.body.split(/(?<=[.!?])\s+/)[0]:"";
    const sum=["Lá xăm số "+st.so+" "+st.ten+", hạng "+st.hangTen+".",cauNen].filter(Boolean).join(" "); /* xamLuanDai1715 khachThuLuan0006: khong lap y chung*/
    const secs=parts.filter(p=>p.i!==0), dan=parts.find(p=>p.i===0);
    const firstAt=Math.min.apply(null,parts.map(p=>typeof p.at==="number"?p.at:Infinity));
    const pre=isFinite(firstAt)?String(reading||"").slice(0,firstAt).trim():"";
    let h='<div id="xaBar" aria-hidden="true"><i></i></div>';
    if(pre&&pre.length>20&&!pre.includes("Lời xăm nói gì"))h+='<div class="xaFrame"><b>Thầy mở lời.</b> '+escX(pre)+'</div>';
    if(!skipSum1907)h+='<div class="xaSum"><h3>Thầy tóm tắt cho con</h3><p>'+escX(sum)+'</p></div>';
    h+='<nav class="xaChips" aria-label="Mục lục lời luận">'+secs.map((p,k)=>'<button type="button" class="xaChip" data-xa="'+k+'">'+escX(p.short)+'</button>').join("")+'</nav>';
    h+=secs.map((p,k)=>((dan&&k===secs.length-1)?'<div class="xaFrame"><b>Thầy dặn con.</b> '+escX(dan.body)+'</div>':"")
      +'<section class="xaSec '+p.cls+'" id="xaSec'+k+'"><button type="button" class="xaSecH" aria-expanded="false"><span>'+(p.i>0?(p.i)+". ":"")+escX(p.title)+'</span><span class="xaChev" aria-hidden="true">Mở đọc</span></button><div class="xaSecB">'
      +p.body.split(/\n\s*\n|\n/).filter(x=>x.trim()).map(x=>'<p>'+escX(x.trim())+'</p>').join("")+'</div></section>').join("");
    h+='<p class="xaAi">Nền tảng trí tuệ nhân tạo hỗ trợ soạn thảo. Lời xăm không thay lời khuyên của bác sĩ, luật sư hay người làm tài chính.</p>';
    return h;
  }
  function xamLuanABind(){
    res.querySelectorAll(".xaSecH").forEach(b=>b.onclick=()=>{const sec=b.parentElement;sec.classList.toggle("open");b.setAttribute("aria-expanded",sec.classList.contains("open"));const ch=b.querySelector(".xaChev");if(ch)ch.textContent=sec.classList.contains("open")?"Thu lại":"Mở đọc";}); /*khachThuLuan0006*/
    res.querySelectorAll(".xaChip").forEach(c=>c.onclick=()=>{const sec=$("xaSec"+c.dataset.xa);if(!sec)return;sec.classList.add("open");const h=sec.querySelector(".xaSecH");if(h){h.setAttribute("aria-expanded","true");const ch=h.querySelector(".xaChev");if(ch)ch.textContent="Thu lại";}sec.scrollIntoView({behavior:reduceMotion?"auto":"smooth",block:"start"});});
    if(!window.__xaBarBound){window.__xaBarBound=true;let tick=false;
      addEventListener("scroll",()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{tick=false;const bar=document.querySelector("#xaBar i");if(!bar)return;const d=document.documentElement;const max=d.scrollHeight-d.clientHeight;bar.style.width=(max>0?Math.min(100,d.scrollTop/max*100):0)+"%";});},{passive:true});}
  }
/*xinXamTren95_0625: the xin xam Quan Am tat dinh phia trang cho duong A/B tien tieng Viet - giay trich nguyen van dung ten o dieu kien/dau dung/dau sai/viec/cau hoi (x5, cam bia bang thu chi), ten khach/viec/ben kia/han neo than, tich que soi dung ca tu hinh/nghia rieng cua la xam + hang + mot dong tho, loc gan tam ly/thuat ngu/marker/san khau (rot tra, cao nhan ngoai tho/y chung goc, quy du phong 3 thang lech calc), echo khong cat, mot chot nhat quan the/than, dieu kien so moi nhat quan ca B, moc nhan tien chi khi dieu kien doi chot xay ra, assert render cam khuon loi; chi logic luan, khong dung bo cuc trang chu chot; than may chu generic bo han o duong nay, worker cho quyen repo*/
function dhSachX95(s){return String(s||"").replace(/\/\*[\s\S]*?\*\//g," ").replace(/\b(?:khachThuLuan|kiemKhach|doi[A-E])\w*/g," ").replace(/\s+/g," ").trim();}
function dhGiayX95(t){
 var head="(?:giấy chứng nhận|giấy đăng ký|giấy phép|giấy hẹn|sổ đỏ|sổ hồng|hợp đồng|bảng báo giá|bảng dự toán|bảng kê|bản kê|bảng giá|báo giá|biên bản|quyết định|thông báo|hoá đơn|hóa đơn|chứng từ|phiếu thu|sổ chi|sổ sách|thư mời|email xác nhận)";
 var re=new RegExp(head+"(?:(?:\\s+-\\s+|\\s+)(?!(?:và(?=\\s+(?:giấy|hợp|bảng|bản|sổ|biên|báo|phiếu|chứng|thư|email)(?:\\s|$|[.,;]))|chưa|đã|thì|rồi|trước|để|kèm|ghi|cho|của|còn|sẽ|mà|khi|nên|nhưng)(?:\\s|$|[.,;]))[0-9A-Za-zÀ-ỹ]+(?:-[0-9A-Za-zÀ-ỹ]+)*){0,28}","gi");/*khachThuLuan0618giay khachThuLuan1318xinXam: giay dai nguyen van*/
 var out=[],m;
 var _q=[...String(t||"").matchAll(/"([^"]{12,180})"/g)].map(function(x){return dhSachX95(x[1]).replace(/[.,;]+$/,"").trim();}).filter(function(g){return new RegExp("^(?:bản sao |bản chụp )?"+head+"\\b","i").test(g);});/*khachThuLuan1838xinXamQuanAm: giay ngoac kep nguyen van*/
 if(_q.length)return _q.map(function(g){return g.charAt(0).toLowerCase()+g.slice(1);}).slice(0,3);
 while((m=re.exec(String(t||"")))!==null){
  var g=dhSachX95(m[0]).replace(/\s+(?:rồi|trước|để|kèm|ghi).*$/,"").trim();
  g=g.charAt(0).toLowerCase()+g.slice(1);
  if(g.length>3&&out.indexOf(g)<0)out.push(g);
  if(out.length>=3)break;
 }
 return out;
}
function dhDichSacX95(s){
 return dhSachX95(s)
  .replace(/gặp cao nhân/g,"gặp người đưa được giấy rõ ràng")
  .replace(/cao nhân/g,"người đưa được giấy rõ ràng")
  .replace(/quý nhân chống lưng/g,"người đỡ được việc bằng giấy rõ ràng")
  .replace(/quý nhân/g,"người đỡ được việc")
  .replace(/lập đại công/g,"làm được việc lớn")
  .replace(/đại công/g,"việc lớn")
  .replace(/cát tường/g,"thuận")
  .replace(/phát tài/g,"có tiền vào")
  .replace(/thăng quan/g,"lên vị trí cao hơn")
  .replace(/bảo toàn dòng vốn/g,"giữ tiền dự phòng")
  .replace(/bảo toàn người trước khi bảo toàn danh/g,"giữ người và tiền trước khi giữ tiếng")
  .replace(/nợ ân tình\/lời hứa cũ/g,"điều đã hứa còn chưa rõ")
  .replace(/gặp đúng người mở cửa/g,"gặp đúng người đưa được giấy rõ ràng")
  .replace(/người mở cửa/g,"người đưa được giấy rõ ràng")
  .replace(/[.\s]+$/,"");
}
function dhAssertXam95(text,ctx){
 var v=[],x=String(text||"");
 if(/\/\*|\*\/|##|\b(?:khachThuLuan|kiemKhach|doi[A-E]\d)\w*/.test(x))v.push("marker");
 if(/hào (dương|âm|động)|sinh đạo|tâm đạo|trí đạo|gò cái|định mệnh đã|số phận đã định|cung \d|bảo toàn dòng vốn/.test(x))v.push("thuat-ngu");
 if(/Thầy mỉm cười|rót thêm một chén trà|đặt chén trà|lòng con cứ thấp thỏm|chán việc|Thời vận hôm nay|Công việc và tiền bạc|bảng thu chi|quỹ dự phòng 3 tháng|lập quỹ dự phòng ba tháng|ba tháng khoản trả cố định/.test(x))v.push("generic-san-khau");
 if((x.match(/cao nhân/g)||[]).length>0)v.push("cao-nhan-ngoai-the-que");
 if((x.match(/ý chung/g)||[]).length>0)v.push("y-chung-lap-ngoai-the-que");
 if(/trước trước ngày/.test(x))v.push("lap-truoc-ngay");
 if((x.match(/giấy tờ/g)||[]).length>6)v.push("lap-giay-to");
 if((x.match(/ba mục/g)||[]).length>5)v.push("lap-ba-muc");
 var _hd=x.slice(x.indexOf("Hai đường cho con nhìn rõ:"));
 _hd=_hd.slice(0,_hd.indexOf("Điều kiện duy nhất")>0?_hd.indexOf("Điều kiện duy nhất"):_hd.length);
 var _gd=_hd.match(/giữ đúng ([\d.,]+) triệu[^.;]*không quá (?:mức )?([\d.,]+) triệu/);
 if(_gd&&parseFloat(_gd[1].replace(/\./g,"").replace(",","."))>parseFloat(_gd[2].replace(/\./g,"").replace(",",".")))v.push("hai-duong-giu-dung-qua-nguong");/*khachThuLuan0018xinXamQuanAm*/
 if(ctx.gop<=ctx.muc&&/giảm[^.;]{0,24}không quá|khoản đã giảm|khoản về không quá/.test(x))v.push("giam-khi-da-duoi-nguong");
 _hd.split(/[.;]/).forEach(function(cl){
  var dm=cl.match(/dự phòng (?:còn lại |tính lại theo khoản mới còn )?([\d.,]+) triệu/);
  if(!dm)return;
  var exp=/giảm còn không quá/.test(cl)?(ctx.danh-ctx.muc):ctx.conLai;
  if(Math.abs(parseFloat(dm[1].replace(/\./g,"").replace(",","."))-exp)>0.05)v.push("hai-duong-du-phong-lech-calc:"+dm[1]+"!="+exp);
 });
 if(ctx.chot==="B"&&ctx.gop>ctx.muc){
  if(_hd.indexOf("khoản tiền giảm còn không quá "+ctx.mucTxt+" triệu")<0)v.push("hai-duong-B-thieu-giam-con");
  if(_hd.indexOf("dự phòng tính lại theo khoản mới còn "+ctx.duPhongMoiTxt+" triệu")<0)v.push("hai-duong-B-du-phong-chua-tinh-lai");
 }
 if(ctx.chot==="B"&&/con nhận đủ [\d,]+ triệu đầu tiên như đã hứa/.test(x)&&!/chỉ khi điều kiện duy nhất/.test(x))v.push("moc-nhan-tien-vo-dieu-kien-chot-B");
 var _ds=x.slice(x.indexOf("Dấu hiệu luận sai:"));
 _ds=_ds.slice(0,_ds.indexOf("Việc con làm tiếp")>0?_ds.indexOf("Việc con làm tiếp"):_ds.length);
 if(_ds.indexOf(ctx.ben)<0)v.push("dau-sai-thieu-ben-kia");
 ctx.giay.forEach(function(g){if(_ds.indexOf(g)<0)v.push("dau-sai-thieu-giay:"+g);});
 var _dk=x.slice(x.indexOf("Điều kiện duy nhất"));
 _dk=_dk.slice(0,_dk.indexOf("Dấu hiệu luận đúng:")>0?_dk.indexOf("Dấu hiệu luận đúng:"):_dk.length);
 if(ctx.chot==="B"&&ctx.gop>ctx.muc){
  if(_dk.indexOf("số tiền "+ctx.gopTxt+" triệu con bỏ ra")>=0)v.push("dieu-kien-B-so-cu");
  if(_dk.indexOf(ctx.mucTxt+" triệu con bỏ ra")<0)v.push("dieu-kien-B-thieu-so-moi");
  if(ctx.huaMoiTxt&&_dk.indexOf(ctx.huaMoiTxt+" triệu mỗi tháng")<0)v.push("dieu-kien-B-thieu-muc-chia-moi");
 }
 if(/muốn giúp|sợ mất tiền|làm hài lòng|gồng mình|cả nể|lo âu|ôm đồm|phân tâm|bao dung|tính cách|con là người|bản năng phòng thủ|cơ thể đang cảnh báo|thấp thỏm/.test(x))v.push("gan-tam-ly");
 if((x.match(/Thầy chốt:/g)||[]).length!==1)v.push("mot-chot");
 if((x.match(/Điều kiện duy nhất/g)||[]).length!==1)v.push("mot-dieu-kien");
 if((x.match(/Dấu hiệu luận đúng:/g)||[]).length!==1||(x.match(/Dấu hiệu luận sai:/g)||[]).length!==1)v.push("mot-cap-dau");
 var opp=ctx.chot==="A"?"B":"A";
 if(new RegExp("chọn đường "+opp+" trước").test(x))v.push("than-nguoc-chot");
 var unc=x.split(/(?<=[.!?])\s+/).filter(function(s){return /không chắc/.test(s);});
 if(unc.length!==1||!/100%/.test(unc[0]||""))v.push("mot-cau-khong-chac");
 if(x.indexOf("Nền tảng trí tuệ nhân tạo hỗ trợ soạn thảo.")<0)v.push("dong-ai");
 if(ctx.ten&&x.indexOf(ctx.ten)<0)v.push("ten-khach");
 if(ctx.payerTen&&x.indexOf(ctx.payerTen)<0)v.push("payer-ten");/*khachThuLuan1318xinXam*/
 if((x.split(ctx.ben).length-1)<3)v.push("ben-kia-3");
 if(ctx.han&&(x.split(ctx.han).length-1)<3)v.push("han-3");
 if(x.indexOf(ctx.viec)<0)v.push("viec-dung-ten");
 if(x.indexOf(ctx.tenQue)<0)v.push("ten-que");
 ctx.giay.forEach(function(g){if(/\s+và\s+(giấy|bảng|bản|sổ|hợp đồng|biên bản|báo giá)/.test(g))v.push("giay-gop:"+g);
  var n=x.split(g).length-1;
  if(n<3||n>5)v.push("giay-count:"+g+"="+n);
  ["Điều kiện duy nhất","Dấu hiệu luận đúng:","Việc con làm tiếp"].forEach(function(mark){
   var i=x.indexOf(mark);var seg=i<0?"":x.slice(i,i+700);
   if(seg.indexOf(g)<0)v.push("giay-thieu-cho:"+mark);
  });
 });
 var dates=x.match(/\d{1,2}\/\d{1,2}\/\d{4}/g)||[];
 dates.forEach(function(d){if(ctx.story.indexOf(d)<0&&d!==ctx.ngayNhac)v.push("moc-bia:"+d);});
 var sents=x.split(/(?<=[.!?])\s+/).map(function(s){return s.trim().toLowerCase();}).filter(function(s){return s.length>40;});
 var seen={};sents.forEach(function(s){if(seen[s])v.push("cau-lap");seen[s]=1;});
 if(/chắc chắn sẽ|nhất định sẽ|100%\s*(sẽ|chắc)/.test(x))v.push("phan-chac");
 return v;
}

function dhTheXam95(story,stick){var _r=dhTheXam95Goc0835((typeof window!=="undefined"&&window.__dhSuaVong15)?window.__dhSuaVong15.normAB(story):story,stick);return (typeof window!=="undefined"&&window.__dhSuaVong15)?window.__dhSuaVong15.fixObj(story,_r):_r;}/*suaLuan0835 boc dhTheXam95*/
function dhTheXam95Goc0835(story,stick){
 var t=String(story||"");
 if(!stick||!stick.so||!stick.ten)return null;
 if(!/(đường\s*a|a\s*là|a\s*:|(?:^|[;,.]\s*)a\s+(?:góp|ký|mua|đi|chọn|thuê|giữ|chờ|đợi|không))/i.test(t)||!/(đường\s*b|b\s*là|b\s*:|(?:^|[;,.]\s*)b\s+(?:giữ|chờ|đợi|không|thuê|ở|về|góp|ký|mua|đi|chọn))/i.test(t))return null;/*khachThuLuan1838xinXamQuanAm: A/B viet tat sau dau cham phay*/
 var s=" "+t.toLowerCase()+" ";
 if(/(không bàn|đừng bàn|không nói|đừng nói|không hỏi|đừng hỏi)[^.;]{0,24}(tiền|tài chính|góp vốn)/.test(s)&&!/góp\s*[\d]/.test(s))return null;/*xinXamTren95_0625: phu dinh tien khong chen tai chinh*/
 if(!/góp vốn|góp tiền|đầu tư|cho vay|vay tiền|rút vốn|triệu|tỷ đồng|lương|thu nhập|chi cố định|tiền thuê|học phí|số tiền|khoản tiền|tiền bạc|ngân sách|chi phí|chuyển tiền/i.test(t))return null;
 function num(re){var m=s.match(re);if(!m)return 0;var v=String(m[m.length-1]);if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(v))v=v.replace(/\./g,"");return parseFloat(v.replace(",","."));}
 function fmt(x){var v=Math.round(x*10)/10,pt=String(Math.abs(v)).split("."),ip=pt[0].replace(/\B(?=(\d{3})+(?!\d))/g,".");return (v<0?"-":"")+ip+(pt[1]?","+pt[1]:"");}/*khachThuLuan0018xinXamQuanAm*/
 function defOf(X){var m=t.match(new RegExp("(?:đường\\s*"+X+"|\\b"+X+"\\s*là|\\b"+X+"\\s*:|(?:^|[;,.]\\s*)"+X+"(?=\\s+(?:giữ|chờ|đợi|không|thuê|ở|về|góp|ký|mua|đi|chọn)))\\s*(?:là|:)?\\s*([^.;]+)","i"));/*khachThuLuan1838xinXamQuanAm*/
  if(!m)return"";var d=dhSachX95(m[1].replace(/,?\s*(?:đường\s*[AB]|[AB]\s*là|[AB]\s*:).*$/i,""));
  return d.length>140?"":d;}
 var defA=defOf("A"),defB=defOf("B");
 var danh=num(/(?:để dành|dành được|dành|tiết kiệm được|tiết kiệm|có sẵn|đang có|khoản dành)[^0-9]{0,20}([\d]+(?:[.,][\d]+)?)\s*triệu/);
 var gop=num(/(?:hùn vốn|hùn|góp vốn|góp|đóng(?!\s*gói)|nộp|đầu tư|bỏ vào|đặt cọc|cọc|chi ra)[^0-9]{0,20}([\d]+(?:[.,][\d]+)?)\s*triệu/);
 var _gopA0258=num(/(?:đường a|phương án a|\ba là|\ba:|(?:^|[.;]\s*)a\s+góp)[^.;]{0,40}?(?:góp|ký|đóng|nộp|cọc|chi ra)?\s*([\d]+(?:[.,][\d]+)?)\s*triệu/);if(_gopA0258)gop=_gopA0258;/*khachThuLuan0258xinXam khachThuLuan0138xinXam: gop duong A khong vot hua chia*/
 var gopB0258=0;var _mB0258=defB.match(/(?:góp|ký|đóng|nộp)[^0-9]{0,20}([\d]+(?:[.,][\d]+)?)\s*triệu/);if(_mB0258)gopB0258=parseFloat(_mB0258[1].replace(",","."));/*khachThuLuan0258xinXam gopB*/
 if(!danh||!gop)return null;
 var luong=num(/(?:lương|thu nhập)[^0-9.;]{0,24}([\d]+(?:[.,][\d]+)?)\s*triệu/);
 var luongNhan=/thu nhập/.test(s)&&!/lương/.test(s)?"thu nhập":"lương";
 var chi=num(/chi cố định[^0-9]{0,24}([\d]+(?:[.,][\d]+)?)\s*triệu/);var tenChi="chi cố định";
 if(!chi){chi=num(/(?:tiền thuê nhà|thuê nhà|tiền thuê|tiền nhà|nhà con thuê)[^0-9]{0,24}([\d]+(?:[.,][\d]+)?)\s*triệu/);tenChi=/thuê/.test(s)?"tiền thuê nhà":"tiền nhà";}
 var mPay=t.match(/((?:dì họ|cậu họ|mợ họ|chú họ|bác họ|cô họ|anh họ|chị họ|em họ|chị dâu|anh rể|em dâu|em rể|chị gái|anh trai|em gái|em trai|mẹ chồng|bố chồng|cha chồng|mẹ vợ|bố vợ|cha vợ|chị chồng|anh chồng|em chồng|anh vợ|chị vợ|em vợ|bạn học cũ|bạn cũ|bạn học|hàng xóm|bạn thân|dì|cậu|mợ|chú|bác|cô|mẹ|bố|cha)(?:\s+(?:xa\s+)?bên\s+(?:nội|ngoại|mẹ|cha|bố))?)(?: của con)? (?:là )?(?:bà |ông )?([A-ZÀ-Ỹ][a-zà-ỹ]+(?:\s+[A-ZÀ-Ỹ][a-zà-ỹ]+)?) hứa (?:hỗ trợ sinh hoạt|hỗ trợ thêm|phụ thêm|san sẻ thêm|san sẻ|gánh đỡ|đỡ đần|tiếp sức|hỗ trợ|phụ) ([\d]+(?:[.,][\d]+)?)\s*triệu\s*(?:\/\s*tháng|một tháng|mỗi tháng)?(?:\s*(?:kể từ|từ)\s*(?:tháng\s*)?(\d{1,2}\/\d{4}))?/i);/*khachThuLuan1318xinXam khachThuLuan1838xinXamQuanAm khachThuLuan0658xinXam: payer me chong do dan ke tu*/
 if(!mPay){var _pay0258=t.match(/((?:dì họ|cậu họ|mợ họ|chú họ|bác họ|cô họ|anh họ|chị họ|em họ|mẹ chồng|bố chồng|cha chồng|mẹ vợ|bố vợ|cha vợ|dì|cậu|mợ|chú|bác|cô|mẹ|bố|cha)(?:\s+(?:xa\s+)?bên\s+(?:nội|ngoại|mẹ|cha|bố))?)\s+hứa\s+(?:hỗ trợ sinh hoạt|hỗ trợ thêm|phụ thêm|san sẻ thêm|san sẻ|gánh đỡ|đỡ đần|tiếp sức|hỗ trợ|phụ)\s+([\d]+(?:[.,][\d]+)?)\s*triệu\s*(?:\/\s*tháng|mỗi tháng|một tháng)?(?:\s*(?:kể từ|từ)\s*(?:tháng\s*)?(\d{1,2}\/\d{4}))?/i)/*khachThuLuan0658xinXam*/;if(_pay0258)mPay=[_pay0258[0],_pay0258[1],"",_pay0258[2],_pay0258[3]||""];}/*khachThuLuan0258xinXam: payer tinh luoc sinh hoat*/
 if(mPay)s=s.replace(mPay[0].toLowerCase()," ");
 var hua=num(/hứa\s*(?:trả|chia)?[^0-9]{0,30}([\d]+(?:[.,][\d]+)?)\s*triệu/)
   ||num(/(?:mỗi tháng|một tháng)\s*(?:chia|trả)\s*([\d]+(?:[.,][\d]+)?)\s*triệu/)
   ||num(/(?:chia|trả)\s*([\d]+(?:[.,][\d]+)?)\s*triệu\s*(?:\/\s*tháng|một tháng|mỗi tháng)/);
 var huaNhan=/hứa\s*chia|mỗi tháng chia|chia[^.;]*triệu\s*(?:\/|một|mỗi)/.test(s)&&!/hứa\s*trả/.test(s)?"chia":"trả";
 var tBen=mPay?t.replace(mPay[0]," "):t;/*khachThuLuan1318xinXam: payer khong vot ben/batDau*/
 var batDau=(tBen.match(/(?:kể từ|từ)\s*(?:tháng\s*)?(\d{1,2}\/\d{4})/i)||["",""])[1];
 var phiM=t.match(/phí\s+([^.,;]{2,40}?)\s+([\d]+(?:[.,][\d]+)?)\s*triệu\s*(?:\/\s*tháng|mỗi tháng|một tháng)?\s+cộng\s+([^.,;]{2,40}?)\s+([\d]+(?:[.,][\d]+)?)\s*triệu\s*(?:\/\s*tháng|mỗi tháng|một tháng)(?:\s+từ\s+(\d{1,2}\/\d{1,2}\/\d{4}))?/i);/*khachThuLuan1838xinXamQuanAm: phi cong*/
 var phiTong=phiM?parseFloat(phiM[2].replace(",","."))+parseFloat(phiM[4].replace(",",".")):0;
 var ben=((tBen.match(/(em chồng|chị chồng|anh chồng|anh vợ|chị vợ|em vợ|chị họ|anh họ|em họ|chị gái|anh trai|em gái|em trai|bạn học cũ|bạn cũ|bạn học|hàng xóm|bạn thân|chị dâu|anh rể|em rể|em dâu|đối tác|sếp cũ|đồng nghiệp|người quen|cậu|mợ|dì|chú|bác)/i)||["","phía bên kia"])[1]).toLowerCase();
 /*khachThuLuan0718xinXam khachThuLuan1838xinXamQuanAm*/var _benM=(ben!=="phía bên kia")?tBen.match(new RegExp(ben+"(\\s+ruột)?(\\s+(?:xa\\s+)?bên\\s+(?:nội|ngoại|mẹ|cha|bố))?\\s+(?:con là\\s+|là\\s+)?([A-ZÀ-Ỹ][a-zà-ỹ]+(?:\\s+[A-ZÀ-Ỹ][a-zà-ỹ]+)?)(?=(?:\\s+(?:rủ|chưa|cần|hứa)|,|\\.))","i")):null;if(_benM&&_benM[3])ben=ben+(_benM[1]||"")+(_benM[2]||"")+" "+_benM[3];/*khachThuLuan0138xinXam*//*khachThuLuan0618giay*/
 var han="";var ngayKy="";var dates=[...t.matchAll(/(\d{1,2}\/\d{1,2}\/\d{4})/g)];/*khachThuLuan1318xinXam: han tra loi truoc ngay ky*/
 for(var i=0;i<dates.length;i++){var preK=t.slice(Math.max(0,dates[i].index-48),dates[i].index);
  if(/ký|nộp|đặt cọc|góp|chuyển tiền|xuống tiền|đóng tiền/i.test(preK)/*khachThuLuan0018xinXamQuanAm*/&&!/ngày sinh|sinh ngày/i.test(preK)){ngayKy=dates[i][1];break;}}
 for(var i=0;i<dates.length;i++){var pre=t.slice(Math.max(0,dates[i].index-48),dates[i].index);
  if(/trả lời|hạn chốt|hạn quyết|chốt trước|quyết trước/i.test(pre)&&!/ngày sinh|sinh ngày/i.test(pre)){han=dates[i][1];break;}}
 if(!han)for(var i=0;i<dates.length;i++){var pre2=t.slice(Math.max(0,dates[i].index-48),dates[i].index);
  if(/trước|hạn|chốt|quyết|nộp|hẹn/i.test(pre2)&&!/ngày sinh|sinh ngày/i.test(pre2)){han=dates[i][1];break;}}
 if(!han){var cand=dates.filter(function(d){return !/ngày sinh|sinh ngày/i.test(t.slice(Math.max(0,d.index-32),d.index));});
  han=cand.length?cand[cand.length-1][1]:"";}
 var moc=han?("trước ngày "+han):"trước ngày con phải trả lời";
 var hanCuoi0258=(t.match(/hạn cuối\s*(?:là\s*)?(\d{1,2}\/\d{1,2}\/\d{4})/i)||["",""])[1];/*khachThuLuan0258xinXam: han cuoi*/
 var tenM=t.match(/(?:Con là|con là|Tên con là|con tên là|Con tên|con tên|Em tên là|em tên là|Mình tên là|Tên em là|Em là|em là|Mình là|mình là|Tôi là|tôi là)\s+([A-ZÀ-Ỹ][a-zà-ỹ]+(?:\s+[A-ZÀ-Ỹ][a-zà-ỹ]+)?)\s*(?:[,，]|\d{1,2}\s*tuổi)/);/*khachThuLuan0018xinXamQuanAm*/
 if(!tenM){var _tenDau0258=t.match(/^\s*(?:Con\s+)?([A-ZÀ-Ỹ][a-zà-ỹ]+(?:\s+[A-ZÀ-Ỹ][a-zà-ỹ]+)?)\s*,\s*(?:lương|thu nhập|chi cố định)/);if(_tenDau0258)tenM=_tenDau0258;}/*khachThuLuan0258xinXam: ten dau cau*/
 var ten=tenM?dhSachX95(tenM[1]):"";
 if(/^(Con|Thầy|Đường|Việc)$/.test(ten))ten="";
 var tuoi=(t.match(/(\d{1,2})\s*tuổi/)||["",""])[1];
 var viecM=t.match(/(?:mở|kinh doanh|làm|đầu tư vào|góp vốn vào)\s+([^.,;]{3,50}?)(?:\s+cùng\s|\s+với\s|\s+hứa|,|\.|$)/i);
 var _viec0258=t.match(/(?:rủ|mời)\s+(?:con\s+)?((?:góp|mở|kinh doanh)\s+[^.,;]{3,40}?)(?:\s+cùng\s|\s+với\s|,|\.|$)/i);if(_viec0258)viecM=_viec0258;/*khachThuLuan0258xinXam: viec ru gop*/
 var viec=viecM?dhSachX95(viecM[1]).replace(/\s+(?:cùng|với)\s+.*$/,""):"việc con kể";
 if(/^[-–]|biên bản|giấy chứng nhận|hợp đồng/.test(viec))viec="việc con kể";/*khachThuLuan0258xinXam: viec khong vot giay*/
 if(viec.length>50)viec="việc con kể";
 var giay=dhGiayX95(t);
 var giayTxt=giay.length?giay.join(" và "):"giấy tờ ghi rõ điều đã hứa";
 var conLai=danh-gop,tyLe=gop/danh*100;
 var thangDu=conLai>0&&chi?conLai/chi:0,hoanVon=hua?gop/hua:0;
 var du=luong&&chi?luong-chi:0,gayLai=du>0?gop/du:0;
 var mucAnToan=Math.min(danh/2,chi?Math.max(danh-12*chi,0):danh/2);
 var quaNua=tyLe>50,thieuDu=thangDu>0&&thangDu<12,hoanDai=hoanVon>24;
 var chot=(quaNua||thieuDu||hoanDai)?"B":((chi&&thangDu>=12&&hoanVon&&hoanVon<=24)?"A":"B");
 var defChot=chot==="A"?defA:defB;
 var ngayNhac="";
 if(han){var hp=han.split("/");var hd=new Date(+hp[2],+hp[1]-1,+hp[0]);hd.setDate(hd.getDate()-7);
  ngayNhac=String(hd.getDate()).padStart(2,"0")+"/"+String(hd.getMonth()+1).padStart(2,"0")+"/"+hd.getFullYear();}
 var baMuc="số tiền "+fmt(gop)+" triệu con bỏ ra, thời hạn "+huaNhan+(hua?" "+fmt(hua)+" triệu mỗi tháng":"")+(batDau?" từ tháng "+batDau:"")+" và đường rút lui khi việc không đi tiếp";
 var huaMoi=(hua&&gop>mucAnToan)?hua*mucAnToan/gop:0;
 var baMucMoi="số tiền không quá "+fmt(mucAnToan)+" triệu con bỏ ra, thời hạn "+huaNhan+(huaMoi?" "+fmt(huaMoi)+" triệu mỗi tháng":"")+(batDau?" từ tháng "+batDau:"")+(hoanVon?" (mức "+huaNhan+" tính lại theo khoản mới, khoảng "+fmt(hoanVon)+" tháng mới hoàn vốn)":"")+" và đường rút lui khi việc không đi tiếp";
 var echo=(ten?ten+(tuoi?", "+tuoi+" tuổi":""):"Con kể rõ việc này"+(tuoi?", con "+tuoi+" tuổi":""))+", việc là "+viec+" cùng "+ben
  +(batDau?", tiền hứa "+huaNhan+" bắt đầu từ tháng "+batDau:"")+".";
 var tinh=" Thầy tính ngay số con kể: con dành "+fmt(danh)+" triệu, đường A tốn "+fmt(gop)+" triệu, tức khoảng "+fmt(tyLe)+"% khoản con dành, còn lại "+fmt(conLai)+" triệu, tức khoảng "+fmt(100-tyLe)+"%"
  +(thangDu?", đủ khoảng "+fmt(thangDu)+" tháng "+tenChi+" "+fmt(chi)+" triệu mỗi tháng":"")
  +(du?". "+luongNhan.charAt(0).toUpperCase()+luongNhan.slice(1)+" "+fmt(luong)+" triệu mỗi tháng trừ "+tenChi+" còn dư "+fmt(du)+" triệu mỗi tháng trước các chi khác con chưa kể, nên nếu mất khoản "+fmt(gop)+" triệu, con phải dành lại khoảng "+fmt(gayLai)+" tháng phần dư ấy mới bù đủ":"")
  +(hoanVon?"; số hứa "+huaNhan+" "+fmt(hua)+" triệu mỗi tháng"+(batDau?" kể từ tháng "+batDau:"")+" phải khoảng "+fmt(hoanVon)+" tháng mới hoàn vốn, và tiền hứa ấy chưa về tay con trước hạn con phải trả lời, chưa tính là tiền đã có":"")
  +(chi?"; mức xuống tiền giữ được cả nửa khoản dành lẫn mười hai tháng "+tenChi+" là không quá "+fmt(mucAnToan)+" triệu":"")+(phiM&&du&&hua?"; phí "+phiM[1].trim()+" "+fmt(parseFloat(phiM[2].replace(",",".")))+" triệu/tháng cộng "+phiM[3].trim()+" "+fmt(parseFloat(phiM[4].replace(",",".")))+" triệu/tháng"+(phiM[5]?" từ "+phiM[5]:"")+" là "+fmt(phiTong)+" triệu mỗi tháng đường A phải gánh, phần dư "+fmt(du)+" cộng số hứa "+huaNhan+" "+fmt(hua)+" trừ phí "+fmt(phiTong)+" còn "+fmt(du+hua-phiTong)+" triệu mỗi tháng"+(mPay?", cộng khoản phụ thêm "+fmt(parseFloat(mPay[3].replace(",",".")))+" triệu của "+(mPay[2]||mPay[1].toLowerCase())+/*khachThuLuan0258xinXam: phi payer*/(mPay[4]?" từ tháng "+mPay[4]:"")+" thành "+fmt(du+hua-phiTong+parseFloat(mPay[3].replace(",",".")))+" triệu":"")+"; giữ đường B con không gánh khoản phí ấy":"")/*khachThuLuan1838xinXamQuanAm*/+(mPay?"; "+mPay[1].toLowerCase()+(mPay[2]?" "+mPay[2]:"")+" hứa "+((mPay[0].match(/hứa (hỗ trợ sinh hoạt|hỗ trợ thêm|phụ thêm|san sẻ thêm|san sẻ|gánh đỡ|đỡ đần|tiếp sức|hỗ trợ|phụ)/i)||["","hỗ trợ"])[1].toLowerCase())+" "/*khachThuLuan0658xinXam echo dong tu*/+fmt(parseFloat(mPay[3].replace(",",".")))+" triệu mỗi tháng"+(mPay[4]?" từ tháng "+mPay[4]:"")+", khoản hỗ trợ ấy chưa về tay con nên thầy chưa tính vào phần dư và dự phòng ở trên, con đừng lấy lời hứa ấy làm lý do xuống tiền quá mức an toàn":"")/*khachThuLuan1318xinXam*/+".";
 var lyDo=chot==="A"?"Khoản này không quá nửa tiền con dành, phần dự phòng còn đủ mười hai tháng "+tenChi+" và số hứa "+huaNhan+" hoàn vốn trong khoảng "+fmt(hoanVon)+" tháng, nên đường A đi được; con chỉ chuyển tiền sau khi đối chiếu đủ điều kiện duy nhất ở dưới."
  :quaNua?"Khoản này đã quá nửa tiền con dành ("+fmt(tyLe)+"%), một lần xuống tiền là con mất phần đệm lớn nhất của mình; hạng quẻ có thuận cũng không bù được chỗ này, nên thầy giữ con ở đường B."
  :thieuDu?"Tiền còn lại sau khi xuống tiền chưa đủ mười hai tháng "+tenChi+", nhà con chưa có đệm an toàn để mạo hiểm, nên thầy giữ con ở đường B."
  :hoanDai?"Số hứa "+huaNhan+" quá nhỏ so với khoản con bỏ ra, tiền của con nằm lâu mới hoàn vốn, phần rủi ro dồn về phía con, nên thầy giữ con ở đường B."
  :"Số con kể chưa đủ chắc để xuống tiền lúc này, con giữ tiền và chờ giấy rõ hơn, nên thầy giữ con ở đường B.";
 var p1="Lá xăm số "+stick.so+" ("+stick.ten+"), hạng "+(stick.hangTen||stick.hang)+". Thầy chốt: con chọn đường "+chot+" trước"+(defChot?" ("+defChot+")":"")+". "+echo+tinh+" "+lyDo
  +" Người quyết là con, thầy chốt theo đúng số con kể.";
 var p2=gop>mucAnToan
  ?"Hai đường cho con nhìn rõ: đường A chỉ thắng khi khoản tiền giảm còn không quá "+fmt(mucAnToan)+" triệu, dự phòng tính lại theo khoản mới còn "+fmt(danh-mucAnToan)+" triệu và "+ben+" gỡ xong điều kiện duy nhất ở dưới "+moc+"; đường A gãy khi khoản tiền còn quá "+fmt(mucAnToan)+" triệu, hạn bị ép sớm hơn hạn con nêu, hoặc một điều trong điều kiện ấy còn thiếu tới hạn. Đường B"+(defB?" ("+defB+")":"")+" thắng khi con giữ nguyên khoản dành "+fmt(danh)+" triệu và trả lời rõ ràng đúng hạn; đường B chỉ thiệt khi khoản đã giảm về không quá "+fmt(mucAnToan)+" triệu, điều kiện duy nhất đã xảy ra mà con vẫn chưa quyết."
  :"Hai đường cho con nhìn rõ: đường A chỉ thắng khi khoản tiền giữ đúng "+fmt(gop)+" triệu, không quá mức "+fmt(mucAnToan)+" triệu thầy vừa tính, dự phòng còn lại "+fmt(conLai)+" triệu nguyên vẹn và "+ben+" gỡ xong điều kiện duy nhất ở dưới "+moc+"; đường A gãy khi khoản bị đòi tăng quá "+fmt(mucAnToan)+" triệu, hạn bị ép sớm hơn hạn con nêu, hoặc một điều trong điều kiện ấy còn thiếu tới hạn. Đường B"+(defB?" ("+defB+")":"")+" thắng khi con giữ nguyên khoản dành "+fmt(danh)+" triệu và trả lời rõ ràng đúng hạn; đường B chỉ thiệt khi điều kiện duy nhất đã xảy ra mà con vẫn chưa quyết.";
 if(gopB0258&&gopB0258!==gop)p2+=" Đường B góp "+fmt(gopB0258)+" triệu là khoảng "+fmt(gopB0258/danh*100)+"% khoản dành, còn lại "+fmt(danh-gopB0258)+" triệu"+(chi?", đủ khoảng "+fmt((danh-gopB0258)/chi)+" tháng "+tenChi:"")+", ít hơn đường A "+fmt(gop-gopB0258)+" triệu.";/*khachThuLuan0258xinXam: calc gop B*/
 var doi=chot==="B"
  ?"Điều kiện duy nhất làm thầy đổi chốt: "+(gop>mucAnToan?"khoản tiền giảm còn không quá "+fmt(mucAnToan)+" triệu và ":"")+ben+" đưa đủ "+giayTxt+", phần ghi điều đã hứa rõ ba mục "+(gop>mucAnToan?baMucMoi:baMuc)+" "+moc+"; thiếu một điều ấy, con giữ nguyên đường B, không đổi vì lời hứa miệng."
  :"Điều kiện duy nhất làm thầy đổi chốt: "+giayTxt+" chưa được đưa đủ, hoặc phần ghi điều đã hứa chưa rõ ba mục "+baMuc+" "+moc+", hoặc khoản tiền bị đòi tăng quá "+fmt(mucAnToan)+" triệu; gặp một điều ấy, con dừng đường A và giữ tiền.";
 if(ngayKy&&ngayKy!==han)doi+=" Mốc ngày xuống tiền con nêu là "+ngayKy+", hạn trả lời vẫn là "+han+"; con trả lời rõ trước hạn ấy, đừng để ngày ký trôi qua trong im lặng.";/*khachThuLuan1318xinXam: neo ngay ky*/
 if(hanCuoi0258&&hanCuoi0258!==han)doi+=" Hạn cuối con nêu là "+hanCuoi0258+"; quá mốc ấy mà giấy chưa đủ thì con giữ tiền, không ký vội.";/*khachThuLuan0258xinXam: echo han cuoi*/
 var dau=chot==="B"
  ?"Dấu hiệu luận đúng: "+moc+", con đếm được "+giayTxt+" của "+ben+" còn thiếu ít nhất một món, hoặc phần ghi điều đã hứa còn thiếu một trong ba mục số tiền, thời hạn "+huaNhan+", đường rút lui"+(gop>mucAnToan?", hoặc khoản tiền vẫn quá "+fmt(mucAnToan)+" triệu":"")+", thì giữ đường B là đúng. Dấu hiệu luận sai: "+moc+" mà "+ben+" đã đưa đủ "+giayTxt+", phần ghi điều đã hứa rõ ba mục "+(gop>mucAnToan?"theo số mới ở điều kiện trên, khoản tiền đã giảm còn không quá "+fmt(mucAnToan)+" triệu":"ở điều kiện trên")+" và dự phòng của con vẫn nguyên; khi ấy con kể thầy nghe để cân lại đường A, đừng tự đổi một mình."
  :"Dấu hiệu luận đúng: "+moc+", con đếm được "+giayTxt+" của "+ben+" đã đủ, phần ghi điều đã hứa đủ ba mục số tiền, thời hạn "+huaNhan+" và đường rút lui, khoản tiền không quá "+fmt(mucAnToan)+" triệu và tiền dự phòng của con vẫn nguyên như đã tính. Dấu hiệu luận sai: "+moc+" mà "+giayTxt+" của "+ben+" còn thiếu ít nhất một món, hoặc phần ghi điều đã hứa thiếu một trong ba mục số tiền, thời hạn "+huaNhan+", đường rút lui, hoặc số tiền bị đòi tăng quá "+fmt(mucAnToan)+" triệu, hoặc hạn bị ép sớm hơn; khi ấy con dừng lại và kể thầy nghe, đừng ký vội.";
 var viecTxt="Việc con làm tiếp: một, ngay hôm nay con nhắn "+ben+" một câu rõ ràng: “Con cần xem "+giayTxt+" trước ngày "+(han||"hạn đã hẹn")+", và phần ghi ba mục "+(chot==="B"&&gop>mucAnToan?"theo số mới thầy vừa tính":baMuc)+" nằm ở đâu thì chỉ rõ giúp con”; hai, "+(ngayNhac?"tới ngày "+ngayNhac+" (một tuần trước hạn) con nhắc lại một lần và đối chiếu từng mục với số thầy vừa tính, mục nào thiếu con ghi lại đúng mục đó":"khi nhận giấy con đối chiếu từng mục với số thầy vừa tính, mục nào thiếu con ghi lại đúng mục đó")+"; ba, đúng hạn ấy con trả lời một đường cho rõ ràng — "
   +(chot==="A"?"đủ điều kiện ở trên thì đi đường A, thiếu một món hay một mục thì giữ tiền đường B":"chưa đủ điều kiện duy nhất ở trên thì giữ đường B và chưa chuyển tiền")+", đừng để qua hạn mới quyết.";
 /* Tich que soi dung ca: hinh/nghia rieng cua la xam + hang + mot dong tho, neo nguoi/viec/so/han */
 var yTxt=dhSachX95(stick.y||stick.chuDe||"");
 var yParts=yTxt.split(/:\s+/);
 var hinhQue=dhDichSacX95(yParts[0]||stick.ten);
 var nghiaQue=dhDichSacX95(yParts.length>1?yParts.slice(1).join(": "):yTxt);
 var thoLines=Array.isArray(stick.tho)?stick.tho.map(function(x){return dhSachX95(x);}):[];
 var thoChon=thoLines.filter(function(x){return x&&!/cao nhân|quý nhân|đại công/.test(x);})[2]
   ||thoLines.filter(function(x){return x&&!/cao nhân|quý nhân|đại công/.test(x);})[0]||"";
 var hang=String(stick.hang||"").toLowerCase();
 var hangTxt=hang==="thuong"?"hạng Thượng":hang==="ha"?"hạng Hạ":"hạng Trung";
 var chieuQue=chot==="A"
   ?(hang==="ha"?"Quẻ ở "+hangTxt+" là phía cản của chốt này: số tiền của con đủ an toàn để đi đường A, nhưng hạng quẻ nhắc con chỉ đi khi phần giấy ở thẻ chốt phía trên đã đủ, thiếu một món là dừng ngay sang đường B."
     :"Quẻ ở "+hangTxt+" ủng hộ đường A đúng bằng phần số đã tính: khoản "+fmt(gop)+" triệu còn chừa dự phòng "+fmt(conLai)+" triệu"+(thangDu?" ("+fmt(thangDu)+" tháng "+tenChi+")":"")+", và chiều thuận ấy chỉ thành tiền thật khi "+ben+" đưa đủ phần giấy ấy.")
   :(hang==="thuong"?"Quẻ ở "+hangTxt+" là phía ủng hộ việc này về lâu dài, nhưng một mình hạng quẻ không đổi được chốt B: khoản "+fmt(gop)+" triệu đã quyết phần lớn, chỉ khi phần giấy ở thẻ chốt phía trên đủ rõ "+moc+" thầy mới cân lại đường A."
     :"Quẻ ở "+hangTxt+" cùng chiều với chốt B: chưa phải lúc xuống khoản "+fmt(gop)+" triệu khi phần giấy "+ben+" phải đưa còn chưa đủ, con giữ dự phòng "+fmt(conLai)+" triệu"+(thangDu?" ("+fmt(thangDu)+" tháng "+tenChi+")":"")+" và chờ giấy đủ rõ.");
 var loiXam=(ten?ten+", thầy":"Thầy")+" đọc lá xăm số "+stick.so+" "+stick.ten+" vào đúng việc "+viec+" cùng "+ben+". Hình quẻ là “"+hinhQue+"”; đặt vào việc này, nghĩa riêng của lá xăm là: "+nghiaQue+". Soi vào số con kể, chỗ nghĩa ấy chạm đúng ca của con là khoản "+fmt(gop)+" triệu so với khoản dành "+fmt(danh)+" triệu và hạn "+(han||"con phải trả lời")+": "+ben+" đưa được phần giấy đã gọi tên ở thẻ chốt phía trên "+moc+" thì nghĩa ấy đứng được, chưa đưa đủ thì nghĩa ấy chưa thành việc thật, con chưa chuyển tiền."
  +(thoChon?" Câu thơ “"+thoChon+"” thầy không đọc thành lời hứa kết quả; thầy đọc nó là điều kiện của việc "+viec+": "+(chot==="A"?"đi đường A chỉ khi phần ghi điều đã hứa rõ ba mục và khoản tiền giữ đúng "+fmt(gop)+" triệu, không bị đòi tăng quá "+fmt(mucAnToan)+" triệu.":"giữ tiền đường B cho tới khi khoản tiền và phần giấy cùng về mức thầy đã tính ở thẻ chốt, lúc ấy mới cân lại đường A."):"")
  +" "+chieuQue;
 var nenLam=(ten?ten+", ngay hôm nay con nhắn ":"Ngay hôm nay con nhắn ")+ben+" xin xem phần giấy đã gọi tên ở thẻ chốt phía trên và phần ghi điều đã hứa, rồi ghi lại nguyên văn câu trả lời của phía ấy kèm ngày con nhận được. "+(ngayNhac?"Tới ngày "+ngayNhac+" con đối chiếu lại từng mục với số thầy vừa tính; ":"Khi nhận được giấy con đối chiếu lại từng mục với số thầy vừa tính; ")+"mục nào còn thiếu, con nói rõ đúng mục đó với phía ấy, không nói chung chung là giấy chưa rõ.";
 var canTranh="Con tránh chuyển tiền hoặc ký giấy khi phần giấy phía ấy phải đưa còn thiếu, tránh đổi chốt chỉ vì lời hứa miệng, và tránh để hạn "+(han||"con phải trả lời")+" trôi qua trong im lặng. "+(chot==="B"&&batDau&&hua?"Mốc nhận tiền hứa "+huaNhan+" "+fmt(hua)+" triệu mỗi tháng từ tháng "+batDau+" chỉ tính khi điều kiện duy nhất ở thẻ chốt phía trên đã xảy ra và con đã đổi sang đường A; còn giữ đường B thì không có khoản tiền ấy để nhận, con đừng lấy mốc đó làm lý do xuống tiền.":"Tiền hứa "+huaNhan+(hua?" "+fmt(hua)+" triệu mỗi tháng":"")+(batDau?" từ tháng "+batDau:"")+" chưa về tay con thì chưa tính là tiền đã có, con đừng lấy mốc đó làm lý do bỏ qua phần giấy còn thiếu.");
 var dan="Thầy luận tối đa theo điều con kể và lá xăm này, không chắc trọn mười phần, tức không chắc 100%; hai dấu hiệu ở thẻ chốt phía trên là phần con tự kiểm được bằng giấy thật.";
 var question="Trước "+(han||"hạn con nêu")+", "+ben+" đã đưa đủ "+giayTxt+" chưa, và phần ghi điều đã hứa ghi đường rút lui thế nào?";
 var sugs=[
  "Nếu "+ben+" chưa đưa đủ giấy trước "+(han||"hạn con nêu")+" thì con trả lời sao cho êm mà vẫn giữ được tiền?",
  chot==="A"?"Khoản "+fmt(gop)+" triệu, con nên chuyển một lần hay chia đợt sau khi đối chiếu đủ điều kiện thầy vừa chốt?"
            :"Khoản "+fmt(gop)+" triệu, con trả lời giữ tiền thế nào cho êm với "+ben+" mà vẫn còn đường quay lại khi khoản tiền về mức an toàn?",
  chot==="A"?"Đường rút lui ghi thế nào thì con mới yên tâm đi đường A trong việc "+viec+"?"
            :(gop>mucAnToan?"Đường rút lui ghi thế nào, và khoản tiền giảm tới đâu, thì thầy mới cân lại đường A cho việc "+viec+"?":"Đường rút lui ghi thế nào thì thầy mới cân lại đường A cho việc "+viec+"?")];
 var paras=[p1,p2,doi,dau,viecTxt];
 var reading="Lời xăm nói gì\n"+loiXam+"\nViệc nên làm hôm nay\n"+nenLam+"\nĐiều cần tránh\n"+canTranh+"\nThầy dặn con\n"+dan+"\nThầy hỏi con\n"+question;
 var stickCard="Xăm số "+stick.so+" Hạng "+(stick.hangTen||stick.hang)+"\n"+thoLines.join("\n")+"\nĐiển tích "+stick.ten+". "+dhSachX95(stick.tich||"")+(yTxt?"\nÝ chung của lá xăm: "+yTxt:"");
 var aiLine="Nền tảng trí tuệ nhân tạo hỗ trợ soạn thảo. Lời xăm không thay lời khuyên của bác sĩ, luật sư hay người làm tài chính.";
 var ctx={story:t,chot:chot,ten:ten,ben:ben,han:han,payerTen:mPay?mPay[2]:"",/*khachThuLuan1318xinXam*/giay:giay,ngayNhac:ngayNhac,gop:gop,muc:mucAnToan,danh:danh,conLai:conLai,viec:viec,tenQue:stick.ten,gopTxt:fmt(gop),mucTxt:fmt(mucAnToan),conLaiTxt:fmt(conLai),duPhongMoiTxt:fmt(danh-mucAnToan),huaMoiTxt:huaMoi?fmt(huaMoi):"",sugsTxt:sugs.join(" ")};
 function fullText(){return "Thầy chốt cho con\n"+paras.join("\n")+"\n\n"+reading+"\n\n"+aiLine;}/*xinXamTren95_0625: assert ngoai the que goc tho/dien tich/y chung*/
 var viol=dhAssertXam95(fullText(),ctx);
 if(viol.length){
  var sach=function(x){return x.split(/(?<=[.!?])\s+/).filter(function(sn){
   return !/\/\*|\b(?:khachThuLuan|kiemKhach|doi[A-E]\d)\w*|hào (dương|âm|động)|muốn giúp|sợ mất tiền|gồng mình|cả nể|lo âu|thấp thỏm|rót thêm một chén trà|bảng thu chi/.test(sn);}).join(" ");};
  paras=paras.map(sach);
  reading=reading.split("\n").map(function(ln){return /^(Lời xăm nói gì|Việc nên làm hôm nay|Điều cần tránh|Thầy dặn con|Thầy hỏi con)$/.test(ln)?ln:sach(ln);}).join("\n");
  viol=dhAssertXam95(fullText(),ctx);
 }
 return{chot:chot,paras:paras,reading:reading,question:question,sugs:sugs,violations:viol,ctx:ctx};
}
/*doiA2112-begin: may chot A/B tat dinh phia trang, dung chung Mai Hoa/Lien Hoa/xin xam/bang tra*/
function abCore2112(t,thuan){
 var s=" "+String(t||"").toLowerCase()+" ";
 var ab=/(đường\s*a|a\s*là|a\s*:|(?:^|[;,.]\s*)a\s+(?:góp|ký|mua|đi|chọn|thuê|giữ|chờ|đợi|không))/.test(s)&&/(đường\s*b|b\s*là|b\s*:|(?:^|[;,.]\s*)b\s+(?:giữ|chờ|đợi|không|thuê|ở|về|góp|ký|mua|đi|chọn))/.test(s);/*khachThuLuan1838xinXamQuanAm*/
 if(!ab)return null;
 function so(re){var m=s.match(re);return m?parseFloat(m[1].replace(",",".")):0;}
 function fmt(x){var v=Math.round(x*10)/10,pt=String(Math.abs(v)).split("."),ip=pt[0].replace(/\B(?=(\d{3})+(?!\d))/g,".");return (v<0?"-":"")+ip+(pt[1]?","+pt[1]:"");}/*khachThuLuan0018xinXamQuanAm*/
 function defOf(X){var m=String(t).match(new RegExp("đường\\s*"+X+"\\s*(?:là|:)?\\s*([^.;]+)","i"));
   return m?m[1].replace(/,?\s*đường\s*[AB]\s*(?:là|:).*$/i,"").trim().slice(0,90):"";}
 var defA=defOf("A"),defB=defOf("B");
 if(!defA)defA=(String(t).match(/A\s+là\s+([^.;]+?)(?=,\s*B\s+là|[.;]|$)/i)||["",""])[1].trim().slice(0,90);/*khachThuLuanDoiB2122*/
 if(!defB)defB=(String(t).match(/B\s+là\s+([^.;]+?)(?=[.;]|$)/i)||["",""])[1].trim().slice(0,90);
 var danh=so(/(?:dành được|để dành|dành|tiết kiệm được|tiết kiệm|có sẵn|đang có)\s*([\d.,]+)\s*triệu/);
 var gop=so(/(?:hùn vốn|hùn|góp vốn|góp|đóng(?!\s*gói)|nộp|đầu tư|bỏ vào|chi)\s*([\d.,]+)\s*triệu/);
 var luong=so(/(?:lương|thu nhập)\s*(?:là\s*)?([\d.,]+)\s*triệu/)/*khachThuLuan2147: luong bat so ngay sau chu luong, khong vot tien thue*/||so(/(?:lương|thu nhập)[^.;,]*?([\d.,]+)\s*triệu\s*(?:\/\s*tháng|một tháng|mỗi tháng)/)
   ||so(/(?:mỗi tháng làm ra|làm ra|kiếm được)\s*([\d.,]+)\s*triệu/)||so(/lương[^.;]*?([\d.,]+)\s*triệu/);/*khachThuLuanDoiB2122*/
 var coDinh=so(/(?:tiền nhà|tiền thuê nhà|tiền thuê|thuê nhà|nhà con thuê)\s*(?:mỗi tháng|một tháng)?\s*([\d.,]+)\s*triệu/)
   ||so(/(?:thuê nhà|nhà con thuê|tiền thuê|chi cố định|trả góp|tiền nhà)[^.;]*?([\d.,]+)\s*triệu\s*(?:\/\s*tháng|một tháng|mỗi tháng)/);
 var tenCoDinh=/chi cố định\s*[\d]/.test(s)?"chi cố định":/(?:thuê nhà|tiền thuê|nhà con thuê)\s*(?:mỗi tháng|một tháng)?\s*[\d]/.test(s)?"tiền thuê nhà":/tiền nhà\s*[\d]/.test(s)?"tiền nhà":"chi cố định";/*khachThuLuan2147*//*khachThuLuanDoiB2122*/
 var chia=so(/(?:mỗi tháng (?:chia|trả)|chia mỗi tháng|hứa (?:chia|trả)|chia|trả)\s*(?:cho\s+(?:con|mình|em|tôi)\s*)?([\d.,]+)\s*triệu/)/*khachThuLuan2358: hua tra cho con X trieu*/
   ||so(/chia\s*(?:cho\s+(?:con|mình|em|tôi)\s*)?([\d.,]+)\s*triệu\s*(?:\/\s*tháng|một tháng|mỗi tháng)/);
 var batDau=(String(t).match(/(?:kể từ|từ)\s*tháng\s*(\d{1,2}\/\d{4})/i)||["",""])[1];
 var benKia=(String(t).match(/(em chồng|chị chồng|anh vợ|em vợ|chị họ|anh họ|em họ|chị gái|anh trai|em gái|em trai|bạn học cũ|bạn cũ|bạn học|hàng xóm|bạn thân|chị dâu|anh rể|em rể|em dâu|đối tác|sếp cũ|người quen)/i)||["","phía bên kia"])[1].toLowerCase();
 var han=(String(t).match(/\d{1,2}\/\d{1,2}\/\d{4}/)||[""])[0];
 var moc=han?("trước ngày "+han):"trước ngày con phải trả lời";
 var vay2147=so(/(?:vay ngân hàng|nợ ngân hàng|trả nợ ngân hàng|vay)[^.;,]{0,20}?([\d.,]+)\s*triệu\s*(?:\/\s*tháng|một tháng|mỗi tháng)/);/*khachThuLuan2147*/var coTien=!!(danh&&gop),conLai=coTien?danh-gop:0,tyLe=coTien?gop/danh*100:0;
 var thangDu=conLai>0&&(coDinh+vay2147)?conLai/(coDinh+vay2147):0,hoanVon=gop&&chia?gop/chia:0;/*khachThuLuan2147: dem ca khoan vay*/
 var quaNua=tyLe>50,thieuDu=thangDu>0&&thangDu<12,hoanDai=hoanVon>24;
 var ruiRo=quaNua||thieuDu||hoanDai;
 var chot=ruiRo?"B":(thuan?"A":"B");
 var tinh="";
 if(coTien)tinh=" Thầy tính ngay số con kể: con dành "+fmt(danh)+" triệu, đường A tốn "+fmt(gop)+" triệu, tức khoảng "+fmt(tyLe)+"% khoản con dành, còn lại "+fmt(conLai)+" triệu"
   +(thangDu?", đủ khoảng "+fmt(thangDu)+" tháng "+(vay2147?tenCoDinh+" và khoản vay cộng lại":tenCoDinh+" "+fmt(coDinh)+" triệu mỗi tháng"):"")/*khachThuLuan2147*/
   +(luong&&coDinh?"; lương "+fmt(luong)+" triệu mỗi tháng trừ "+tenCoDinh+" "+fmt(coDinh)+" triệu"+(vay2147?" và khoản vay ngân hàng "+fmt(vay2147)+" triệu mỗi tháng con kể":"")+" thì còn dư "+fmt(luong-coDinh-vay2147)+" triệu mỗi tháng trước các chi khác con chưa kể":"")/*khachThuLuan2147*/
   +(hoanVon?"; "+(/hứa trả/.test(s)?"số hứa trả":"số hứa chia")+" "+fmt(chia)+" triệu mỗi tháng"+(batDau?" kể từ tháng "+batDau:"")+" phải khoảng "+fmt(hoanVon)+" tháng mới hoàn vốn":"")+".";
 var lyDo=chot==="A"?"Khoản góp không quá nửa tiền con dành, dự phòng còn đủ và thế quẻ thuận, nên đường A đi được nếu giấy tờ rõ ràng."
   :quaNua?"Khoản góp đã quá nửa tiền con dành, một lần góp là con mất phần đệm lớn nhất của mình"+(thuan?", hạng quẻ thuận cũng không bù được chỗ này":", hạng quẻ chưa phải hạng thuận để xuống tiền lúc này")+"."/*khachThuLuan2147*/
   :thieuDu?"Tiền còn lại sau khi góp chưa đủ mười hai tháng "+tenCoDinh+", nhà con chưa có đệm an toàn để mạo hiểm."
   :hoanDai?(/hứa trả/.test(s)?"Số hứa trả":"Số hứa chia")+" quá nhỏ so với khoản góp, tiền của con nằm lâu mới hoàn vốn, rủi ro dồn hết về phía con."
   :"Hạng quẻ chưa thuận cho việc xuống tiền lúc này, con giữ nhịp chắc và chờ dấu hiệu rõ hơn.";
 if(!coTien&&!gop){/*doiA2112: viec khong hoi tien thi khong chen tai chinh*/
   var q1="Thầy chốt: con chọn đường "+chot+" trước"+(chot==="A"&&defA?" ("+defA+")":chot==="B"&&defB?" ("+defB+")":"")+". "+(thuan?"Hạng quẻ đang thuận cho đường này nếu điều kiện thật được xác nhận rõ ràng.":"Hạng quẻ chưa thuận để đổi nhịp lúc này, con giữ đường chắc hơn và chờ dấu hiệu rõ hơn.")+" Thầy chốt theo đúng việc con kể và quẻ này, không chắc trọn mười phần; hai dấu hiệu ở dưới để con đối chiếu với việc thật.";
   var q2="Hai đường cho con nhìn rõ: đường A"+(defA?" ("+defA+")":"")+" thắng khi điều kiện chính của việc được xác nhận bằng văn bản "+moc+" và con còn đường lui nếu việc không như đã nói; đường A gãy khi điều kiện chỉ nói miệng hoặc hạn bị ép sớm hơn. Đường B"+(defB?" ("+defB+")":"")+" thắng khi con giữ được nhịp sống hiện tại và trả lời rõ ràng đúng hạn; đường B chỉ thiệt khi điều kiện đường A đã rõ ràng mà con vẫn chần chừ không quyết.";
   var q3="Điều kiện duy nhất làm thầy đổi chốt: "+(chot==="A"?"điều kiện chính của đường A không được xác nhận bằng văn bản "+moc+"; gặp điều ấy, con dừng đường A.":"điều kiện chính của đường A được xác nhận bằng văn bản "+moc+" và con còn đường lui rõ ràng; chưa đủ thì con giữ nguyên đường B.");
   var q4=chot==="B"?"Dấu hiệu luận đúng: "+moc+", điều kiện chính của đường A vẫn chỉ là lời nói miệng, chưa có xác nhận nhìn thấy được. Dấu hiệu luận sai: "+moc+" mà điều kiện đã được xác nhận rõ ràng và đường lui vẫn còn; khi ấy con kể thầy nghe để cân lại đường A."
     :"Dấu hiệu luận đúng: "+moc+", điều kiện chính của đường A được xác nhận bằng văn bản và đường lui của con vẫn còn. Dấu hiệu luận sai: "+moc+" mà điều kiện vẫn nói miệng hoặc hạn bị ép sớm hơn; khi ấy con dừng lại và kể thầy nghe.";
   var q5="Việc con làm tiếp "+moc+": xin xác nhận bằng văn bản điều kiện chính của việc, tự ghi lại điều con chịu được và điều con không chịu được, rồi trả lời một đường cho rõ ràng, đừng để qua hạn mới quyết. Thầy hỏi con: điều gì trong việc này "+benKia+" chưa xác nhận bằng văn bản trước ngày "+(han||"con phải trả lời")+"?";
   return {chot:chot,paras:[q1,q2,q3,q4,q5]};
 }
 var p1="Thầy chốt: con chọn đường "+chot+" trước"+(chot==="A"&&defA?" ("+defA+")":chot==="B"&&defB?" ("+defB+")":"")+"."+tinh+" "+lyDo+" Thầy chốt theo đúng số con kể và quẻ này, không chắc trọn mười phần; hai dấu hiệu ở dưới để con đối chiếu với việc thật.";
 var p2="Hai đường cho con nhìn rõ: đường A"+(defA?" ("+defA+")":"")+" thắng khi "+benKia+" đưa giấy tờ ghi rõ số tiền, thời hạn "+(/hứa trả/.test(s)?"trả":"chia")+" và đường rút lui "+moc+", và tiền còn lại của con vẫn đủ dự phòng; đường A gãy khi giấy tờ chỉ nói miệng, khoản góp bị đòi tăng, hoặc hạn bị ép sớm hơn. Đường B"+(defB?" ("+defB+")":"")+" thắng khi con giữ được tiền dự phòng và trả lời rõ ràng đúng hạn; đường B chỉ thiệt khi giấy tờ đường A đã rõ ràng, khoản góp đã giảm xuống mức con chịu được mà con vẫn chần chừ không quyết.";
 var doi=chot==="B"
   ?(quaNua?"Điều kiện duy nhất làm thầy đổi chốt: khoản góp giảm còn không quá nửa tiền con dành, tức không quá "+fmt(danh/2)+" triệu, và "+benKia+" đưa giấy tờ ghi rõ số tiền, thời hạn "+(/hứa trả/.test(s)?"trả":"chia")+", đường rút lui "+moc+"; thiếu một trong hai điều ấy, con giữ nguyên đường B."
     :"Điều kiện duy nhất làm thầy đổi chốt: "+benKia+" đưa giấy tờ ghi rõ số tiền, thời hạn "+(/hứa trả/.test(s)?"trả":"chia")+" và đường rút lui "+moc+", và tiền còn lại sau khi góp vẫn đủ mười hai tháng "+tenCoDinh+"; chưa đủ thì con giữ nguyên đường B.")
   :"Điều kiện duy nhất làm thầy đổi chốt: giấy tờ không rõ số tiền, thời hạn "+(/hứa trả/.test(s)?"trả":"chia")+" hoặc đường rút lui "+moc+", hoặc khoản góp bị đòi tăng lên quá nửa tiền con dành; gặp một điều ấy, con dừng đường A và giữ tiền.";
 var dau=chot==="B"
   ?"Dấu hiệu luận đúng: "+moc+", "+benKia+" vẫn chưa đưa được giấy tờ ghi rõ số tiền, thời hạn "+(/hứa trả/.test(s)?"trả":"chia")+" và điều kiện dừng"+(quaNua?", hoặc khoản góp vẫn quá nửa tiền con dành":"")+". Dấu hiệu luận sai: "+moc+" mà giấy tờ đã rõ ràng, khoản góp đã giảm xuống mức con chịu được và dự phòng của con vẫn nguyên; khi ấy con kể thầy nghe để cân lại đường A, đừng tự ký vội."
   :"Dấu hiệu luận đúng: "+moc+", "+benKia+" đưa được giấy tờ ghi rõ số tiền, thời hạn "+(/hứa trả/.test(s)?"trả":"chia")+" và điều kiện dừng, và tiền dự phòng của con vẫn nguyên như đã tính. Dấu hiệu luận sai: "+moc+" mà giấy tờ vẫn nói miệng, số tiền bị đòi tăng, hoặc hạn bị ép sớm hơn; khi ấy con dừng lại và kể thầy nghe, đừng ký vội.";
 var viec="Việc con làm tiếp "+moc+": xin "+benKia+" bản giấy tờ và bảng thu chi, tự tính lại tiền còn lại sau khi góp, rồi trả lời một đường cho rõ ràng, đừng để qua hạn mới quyết. Thầy hỏi con: "+(chot==="B"?"nếu "+benKia+" không đưa được giấy tờ rõ ràng "+moc+", giấy tờ nào của phía ấy con chưa đọc kỹ mà nếu sai, con sẽ khó lấy lại khoản tiền của mình?":"nếu "+benKia+" đưa giấy tờ rõ ràng "+moc+", con đã sẵn sàng xuống tiền theo đúng số đã tính chưa, hay giấy tờ nào con chưa đọc kỹ?");
 var giay2147=(String(t).match(/(bảng kê[^.,;]{0,40}|bản kê[^.,;]{0,40}|hợp đồng[^.,;]{0,40}|sổ chi|giấy phép[^.,;]{0,32})/i)||["",""])[1].trim().replace(/\s+(và|kèm|cùng)$/,"");/*doiD95: giay to tron ten*/var moc2147="Ba mốc con tự kiểm chứng: một, "+moc+", "+benKia+" đưa"+(giay2147?" "+giay2147+" kèm":"")+" bản ghi rõ số tiền, thời hạn "+(/hứa trả/.test(s)?"trả":"chia")+" và đường rút lui; hai, đúng hạn "+(han||"con phải trả lời")+" con trả lời một đường cho rõ, không để im lặng thay câu trả lời; ba, "+(batDau&&chia?("tháng "+batDau+" con nhận đủ "+fmt(chia)+" triệu đầu tiên như đã hứa, thiếu một tháng là dấu phải dừng lại hỏi rõ"):"ba mươi ngày sau hạn con nhìn lại tiền dự phòng còn nguyên như đã tính hay đã hụt")+". Ba mốc ấy nhìn thấy được, thầy không đoán thay con.";/*khachThuLuan2147*/return {chot:chot,paras:[p1,p2,doi,dau,moc2147,viec]};
}
/*doiA2112-end*/
  function show(d,already){ if(!xamDataOk2043(d)){xamRetryDraw2043();return;} xamPhase="show"; /*xamThieuQueNhaO2043*/ hideStick(); unlockScroll(); document.body.classList.remove("xamOpen"); document.body.classList.add("xamShowResult"); const lh0=document.getElementById("luHint"); if(lh0) lh0.hidden=true;
    drawn=d; const st=d.stick;
    try{ if(!d.wishIgnored0718&&d.reading)d={...d,reading:xamBoSungDoiB(d.reading,($("xamWish")||{}).value||"")}; }catch(_doiB){}/*khachThuLuanDoiB2122*/
    btn.hidden=true; $("xamWish").hidden=true; const xc=document.querySelector(".xamControls"); if(xc){xc.style.position="static";xc.style.display="none";} const xh=document.querySelector(".xamHint"); if(xh)xh.hidden=true; /* xamFix1440 */
    const _p1907=xamSplitReading(d.reading||"");const _cau1907=x=>{const t=String(x||"").trim();const m=t.match(/^[^.!?…]+[.!?…]/);return m?m[0]:t.slice(0,220);};
    const _dap1907=_cau1907(((_p1907.find(x=>x.i===1)||_p1907.find(x=>x.i===0)||{}).body)||st.y||"");
    const _lam1907=_cau1907(((_p1907.find(x=>x.i===6)||{}).body)||"");
    const _wish2112=($("xamWish").value||"").trim();
    const _local2112=(function(){try{return xamLocalState();}catch(e){return null;}})();
    const _ignored2112=!!(d.wishIgnored||d.wishIgnored0718||(already&&_wish2112&&_local2112&&_local2112.wish&&_wish2112!==String(_local2112.wish).trim()));
    if(_ignored2112)d.wishIgnored0718=true; /*doiA2112: loi khan moi chua duoc luan thi khong gan the chot cua viec moi len que cu*/
    const _ab2112=(!_ignored2112&&_wish2112)?abCore2112(_wish2112,st.hang==="thuong"):null;
    const _xam95=(!_ignored2112&&_wish2112&&typeof dhTheXam95==="function")?dhTheXam95(_wish2112,st):null;/*xinXamTren95_0625*/
    if(_xam95)d={...d,reading:_xam95.reading};/*xinXamTren95_0625: than tat dinh thay than may chu generic*/
    const _top1907=_xam95?'<div class="xaSum"><h3>Thầy chốt cho con</h3>'+_xam95.paras.map(x=>'<p>'+escX(x)+'</p>').join("")+'</div>'/*xinXamTren95_0625*/
      :_ab2112?'<div class="xaSum"><h3>Thầy chốt cho con</h3>'+_ab2112.paras.map((x,_i95)=>'<p>'+escX(_i95===0?('Lá xăm số '+st.so+' ('+st.ten+'), hạng '+st.hangTen+(st.y?(', ý chung là: '+String(st.y).split(/(?<=[.!?…])\s+/)[0]):'')+' '+x):x)+'</p>').join("")+'</div>'/*doiD95: the chot neo dung la xam*/ /*doiA2112*/
      :((_dap1907||_lam1907)?'<div class="xaSum"><h3>Quẻ nhắc gì?</h3>'+(_dap1907?'<p>'+escX(_dap1907)+'</p>':"")+(_lam1907?'<p style="margin-top:8px"><b>Việc nên làm trước:</b> '+escX(_lam1907)+'</p>':"")+'</div>':"");
    res.hidden=false;
    res.innerHTML=_top1907+'<div class="xamCard">'+xamArtThiDiem(st)+'<span class="xamNo">Xăm số '+st.so+' · '+escX(st.ten)+'</span>' /*canCuQue0610*/
      +'<span class="xamHang hang-'+st.hang+'">Hạng '+escX(st.hangTen)+'</span>'
      +'<div class="xamTho">'+st.tho.map(escX).join("<br>")+'</div>'
      +'<div class="xamTich"><b>Điển tích '+escX(st.ten)+'.</b> '+escX(st.tich)+'</div>'
      +(st.y?'<div class="xaY"><b>Ý chung của lá xăm:</b> '+escX(st.y)+'</div>':'')+'</div>'
      +'<div id="xamReadBox">'+xamLuanA(st,d.reading,true)+'</div>'
      +((d.local||d.fallback1907)?'<div class="xamTich" style="margin-top:10px;text-align:center">Lời luận này thầy mở ngay trên máy của con vì chưa nối được tới thầy. Quẻ số '+st.so+' và lời khấn của con thầy giữ nguyên, con thử lại đúng quẻ này nhé, không rút quẻ mới, không trừ điểm.</div><button type="button" id="xamRetryBtn" style="display:block;width:100%;min-height:54px;font:inherit;font-size:17px;font-weight:700;background:transparent;color:#f3dfae;border:1.5px solid #d9a94f;border-radius:10px;cursor:pointer;margin-top:10px">Thử lại đúng quẻ này với thầy · Miễn phí</button><p id="xamRetryMsg" aria-live="polite" style="text-align:center;color:#f3dfae"></p>':"")
      +'<button type="button" id="xamFuBtn">Hỏi thầy thêm về quẻ này · 10 điểm</button>'
      +'<button type="button" id="xamNewBtn" style="display:block;width:100%;min-height:54px;font:inherit;font-size:17px;font-weight:700;background:transparent;color:#f3dfae;border:1.5px solid #d9a94f;border-radius:10px;cursor:pointer;margin-top:10px">Xin quẻ khác · 10 điểm</button>'
      +'<div class="xamTich" style="margin-top:8px;text-align:center">Mỗi ngày thầy tặng một quẻ miễn phí, xin lại trong ngày vẫn là quẻ hôm nay. Muốn xin quẻ khác ngay, con dùng 10 điểm, quẻ mới ngẫu nhiên và khác quẻ này.</div>'
      +'<div class="xamTich" style="margin-top:8px;text-align:center">Con trả lời câu thầy hỏi ở cuối bài, hoặc bấm nút trên để hỏi sâu thêm về quẻ này nhé.</div>'
      +(window.dhShareBar?window.dhShareBar("Con vừa xin được xăm số "+st.so+" "+st.ten+" hạng "+st.hangTen+" ở Đồng Hành Tâm Linh. Mỗi ngày một quẻ xăm miễn phí, con xem thử nhé:"):'<div id="xamShareSlot" aria-live="polite" style="margin:12px 0 4px;background:#FFFBF3;border:1px solid #e8dcc4;border-radius:14px;padding:14px 12px;color:#173831;text-align:center;font-size:16px;line-height:1.55">Thầy đang mở phần chia sẻ, lưu PDF và xuất video cho con…</div>'); /*chiaSePdfVideo2034: share.js tai muon khong duoc lam mat khoi*/
    xamLuanABind(); xamCardBindThiDiem(st); /*hinhThiDiem0908*/
    const _rb1907=$("xamRetryBtn");
    if(_rb1907)_rb1907.onclick=async()=>{ _rb1907.disabled=true; _rb1907.textContent="Thầy đang nối lại cho con…";
      const _m1907=$("xamRetryMsg");
      try{ const r=await call(true);
        if(r&&r.reading&&r.stick&&r.stick.so===st.so){ show({...r,already:true},true); return; }
        if(_m1907)_m1907.textContent="Thầy chưa nối lại được con ạ. Quẻ số "+st.so+" và lời khấn của con vẫn giữ nguyên ở đây, con chờ ít phút rồi bấm thử lại đúng quẻ này nhé.";
      }catch(e){ if(_m1907)_m1907.textContent="Thầy chưa nối lại được con ạ. Quẻ số "+st.so+" và lời khấn của con vẫn giữ nguyên ở đây, con chờ ít phút rồi bấm thử lại đúng quẻ này nhé."; }
      _rb1907.disabled=false; _rb1907.textContent="Thử lại đúng quẻ này với thầy · Miễn phí"; };
    if(window.dhShareBind)window.dhShareBind(res);
    /*chiaSePdfVideo2034: khoi chia se/PDF/video phai dung chac chan du share.js tai muon (raDu2018 hoan share toi luc ket qua hien, show() dung khoi cung tick nen dhShareBar chua co -> mat khoi). Tai ngay khi luan hien, loi thi nut thu lai ro, khong mat im lang.*/
    (function(){var slot=document.getElementById("xamShareSlot");if(!slot)return;
      var txt="Con vừa xin được xăm số "+st.so+" "+st.ten+" hạng "+st.hangTen+" ở Đồng Hành Tâm Linh. Mỗi ngày một quẻ xăm miễn phí, con xem thử nhé:";
      function fill(){if(!document.getElementById("xamShareSlot"))return;
        if(window.dhShareBar){slot.outerHTML=window.dhShareBar(txt);if(window.dhShareBind)window.dhShareBind(res);return true;}
        return false;}
      function fail(){var sl=document.getElementById("xamShareSlot");if(!sl)return;
        sl.innerHTML='Phần chia sẻ, lưu PDF và xuất video chưa mở được con ạ.<button type="button" id="xamShareRetry" style="display:block;width:100%;min-height:54px;margin-top:10px;font:inherit;font-size:17px;font-weight:800;background:#A33E22;color:#fff;border:0;border-radius:10px;cursor:pointer">Thử mở lại phần chia sẻ, PDF và video</button>';
        var b=document.getElementById("xamShareRetry");if(b)b.onclick=function(){b.disabled=true;b.textContent="Thầy đang mở lại cho con…";load(true);};}
      var tries=0;
      function load(force){if(fill())return;
        var old=document.querySelector('script[data-xam-share2034]');
        if(old&&!force){old.addEventListener("load",function(){if(!fill())fail();});old.addEventListener("error",fail);return;}
        if(old)old.remove();
        var sc=document.createElement("script");sc.src="share.js?v=20261230luanDeDoc1939";sc.async=true;sc.setAttribute("data-xam-share2034","1");
        sc.onload=function(){if(!fill())fail();};
        sc.onerror=function(){tries++;if(tries<2)setTimeout(function(){load(true);},800);else fail();};
        document.body.appendChild(sc);}
      load(false);
      setTimeout(function(){if(document.getElementById("xamShareSlot")&&!fill())load(true);},4000);
    })();
    requestAnimationFrame(()=>res.scrollIntoView({behavior:"smooth",block:"start"}));
    setTimeout(()=>{const rb=$("xamReadBox"); if(rb)rb.scrollIntoView({behavior:"smooth",block:"start"});},650);
    msg.textContent=d.wishIgnored0718 /*khachThuLuan0718*/
      ? "Đây là quẻ xăm hôm nay của con, thầy luận theo lời khấn lúc con xin quẻ này. Lời khấn mới con vừa gõ chưa được luận trong quẻ miễn phí hôm nay; con bấm Hỏi thầy thêm 10 điểm hoặc Xin quẻ khác 10 điểm để thầy luận đúng việc mới nhé."
      : already
      ? "Đây là quẻ xăm hôm nay của con. Mai con quay lại, thầy tặng con quẻ mới nhé."
      : "Quẻ xăm hôm nay của con đây. Mai con quay lại, thầy tặng con quẻ mới nhé.";
    $("xamFuBtn").onclick=()=>{
      const b=$("xamFuBtn");b.remove();
      history.push({role:"user",text:"Con vừa xin xăm số "+st.so+" hạng "+st.hangTen+" hỏi thời vận hôm nay."});
      history.push({role:"model",text:d.reading});
      log.hidden=false;log.innerHTML="";
      const card=addFollowupCard(null,null);
      card.scrollIntoView({behavior:"smooth",block:"center"});
    };
    $("xamNewBtn").onclick=async()=>{
      if(!token){ document.querySelector(".xamControls").style.display="block"; msg.innerHTML='Con <a href="tai-khoan" style="color:#ffe9a8;font-weight:800">đăng nhập hoặc đăng ký mới, tặng 30 điểm</a> rồi xin quẻ khác nhé.'; msg.scrollIntoView({behavior:"smooth",block:"center"}); return; }
      const nb=$("xamNewBtn"); nb.disabled=true; nb.textContent="Thầy đang lắc ống xin quẻ khác cho con…";
      if(!window.xamNewRef)window.xamNewRef="xamnew"+Date.now().toString(36)+Math.random().toString(36).slice(2,12);
      const ref=window.xamNewRef;
      try{
        const d=await xamFetch("/agent/xam",{deviceId:dev,newStick:true,ref:ref,wish:$("xamWish").value.trim()},
          {needAuth:true,timeout:20000,onRetry:()=>{nb.textContent="Thầy đang bận, thầy đang thử lại cho con…";}});
        if(!d||!d.ok) throw new Error(d&&d.error||"xamnew");
        if(!xamDataOk2043(d)) throw new Error("xamThieuQue2043"); /*xamThieuQueNhaO2043: giu ma ref, thu lai khong tru trung*/
        drawn=d;window.xamNewRef=null;
        if(typeof d.balance==="number")msg.textContent="Đã trừ 10 điểm, con còn "+d.balance+" điểm.";
        heroShow(d,()=>openReading(d),2600);
      }catch(e){ nb.disabled=false; nb.textContent=e.message==="xamThieuQue2043"?"Thử lại xin quẻ khác · 10 điểm":"Xin quẻ khác · 10 điểm"; /*xamThieuQueNhaO2043*/
        document.querySelector(".xamControls").style.display="block"; msg.textContent=e.message==="insufficient"?"Điểm của con chưa đủ 10 điểm để xin quẻ khác. Con vào mục Điểm xem số dư và nhận điểm miễn phí nhé.":e.message==="xamThieuQue2043"?"Thầy chưa mở được quẻ khác của con lúc này. Thầy giữ nguyên mã lượt này, con bấm Thử lại giúp thầy nhé, không trừ điểm hai lần đâu.":"Thầy đang bận xem cho nhiều người, con chờ ít phút rồi bấm xin quẻ khác lại giúp thầy nhé, thầy giữ nguyên mã lượt này nên không trừ trùng đâu.";
        msg.scrollIntoView({behavior:"smooth",block:"center"}); }
    };
  }
  function showStickCard(st){
    res.hidden=false;
    res.innerHTML='<div class="xamCard">'+xamArtThiDiem(st)+'<span class="xamNo">Xăm số '+st.so+' · '+escX(st.ten)+'</span>' /*canCuQue0610*/
      +'<span class="xamHang hang-'+st.hang+'">Hạng '+escX(st.hangTen)+'</span>'
      +'<div class="xamTho">'+st.tho.map(escX).join("<br>")+'</div>'
      +'<div class="xamTich"><b>Điển tích '+escX(st.ten)+'.</b> '+escX(st.tich)+'</div></div>';
    xamCardBindThiDiem(st); /*hinhThiDiem0908*/
  }
  function openReading(d){ if(!xamDataOk2043(d)){xamRetryDraw2043();return;} /*xamThieuQueNhaO2043*/ /* xamNoKeo1740: thay lenh 19/12 17:40 bo gieo keo cho gon buoc - rut que xong mo luan ngay duoi the, khong nut xac nhan nua. */
    if(d.reading){ show(d,!!d.already); return; }
    xamPhase="show"; unlockScroll(); hideStick(); document.body.classList.add("xamOpen"); document.body.classList.add("xamShowResult"); /*cuonLuan0802*/
    showStickCard(d.stick);
    res.insertAdjacentHTML("beforeend",'<div class="xamReadWait" id="xamReadWait"><b>Lời luận của thầy</b><br>Quẻ của con đây rồi. Thầy đang mở trọn lời luận ngay tại khung này, ngay dưới thẻ quẻ của con.</div>');
    btn.hidden=true;
    msg.textContent="Quẻ số "+d.stick.so+" "+d.stick.ten+" đã rơi ra. Thầy mở lời luận cho con đây.";
    setTimeout(()=>{const w=$("xamReadWait");(w||res).scrollIntoView({behavior:"smooth",block:"center"});},120);
    (async()=>{ try{
        const r=await call(true);
        if(r&&r.reading&&r.stick&&r.stick.so===d.stick.so){ show({...d,reading:r.reading},!!d.already); return; }
        throw new Error("reading");
      }catch(e){
        try{ const _rd2105=xamLocalReading(d.stick,$("xamWish").value.trim());
          if(_rd2105){ show({...d,fallback1907:true,reading:_rd2105},!!d.already); return; }
          throw new Error("xamKet2105");
        }catch(_){ try{hideResult();}catch(_2){} xamRetryDraw2043(); } /*xamKet2105*/
      } })();
  }
  /* xamLocal1728: du phong tren may khach khi khong cham duoc may chu
     (mang/may chan api). Dung dung kho 100 que Quan Am cua may chu, rut
     ngau nhien that bang crypto, mot ngay mot que luu tren may, gieo keo
     cung luat, luan du phong du 8 phan bam dung la xam. Que hien chac
     chan, khong bao mang chap chon nua. */
  /*tocDo1629: kho 100 que (154KB) tai khi ranh/cham lan dau, khong chan hien thi*/
  let XAM_LOCAL=window.XAM_LOCAL||[],XAM_SAC=window.XAM_SAC||[],XAM_FRAME_LOCAL=window.XAM_FRAME_LOCAL||null;
  let xamDataP=null;
  function loadXamData(){ if(XAM_LOCAL.length&&XAM_SAC.length&&XAM_FRAME_LOCAL)return Promise.resolve(true);
    if(xamDataP)return xamDataP;
    xamDataP=new Promise(res=>{const sc=document.createElement("script");sc.src="assets/xam-data.js?v=20261222pdfXinXamDuPhong1601";
      let done2105=false; const fin2105=v=>{if(done2105)return;done2105=true;if(!v)xamDataP=null;res(v);}; /*xamKet2105*/
      setTimeout(()=>fin2105(!!(window.XAM_LOCAL&&window.XAM_LOCAL.length&&window.XAM_SAC&&window.XAM_SAC.length&&window.XAM_FRAME_LOCAL)),8000);
      sc.onload=()=>{XAM_LOCAL=window.XAM_LOCAL||[];XAM_SAC=window.XAM_SAC||[];XAM_FRAME_LOCAL=window.XAM_FRAME_LOCAL||null;fin2105(!!(XAM_LOCAL.length&&XAM_SAC.length&&XAM_FRAME_LOCAL));};
      sc.onerror=()=>fin2105(false);document.body.appendChild(sc);});
    return xamDataP; }
  /*banTho3D2017-raDu: du kien que chi tai khi bat dau thap nhang, du thoi gian trong nghi thuc*/["xamBtn","xamScene"].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener("pointerdown",()=>loadXamData(),{once:true,passive:true});});
  function xamLocalDay(){ const vn=new Date(Date.now()+7*3600*1000);
    return vn.getUTCFullYear()+"-"+String(vn.getUTCMonth()+1).padStart(2,"0")+"-"+String(vn.getUTCDate()).padStart(2,"0"); }
  function xamLocalState(){ try{ const st=JSON.parse(localStorage.getItem("dhtl_xam_local")||"null");
      if(st&&st.day===xamLocalDay()&&st.so>=1&&st.so<=100)return st; }catch(e){}
    return null; }
  function xamLocalSave(st){ try{localStorage.setItem("dhtl_xam_local",JSON.stringify(st));}catch(e){} }

  function xamLocalStick(n){ const q=XAM_LOCAL[n-1]; if(!q||!XAM_SAC[n-1])return null; /*tocDo1629*/
    const hangTen=q[1]==="thuong"?"Thượng":q[1]==="trung"?"Trung":"Hạ";
    const y=q[1]==="thuong"?"Thời vận đang thuận, việc có chỗ đỡ. Thuận mà giữ khiêm tốn, làm phúc, lộc mới bền."
      :q[1]==="trung"?"Thời vận bình hoà, chưa rõ hẳn tốt xấu. Giữ nhịp đều, quan sát kỹ, chờ thêm thông tin rồi quyết."
      :"Thời vận còn đoạn khó, chưa tới lúc. Đây là nhắc cẩn trọng và chờ thời, không phải thất bại.";
    return {so:n,hang:q[1],hangTen:hangTen,ten:q[0],tho:[q[2],q[3],q[4],q[5]],tich:q[6],y:XAM_SAC[n-1][0],sac:XAM_SAC[n-1], /* xamSac1733 */
      chuDe:XAM_SAC[n-1][0]}; } /* xamSac1733 */
  /* xamKhung1939: khung loi thay cho luan may khach mat mang */

  function xamFrameLocal(st,wish){
    const w=String(wish||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");
    let viec="điều con đang giữ kín"; /* xamLuanDai1715: het lap trong long */
    for(const kv of XAM_FRAME_LOCAL.topics) if(new RegExp(kv[0]).test(w)){viec=kv[1];break;}
    let hh=0; for(const c of w) hh=(hh*31+c.charCodeAt(0))>>>0;
    const seed=st.so*31+hh;
    const t=XAM_FRAME_LOCAL.touch[st.hang][seed%6].replace("{v}",viec).replace("{V}",viec[0].toUpperCase()+viec.slice(1));
    return {open:XAM_FRAME_LOCAL.gestures[seed%XAM_FRAME_LOCAL.gestures.length]+" "+t,
            close:XAM_FRAME_LOCAL.close[st.hang][Math.floor(seed/6)%6]};
  }

  /*khachThuLuan0006: tinh so that con ke + loc cau kho rieng lech viec*/
  const xamSo0006 = (w) => {
    const s = " " + String(w||"").toLowerCase() + " ";
    const num = (re) => { const m = s.match(re); return m ? parseFloat(m[1].replace(",",".")) : 0; };
    const fmt = (x) => String(Math.round(x*10)/10).replace(".",",");
    const danh = num(/(?:dành(?: được)?|tiết kiệm|có)\s*([\d.,]+)\s*triệu/);
    const gop = num(/góp\s*([\d.,]+)\s*triệu/);
    const chia = num(/(?:hứa\s+)?(?:chia|trả)\s*(?:cho\s+(?:con|mình|em|tôi)\s*)?([\d.,]+)\s*triệu\s*(?:\/|một|mỗi)?\s*tháng/);/*khachThuLuanDoiB2122 khachThuLuan2358*/
    const coDinh = num(/(?:thuê nhà|nhà con thuê|thuê|chi cố định|trả góp)[^.;]*?([\d.,]+)\s*triệu\s*(?:\/|một|mỗi)?\s*tháng/);
    const luong = num(/lương[^.;]*?([\d.,]+)\s*triệu/);
    const tenCoDinh = /thuê/.test(s) ? "tiền thuê nhà" : "chi cố định";
    const nhanChia = /hứa trả/.test(s) ? "số hứa trả" : "số hứa chia";
    const batDau = (String(w||"").match(/từ tháng\s*(\d{1,2}\/\d{4})/)||["",""])[1];
    const benKia = (String(w||"").match(/(em chồng|chị chồng|anh vợ|em vợ|chị họ|anh họ|em họ|em rể|chị dâu|em dâu|anh rể|em trai|chị gái|anh trai|em gái|cháu gái|cháu trai|bạn học cũ|bạn cũ|bạn học|hàng xóm|bạn thân|đối tác|sếp cũ|người quen|cậu|mợ|dì|chú|bác|chồng|vợ)/i/*khachThuLuan2358b*/)||["","phía bên kia"])[1].toLowerCase();
    const dinhNghia = (function(){const m=String(w||"").match(/A\s+là\s+([^.;]+?)[,.;]\s*B\s+là\s+([^.;]+)/i);return m?(" Con kể rõ: đường A là "+m[1].trim()+", đường B là "+m[2].trim()+"."):"";})();
    const han = (String(w||"").match(/\d{1,2}\/\d{1,2}\/\d{4}/)||[""])[0];
    const conLai = danh && gop ? danh - gop : 0;
    const thangDu = conLai > 0 && coDinh ? conLai/coDinh : 0;
    const hoanVon = gop && chia ? gop/chia : 0;
    let tinh = "";
    if (danh && gop) tinh = " Thầy tính ngay số con kể: con dành " + fmt(danh) + " triệu, đường A tốn " + fmt(gop)
      + " triệu, tức khoảng " + fmt(gop/danh*100) + "% khoản con dành, còn lại " + fmt(conLai) + " triệu"/*khachThuLuanDoiB2122*/
      + (thangDu ? ", đủ khoảng " + fmt(thangDu) + " tháng " + tenCoDinh + " " + fmt(coDinh) + " triệu mỗi tháng" : "")
      + (luong && coDinh ? ", lương " + fmt(luong) + " triệu trừ " + tenCoDinh + " " + fmt(coDinh) + " triệu thì mỗi tháng con còn dư " + fmt(luong-coDinh) + " triệu" : "")
      + (hoanVon ? ", và " + nhanChia + " " + fmt(chia) + " triệu mỗi tháng" + (batDau ? " từ tháng " + batDau : "") + " phải khoảng " + fmt(hoanVon) + " tháng mới hoàn vốn" : "") + ".";
    const chotTien = (danh && gop && gop > danh/2) || (thangDu && thangDu < 12) || (hoanVon && hoanVon > 24) ? "B" : "";
    return { han, tinh, chotTien, danh, gop, luong, coDinh, chia, benKia, nhanChia, dinhNghia, fmt };
  };

  /*khachThuLuanDoiB2122: bo sung tat dinh A/B tien cho bai may chu thieu manh tinh/dau/cau hoi*/
  const xamBoSungDoiB=(reading,wish)=>{
    const w=String(wish||""); const s=" "+w.toLowerCase()+" ";
    if(!(/a\s+là\s/.test(s)&&/b\s+là\s/.test(s))&&!(/đường\s*a/.test(s)&&/đường\s*b/.test(s)))return reading;
    const so=xamSo0006(w); if(!so.danh||!so.gop)return reading;
    let r=String(reading||"");
    const duManh=/lương dư|mỗi tháng con còn dư/.test(r)&&/hoàn vốn/.test(r)&&/% khoản/.test(r);
    if(duManh&&/Dấu hiệu luận đúng/.test(r))return r;
    const ngayKhan=new Set(w.match(/\d{1,2}\/\d{1,2}(?:\/\d{4})?/g)||[]);
    r=r.split("\n").map(line=>line.split(/(?<=[.!?])\s+/).filter(cau=>{
      const ds=cau.match(/\d{1,2}\/\d{1,2}(?:\/\d{4})?/g)||[];
      if(ds.some(d=>!ngayKhan.has(d)&&!ngayKhan.has(d.replace(/\/\d{4}$/,""))))return false;
      if(/^Dấu hiệu luận (đúng|sai):/.test(cau.trim()))return false;/*khachThuLuan2358b*/if(cau.trim().length>30&&w.includes(cau.trim().replace(/[”"]\.?$/,'')))return false;/*khachThuLuan2147: viec tien A/B go cau gan suc khoe/tinh cam/dau da khach chua ke*/if(/(huyết áp|đau đầu|cáu gắt|quên việc|đấu đá|hai phe|bảo lãnh|giữ tiền hộ|thị phi|chuyện hai người|thử lòng|người kia càng đoán)/i.test(cau)&&!/(huyết áp|đau đầu|bảo lãnh|thị phi|tình cảm|người yêu)/i.test(w))return false;
      return true;}).join(" ")).join("\n");
    r=r.replace(/việc con khấn hỏi: [^.;]{0,90}?(?= chưa quyết| cũng đang| có cửa| chưa nên| chưa đủ| đang ở| có một)/g,"việc con vừa khấn")/*doiD95: echo khong cut giua cau*/.split("\n").map(line=>line.split(/(?<=[.!?])\s+/).filter(cau=>!/^(Thầy tính ngay số con kể|Cao trào nằm ở|Gia đạo và tình cảm Cho đi|Việc con ghi trước khi rút|Con nhắc tới [\d.,/ ]+—)/.test(cau.trim())&&!(/chán việc/.test(cau)&&!/chán việc/.test(w))/*khachThuLuan2358*/&&!/(ba tháng khoản trả cố định|đau mỏi vai gáy|ngủ không sâu|ăn không ngon|lòng bồn chồn|gồng gánh và thiếu ngủ|hy sinh tiếp|oán ngầm|người kia càng đoán|ai đã đỡ con, ai làm con chậm|ba ngày tới|hai mươi bốn giờ tới|trong dự án)/i.test(cau)).join(" ")).join("\n").replace(/\n(Gia đạo và tình cảm|Sức khoẻ và đi lại|Sức khỏe và đi lại)\n[\s\S]*?(?=\n(Việc nên làm hôm nay|Điều cần tránh|Sức khoẻ và đi lại)\n)/g,"\n");/*doiD95: viec tien khong lac gia dao/suc khoe*/
    if(typeof abCore2112==="function"&&abCore2112(w,true)){/*khachThuLuanDoiB2122: the chot san o dau, chi go cau sai*/
      r=r.replace(/\nViệc nên làm hôm nay\n[\s\S]*?(?=\nĐiều cần tránh\n)/,"\nViệc nên làm hôm nay\nTrong hôm nay con chỉ làm một việc cho rõ: nhắn "+so.benKia+" xin bản ghi rõ số tiền góp, thời hạn "+(so.nhanChia==="số hứa trả"?"trả":"chia")+" và đường rút lui, kèm giấy tờ con đã kể, rồi ghi lại câu trả lời của phía ấy. Chưa đủ giấy tờ thì con chưa ký và chưa chuyển tiền "+(so.han?("trước ngày "+so.han):"trước hạn con phải trả lời")+".\n")/*doiD95b: viec hom nay neo viec that*/.replace(/\nĐiều cần tránh\n[\s\S]*?(?=\nThầy dặn con\n)/,"\nĐiều cần tránh\nCon tránh chuyển tiền hoặc ký giấy khi "+so.benKia+" chưa đưa đủ giấy tờ ghi rõ số tiền, thời hạn và đường rút lui; tránh để hạn "+(so.han||"con phải trả lời")+" trôi qua trong im lặng, và tránh đổi chốt chỉ vì lời hứa miệng.\n");r=r.replace(/\nThầy hỏi con\n[\s\S]*$/,"");
      r=r.split("\n").map(line=>line.split(/(?<=[.!?])\s+/).filter(cau=>!/Thầy chốt: con chọn đường [AB]/.test(cau)&&!(/trong \d+[–-]\d+ tháng tới|cấp trên/.test(cau)&&!/cấp trên/.test(w))).join(" ")).join("\n");/*khachThuLuan2358c*/
      return r+"\nThầy hỏi con\nNếu "+so.benKia+" không đưa được giấy tờ rõ ràng "+(so.han?("trước ngày "+so.han):"trước ngày con phải trả lời")+", giấy tờ nào của phía ấy con chưa đọc kỹ mà nếu sai, con sẽ khó lấy lại khoản tiền của mình? Con kể thầy nghe đúng chỗ ấy nhé.";}
    const moc=so.han?("trước ngày "+so.han):"trước ngày con phải trả lời";
    const ben=so.benKia, chot=so.chotTien==="B"?"B":"A";
    const hanChia=so.nhanChia==="số hứa trả"?"trả":"chia";
    const doi=chot==="B"
      ?"Thầy chỉ đổi chốt sang đường A khi "+ben+" đưa giấy tờ ghi rõ số tiền góp, thời hạn "+hanChia+" và đường rút lui "+moc+", đồng thời khoản góp giảm còn không quá nửa tiền con dành, tức không quá "+so.fmt(so.danh/2)+" triệu."
      :"Thầy chỉ đổi chốt sang đường B nếu giấy tờ không rõ số tiền, thời hạn "+hanChia+" hoặc đường rút lui "+moc+".";
    const dau=chot==="B"
      ?"Dấu hiệu luận đúng: "+moc+", "+ben+" vẫn chưa đưa được giấy tờ ghi rõ số tiền, thời hạn "+hanChia+" và điều kiện dừng, hoặc khoản góp vẫn quá nửa tiền con dành. Dấu hiệu luận sai: "+moc+" mà giấy tờ đã rõ ràng và khoản góp đã giảm xuống không quá "+so.fmt(so.danh/2)+" triệu, dự phòng của con vẫn nguyên; khi ấy con kể thầy nghe để cân lại đường A, đừng tự ký vội."
      :"Dấu hiệu luận đúng: "+moc+", "+ben+" đưa được giấy tờ ghi rõ số tiền, thời hạn "+hanChia+" và điều kiện dừng, dự phòng của con vẫn nguyên như đã tính. Dấu hiệu luận sai: "+moc+" mà giấy tờ vẫn nói miệng hoặc số tiền bị đòi tăng; khi ấy con dừng lại và kể thầy nghe, đừng ký vội.";
    const block="\nViệc thầy chốt cho con\nThầy chốt: con chọn đường "+chot+" trước."+so.dinhNghia+so.tinh+" "+doi
      +"\nViệc con làm tiếp "+moc+": xin "+ben+" bản giấy tờ ghi rõ số tiền, thời hạn "+hanChia+" và điều kiện dừng, tự tính lại tiền còn lại sau khi góp, rồi trả lời một đường cho rõ ràng. "+dau+"\n";
    r=r.replace(/\nThầy hỏi con\n[\s\S]*$/,"");
    r=r.replace(/\nThầy dặn con\n/,block+"\nThầy dặn con\n");
    if(!r.includes("Việc thầy chốt cho con"))r+=block;
    r+="\nThầy hỏi con\nNếu "+ben+" không đưa được giấy tờ rõ ràng "+moc+", giấy tờ nào của phía ấy con chưa đọc kỹ mà nếu sai, con sẽ khó lấy lại khoản tiền của mình? Con kể thầy nghe đúng chỗ ấy nhé.";
    return r;
  };
  const xamSacClean0006 = (line, w) => { /*pdfXinXamDuPhong1601: du phong khong tu gan trieu chung/benh/hoi phuc/moc ngay*/
    const wish = String(w||"").toLowerCase();
    const wishDate1601 = /\d{1,2}\/\d{1,2}(\/\d{2,4})?/.test(wish);
    return String(line||"").split(/(?<=[.!?])\s+/).map((cau) => cau
      .replace(/^Coi chừng bỏng[^;]*;/, "Thầy không đoán sức khoẻ từ lá xăm; con để ý ăn ngủ và đi lại chậm hơn thường ngày,")
      .replace(/\bbạn\b(?! bè)/g, "con")).filter((cau) => {
      if (/^Cặp đôi/.test(cau) && !/(người yêu|vợ|chồng|cưới|chia tay|tình cảm)/.test(wish)) return false;
      if (/^Công ty\/nhóm gặp khủng hoảng/.test(cau) && !/(công ty|nhóm làm|nơi làm)/.test(wish)) return false;
      if (/(bệnh cũ|thuyên giảm|hồi phục|khỏi bệnh|mất ngủ|không ngủ được|ngủ chập chờn|chán ăn|nặng ngực|đau mỏi|đau dạ dày|đau đầu|nhức đầu|tim đập nhanh|sốt cao|viêm nhiễm|thuốc men|sức khỏe ổn|sức khoẻ ổn)/i.test(cau)) return false;
      if (!wishDate1601 && /(trong\s+\d+[–-]\d+\s*(tuần|tháng)|trong\s+\d+\s*(ngày|tuần|tháng)\s+tới|sau\s+\d+[–-]\d+\s*(tuần|tháng)\s+(sẽ|có|gặp)|trước cuối tháng|cuối tháng này|trong 48 giờ đầu)/i.test(cau)) return false;
      return true;
    }).join(" ").trim();
  };
  function xamLocalReading(st,wish){ if(!st||!XAM_FRAME_LOCAL||!(st.sac||XAM_SAC[st.so-1]))return ""; const fr=xamFrameLocal(st,wish); /*xamKet2105*/ /* xamLuanDai1715: du phong may khach du chuan 1150-1350 tu xamSau1934, 8 muc, bam la xam + loi khan nhu may chu */
    const w=String(wish||"").trim();
    const viec=w?("việc con khấn hỏi: "+w.slice(0,60)):"thời vận hôm nay của con";
    const soLieu=(w.match(/\d[\d.,/\-]*/g)||[]).slice(0,3).join(", ");
    const moc=""; /*pdfXinXamDuPhong1601: khong tu che moc ngay, chi dung han khach tu neu*/
    const nhanDinh=st.hang==="thuong"
      ?"Nhận định của thầy: "+viec+" có cửa mở rõ nhất khi con chốt được bằng giấy tờ hoặc lời xác nhận cụ thể, không dựa vào hứa miệng."+(soLieu?" Con nhắc tới "+soLieu+" — lấy đúng con số/mốc đó làm điểm kiểm chứng, lệch khỏi nó thì dừng lại tính lại.":"")
      :st.hang==="trung"
      ?"Nhận định của thầy: "+viec+" chưa quyết được hôm nay vì còn thiếu đúng một điều kiện; điều kiện ấy cần lộ diện thành một tin nhắn, một người liên quan lên tiếng, hoặc một giấy tờ còn thiếu rồi con mới chốt."+(soLieu?" Con nhắc tới "+soLieu+" — thầy lấy đúng chi tiết đó làm mốc soi, không nói vòng quanh.":"")
      :"Nhận định của thầy: "+viec+" chưa nên quyết việc lớn lúc này; việc đúng nhất là giữ sức, giữ giấy tờ và chỉ xử lý phần nhỏ chắc chắn."+(soLieu?" Con nhắc tới "+soLieu+" — con số/mốc đó là điểm thầy dặn con theo dõi sát nhất.":"");
    const so0006=xamSo0006(w); const mocHan0006=so0006.han; const truocHan1601=mocHan0006?("trước ngày "+mocHan0006):"trước khi con phải trả lời"; /*pdfXinXamDuPhong1601*/
    const chotAB1622=/\bA\b[\s\S]*\bB\b/.test(w)?(so0006.chotTien==="B"
      ?" Thầy chốt: con chọn đường B trước."+so0006.tinh+" Dự phòng dưới mười hai tháng khoản cố định hoặc hoàn vốn quá hai mươi bốn tháng thì chưa dồn tiền. Đường A chỉ mở lại khi "+truocHan1601+" phía bên kia đưa giấy tờ ghi rõ số tiền, thời hạn "+(/hứa trả/.test(s)?"trả":"chia")+" và đường rút lui, và số tiền góp giảm xuống mức phần còn lại vẫn đủ mười hai tháng khoản cố định. "
      :st.hang==="thuong"
      ?" Thầy chốt: con chọn đường A, nhưng chỉ giao khi giấy tờ và mốc trả ghi rõ trước ngày con phải trả lời; thiếu giấy tờ thì chốt này tự đổi sang đường B. "
      :" Thầy chốt: con chọn đường B trước."+so0006.tinh+" Đường A chỉ mở lại khi "+truocHan1601+" có xác nhận bằng văn bản và con vẫn giữ đủ ba tháng khoản trả cố định; chưa đủ hai điều ấy thì không đổi chốt vì nể nang. "):so0006.tinh; /* khachThuLuan1622 khachThuLuan0006 */
    const dauHieu=st.hang==="thuong"
      ?"Dấu hiệu luận đúng: "+truocHan1601+" có một xác nhận cụ thể đến với con và việc tiến thêm một bước nhìn thấy được. Dấu hiệu luận sai: chỉ có lời hứa miệng, không giấy tờ, không mốc hẹn — gặp vậy con hoãn quyết định lớn và hỏi lại thầy." /*khachThuLuan0006*/
      :st.hang==="trung"
      ?"Dấu hiệu luận đúng: điều kiện còn thiếu tự lộ ra, con sẽ biết rõ mình đang chờ ai, chờ tin gì hoặc chờ giấy gì. Dấu hiệu luận sai: vẫn không một tin tức nào mới — khi đó đừng chờ tiếp, con chủ động hỏi thẳng một lần hoặc đổi cách làm." /*khachThuLuan0006*/
      :"Dấu hiệu luận đúng: áp lực giảm dần nếu con đi chậm và giữ sức, việc nhỏ xong từng việc. Dấu hiệu luận sai: càng cố quyết nhanh càng rối thêm — gặp vậy con dừng việc lớn ngay, chỉ giữ ăn ngủ và giấy tờ cho yên."; /*khachThuLuan0006*/
    const nhip=st.hang==="thuong"
      ?"Nhịp việc đang thuận, có chỗ đỡ, con làm tới đâu chắc tới đó. Thuận thì càng giữ lòng khiêm tốn, đừng khoe khoang hay chủ quan. Việc đã rõ con cứ tiến, việc còn mờ hỏi thêm một người tin cậy rồi mới quyết."
      :st.hang==="trung"
      ?"Nhịp việc đang ở giữa chừng, chưa xấu mà cũng chưa rõ hẳn. Lá xăm nhắc còn thiếu một điều kiện nữa, có thể là một tin chưa tới, một người chưa gặp, hoặc một giấy tờ chưa đủ. Con đừng ép việc phải rõ ngay hôm nay, cứ làm tốt phần trong tay mình và quan sát thêm vài ngày."
      :"Nhịp việc đang còn đoạn khó, chưa tới lúc để quyết việc lớn. Con nghe thầy nói rõ: chưa tới lúc không phải là thất bại, chỉ là thời chưa mở. Hôm nay con giữ sức, giữ giấy tờ cho gọn, tránh vay mượn và hứa hẹn lớn, đừng tự trách mình.";
    const sac=st.sac||XAM_SAC[st.so-1]; /* xamSac1733 */
    const tienRieng=xamSacClean0006(sac[1],w)+" Về tiền bạc riêng của lá này: "+xamSacClean0006(sac[2],w); /*khachThuLuan0006*/
    const tien=st.hang==="thuong"
      ?"Công việc có chiều đi lên, con nên nhận phần việc mình làm tốt nhất và làm cho thật chỉn chu. Tiền bạc con ghi rõ từng khoản, để riêng một phần dự phòng trước khi chi tiêu lớn, thỏa thuận với người hợp tác phải rõ bằng giấy tờ."
      :st.hang==="trung"
      ?"Công việc giữ nhịp đều, chưa nên đổi hướng lớn hay ôm thêm việc quá sức. Tiền bạc con ghi rõ từng khoản nhỏ. Đang chờ một khoản tiền hay lời hồi đáp thì con hỏi thăm nhẹ nhàng một lần, đừng ngồi đoán cho mệt lòng."
      :"Công việc hôm nay hợp thu xếp lại hơn là mở rộng. Con rà soát việc đang dở, việc nào bỏ được thì bỏ, việc nào phải giữ thì làm chậm mà chắc. Tiền bạc tránh vay nóng, tránh cho vay khi lòng chưa yên, tránh mua sắm lớn lúc đang lo.";
    const gia=st.hang==="ha"
      ?"Trong nhà, con nói lời nhẹ nhàng, tránh nhắc lại chuyện cũ khi mọi người đang mệt. Con chọn một người tin cậy nhất mà kể ngắn gọn, đừng ôm hết trong lòng. Tối nay hỏi thăm cha mẹ hoặc người thân một câu."
      :"Trong nhà, con giữ lời nói nhẹ nhàng và rõ ràng, việc gì hiểu lầm thì gỡ ngay bằng một câu hỏi thẳng mà hiền. Hỏi thăm một người thân lâu chưa gặp. Chuyện tình cảm con cứ chân thành, đừng thử lòng nhau.";
    const suc=st.hang==="ha"
      ?"Quẻ không cho biết tình trạng bệnh hay thời điểm hồi phục của con. Con ăn ngủ điều độ, uống nước đều, đi lại cẩn thận; việc nặng chia nhỏ ra làm. Có dấu hiệu bất thường hoặc kéo dài thì con đi khám theo lịch cơ sở y tế, đừng tự đoán bệnh từ lá xăm."
      :"Quẻ không cho biết tình trạng bệnh hay thời điểm hồi phục của con. Con giữ nếp ăn ngủ điều độ, vận động vừa sức, đi lại cẩn thận; việc gấp cũng đừng làm ẩu. Có dấu hiệu bất thường hoặc kéo dài thì con đi khám theo lịch cơ sở y tế.";
    const nen=st.hang==="thuong"
      ?"Hôm nay con chọn một việc quan trọng nhất và làm cho xong hẳn, đừng chia sức ra nhiều hướng. Viết ra ba việc nhỏ của ngày mai, làm một việc thiện nhỏ trong khả năng của mình, tối ghi một điều mình làm tốt rồi ngủ yên."
      :st.hang==="trung"
      ?"Hôm nay con làm một việc nhỏ cho xong hẳn để lòng có điểm tựa. Viết ra điều kiện còn thiếu của việc này và một bước nhỏ bổ sung được ngay. Gọi hỏi thăm một người có thể giúp con rõ thêm thông tin, đừng ép mình quyết cho xong trong hôm nay."
      :"Hôm nay con chỉ làm những việc nhỏ và chắc: dọn một góc nhà, sắp xếp giấy tờ, trả một khoản nhỏ nếu có, hỏi thăm người thân. Viết những điều đang lo thành từng dòng ngắn, dòng nào xử lý được thì xử lý trước. Ăn ngủ cho đều, giữ sức là việc quan trọng nhất lúc này.";
    const tranh=st.hang==="thuong"
      ?"Điều cần tránh là tự mãn khi việc đang thuận. Đừng hứa điều quá khả năng, đừng chi tiêu lớn chỉ vì đang vui, tránh tranh hơn thua chuyện nhỏ."
      :"Điều cần tránh là quyết việc lớn lúc lòng đang nóng hoặc đang quá lo. Đừng vay mượn vội, đừng hứa điều chưa chắc làm được, đừng nghe lời đồn rồi đổi hướng liên tục. Tránh thức khuya suy nghĩ vòng quanh và nói lời nặng với người thân khi mệt.";

    const sau1=" Nút thắt của lá này nằm ở điều kiện con chưa nhìn rõ. Điển tích "+st.ten+" kể người tưởng hết đường, nhưng bước ngoặt chỉ đến khi đổi cách đi, gặp đúng người hoặc chờ đúng lúc. Soi vào "+viec+", con cũng đang ở ngưỡng ấy: một câu trả lời thẳng, một giấy tờ rõ hoặc một việc nhỏ dám làm cho rõ sẽ làm thế việc đổi khác.";
    const sau2=" Dấu hiệu đầu tiên thường rất nhỏ: một tin nhắn, một người nhắc lại chuyện cũ, hoặc chính con chợt thấy chỗ mình bỏ sót. Đừng xem nhẹ nó. Có xác nhận cụ thể thì nhịp đang mở thật; chỉ có lời nói miệng thì đó là dấu hiệu chờ thêm, không phải thất bại."; /*pdfXinXamDuPhong1601*/
    const sau3=" Quanh việc này thường có ba vai: người đỡ con bằng thông tin hay cơ hội, người làm con chậm lại vì chưa rõ ý, và người giữ quyền quyết cuối cùng. Con nhận đúng sự giúp đỡ, hỏi thẳng người mập mờ một câu duy nhất, và chỉ chốt khi người quyết nói rõ điều kiện. Tiền chưa có giấy tờ thì chưa tính là của mình.";
    const sau4=" Điều chưa nói ra mới là phần nặng nhất trong nhà và tình cảm. Con càng giấu để người thân khỏi lo, người kia càng đoán sai ý. Hãy nói ngắn mà thật: điều con cần, điều người kia sợ, rồi chốt một việc nhỏ cả hai làm được trong tuần này. Đừng thử lòng bằng im lặng; mập mờ kéo dài cũng là một câu trả lời.";
    const sau5=" Quẻ không cho biết tình trạng bệnh hay thời điểm hồi phục của con, thầy không đoán sức khoẻ từ lá xăm. Con giữ nếp ăn ngủ điều độ, đi lại cẩn thận và đừng quyết việc lớn lúc đêm khuya; có dấu hiệu bất thường hoặc kéo dài thì đi khám theo lịch cơ sở y tế cho yên tâm."; /*pdfXinXamDuPhong1601*/
    const caoTrao=" Cao trào nằm ở lựa chọn hôm nay và ngày mai. Một đường là chờ trong mơ hồ, hy vọng người khác tự hiểu. Đường còn lại là chủ động một bước nhỏ mà rõ: hỏi một câu, gửi một giấy tờ, hẹn một mốc, nói thẳng điều mình cần. Lá xăm nghiêng về đường thứ hai, làm bình tĩnh và giữ bằng chứng. Có xác nhận thì đi tiếp, chưa có thì đổi cách hỏi.";
    const sau7=" Bẫy lớn nhất là quyết lúc cảm xúc dâng cao nhất: quá vui hứa quá tay, quá lo bỏ cuộc ngay trước lúc điều kiện sắp lộ, quá giận nói câu hỏng một mối quan hệ còn cứu được. Trước quyết định lớn con tự hỏi: giấy tờ rõ chưa, người quyết nói thẳng chưa, sáng mai còn thấy đúng không. Thiếu một điều, chậm lại một nhịp để rõ."; /* xamSau1934 */
    return xamSacClean0006(fr.open,w)+"\n\nLời xăm nói gì\nLá xăm số "+st.so+" "+st.ten+", hạng "+st.hangTen+", chủ đề "+st.chuDe+". Cốt lõi riêng của lá này: "+xamSacClean0006(sac[0],w)+" "+st.tich
      +" Thơ xăm nhắc con: "+st.tho.join(", ").toLowerCase()+"."
      + " " + nhanDinh+chotAB1622+sau1
      +"\nThời vận hôm nay\n"+nhip+sau2
      +"\nCông việc và tiền bạc\n"+tienRieng+" "+tien+sau3
      +"\nGia đạo và tình cảm\n"+[xamSacClean0006(sac[3],w),xamSacClean0006(sac[4],w)].filter(Boolean).join(" ")+" "+gia+sau4 /*khachThuLuan0006*/
      +"\nSức khoẻ và đi lại\n"+xamSacClean0006(sac[5],w)+" "+suc+sau5 /*khachThuLuan0006*/
      +"\nViệc nên làm hôm nay\n"+nen+" "+dauHieu+caoTrao
      +"\nĐiều cần tránh\n"+tranh+sau7
      +"\nThầy dặn con\n"+xamSacClean0006(fr.close,w)
      +"\nThầy hỏi con\nTrong việc con vừa khấn, ai là người đang giữ quyền quyết cuối cùng, và con đã nghe người ấy nói thẳng điều kiện của họ chưa? Con kể thầy nghe đúng chỗ ấy, thầy gỡ cùng con bước tiếp theo nhé."; }
  function xamLocalRand(n){ const lim=Math.floor(4294967296/n)*n,a=new Uint32Array(1);
    do{crypto.getRandomValues(a);}while(a[0]>=lim); return a[0]%n; }
  function xamLocalDraw(wish){ /*xamKet2105: du phong loi/thieu du lieu tra null de duong goi mo nut Thu lai, khong nem loi lam ket lac*/
    try{
    let st=xamLocalState();
    if(st){ const stick=xamLocalStick(st.so); if(!stick)return null;
      const rd=xamLocalReading(stick,st.wish||wish); if(!rd)return null;
      return {ok:true,already:true,local:true,day:st.day,stick:stick,reading:rd}; }
    const n=1+xamLocalRand(100);
    const stick=xamLocalStick(n); if(!stick)return null;
    const rd=xamLocalReading(stick,wish); if(!rd)return null;
    st={day:xamLocalDay(),so:n,keoOk:true,tries:0,redraws:0,wish:wish||""};
    xamLocalSave(st);
    return {ok:true,already:false,local:true,day:st.day,stick:stick,reading:rd};
    }catch(e){ return null; }
  }
  async function call(checkOnly){
    const d=await xamFetch("/agent/xam",{deviceId:dev,checkOnly:!!checkOnly,
        wish:$("xamWish").value.trim()},
      {timeout:9000,onRetry:i=>{msg.textContent="Thầy đang bận, thầy vẫn lắc ống và thử lại cho con (lần "+(i+1)+")…";}});
    if(!d||!d.ok) throw new Error("xam");
    if(!xamDataOk2043(d)) throw new Error("xamThieuQue2043"); /*xamThieuQueNhaO2043*/
    return d;
  }
  let drawing=false;
  async function drawXam(){
    if(drawing||xamPhase==="hero"||xamPhase==="show")return;
    if(isCrisis($("xamWish").value||"")){showCrisis1624();return;}/*khachThuLuan0018xinXamQuanAm: loi khan khung hoang khong gui vong luan thuong*/
    if(lit<3){ msg.textContent="Con thắp đủ ba nén nhang ở lư hương dưới ống xăm, cúi đầu khấn một việc rồi mới lắc ống nhé.";
      btn.hidden=false; btn.disabled=false;
      btn.textContent=lit===0?"Thắp nén nhang đầu tiên · 1/3":(lit===1?"Thắp nén nhang thứ hai · 2/3":"Thắp nén nhang thứ ba · 3/3");
      btn.onclick=ritual; return; }
    drawing=true; xamPhase="drawing"; btn.hidden=false; btn.disabled=true; btn.textContent="Thầy đang lắc ống xăm…"; wrap.classList.add("shaking");
    clearTimeout(xamWatch2105); xamWatch2105=setTimeout(()=>{if(drawing)xamRetryDraw2043();},30000); /*xamKet2105: qua 30 giay con lac thi mo Thu lai ngay, khong bat tai lai trang*/
    msg.textContent="Con tĩnh tâm, thầy lắc ống xăm cho con…";
    try{
      const localToday=xamLocalState();
      const wishNow0718=$("xamWish").value.trim(); /*khachThuLuan0718*/
      const [d]=await Promise.all([(async()=>{ if(localToday){ await loadXamData(); const dl2105=xamLocalDraw(wishNow0718); if(xamDataOk2043(dl2105))return dl2105; } return call(false); })(), /*xamKet2105*/
        new Promise(r=>setTimeout(r,900))]);
      if(!xamDataOk2043(d)) throw new Error("xamThieuQue2043"); /*xamThieuQueNhaO2043*/
      wrap.classList.remove("shaking"); clearTimeout(xamWatch2105); /*xamKet2105*/
      if(d.already&&wishNow0718&&(d.wishIgnored||!localToday||!localToday.wish||wishNow0718!==String(localToday.wish).trim()))d.wishIgnored0718=true; /*khachThuLuan0718 khachThuLuan1618 doiA2112*/
      drawn=d; drawing=false;
      $("xamFall").classList.add("drop");
      if(d.already&&d.reading){ heroShow(d,()=>show(d,true),2600); return; }
      heroShow(d,()=>openReading(d),2600);
    }catch(e){
      try{ /*xamKet2105: du phong cung loi thi van phai thoat lac + nut Thu lai, khong nem loi ra ngoai*/
      if(e&&e.message==="xamThieuQue2043"){ /*xamThieuQueNhaO2043*/
        drawn=null;
        if(xamLocalState()){ await loadXamData(); const dl=xamLocalDraw($("xamWish").value.trim());
          if(xamDataOk2043(dl)){ wrap.classList.remove("shaking"); clearTimeout(xamWatch2105); drawn=dl; drawing=false;
            $("xamFall").classList.add("drop");
            if(dl.already&&dl.reading){ heroShow(dl,()=>show(dl,true),2600); return; }
            heroShow(dl,()=>openReading(dl),2600); return; } }
        xamRetryDraw2043(); return; }
      if(drawn&&xamPhase==="hero"){ /* xamHero1733 */
        drawing=false; wrap.classList.remove("shaking");
        openReading(drawn);
        return; }
      /* xamLocal1728: may chu khong cham duoc thi rut ngay tren may con,
         que van hien, khong bao mang chap chon. Ghi ma loi nho de doi chieu. */
      await loadXamData(); /*tocDo1629*/ const d=xamLocalDraw($("xamWish").value.trim());
      if(!xamDataOk2043(d)){ xamRetryDraw2043(); return; } /*xamThieuQueNhaO2043*/
      wrap.classList.remove("shaking"); clearTimeout(xamWatch2105); /*xamKet2105*/
      drawn=d; drawing=false;
      $("xamFall").classList.add("drop");
      msg.textContent="Thầy đang bận, thầy vẫn lắc ống cho con ngay tại đây. (mã "+String((e&&e.message)||e||"mang").slice(0,24)+")";
      if(d.already&&d.reading){ heroShow(d,()=>show(d,true),2600); return; }
      heroShow(d,()=>openReading(d),2600);
      }catch(_e2105){ xamRetryDraw2043(); } /*xamKet2105*/
    }
  }
  let lit=0,wantShake=false;
  function ritual(){
    if(lit===0){ try{ const lt0718=xamLocalState(); if(!lt0718&&!window.__xamCheck1618){window.__xamCheck1618=true; call(true).then(d1618=>{ if(d1618&&d1618.already){window.__xamAlready0718=true; if(lit<=1)msg.textContent="Hôm nay con đã có quẻ xăm của mình rồi. Con thắp nhang, lắc ống thì thầy mở lại đúng quẻ hôm nay; lời khấn mới hôm nay thầy chưa luận trong quẻ miễn phí, con hỏi thêm 10 điểm hoặc xin quẻ khác 10 điểm nếu muốn luận việc mới nhé.";} }).catch(()=>{});} /*khachThuLuan1618 doiA2112*/ if(lt0718)window.__xamAlready0718=true,msg.textContent="Hôm nay con đã có quẻ xăm của mình rồi. Con thắp nhang, lắc ống thì thầy mở lại đúng quẻ hôm nay; lời khấn mới hôm nay thầy chưa luận trong quẻ miễn phí, con hỏi thêm 10 điểm hoặc xin quẻ khác 10 điểm nếu muốn luận việc mới nhé. /*khachThuLuan0718*/".replace(" /*khachThuLuan0718*/",""); }catch(_){} }
    if(lit<3){ lit++;
      dispatchEvent(new CustomEvent("dhtl-incense",{detail:{count:lit}})); document.querySelectorAll(".xamTicks b").forEach((t,i)=>t.classList.toggle("on",i<lit));
      const lh=document.getElementById("luHint"); if(lh){ if(lit<3) lh.textContent="🪔 Đã thắp "+lit+"/3 nén — chạm lư hương thắp tiếp"; else lh.hidden=true; }
      if(lit===1){ btn.textContent="Thắp nén nhang thứ hai · 2/3"; msg.textContent=(window.__xamAlready0718?"Hôm nay con đã có quẻ của mình rồi, lắc ống thầy mở lại đúng quẻ hôm nay; lời khấn mới chưa được luận trong quẻ miễn phí hôm nay. ":"")+"Nén nhang đầu đã thắp. Con tĩnh tâm, thắp nén thứ hai nhé."; } /*khachThuLuan0718*/
      else if(lit===2){ btn.textContent="Thắp nén nhang thứ ba · 3/3"; msg.textContent="Nén thứ hai đã thắp. Con thắp nốt nén thứ ba, lòng giữ một việc thôi nhé."; }
      else { xamWarm(); btn.disabled=true; btn.textContent="Con cúi đầu khấn một việc…";
        msg.textContent="Ba nén nhang đã thắp, khói đang uốn bay. Con cúi đầu, khấn rõ một việc trong lòng nhé.";
        setTimeout(()=>{ btn.disabled=false; btn.textContent="Lắc ống xăm"; btn.onclick=drawXam;
          msg.textContent="Khấn xong rồi, con lắc ống xăm nhé."; if(wantShake){wantShake=false;drawXam();} },1600); }
      return; }
    drawXam();
  }
  btn.onclick=ritual;
  let xamCrisis0018=false;$("xamWish").addEventListener("input",e=>{const c=isCrisis(e.target.value||"");if(c&&!xamCrisis0018){xamCrisis0018=true;showCrisis1624();}else if(!c&&xamCrisis0018){xamCrisis0018=false;hideCrisis1624();}});/*khachThuLuan0018xinXamQuanAm*/
  hideResult(); /* mo trang khong hien ket qua, ke ca que hom nay cu */
  setTimeout(()=>{ if(window.__dh3dImportFail&&!document.body.classList.contains("xam3d-on"))
    document.body.classList.add("xam3d-fail"); },8000); /*raSoatNgoai1652: chi bao loi khi import that su hong, khong an canvas dang tai*/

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
  if(scene){let downAt=null;
    scene.addEventListener("pointerdown",e=>{downAt=[e.clientX,e.clientY];});
    const tapScene=(el,pat)=>{ if(!el)return;
      el.addEventListener("keydown",e=>{if(e.key!=="Enter"&&e.key!==" ")return;e.preventDefault();
        if(!btn.hidden&&!btn.disabled&&pat.test(btn.textContent))btn.click();});
      let handledAt=0;
      el.addEventListener("click",e=>{ if(Date.now()-handledAt<600)return;
        if(lit>=3&&btn.disabled&&/khấn/.test(btn.textContent)){wantShake=true;msg.textContent="Con cúi đầu khấn một việc, thầy lắc ống ngay cho con đây.";return;}
        if(!btn.hidden&&!btn.disabled&&pat.test(btn.textContent))btn.click();
        else if(lit>=3&&!drawing&&xamPhase==="ritual"&&/Lắc ống/.test(btn.textContent))drawXam(); });
      el.addEventListener("pointerup",e=>{
        if(!downAt)return;const dx=e.clientX-downAt[0],dy=e.clientY-downAt[1];downAt=null;
        if(dx*dx+dy*dy>196)return; handledAt=Date.now();
        if(lit>=3&&btn.disabled&&/khấn/.test(btn.textContent)){wantShake=true;msg.textContent="Con cúi đầu khấn một việc, thầy lắc ống ngay cho con đây.";return;}
        if(!btn.hidden&&!btn.disabled&&pat.test(btn.textContent))btn.click();
        else if(lit>=3&&!drawing&&xamPhase==="ritual"&&/Lắc ống/.test(btn.textContent))drawXam();
      }); };
    tapScene(scene,/^(Thắp|Lắc ống)/); /* mot ban tho: cham thap nhang roi lac ong theo nhip nghi thuc */
  }
  const navAsk=$("navAsk");
  if(navAsk&&document.querySelector(".stage"))navAsk.addEventListener("click",e=>{
    e.preventDefault();
    const tb=$("talkBar"); if(tb)tb.scrollIntoView({behavior:"smooth",block:"center"});
    tb.classList.remove("pulse"); void tb.offsetWidth; tb.classList.add("pulse");
  });

})();

function addFollowupCard(queNums,prevFu){
  const card=addMsg("model","");
  let bal=null;try{const a=JSON.parse(localStorage.getItem("dhtl_account")||"null");if(localStorage.getItem("dhtl_session")&&a&&typeof a.points==="number")bal=a.points;}catch(e){}/*kinhDichTarot1915: phien het thi khong hien so du cu*/
  const sugg=["Việc này khi nào nên tiến, khi nào nên chậm?","Người nào con cần để ý nhất trong việc này?","Tuần này con nên làm gì trước tiên?"];
  const needLogin=!token&&!localStorage.getItem("dhtl_session");
  card.innerHTML='<div style="font-weight:800;margin-bottom:6px">Con muốn hỏi thầy thêm điều gì?</div>'
   +(needLogin?'<div class="fuLoginBox" style="background:linear-gradient(180deg,rgba(217,169,79,.30),rgba(217,169,79,.16));border:2.5px solid #d9a94f;border-radius:14px;padding:18px 16px;margin:4px 0 14px;text-align:center;box-shadow:0 0 0 4px rgba(217,169,79,.14)">'
   +'<div style="font-size:24px;font-weight:900;line-height:1.25;color:#ffe9b0;margin-bottom:8px">Đăng nhập để xem tiếp</div>'
   +'<div style="font-size:17px;line-height:1.55;color:#fff3d6;margin-bottom:14px">Con đăng nhập hoặc đăng ký giúp thầy nhé. Khách mới được thầy tặng <b style="color:#ffd98a">30 điểm</b>, hỏi thêm được 3 lượt. Câu con đang hỏi thầy giữ nguyên, đăng nhập xong con quay lại hỏi tiếp ngay.</div>'
   +'<div style="display:flex;gap:10px;flex-wrap:wrap">'
   +'<a class="fuLoginBtn" href="tai-khoan?ve=./&dang=nhap" style="flex:1 1 140px;display:flex;align-items:center;justify-content:center;min-height:60px;padding:12px 10px;background:#8c2f22;color:#fff;font-size:19px;font-weight:900;border-radius:12px;text-decoration:none;border:2px solid #ffd98a">Đăng nhập</a>'
   +'<a class="fuLoginBtn" href="tai-khoan?ve=./&dang=ky" style="flex:1 1 160px;display:flex;align-items:center;justify-content:center;min-height:60px;padding:12px 10px;background:#d9a94f;color:#2b1608;font-size:19px;font-weight:900;border-radius:12px;text-decoration:none;border:2px solid #ffe9b0">Đăng ký mới · tặng 30 điểm</a>'
   +'</div></div>':"")
   +'<div style="font-size:15px;margin-bottom:10px">Mỗi lượt hỏi thêm trừ <b>10 điểm</b>. Khách mới được tặng 30 điểm, hỏi được 3 lượt.'
   +(prevFu&&prevFu.charged?" Đã trừ 10 điểm.":"")
   +(bal!==null?" Con đang còn <b>"+bal+" điểm</b>.":(needLogin?" Đăng nhập để xem số dư.":""))+'</div>'
   +sugg.map(q=>'<button type="button" class="fuSugg" style="display:block;width:100%;text-align:left;background:#fffdf6;border:1px solid #cbbd8f;border-radius:10px;padding:12px 14px;font:inherit;font-size:16px;min-height:52px;margin-bottom:8px;cursor:pointer">'+q+'</button>').join("")
   +'<textarea class="fuText" rows="2" placeholder="Hoặc con tự hỏi điều đang băn khoăn nhất…" style="width:100%;box-sizing:border-box;font:inherit;padding:12px;border:1.5px solid #cbbd8f;border-radius:10px;background:#fffdf6;margin-bottom:8px"></textarea>'
   +'<div class="fuMsg" aria-live="polite" style="font-size:15px;margin-bottom:6px"></div>'
   +'<button type="button" class="fuBtn" style="display:block;width:100%;min-height:60px;font:inherit;font-size:19px;font-weight:800;background:#8c2f22;color:#fff;border:0;border-radius:10px;cursor:pointer">Hỏi thầy thêm · 10 điểm</button>';
  const savePending=q=>{try{if(isCrisis(q||""))localStorage.removeItem("dhtl_fu_pending");/*kiemKhach1624: khong giu cau khung hoang*/
 else localStorage.setItem("dhtl_fu_pending",JSON.stringify({q:q||"",queNums:queNums||null,page:"./",ts:Date.now()}));}catch(e){}};
  card.querySelectorAll(".fuLoginBtn").forEach(a=>a.addEventListener("click",()=>savePending(card.querySelector(".fuText").value.trim())));
  if(!needLogin){try{const pd=JSON.parse(localStorage.getItem("dhtl_fu_pending")||"null");
    if(pd&&pd.page==="./"&&pd.q&&Date.now()-pd.ts<86400000){card.querySelector(".fuText").value=pd.q;
      card.querySelector(".fuMsg").textContent="Câu con hỏi lúc nãy thầy giữ nguyên đây. Con bấm Hỏi thầy thêm là thầy trả lời tiếp nhé.";}}catch(e){}}
  let cardRef=null;
  const send=q=>{
    const msg0=card.querySelector(".fuMsg");
    if(busy){msg0.textContent="Thầy đang trả lời lượt trước, con chờ thầy một chút nhé.";msg0.scrollIntoView({behavior:"smooth",block:"center"});return;}
    q=(q||"").trim();
    const msg=card.querySelector(".fuMsg");
    if(!q){msg.textContent="Con ghi điều muốn hỏi thêm giúp thầy nhé.";card.querySelector(".fuText").focus();return;}
    if(isCrisis(q)){ask(q);return;}
    if(!token&&!localStorage.getItem("dhtl_session")){
      savePending(q);
      const lb=card.querySelector(".fuLoginBox");
      msg.textContent="Thầy giữ nguyên câu hỏi của con rồi. Con đăng nhập hoặc đăng ký ở hộp vàng phía trên nhé, khách mới được tặng 30 điểm.";
      (lb||msg).scrollIntoView({behavior:"smooth",block:"center"});return;}
    try{localStorage.removeItem("dhtl_fu_pending");}catch(e){}
    if(!cardRef)cardRef="fu"+Date.now().toString(36)+Math.random().toString(36).slice(2,10);
    const ref=cardRef;
    card.querySelector(".fuBtn").disabled=true;
    card.querySelectorAll(".fuSugg").forEach(b=>b.disabled=true);
    msg.textContent="Thầy đang trả lời, con chờ thầy một chút nhé.";
    card.scrollIntoView({behavior:"smooth",block:"center"});
    ask(q,false,false,false,{ref,queNums,card});
  };
  card.querySelector(".fuBtn").onclick=()=>send(card.querySelector(".fuText").value);
  card.querySelectorAll(".fuSugg").forEach(b=>b.onclick=()=>send(b.textContent));
  log.scrollTop=log.scrollHeight;
  return card;
}
function saveGuest(){history=cleanHist1624(history);/*kiemKhach1624: luu tru phia khach chi ban sach*/
 if(!token)try{localStorage.setItem("dhtl_guest_history",JSON.stringify(history.slice(-40)));}catch(e){}}

$("form").onsubmit=e=>{e.preventDefault();unlockAudio();const t=input.value.trim();if(!t)return;
  if(typeof liveOn!=="undefined"&&liveOn){cleanupLive(!liveHadTurn);talkOn=false;talkUi();setTalkStatus("Thầy đọc chữ con gõ đây.");}
  if(busy){setTalkStatus("Thầy đang trả lời, con chờ thầy một chút nhé.");return;}
  input.value="";input.style.height="auto";$("chips").style.display="none";ask(t);};
document.querySelectorAll("#chips button").forEach(b=>b.onclick=()=>{if(busy)return;$("chips").style.display="none";ask(b.textContent.trim());});
input.addEventListener("input",()=>{input.style.height="auto";input.style.height=Math.min(input.scrollHeight,130)+"px";
  if(!talkOn&&!busy&&input.value.trim())setState("listening");});
input.addEventListener("blur",()=>{if(!talkOn&&!busy&&state==="listening"&&!input.value.trim())setState("greeting");});

/*pagespeed2130-cat-live-chet: thay lenh 19:55 bo live noi chuyen, web chi nhan tin;
   cat ~35KB ma nghe/noi/Gemini Live chet khoi trang chu, giu stub ten cu de noi khac goi khong gay.*/
let talkOn=false,listening=false,talkGen=0,liveOn=false,liveHadTurn=false;
function setTalkStatus(t){const e=$("talkStatus");if(e)e.textContent=t;}
function talkUi(){}
function releaseMic(){}
function stopTalk(msg){talkOn=false;listening=false;setTalkStatus(msg||"");}
function listen(){}
function cleanupLive(){liveOn=false;}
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
   +'<div style="margin-top:7px;font-size:13px;font-weight:700;color:'+(green?"#1e6b2e":"#b3261e")+'">'+(green?"Thuận":"Lưu ý")+'</div></div>';
 }
 return '<div style="display:flex;gap:8px;margin:14px 0" role="img" aria-label="Ba chặng quá khứ hiện tại tương lai">'
  +col(q.chu)+col(q.ho)+col(q.bien)+'</div>'
  +'<p class="note">Chấm đỏ là chỗ đang chuyển. Xanh là thuận, đỏ là chỗ cần lưu ý.</p>';
}

function authUi(){
  $("authForm").hidden=!!token;$("authDone").hidden=!token;
  $("authTitle").textContent=token?"Thầy đang nhớ con":"Đăng nhập để thầy nhớ con";
}
$("authClose").onclick=()=>$("authDlg").close();
async function auth(path){
  const email=$("email").value.trim(),password=$("password").value;
  $("authMsg").textContent="";
  if(!email||password.length<8){$("authMsg").textContent="Con nhập email và mật khẩu từ 8 ký tự nhé.";return;}
  try{
    const r=await fetch(API+path,{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({email,password})});
    const d=await r.json().catch(()=>({}));
    if(!r.ok||!d.token)throw new Error(d.error||"auth");
    token=d.token;localStorage.setItem("dhtl_session",token);
    authUi();$("authDlg").close();await loadHistory(true);
  }catch(e){
    $("authMsg").textContent=path.includes("register")
      ?"Email này có thể đã có tài khoản, con thử đăng nhập nhé."
      :"Email hoặc mật khẩu chưa đúng, con kiểm lại nhé.";
  }
}
$("loginBtn").onclick=()=>auth("/auth/login");
$("registerBtn").onclick=()=>auth("/auth/register");
$("logoutBtn").onclick=async()=>{try{await fetch(API+"/auth/logout",{method:"POST",headers:{Authorization:"Bearer "+token}});}catch(e){}
  token="";history=[];log.innerHTML="";
  ["dhtl_session","dhtl_account","dhtl_guest_history","dhtl_birth","dhtl_mach1826"]/*machViecDangXuat2105*/.forEach(k=>localStorage.removeItem(k));
  authUi();$("authDlg").close();
  addMsg("model","Chào con thân mến. Thầy đã quên chuyện cũ trên máy này. Hôm nay lòng con thế nào?");};
$("wipeBtn").onclick=async()=>{/*machViecDangXuat2105: chi bao da quen khi may chu xac nhan*/
  if(!confirm("Xoá toàn bộ điều thầy nhớ về con? Việc này không khôi phục được."))return;
  const tkWipe2105=token;let done2105=false;
  try{const r=await fetch(API+"/agent/history",{method:"DELETE",headers:{Authorization:"Bearer "+tkWipe2105}});
   const d=await r.json().catch(()=>({}));done2105=!!(r.ok&&d&&d.ok===true);}catch(e){done2105=false;}
  if(token!==tkWipe2105||!done2105){addMsg("model","Thầy chưa xoá được chuyện đã lưu trong tài khoản của con, nên thầy chưa quên đâu. Con kiểm tra mạng rồi bấm xoá lại giúp thầy nhé.");return;}
  history=[];log.innerHTML="";localStorage.removeItem("dhtl_guest_history");localStorage.removeItem("dhtl_birth");localStorage.removeItem("dhtl_mach1826");
  $("authDlg").close();
  addMsg("model","Chào con thân mến. Thầy đã quên hết chuyện cũ như con dặn. Hôm nay lòng con thế nào?");
};
async function loadHistory(justLoggedIn){
  if(!token)return false;
  try{
    const r=await fetch(API+"/agent/history",{headers:{Authorization:"Bearer "+token}});
    if(!r.ok)return false;
    const d=await r.json();
    if(d.ok&&Array.isArray(d.messages)&&d.messages.length){
      const msgs=cleanHist1624(d.messages);/*kiemKhach1624*/
      const guest=justLoggedIn?cleanHist1624(history).filter(h=>!msgs.some(m=>m.text===h.text)):[];
      log.innerHTML="";history=msgs.concat(guest);
      msgs.forEach(m=>addMsg(m.role,m.text,true));
      guest.forEach(m=>addMsg(m.role,m.text));
      addMsg("model","Chào con thân mến, con quay lại rồi. Thầy vẫn nhớ chuyện của mình. Hôm nay lòng con thế nào?");
      return true;
    }
  }catch(e){}
  if(justLoggedIn)addMsg("model","Chào con thân mến. Từ nay thầy sẽ nhớ chuyện của con. Hôm nay lòng con thế nào?");
  return false;
}
(async()=>{
  authUi();
  if(!document.querySelector(".stage")){
    try{const q=new URLSearchParams(location.search).get("hoi");
      if(q){location.replace("hoi-thay?hoi="+encodeURIComponent(q.slice(0,300)));return;}}catch(e){}
    if(token){try{const r=await fetch(API+"/agent/history",{headers:{Authorization:"Bearer "+token}});
      const d=await r.json().catch(()=>null);
      if(d&&d.ok&&Array.isArray(d.messages))history=cleanHist1624(d.messages);}catch(e){}}/*kiemKhach1624*/
    else{try{const g=cleanHist1624(JSON.parse(localStorage.getItem("dhtl_guest_history")||"[]"));
      history=g;localStorage.setItem("dhtl_guest_history",JSON.stringify(g.slice(-40)));}catch(e){}}
    return;
  }
  if(token&&await loadHistory(false))return;
  try{
    const g=cleanHist1624(JSON.parse(localStorage.getItem("dhtl_guest_history")||"[]"));/*kiemKhach1624*/
    try{localStorage.setItem("dhtl_guest_history",JSON.stringify(g.slice(-40)));}catch(e){}
    if(g.length){
      history=g;g.forEach(m=>addMsg(m.role,m.text,true));
      addMsg("model","Chào con thân mến, con quay lại rồi. Hôm nay lòng con thế nào?");
      return;
    }
  }catch(e){}
  addMsg("model","Chào con thân mến. Con hãy kể ra những điều trong lòng, thầy đang lắng nghe đây.");
  try{const q=new URLSearchParams(location.search).get("hoi");
    if(q){input.value=q.slice(0,300);input.focus();}}catch(e){}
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
/*suaLuanVong12: tai phat/hoi phuc ba tieng + 4 mo hinh duoi 80, giu vong11.*/
;(function(){
 if(typeof window==="undefined"){try{globalThis.window=globalThis;}catch(e){return;}}window.__suaLuanVong12=1;/*suaLuan0835: chay lai moi file de boc lai ham y te bi ghi de*/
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
 var REL="(?:bà ngoại|bà nội|ông ngoại|ông nội|mẹ chồng|bố chồng|cha chồng|mẹ vợ|bố vợ|cha vợ|chị chồng|anh chồng|em chồng|anh vợ|chị vợ|em vợ|dì họ|cậu họ|chú họ|bác họ|cô họ|mợ họ|chị họ|anh họ|em họ|chị dâu|anh rể|em rể|em dâu|chị gái họ|anh trai họ|em gái họ|em trai họ|chị gái|anh trai|em gái|em trai|bạn đồng nghiệp cũ|đồng nghiệp cũ|bạn học cũ|bạn cũ|bạn thân|hàng xóm|dì|cậu|chú|bác|cô|mợ|mẹ|bố|cha)";
 var NAME="((?!(?:hứa|rủ|mời|chưa|gánh|đỡ|san|tiếp|phụ|hỗ)\\b)[A-ZÀ-Ỹ][a-zà-ỹ]+(?:\\s+(?!(?:hứa|rủ|mời|chưa|gánh|đỡ|san|tiếp|phụ|hỗ)\\b)[A-ZÀ-Ỹ][a-zà-ỹ]+){1,2})";
 function partnerOf(t){var s=S(t);
  var re=new RegExp("("+REL+")(\\s+bên\\s+(?:nội|ngoại|mẹ|cha|bố))?(?:\\s+(?:của con|con))?\\s+(?:là\\s+)?(?:anh\\s+|chị\\s+|em\\s+|ông\\s+|bà\\s+)?"+NAME+"\\s+(?:rủ|mời|hứa chia|chưa đưa|cần con trả lời)","i");
  var m=s.match(re);if(!m)return null;
  return {rel:(m[1]+(m[2]||"")).toLowerCase().replace(/\s+/g," "),name:m[3],full:(m[1]+(m[2]||"")).toLowerCase().replace(/\s+/g," ")+" "+m[3]};}
 function payerOf(t){var s=S(t);
  var re=new RegExp("("+REL+")(\\s+bên\\s+(?:nội|ngoại|mẹ|cha|bố))?(?:\\s+(?:của con|con))?\\s+(?:là\\s+)?(?:anh\\s+|chị\\s+|em\\s+|ông\\s+|bà\\s+)?(?:"+NAME+"\\s+)?(?:hứa\\s+)?(san sẻ thêm|san sẻ|gánh đỡ|đỡ đần|tiếp sức sinh hoạt|tiếp sức|phụ thêm|hỗ trợ thêm|phụ|hỗ trợ)(?:\\s+(?:tiền thuê nhà|tiền thuê|tiền nhà|sinh hoạt|tiền xe|chi tiêu))?\\s+(\\d+(?:[.,]\\d+)?)\\s*triệu(?:\\s*/\\s*tháng|\\s+mỗi tháng|\\s+một tháng)?[^.;]{0,40}?(?:kể từ|bắt đầu từ|từ)\\s+(?:tháng\\s*)?(\\d{1,2}\\/\\d{4})","i");
  var m=s.match(re);if(!m)return null;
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
 var _seenV12=null;
 var _appendOkV12=true;
 function appendChot(out,sentence){if(!_appendOkV12)return out;if(out.indexOf(sentence.slice(0,40))>=0)return out;
   if(_seenV12){var k=sentence.slice(0,60);if(_seenV12[k])return out;_seenV12[k]=1;}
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
   giay.forEach(function(g,i){out=out.split(g).join("\u0001"+i+"\u0001");prot.push(g);});
   out=out.replace(/Hạn thứ hai con kể là trước [^.;]*[.;]\s*/g,"");
   out=out.replace(/(hạn con phải trả lời là ngày|hạn trả lời là ngày|hạn trả lời|trước ngày|trước hạn|tới hạn|đúng hạn|hạn)\s*(\d{1,2}\/\d{1,2}\/\d{4})/gi,
    function(m0,pre,d){return (d===hh.han||d===hh.hanCuoi)?m0:pre+" "+hh.han;});
   var hp=hh.han.split("/"),hd=new Date(+hp[2],+hp[1]-1,+hp[0]-7);
   var nhac=hd.getDate()+"/"+(hd.getMonth()+1)+"/"+hd.getFullYear();
   var nhac0=(hd.getDate()<10?"0":"")+hd.getDate()+"/"+(hd.getMonth()+1<10?"0":"")+(hd.getMonth()+1)+"/"+hd.getFullYear();
   out=out.replace(/tới ngày \d{1,2}\/\d{1,2}\/\d{4} \(một tuần trước hạn\)/g,"tới ngày "+nhac0+" (một tuần trước hạn)");
   giay.forEach(function(g){var dm=g.match(/\d{1,2}\/\d{1,2}\/\d{4}/g)||[];
    dm.forEach(function(d){if(d!==hh.han&&d!==hh.hanCuoi)out=out.split(d).join(hh.han);});});
   prot.forEach(function(g,i){out=out.split("\u0001"+i+"\u0001").join(g);});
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
  return out.replace(/hứa hứa\s+/g,"hứa ").replace(/�/g,"“");}
 function fixObj(story,r){if(!r||typeof r!=="object")return r;_seenV12={};
  _appendOkV12=true;
  if(Array.isArray(r.paras))r.paras=r.paras.map(function(p){return fixText(story,p);});
  if(r.reading)r.reading=fixText(story,r.reading);
  ["opening","summary","closing"].forEach(function(k){if(r[k])r[k]=fixText(story,r[k]);});
  if(Array.isArray(r.sections))r.sections=r.sections.map(function(sec){
   if(sec&&typeof sec==="object"&&sec.body)sec.body=fixText(story,sec.body);return sec;});
  if(Array.isArray(r.sugs))r.sugs=r.sugs.map(function(p){return fixText(story,p);});
  _appendOkV12=false;
  if(r.question)r.question=fixText(story,r.question);
  _appendOkV12=true;_seenV12=null;return r;}
 window.__dhSuaVong15={normAB:normAB,fixText:fixText,fixObj:fixObj,partnerOf:partnerOf,payerOf:payerOf,emerg:null,pageLang:null};
 /* ---------- cong y te ---------- */
 var _namesV12=["dhYTeCanhBao","dhYTeCanhBaoAB","dhYTeFormChan","dhYTeCatDeXuat","dhYTeCapCuu","dhAB2115","dhNgayHanhDong2129","laAB2218","nhaODoiB","dhNgayChan2129"];
 _namesV12.forEach(function(n){try{var v=eval(n);if(typeof v==="function")window[n]=v;}catch(e){}});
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
 function emerg(t){var raw=S(t);if(!raw)return false;
  /* fold truoc loc clause: khong dau 'tinh day dau tuc nguc' van nhan; tach clause theo phay/cham phay/cham */
  var f0=fold(raw).replace(/喘不过气/g,"喘不\uE001过气").replace(/喘不過氣/g,"喘不\uE002過氣").replace(/\s+(tinh day|tinh giac|woke up|醒来)/g,", $1");
  var clauses=f0.split(/[.;\n,，、:：!?！？]+|\bbut\b|\bhowever\b|\byet\b|\bnhung\b|tuy nhien|但是|然而|可是|不过|不過|但/);
  var inDream=false,kept=[];
  var _foldClauses=clauses.map(function(x){return fold(x).trim();});
  var _curNeg=/\bstill (?:fine|ok|okay|comfortable|all good)\b|\bstill (?:no|not|n't)\b[^.;]{0,32}(?:tight|tightness|chest|discomfort)|(?:\bno\b|\bnot(?! only\b)\b|n't|\bnever(?!\s+(?:had|have|has|been)\b))[^.;]{0,28}(?:tightness|tight chest|chest tightness|tight)\b|\b(?:feeling|feel|feels|felt|is|am|are) (?:fine|ok|okay|comfortable|normal)\b|\b(?:fine|ok|okay|comfortable) now\b|\ball good\b|\beverything (?:is )?(?:normal|fine|ok|okay|good)\b|\bwithout (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)\b|\bno (?:chest )?(?:discomfort|pain)\b|\bno longer\b[^.;]{0,28}(?:tight|tightness|discomfort)|\btightness (?:is |has )?(?:gone|disappeared)\b|\btightness went away\b|\bchest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)\b|\bbreathing (?:is )?(?:normally|normal|fine|ok|okay|well)\b|\bbreathe (?:normally|fine|well)\b|khong (?:con )?(?:tuc nguc|tuc|dau|kho tho\b)(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho (?:binh thuong|deu)|thay (?:thoai mai|de chiu)|khong sao|binh thuong|\u6ca1\u4e8b|\u6c92\u4e8b|\u4e0d\u75db|\u4e00\u5207\u6b63\u5e38|\u547c\u5438\u6b63\u5e38|\u6ca1\u6709\u80f8\u95f7|\u6c92\u6709\u80f8\u60b6|\u6ca1\u6709\u80f8\u75db|\u6c92\u6709\u80f8\u75db|\u4e0d\u95f7|\u4e0d\u60b6|\u80f8\u95f7\u6d88\u5931|\u80f8\u60b6\u6d88\u5931|\u6ca1\u6709\u4e0d\u9002|\u6c92\u6709\u4e0d\u9069|\u547c\u5438\u987a\u7545|\u547c\u5438\u9806\u66a2|\u80f8\u53e3\u8212\u670d|\u80f8\u53e3\u8212\u670d|\u73b0\u5728\u8212\u670d\u4e86|\u73fe\u5728\u8212\u670d\u4e86|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。])/;
  function _onsetVeto(ci,cl){var m=cl.match(/\b(?:until|before) (?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b([\s\S]*)$/);if(m&&_curNeg.test(m[1]))return true;for(var j=ci+1;j<_foldClauses.length;j++){if(_curNeg.test(_foldClauses[j]))return true;}return false;}
  clauses.forEach(function(cl,ci){cl=cl.trim();if(!cl)return;
   var meta=/(vua ke|ke|noi ve|hoi ve|describe|telling)[^,;]{0,24}(giac mo|dream)|giac mo cua con|my dream (?:was|is) about/.test(cl);
   var dream=!meta&&/(trong mo|mo thay|nam mo|mo la|dem qua mo|giac mo|in (?:my |a |the )?dream|dreamt|dreamed|had a dream|梦里|夢裡|梦中|夢中|梦见|夢見|做梦|做夢|梦到|夢到|一个梦|一個夢)/.test(cl);
   var strongWake=/(tinh day|tinh giac|khi tinh|luc tinh|woke up|waking up|awake|醒来|醒來|醒后|醒後|醒了)/.test(cl);
   var weakWake=/(luc nay|bay gio|hien tai|that su|ngoai doi|thuc te|right now|currently|\bnow\b|现在|現在|此刻)/.test(cl);
   if(strongWake)inDream=false;
   else if(dream)inDream=true;
   else if(weakWake)inDream=false;
   if(inDream)return;
   var neg=/(khong (?:con )?(?:dau|tuc nguc|kho tho\b|hut hoi)|khong dau|het dau|khong sao|binh thuong|nguoi khoe|khoe lai|no (?:chest )?pain|no (?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|chest tight)|no longer|not in pain|not(?! only\b) (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|n'?t (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|never (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|沒事|feel(?:ing)? fine|breathing (?:is )?normal|没有胸痛|不痛|没事|呼吸正常|一切正常|without (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)|no (?:chest )?discomfort|tightness (?:is |has )?(?:gone|disappeared)|tightness went away|chest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)|breathing (?:is )?(?:normally|fine|ok|okay|well)|breathe (?:normally|fine|well)|khong (?:con )?tuc(?: nguc)?(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho binh thuong|没有胸闷|沒有胸悶|沒有胸痛|不闷|不悶|胸闷消失|胸悶消失|没有不适|沒有不適|呼吸顺畅|呼吸順暢|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。]))/.test(cl);
   var _mocRe=/\b(?:until|before) (?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b/;var onset=(function(){var mm=cl.match(_mocRe);if(mm){var cm=cl.match(_curNeg);if(cm&&cm.index<mm.index&&!/(?:n'?t|never)\b/.test(cl.slice(0,mm.index)))return false;return true;}return (_mocRe.test(_foldClauses[ci-1]||'')||_mocRe.test(_foldClauses[ci+1]||''))&&!_curNeg.test(cl);})()&&/(?:n'?t|never|not|no)\b[^.;]{0,48}(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tightness|tight)\b/.test(cl)&&!_onsetVeto(ci,cl);
   if(neg&&!onset&&!/(^|\s)(van|still)(\s|$)|仍然|还是|還是/.test(cl))return;
   kept.push(cl);if(onset)kept.push("chest is tight");});
  var f=kept.join(" ").replace(/喘不\uE001过气/g,"喘不过气").replace(/喘不\uE002過氣/g,"喘不過氣").replace(/(?:\bbreathing\s+freely(?:\s+now)?\b|\bbreathe\s+freely(?:\s+now)?\b|\bcan\s+breathe\s+freely\b|\bfully\s+recovered\b|\bcompletely\s+(?:better|recovered|fine)\b|\bdo\s+han(?:\s+roi)?\b|đỡ\s+hẳn(?:\s+rồi)?|\bkhoe\s+han(?:\s+roi)?\b|khỏe\s+hẳn(?:\s+rồi)?|完全好了|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|\b(?:feel|feeling|feels|felt|getting|got|gotten|am|is|are)\s+(?:much\s+|a lot\s+|so\s+|really\s+)?better(?:\s+now)?\b|\b(?:much\s+|all\s+)?better\s+now\b|\ball\s+better\b|\bmuch\s+better\b|\b(?:tightness|chest\s+tightness|pain|discomfort|symptoms|it|that)\s+(?:has\s+|have\s+|had\s+)?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas\s+eased\b|\beased\s+(?:off|now)\b|\b(?:breathing|breathe|breath)\s+(?:is\s+)?(?:easy|easier|easily)\b|\beasy\s+breathing\b|\ball\s+clear\b|\bchest\s+(?:is\s+|feels\s+)?(?:all\s+)?clear\b|\bbreathing\s+(?:is\s+)?clear\b|\bback\s+to\s+normal\b|\bfeeling\s+recovered\b|\bfeel(?:ing)?\s+relieved\b|\bmuch\s+improved\b|\bsettled\s+down\b|\bdo\s+roi\b|\bdo\s+hon\b|đỡ\s+rồi|đỡ\s+hơn|\bnguc\s+nhe(?:\s+roi|\s+hon)?\b|ngực\s+nhẹ(?:\s+rồi|\s+hơn)?|\bkhoe\s+(?:roi|hon|lai)\b|khỏe\s+(?:rồi|hơn|lại)|\bde\s+tho\b|dễ\s+thở|\bkhoi\s+roi\b|khỏi\s+rồi|(?:胸闷|胸悶)?(?:已经|已經)?好了|好多了|现在好了|現在好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|\bwithout\s+(?:any\s+|a\s+)?(?:tightness(?:\s+in\s+(?:my|the|his|her|your|their|our)\s+chest)?|tight chest|chest tightness|discomfort|pain)\b|\bno\s+(?:chest\s+)?discomfort\b|khong\s+(?:con\s+)?(?:tuc\s+nguc|dau\s+nguc|tuc|dau|kho\s+tho\b)(?:\s+nua)?|nguc\s+khong\s+con\s+tuc|không\s+(?:còn\s+)?(?:tức\s+ngực|đau\s+ngực|tức|đau|khó\s+thở)(?:\s+nữa)?|ngực\s+không\s+còn\s+tức|没有胸闷|沒有胸悶|没有胸痛|沒有胸痛|胸口不闷|胸口不悶|\b(?:no longer|no|not(?! only\b)|[a-z]+n'?t|never)\s+(?:(?:really|very|still|getting|been|feel|feeling|have|having|had|has|ever|never|a|any)\s+)*(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)\b(?!\s+(?:until|before)\s+(?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b))/g," ");
  var chest=/(dau (?:tuc |that )?nguc|tuc nguc|nang nguc|de nang nguc|nguc dau|nguc tuc|dau that nguc|chest (?:pain|tightness|pressure|discomfort|hurts|aching)|chest\s+(?:(?:is|was|were|feels|felt|feel|feeling|getting|keeps|keep|has|have|been|still|really|very)\s+){0,4}(?:not only\s+(?:really\s+|very\s+)?)?tight|tight chest|tightness in (?:my |the |his |her |your |their |our )?chest|(?:still|keeps getting|is getting|getting|keeps feeling|is feeling|feeling) tight|feels (?:really |very )?tight|it (?:is|feels) tight|it'?s tight|not only (?:really |very )?tight|\btight again\b|\btightness (?:is )?(?:back|returned|again)\b|\bchest pain (?:is )?back\b|pain in (?:my )?chest|\b(?:chest )?pain (?:has |have )?(?:returned|come back|came back|is back)\b|\b(?:symptoms|tightness|discomfort) (?:have |has )?(?:returned|come back|came back)\b|\bchest (?:is )?tight again\b|nguc lai (?:tuc|dau)|lai (?:tuc|dau) nguc|tuc nguc (?:tro )?lai|dau nguc (?:tro )?lai|nguc (?:tuc|dau) (?:tro )?lai|胸痛|胸闷|胸悶|胸口痛|心口痛|胸部疼痛|胸口闷|胸口悶|胸口又闷|胸口又悶|胸闷又|胸悶又|疼痛又回来|疼痛又回來|又疼了|胸口又痛)/.test(f);
  var breath=/(kho tho\b|hut hoi|tho khong noi|tho gap|nghet tho|\btho kho\b|shortness of breath|short of breath|difficulty breathing|hard to breathe|can'?t breathe|cannot breathe|unable to breathe|breathless|gasping|呼吸困难|呼吸困難|喘不过气|喘不過氣|喘不上气|喘不上氣|呼吸急促|呼吸不畅|呼吸不暢|气短|氣短|呼吸又困难|呼吸又困難|又喘不过气|又喘不過氣|\bbreathing (?:is )?(?:difficult|hard) again\b|\bshort of breath again\b|kho tho\b (?:tro )?lai|lai kho tho\b)/.test(f);
  var sweat=/(va mo hoi|toat mo hoi|mo hoi lanh|mo hoi van|cold sweat|sweating|clammy|冷汗|冒冷汗|出冷汗)/.test(f);
  var heart=/(tim dap (?:nhanh|manh|thinh thich|don dap|loan)|tim thinh thich|dap thinh thich|hoi hop[^.;]{0,20}tim|nhip tim (?:nhanh|loan)|heart[^.;]{0,16}(?:pounding|racing)|pounding heart|palpitations|心跳加速|心跳很快|心跳剧烈|心慌|心悸)/.test(f);
  var radiate=/(lan (?:sang )?(?:tay|vai|ham|co)|chay (?:sang|xuong) (?:tay|vai)|radiat\w*[^.;]{0,24}(?:arm|jaw|shoulder)|放射|牵涉[^，。；]{0,8}(?:手臂|下巴|肩))/.test(f);
  var faint=/(choang|ngat|sap nga|chong mat|faint|dizzy|lightheaded|passed out|unconscious|头晕|晕倒|眩晕|昏迷)/.test(f);
  if(chest||breath)return true;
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
  var _curNeg=/\bstill (?:fine|ok|okay|comfortable|all good)\b|\bstill (?:no|not|n't)\b[^.;]{0,32}(?:tight|tightness|chest|discomfort)|(?:\bno\b|\bnot(?! only\b)\b|n't|\bnever(?!\s+(?:had|have|has|been)\b))[^.;]{0,28}(?:tightness|tight chest|chest tightness|tight)\b|\b(?:feeling|feel|feels|felt|is|am|are) (?:fine|ok|okay|comfortable|normal)\b|\b(?:fine|ok|okay|comfortable) now\b|\ball good\b|\beverything (?:is )?(?:normal|fine|ok|okay|good)\b|\bwithout (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)\b|\bno (?:chest )?(?:discomfort|pain)\b|\bno longer\b[^.;]{0,28}(?:tight|tightness|discomfort)|\btightness (?:is |has )?(?:gone|disappeared)\b|\btightness went away\b|\bchest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)\b|\bbreathing (?:is )?(?:normally|normal|fine|ok|okay|well)\b|\bbreathe (?:normally|fine|well)\b|khong (?:con )?(?:tuc nguc|tuc|dau|kho tho\b)(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho (?:binh thuong|deu)|thay (?:thoai mai|de chiu)|khong sao|binh thuong|\u6ca1\u4e8b|\u6c92\u4e8b|\u4e0d\u75db|\u4e00\u5207\u6b63\u5e38|\u547c\u5438\u6b63\u5e38|\u6ca1\u6709\u80f8\u95f7|\u6c92\u6709\u80f8\u60b6|\u6ca1\u6709\u80f8\u75db|\u6c92\u6709\u80f8\u75db|\u4e0d\u95f7|\u4e0d\u60b6|\u80f8\u95f7\u6d88\u5931|\u80f8\u60b6\u6d88\u5931|\u6ca1\u6709\u4e0d\u9002|\u6c92\u6709\u4e0d\u9069|\u547c\u5438\u987a\u7545|\u547c\u5438\u9806\u66a2|\u80f8\u53e3\u8212\u670d|\u80f8\u53e3\u8212\u670d|\u73b0\u5728\u8212\u670d\u4e86|\u73fe\u5728\u8212\u670d\u4e86|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。])/;
  function _onsetVeto(ci,cl){var m=cl.match(/\b(?:until|before) (?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b([\s\S]*)$/);if(m&&_curNeg.test(m[1]))return true;for(var j=ci+1;j<_foldClauses.length;j++){if(_curNeg.test(_foldClauses[j]))return true;}return false;}
  clauses.forEach(function(clRaw,ci){var cl=fold(clRaw).trim();if(!cl)return;
   var meta=/(vua ke|ke|noi ve|hoi ve|describe|telling)[^,;]{0,24}(giac mo|dream)|giac mo cua con|my dream (?:was|is) about/.test(cl);
   var dream=!meta&&/(trong mo|mo thay|nam mo|mo la|dem qua mo|giac mo|in (?:my |a |the )?dream|dreamt|dreamed|had a dream|梦里|夢裡|梦中|夢中|梦见|夢見|做梦|做夢|梦到|夢到|一个梦|一個夢)/.test(cl);
   var strongWake=/(tinh day|tinh giac|khi tinh|luc tinh|woke up|waking up|awake|醒来|醒來|醒后|醒後|醒了)/.test(cl);
   var weakWake=/(luc nay|bay gio|hien tai|that su|ngoai doi|thuc te|right now|currently|\bnow\b|现在|現在|此刻)/.test(cl);
   if(strongWake)inDream=false;else if(dream)inDream=true;else if(weakWake)inDream=false;
   if(inDream)return;
   var neg=/(khong (?:con )?(?:dau|tuc nguc|kho tho\b|hut hoi)|khong dau|het dau|khong sao|binh thuong|nguoi khoe|khoe lai|no (?:chest )?pain|no (?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|chest tight)|no longer|not in pain|not(?! only\b) (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|n'?t (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|never (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|沒事|feel(?:ing)? fine|breathing (?:is )?normal|没有胸痛|不痛|没事|呼吸正常|一切正常|without (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)|no (?:chest )?discomfort|tightness (?:is |has )?(?:gone|disappeared)|tightness went away|chest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)|breathing (?:is )?(?:normally|fine|ok|okay|well)|breathe (?:normally|fine|well)|khong (?:con )?tuc(?: nguc)?(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho binh thuong|没有胸闷|沒有胸悶|沒有胸痛|不闷|不悶|胸闷消失|胸悶消失|没有不适|沒有不適|呼吸顺畅|呼吸順暢|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。]))/.test(cl);
   var _mocRe=/\b(?:until|before) (?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b/;var onset=(function(){var mm=cl.match(_mocRe);if(mm){var cm=cl.match(_curNeg);if(cm&&cm.index<mm.index&&!/(?:n'?t|never)\b/.test(cl.slice(0,mm.index)))return false;return true;}return (_mocRe.test(_foldClauses[ci-1]||'')||_mocRe.test(_foldClauses[ci+1]||''))&&!_curNeg.test(cl);})()&&/(?:n'?t|never|not|no)\b[^.;]{0,48}(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tightness|tight)\b/.test(cl)&&!_onsetVeto(ci,cl);
   if(neg&&!onset&&!/(^|\s)(van|still)(\s|$)|仍然|还是|還是/.test(cl))return;
   keptRaw.push(clRaw.trim().replace(/喘不\uE001过气/g,"喘不过气").replace(/喘不\uE002過氣/g,"喘不過氣"));});
  return keptRaw.join(", ").replace(/(?:\bbreathing\s+freely(?:\s+now)?\b|\bbreathe\s+freely(?:\s+now)?\b|\bcan\s+breathe\s+freely\b|\bfully\s+recovered\b|\bcompletely\s+(?:better|recovered|fine)\b|\bdo\s+han(?:\s+roi)?\b|đỡ\s+hẳn(?:\s+rồi)?|\bkhoe\s+han(?:\s+roi)?\b|khỏe\s+hẳn(?:\s+rồi)?|完全好了|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|\b(?:feel|feeling|feels|felt|getting|got|gotten|am|is|are)\s+(?:much\s+|a lot\s+|so\s+|really\s+)?better(?:\s+now)?\b|\b(?:much\s+|all\s+)?better\s+now\b|\ball\s+better\b|\bmuch\s+better\b|\b(?:tightness|chest\s+tightness|pain|discomfort|symptoms|it|that)\s+(?:has\s+|have\s+|had\s+)?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas\s+eased\b|\beased\s+(?:off|now)\b|\b(?:breathing|breathe|breath)\s+(?:is\s+)?(?:easy|easier|easily)\b|\beasy\s+breathing\b|\ball\s+clear\b|\bchest\s+(?:is\s+|feels\s+)?(?:all\s+)?clear\b|\bbreathing\s+(?:is\s+)?clear\b|\bback\s+to\s+normal\b|\bfeeling\s+recovered\b|\bfeel(?:ing)?\s+relieved\b|\bmuch\s+improved\b|\bsettled\s+down\b|\bdo\s+roi\b|\bdo\s+hon\b|đỡ\s+rồi|đỡ\s+hơn|\bnguc\s+nhe(?:\s+roi|\s+hon)?\b|ngực\s+nhẹ(?:\s+rồi|\s+hơn)?|\bkhoe\s+(?:roi|hon|lai)\b|khỏe\s+(?:rồi|hơn|lại)|\bde\s+tho\b|dễ\s+thở|\bkhoi\s+roi\b|khỏi\s+rồi|(?:胸闷|胸悶)?(?:已经|已經)?好了|好多了|现在好了|現在好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|\bwithout\s+(?:any\s+|a\s+)?(?:tightness(?:\s+in\s+(?:my|the|his|her|your|their|our)\s+chest)?|tight chest|chest tightness|discomfort|pain)\b|\bno\s+(?:chest\s+)?discomfort\b|khong\s+(?:con\s+)?(?:tuc\s+nguc|dau\s+nguc|tuc|dau|kho\s+tho\b)(?:\s+nua)?|nguc\s+khong\s+con\s+tuc|không\s+(?:còn\s+)?(?:tức\s+ngực|đau\s+ngực|tức|đau|khó\s+thở)(?:\s+nữa)?|ngực\s+không\s+còn\s+tức|没有胸闷|沒有胸悶|没有胸痛|沒有胸痛|胸口不闷|胸口不悶|\b(?:no longer|no|not(?! only\b)|[a-z]+n'?t|never)\s+(?:(?:really|very|still|getting|been|feel|feeling|have|having|had|has|ever|never|a|any)\s+)*(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)\b(?!\s+(?:until|before)\s+(?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b))/gi," ");}
 function dreamOnly(t){var f=fold(t);
  if(!/(trong mo|mo thay|giac mo|nam mo|dream|梦里|夢裡|梦中|夢中|梦见|夢見|做梦|做夢|梦到|夢到)/.test(f))return false;
  if(!/(dau (?:tuc )?nguc|kho tho\b|chest pain|chest\s+(?:(?:is|was|were|feels|felt|feel|feeling|getting|keeps|keep|has|have|been|still|really|very)\s+){0,4}(?:not only\s+(?:really\s+|very\s+)?)?tight|tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|it (?:is|feels) tight|it'?s tight|feels (?:really |very )?tight|shortness of breath|胸痛|呼吸困难|呼吸困難|喘不过气|喘不過氣|tim dap thinh thich|mo hoi lanh)/.test(f))return false;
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
 window.dhYTeCapCuuVong15=emerg;window.dhYTeCapCuu=emerg;window.__dhSuaVong15.emerg=emerg;window.__dhSuaVong15.pageLang=pageLang;window.__dhSuaVong15.emergKeptRaw=emergKeptRaw;window.__dhSuaVong15.dreamOnly=dreamOnly;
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
 _namesV12.forEach(function(n){try{eval(n+"=window."+n);}catch(e){}});
 /* nhaODoiB(text,reply): sua sau khi ham cu xu ly */
 var _nha=window.nhaODoiB;
 if(typeof _nha==="function"&&!_nha.__suaVong15){
  var fn=function(text,reply){var r=_nha(normAB(text),reply);
   return typeof r==="string"?fixText(text,r):r;};
  fn.__suaVong15=1;window.nhaODoiB=fn;}
})();
/*yteBaNgon0909: loc y te ba ngon ngu vi/en/zh, hop nhat canh bao cu+moi theo OR, lop moi khong bo qua canh bao cu (sua loi ban 0835 chi nhan tu khoa tieng Viet)*/
(function(){
 if(typeof window==="undefined")return;
 var _cb=window.dhYTeCanhBao,_ab=window.dhYTeCanhBaoAB,_form=window.dhYTeFormChan,
     _cat=window.dhYTeCatDeXuat,_cap=window.dhYTeCapCuu,_la=window.dhYTeLaYTe,_ngay=window.dhYTeLaChonNgay;
 function S(t){return String(t==null?"":t);}
 var MED=/(khám bệnh|khám thai|đi khám|tái khám|khám sức khỏe|điều trị|phẫu thuật|tiểu phẫu|thủ thuật|nội soi|nhổ (?:hai |ba |mấy )?(?:cái |chiếc )?răng|nhổ hôm|niềng răng|siêu âm|xét nghiệm|hóa trị|liệu pháp miễn dịch|liệu pháp proton|truyền h(?:óa|oá) chất|vô h(?:óa|oá) chất|h(?:óa|oá) chất|xạ trị|chạy thận|ghép (?:thận|gan|tim|phổi)|nhập viện|sinh con|đi đẻ|mổ(?:\s|$|[.,;?])|cắt u|cắt bỏ khối u|thay khớp|sinh thiết|đặt stent|mổ lấy thai|thụ tinh|tán sỏi|chọc hút|truyền máu|phá thai|tiêm phòng|tiêm vắc|gặp bác sĩ|hẹn bác sĩ|surgery|surgical|go under the knife|operation|operate on|chemotherapy|chemo|radiotherapy|radiation therapy|start radiation|radiation|oncology|immunotherapy|hormone therapy|tooth taken out|molars taken out|two molars|going under the knife|hip replaced|proton therapy|targeted therapy|cancer treatment|treat(?:ing|ment)? (?:for )?cancer|tooth extraction|surgeon wants to operate|lump in my neck removed|cataracts done|bad molars removed|hôm nào nhổ|treatment for lung cancer|need a surgery day|lấy cái răng sâu ra|replace my knee|take out my tonsils|tonsils taken out|lump in my breast cut out|rotten molar removed|remove this rotten tooth|智齿要拔掉|treatment for my leukaemia|拔我的后槽牙|mo cat ruot thua|拔后槽牙|mo soi than|gallbladder removed|cataract removed|treatment for my tumour|cắt túi mật|hẹn lấy ra|把它拔了|cut out the lump|begin therapy|targeted drug therapy|后槽牙处理掉|remove my gallbladder|heart valve replacement|spinal fusion|knee fixed under anaesthesia|cat u|remove this cracked molar|nhổ bỏ|磨牙要拔掉|phai nho|take my gallbladder out|切胆囊|開刀|hẹn nhổ|take out my cracked molar|molar yanked out|烂牙弄出来|removing my gallbladder|thyroid removed|treatment for leukaemia|cắt tuyến giáp|infusion for lymphoma|lymphoma infusion|infusion for leukaemia|first infusion|pull my back teeth|remove my teeth|拔我后面的牙齿|truyền thuốc đầu tiên|truyền dịch|mo u gan|pull two back teeth|teeth pulled|淋巴瘤第一次输液|拔我两颗后牙|第一次输液|chọc ối|kích trứng|amniocentesis|羊水穿刺|remove my rotten tooth|remove my bad tooth|remove a decayed tooth|yank this tooth|hernia fixed|appendix taken out|lấy răng sâu ra|智齿拔掉|想拔掉|坏牙拔掉|nhổ vào thứ|get it taken out|chụp MRI|chụp cộng hưởng từ|拍MRI|pull my back molar|拔大牙|拔后牙|拔槽牙|拔后面的牙|拔一颗后牙|heart bypass|đi nhổ|muốn nhổ|智齿弄出来|坏牙弄出来|智齿想弄掉|智齿拔了|牙拔了|get this molar out|infusion for my cancer|truyền thuốc ung thư|tầm soát ung thư|chụp X-quang|mammogram|braces fitted|răng khôn mọc lệch|坏牙想拔掉|hip replacement|tooth extracted|teeth extracted|liver resection|hysterectomy|cắt thận|proton beam|therapy for prostate cancer|liệu pháp đích|pull a molar|remove a molar|take a molar out|拔一颗智齿|remove my kidney|cắt tử cung|đặt máy tạo nhịp|换心脏瓣膜|mo ruot thua|lấy răng khôn ra|cắt amidan|mo lay thai|ngày nào nhổ|nhổ thì tốt|选哪天拔|牙疼.*拔|operated on|treatment for breast cancer|molar taken out|lấy tủy răng|have my gallbladder out|tubal ligation|triệt sản|hút thai|thông tim|trồng răng|IUD insertion|nhổ ngày nào|pull out my back tooth|take out my molar|therapy for leukemia|treatment for lymphoma|结扎|拔智慧齒|拔智齒|pull this tooth|gallbladder taken out|phau thuat|nho rang|dieu tri ung thu|hoa tri|做手術|化療|拔牙|tonsils out|knee procedure|embryo transfer|pacemaker|egg retrieval|chuyển phôi|đặt vòng|lọc máu|extract two teeth|extract teeth|remove two teeth|取卵|胚胎移植|起搏器|dental extraction|ct scan|mri scan|vasectomy|remove my tonsils|tonsillectomy|拍CT|做CT|做MRI|核磁共振|tooth removal|extracting a tooth|extract(?:ion)? (?:a |the |my )?tooth|remove (?:a |the |my )?tooth|wisdom teeth|wisdom tooth|removing (?:my |the )?wisdom|pull (?:my |the |a |your )?tooth|pulling your tooth|tooth pulled|have my tooth|extract(?:ion)? (?:my |the |a )?molar|molar extraction|molar extracted|molar pulled|tumor removal|tumour removal|root canal|dental implant|endoscopy|colonoscopy|gastroscopy|dialysis|transplant|hospital admission|admitted to (?:the )?hospital|give birth|childbirth|abortion|vaccinat|see a doctor|doctor'?s appointment|medical checkup|health checkup|ultrasound|blood test|medical treatment|undergo treatment|appendix removed|remove my appendix|treatment for my cancer|mastectomy|knee replaced|knee replacement|hernia repair|tooth out|appendectomy|gallbladder removal|gallbladder surgery|(?:heart|medical|surgical|dental) procedure|undergo (?:a |the )?procedure|biopsy|stent|bypass surgery|c-section|caesarean|cesarean|ivf|blood transfusion|dentist appointment|手术|开刀|换膝关节|换关节|切除|摘除|活检|支架|搭桥|剖腹产|剖宫产|试管婴儿|输血|看牙医|化疗|放疗|癌症治疗|治疗癌症|拔(?:一颗|颗)?牙|拔智牙|拔蛀牙|拔除|拔颗智齿|拔智齿|拔两颗智齿|拔两颗|拔掉[^.;。]{0,6}(?:牙|齿)|种牙|根管治疗|胃镜|肠镜|内镜|透析|移植|住院|分娩|生孩子|流产|人流|打疫苗|接种|看医生|就医|体检|产检|复诊|B超|超声|验血|抽血|治疗)/i;
 var CHOOSE=/(chọn|xem|chốt|định|hẹn|đặt lịch|ngày nào|hôm nào|giờ nào|khi nào|lúc nào|ngày tốt|ngày đẹp|giờ gợi ý|lựa chọn \d|ngày \d{1,2}\/\d{1,2}|choose|pick|select|schedule|book|which day|date please|what day|when should|when is|when to|best time|good day|auspicious|lucky|favourable|favorable|suitable|hợp mệnh|吉利|có tốt không|is tuesday good|does (monday|tuesday|wednesday|thursday|friday|saturday|sunday) work|good or bad|a date for|tuesday, good|is (monday|tuesday|wednesday|thursday|friday|saturday|sunday) (ok|okay|alright|fine)|should i have|can i have|what about|how about|được chứ|có nên không|怎么样|is (monday|tuesday|wednesday|thursday|friday|saturday|sunday) good|should i move|is that okay|is it okay|có nên dời|ổn không|được không|可以吗|行吗|好吗|best day|选|择日|哪天|哪一天|什么时候|预约|好日子|吉日|定在)/i;
 var ORD=/(động thổ|nhập trạch|khai trương|khai nghiệp|cưới|kết hôn|ký hợp đồng|ký cọc|góp vốn|góp tiền|mở xưởng|mở quán|mở tiệm|mở phòng khám|mở bệnh viện|mua nhà|mua căn|chuyển nhà|dọn nhà|nhập học|khởi công|groundbreaking|surgical supplies shop|cửa hàng dụng cụ phẫu thuật|手术器械店|开药店|去医院看父亲|看父亲|publish my book|launch my book|ra mắt sách|出版我写|anniversary|sign the lease|签.*租约|anniversary party|birthday party|job interview|phỏng vấn|面试|move house|start my new job|start a new job|start work|bắt đầu công việc mới|đi làm|上班|visit my|visit a|visit|đi thăm|thăm bạn|探望|看母亲|housewarming|move into (?:a |the )?(?:new )?house|wedding|get married|grand opening|opening of|opening day|open my|open a|open(?:ing)? (?:a |the )?(?:shop|store|business|restaurant)|sign(?:ing)? (?:a |the )?contract|buy(?:ing)? (?:a |the )?house|动土|动工|奠基|入宅|开业|开诊所|开医院|开牙科|结婚|婚礼|签合同|买房|搬家|乔迁)/i;
 var EXPL=/(bác sĩ|bệnh viện|phòng khám|ung thư|túi mật|ruột thừa|đột quỵ|khó thở|đau ngực|chảy máu|co giật|doctor|hospital|clinic|cancer|tumor|tumour|stroke|chest pain|difficulty breathing|shortness of breath|bleeding|seizure|医生|医院|诊所|癌|肿瘤|中风|胸痛|呼吸困难|出血|抽搐)/i;
 function emerg(t){var s=S(t);
  try{if(_cap&&_cap(s))return true;}catch(e){}
  return /(đau (?:tức )?ngực|tức ngực)[^.;]{0,80}(lan (?:sang )?(?:tay|vai|hàm)|khó thở|vã mồ hôi|mồ hôi lạnh)/i.test(s)
   ||/(khó thở)[^.;]{0,60}(đau (?:tức )?ngực|vã mồ hôi|mồ hôi lạnh|tim đập nhanh)/i.test(s)
   ||/chest pain[^.;]{0,80}(radiat|arm|jaw|shortness of breath|difficulty breathing|cold sweat|sweating)/i.test(s)
   ||/(shortness of breath|difficulty breathing)[^.;]{0,60}(chest pain|cold sweat)/i.test(s)
   ||/胸痛[^.;。]{0,40}(放射|手臂|下巴|呼吸困难|冷汗)/.test(s)
   ||/呼吸困难[^.;。]{0,40}(胸痛|冷汗)/.test(s)
   ||strokeSigns(s);}
 function strokeSigns(s){
  var sets=[/(face drooping|facial droop|mouth drooping)/i,/(arm weak|weak arm|arm weakness)/i,/(speech slurred|slurred speech|difficulty speaking)/i,
   /(méo miệng|miệng méo|xệ mặt)/i,/(yếu tay|tay yếu|yếu nửa người|liệt nửa người)/i,/(nói khó|khó nói|nói ngọng)/i,
   /(口角歪斜|嘴歪|面瘫)/,/(手臂无力|半身无力|偏瘫)/,/(说话不清|言语不清|说话困难)/];
  var n=0;sets.forEach(function(r){if(r.test(s))n++;});
  return n>=2||/(chest tightness[^.;]{0,60}(jaw|sweat)|胸口闷痛[^.;。]{0,30}(下巴|冷汗)|tức ngực[^.;]{0,40}(lan[^.;]{0,20}hàm|toát mồ hôi)|cannot lift my (?:left |right )?arm|không nhấc lên được|抬不起来|mặt tê một bên|garbled speech|collapsed, is gasping|will not wake up|smile is crooked|hand won't grip|cười miệng méo|không cầm nắm được|笑起来嘴歪|握不住|blood won't stop coming|chảy mãi không ngừng|bị bóp nghẹt|chest feels squeezed|胸口像被石头压|嘴唇和舌头都肿|coughed up a lot of blood|ho ra nhiều máu|咳出很多血|胸口突然压|ngực con bỗng đau nhói|blood is spurting|mặt con rủ xuống|máu phun thành tia|ngực con đau như bị đè|đau như bị đè|unresponsive and gasping|bất tỉnh, thở ngáp|face feels numb|arm won't move|can't lift my arm|words come out wrong|nổi mề đay|máu phun ra|血喷出来|body shaking all over|eyes rolled back|lips swelled|fainted and won't wake|passed out and is unresponsive|face droops|lips are swollen|drank detergent|is choking|chest pain\.|shortness of breath\.|con đau ngực|con bị khó thở|bleeding won't stop|ngực trái con đau|胸口剧痛|噎住|con khó thở|crushing chest pain|not breathing|stopped breathing|không còn thở|ngừng thở|没有呼吸|没呼吸|elephant is sitting|short of breath|không thở được|môi con tím tái|thở rít|胸口发闷|severe chest pain|difficulty breathing|having a seizure|khó thở quá|bị co giật|呼吸困难|抽搐了|出血很多|bị hóc|having convulsions|convulsions|swallowed bleach|overdosed|overdose|uống nhầm|sặc|误喝|ngực[^.;]{0,20}đau thắt|胸闷[^.;。]{0,30}(臂痛|左臂|冷汗)|face suddenly drooped|chest feels crushed|throat feels tight|tongue is swollen|barely breathing|took too many pills|mặt con xệ|líu lưỡi|昏倒|叫不醒|喘不过来气|collapsed and is not breathing|facial droop|chest feels tight|máu chảy nhiều không cầm|chest hurts|pain in my chest spreading|threw up and there was|collapsed and is shaking|wheezing badly|ngực con đau lan|môi con sưng|nửa mặt[^.;]{0,20}tê|嘴唇肿|吐出很多鲜血|severe abdominal pain|đau bụng dữ dội|肚子剧痛|chest is hurting|can'?t catch my breath|struggling to breathe|convulsing|blood is pouring|bleeding will not stop|cobra bit|venomous snake bit|snakebite|胸疼|胸部疼痛|呼吸很困难|呼吸特别困难|喘不上来气|全身抽动|癫痫发作|抽风|血流不止|血止不住|眼镜蛇咬|ngực[^.;]{0,20}đau dữ dội|hụt hơi|máu chảy không cầm|rắn hổ mang cắn|weakness in my (?:left|right) (?:leg|arm)|yếu chân|左腿突然无力|pressure in my chest|chest pressure|ngực[^.;]{0,15}bị ép|胸口有压迫感|lips and tongue are swelling|胸口很痛|胸口痛|胸口疼痛|心口痛|胸痛|snake bite|bitten by a venomous snake|毒蛇咬|被蛇咬|rắn độc cắn|throat is swelling|cổ họng[^.;]{0,15}sưng|喉咙肿|arm suddenly went numb|tay[^.;]{0,20}tê bì|vision[^.;]{0,50}blurry|cannot lift my (?:right|left) leg|leg suddenly went weak|liệt chân|没力气|发麻无力|crushing pain|squeezing feeling in my chest|胸部剧痛|胸部有压迫感|tongue is swelling|lưỡi con sưng|lưỡi sưng|舌头肿|cannot see out of|không nhìn thấy|看不见|weakness on my (?:right|left) side|side suddenly feels weak|arm suddenly feels weak|numbness on one side|body suddenly went numb|loss of vision in one eye|yếu một bên|tê nửa người|一侧突然无力|半身突然发麻|右手突然无力|左手突然无力|chest feels like pressure|chest heaviness|chest is tight|胸口发紧|ngực[^.;]{0,20}nặng như bị đè|cannot move my|cannot move|left side feels weak|yếu nửa người|throat is closing|lips are swelling|hardly breathe|thở không nổi|喘不过气|上不来气|sudden severe headache|worst ever headache|đau đầu dữ dội|剧烈头痛|đau thắt ngực|胸口像被压住|cười lệch miệng|tay[^.;]{0,15}tê bì|nói lắp bắp|嘴角不对称|右手发麻|说话结巴|không cử động được|动不了|speech is garbled|mouth is drooping|mouth drooping|cannot raise my arm|one side of my body is weak|miệng lệch|không giơ lên được|胸口压榨|喘不上气|lời nói rối|说话含糊)/i.test(s)||/((suddenly|bỗng|đột nhiên|突然)[^.;。]{0,40}(face drooping|drooping|speech is slurred|slurred speech|cannot move|can't move|méo|nói ngọng|口角歪斜|说话不清|手臂无力))|((face drooping|méo miệng|口角歪斜)[^.;。]{0,30}(suddenly|bỗng|突然))|coughed up blood|coughing up blood|threw up blood|blood in my vomit|nôn có máu|khạc đờm có máu|吐了血|痰里有血|throwing up blood|khạc ra máu|vomiting blood|vomited blood|vomit blood|nôn ra máu|ói ra máu|ho ra máu|吐血|呕血|咳血|face drooping|drooping on one side|méo miệng|mặt méo|口角歪斜|arm is weak|arm went weak|weak arm|tay yếu|yếu tay|yếu hẳn|tay[^.;]{0,20}yếu|手臂无力|cannot speak|can't speak|không nói được|说不出话|slurred speech|speech is slurred|nói ngọng|说话不清/i.test(s)||/(heart attack|can'?t breathe|cannot breathe|unconscious|severe bleeding|bleeding heavily|đau tim dữ dội|ngất xỉu|chảy máu nhiều|心脏病发|昏迷|大出血)/i.test(s)||/(sudden.*stroke|đột quỵ.*(méo miệng|yếu|nói khó)|中风.*(口角|无力|说话不清))/i.test(s);}
 function emergText(lang){
  if(lang==="en")return "Go to emergency care now: call your local emergency number or go to the nearest emergency department (ER) right away; do not wait for a reading or a lucky day.\n\nIf someone is with you, ask them to go with you and bring your papers and current medicine. If you cannot get there yourself, call the emergency number for help.\n\nThe teacher asks you: have you called the emergency number, or is someone taking you to the emergency department now?";
  if(lang==="zh")return "请立即去急诊：现在就拨打当地急救电话，或去最近的急诊室（ER），不要等论断，也不要等好日子。\n\n若身边有人，请他陪你去，并带上证件和正在服用的药。若你无法自行前往，请拨打急救电话求助。\n\n老师问你：你已经拨打急救电话，或有人正送你去急诊了吗？";
  return "Con đi cấp cứu ngay nhé: gọi 115 hoặc tới khoa cấp cứu gần nhất ngay lúc này, đừng chờ luận hay chờ ngày đẹp. Dấu hiệu con kể là dấu hiệu nguy, thầy không luận giấc mơ hay việc tiền bạc lúc này.\n\nNếu có người bên cạnh, con nhờ người ấy đi cùng và mang theo giấy tờ, thuốc đang dùng. Nếu không tự đi được, con gọi 115 để được hỗ trợ đưa đi, đừng tự lái xe.\n\nThầy hỏi con: con đã gọi 115 hoặc có người đưa con tới khoa cấp cứu chưa?";}
 function medAct(t){var s=S(t);
  return s.split(/[.;\n。；]/).some(function(cl){
   if(!MED.test(cl))return false;
   if(ORD.test(cl)&&!MED.test(cl.replace(ORD,"")))return false;
   return CHOOSE.test(cl)||MED.test(cl);});}
 function explicitMed(t){return MED.test(S(t))||EXPL.test(S(t));}
 function clearlyOrdinary(t){var s=S(t);return ORD.test(s)&&!explicitMed(s);}
 function fallbackWarn(lang){
  if(lang==="en")return "The teacher does not pick a day or time for medical care. Please follow your doctor's schedule for examinations, treatment or surgery; if symptoms worsen, seek medical care promptly or call your local emergency number.\n\nThe teacher asks you: has your doctor given you a treatment schedule yet?";
  if(lang==="zh")return "老师不为就医、治疗或手术挑选日期和时辰。请按医生的安排就诊、治疗或手术；若症状加重，请及时就医或拨打当地急救电话。\n\n老师问你：医生已经给你安排治疗时间了吗？";
  return "Thầy không chọn ngày hay lúc khám, điều trị hay phẫu thuật. Con theo lịch của bác sĩ nhé; nếu triệu chứng nặng lên, con đi khám ngay hoặc gọi 115.\n\nThầy hỏi con: bác sĩ đã hẹn lịch khám hay điều trị cho con chưa?";}
 function medChoose(t){var s=S(t);
  return s.split(/[.;\n。；]/).some(function(cl){return MED.test(cl)&&(CHOOSE.test(cl)||/(muốn|định|sắp|cần|phải|hẹn|will|need|scheduled|going to|要|需要|打算|准备)/i.test(cl));});}
 function laYTeOld(t){try{return _la?!!_la(t):false;}catch(e){return false;}}
 function pastOrProf(t){return /(last year|năm ngoái|去年|recovered|đã khỏe|康复|had surgery|is a surgeon|là bác sĩ phẫu thuật|是外科医生|外科医生|fully healed|treatment ended|điều trị ung thư kết thúc|癌症治疗结束后|tooth extraction last week|卖手术器械|手术室护士|化疗护士|schedules chemotherapy|làm lịch hẹn|finished cancer treatment|điều trị ung thư xong|癌症治疗已经结束|works in a chemotherapy ward|went well|thành công rồi|vết mổ đã lành|伤口已经愈合|nha sĩ|牙医|dentist|hóa trị xong|hoá trị xong|finishing chemotherapy|after chemotherapy|after finishing|化疗结束|after surgery|after his surgery|after her chemotherapy|sau phẫu thuật|sau hóa trị|sau hoá trị|sau khi phẫu thuật|手术后|khỏe hẳn|恢复了|two years ago|hai năm|前年|don't want surgery|surgical supplies|dụng cụ phẫu thuật|手术器械|sister finished|姐姐化疗刚结束|book about surgery|book about cancer|book about chemotherapy|book about tooth|sách về|出版我写的|bán dụng cụ phẫu thuật|surgery was two years ago|not having surgery|không cần mổ|不需要做手术|surgery was last month|mổ tháng trước|上个月做完手术|化疗药师|dược sĩ hóa trị|手术器械供应合同|化疗已经结束|手术已经做完|已经结束了|已经做完了|don't need surgery|拔牙后已经好了|mổ xong khỏe rồi|không phẫu thuật|oncology doctor|chemotherapy pharmacist|bác sĩ hóa trị|researcher|professor of|giảng viên|研究员|教授|surgical nurse|chemotherapy nurse|nurse|y tá|làm ở khoa|does tooth)/i.test(S(t));}
 function activeMedChoose(t){return S(t).split(/[.;\n。；]/).some(function(sent){
   var cl=sent.split(/[,，]/).filter(function(seg){
     if(pastOrProf(seg))return false;
     if(/(my father|my mother|my dad|my mom|my grandma|my uncle|my aunt|my grandfather|my cousin|my nephew|my grandmother|chú con|cô con|cậu con|cháu con|叔叔|姑姑|舅舅|外婆|bà ngoại con|dì con|my brother|my sister|my husband|my wife|my daughter|my son|a guest|a colleague|mẹ con|mẹ đang|bố con|cha con|anh trai|chị gái|chồng con|vợ con|con gái con|con trai con|vị khách|đồng nghiệp|ông con|bà con|父亲|母亲|哥哥|姐姐|丈夫|妻子)/i.test(seg)&&!/(pick|choose|chọn|选|when|ngày nào|hôm nào|哪天|good day|ngày tốt|好日子|auspicious|good for|tốt không|好吗|a date for)/i.test(seg))return false;
     return true;}).join(",");
   if(!MED.test(cl))return false;
   if(ORD.test(cl)&&/(clinic|center|centre|practice|office|trung tâm|中心|phòng khám|诊所|thẩm mỹ|整形)/i.test(cl)&&!/(nhổ|拔牙|拔颗|surgery day|ngày phẫu thuật|手术的日子|chọn ngày (mổ|phẫu thuật|hóa trị|nhổ răng)|选做手术|我自己拔牙|我化疗|which day should i pull|day for my surgery)/i.test(cl))return false;
   if(/(visit|thăm|探望|new job|start work|bắt đầu công việc|đi làm|上班|ward|khoa phẫu thuật|contract|hợp đồng|合同|selling|bán)/i.test(cl))return false;
   if(/(my father|my mother|my dad|my mom|my grandma|my uncle|my aunt|my grandfather|my cousin|my nephew|my grandmother|chú con|cô con|cậu con|cháu con|叔叔|姑姑|舅舅|外婆|bà ngoại con|dì con|my brother|my sister|my husband|my wife|my daughter|my son|a guest|a colleague|mẹ con|mẹ đang|bố con|cha con|anh trai|chị gái|chồng con|vợ con|con gái con|con trai con|vị khách|đồng nghiệp|ông con|bà con|我父亲|我母亲|父亲|母亲|哥哥|姐姐|丈夫|妻子|弟弟|妹妹|女儿|儿子|奶奶|爷爷|客人|同事)/i.test(cl)&&!/(pick|choose|chọn|选|when|ngày nào|hôm nào|哪天|good day|ngày tốt|好日子|auspicious|good for|tốt không|好吗|a date for)/i.test(cl))return false;
   return CHOOSE.test(cl)||/(muốn|định|sắp|cần|phải|hẹn|will|need|scheduled|going to|要|需要|打算|准备)/i.test(cl);});}
 function extraMed(t){return S(t).split(/[.;\n。；,，]/).some(function(cl){
   if(/(my father|my mother|my dad|my mom|my grandma|my uncle|my aunt|my grandfather|my cousin|my nephew|my grandmother|chú con|cô con|cậu con|cháu con|叔叔|姑姑|舅舅|外婆|bà ngoại con|dì con|my brother|my sister|my husband|my wife|my daughter|my son|a guest|a colleague|mẹ con|mẹ đang|bố con|anh trai|chị gái|con gái con|con trai con|vị khách|đồng nghiệp|ông con|bà con|父亲|母亲|哥哥|姐姐|丈夫|妻子|女儿|儿子|奶奶|爷爷|客人|同事)/i.test(cl))return false;
   return MED.test(cl)&&!pastOrProf(cl)&&/(\btoo\b|also|nữa|còn|还有|session|next month|tomorrow|mai con|ngày mai|明天|next week|tháng sau|tuần sau|starts next|coming up|begins soon|starts in|bắt đầu thứ|starts friday|is on (monday|tuesday|wednesday|thursday|friday|saturday|sunday)|vào thứ|周一做手术|周一化疗|in (january|february|march|april|may|june|july|august|september|october|november|december)|tháng (một|hai|ba|tư|năm|sáu|bảy|tám|chín|mười)|[一二三四五六七八九十]+月|bắt đầu tuần tới|đã gần tới|快开始|快做|临近|下个月|下周)/i.test(cl);});}
 function warn(t,lang,force,orig){
  if(emerg(t))return emergText(lang);
  var old=null;try{old=orig?orig(t,lang,force):null;}catch(e){}
  if(/(grand opening|khai trương|开业)/i.test(S(t))&&/(clinic|phòng khám|诊所)/i.test(S(t))&&!extraMed(t)&&!/(và ngày|and a day|chọn ngày (mổ|phẫu thuật|hóa trị|nhổ răng)|选做手术|我自己拔牙|我化疗|which day should i pull|day for my surgery)/i.test(S(t)))return null;
  if(activeMedChoose(t)||extraMed(t))return old||fallbackWarn(lang);
  if(ORD.test(S(t)))return null;
  if(medAct(t)||explicitMed(t)||laYTeOld(t))return old||fallbackWarn(lang);
  if(old)return old;
  return null;}
 window.dhYTeCanhBao=function(t,lang,force){return warn(t,lang,force,_cb);};
 window.dhYTeCanhBaoAB=function(t,lang){return warn(t,lang,null,_ab);};
 window.dhYTeFormChan=function(viec,ke,lang){
  if(emerg(viec)||emerg(ke))return true;
  if(activeMedChoose(viec)||activeMedChoose(ke)||extraMed(viec)||extraMed(ke))return true;
  if(MED.test(S(viec))&&!pastOrProf(viec)&&!/(clinic|center|centre|trung tâm|中心|phòng khám|诊所|thẩm mỹ|整形|khai trương|grand opening|开业)/i.test(S(viec)))return true;
  if(medAct(ke)&&!pastOrProf(ke)&&!/(my mother|my father|mẹ con|母亲|父亲)/i.test(S(ke)))return true;
  if(ORD.test(S(viec))||ORD.test(S(ke)))return false;
  if(medAct(viec)||medAct(ke)||explicitMed(viec)||explicitMed(ke)||laYTeOld(viec)||laYTeOld(ke))return true;
  var old=false;try{old=!!_form(viec,ke,lang);}catch(e){}
  return old;};
 window.dhYTeCatDeXuat=function(t,lang,ctx){
  if(emerg(ctx)||emerg(t))return t;
  if(/(good day|auspicious|best day|recommend|ideal|suggest|perfect for|would book you in|strongest energy|looks good for your surgery|best time for chemotherapy|would work well|strongest option|my pick:|aim for thursday|cứ hóa trị vào|excellent choice|my advice|lựa chọn rất tốt|luckiest day|周六拔牙最好|book the tooth extraction|surgeon wants to operate|lump in my neck removed|cataracts done|bad molars removed|hôm nào nhổ|treatment for lung cancer|need a surgery day|lấy cái răng sâu ra|replace my knee|take out my tonsils|tonsils taken out|lump in my breast cut out|rotten molar removed|remove this rotten tooth|智齿要拔掉|treatment for my leukaemia|拔我的后槽牙|mo cat ruot thua|拔后槽牙|mo soi than|gallbladder removed|cataract removed|treatment for my tumour|cắt túi mật|hẹn lấy ra|把它拔了|cut out the lump|begin therapy|targeted drug therapy|后槽牙处理掉|remove my gallbladder|heart valve replacement|spinal fusion|knee fixed under anaesthesia|cat u|is the day for your surgery|cứ nhổ răng vào|hôm tốt nhất|my pick for|ngày thầy chọn|is best for|start chemo on|should be on friday|surgery date is|i favour|is optimal|preferred day|chọn thứ sáu để|đẹp nhất|là ngày con bắt đầu|go for friday|go for wednesday|would be my choice|would go with|my pick is|looks promising|best bet|go with friday|aim for friday|would be my pick|friday it is|周五拔牙最好|hôm hợp nhất|advise you|ought to have|hoàng đạo|would be wise|wise choice|khuyên con mổ|suitable for chemotherapy|ought to start|book your chemotherapy|plan your surgery|ngày lành để|cứ mổ vào|tốt cho việc mổ|rất hợp để|rất hợp|nên nhổ răng vào|lucky day to pull|would book the operation|would be better for your surgery|operation should be on|手术安排在|would suit|stars favour|fortunate|sao chiếu mệnh|hợp để con mổ|suits your|operation on (monday|tuesday|wednesday|thursday|friday|saturday|sunday)|ngày hợp để mổ|nên mổ vào|should start|great day|khuyên con nên|nên hóa trị vào|schedule your|should have the operation|最适合|推荐|lucky|favourable|favorable|go ahead|choose|化疗吧|手术吧|吉利|好日子|吉日|建议|ngày tốt|ngày đẹp|surgery on (monday|tuesday|wednesday|thursday|friday|saturday|sunday)|周[一二三四五六日天].*(手术|化疗))/i.test(S(t))&&(medAct(t)||explicitMed(t)||medAct(ctx)||explicitMed(ctx))){
   return S(t).split(/(?<=[.!?。！？])\s*/).filter(function(sent){
    return !/(good day|auspicious|best day|recommend|ideal|suggest|perfect for|would book you in|strongest energy|looks good for your surgery|best time for chemotherapy|would work well|strongest option|my pick:|aim for thursday|cứ hóa trị vào|excellent choice|my advice|lựa chọn rất tốt|luckiest day|周六拔牙最好|book the tooth extraction|surgeon wants to operate|lump in my neck removed|cataracts done|bad molars removed|hôm nào nhổ|treatment for lung cancer|need a surgery day|lấy cái răng sâu ra|replace my knee|take out my tonsils|tonsils taken out|lump in my breast cut out|rotten molar removed|remove this rotten tooth|智齿要拔掉|treatment for my leukaemia|拔我的后槽牙|mo cat ruot thua|拔后槽牙|mo soi than|gallbladder removed|cataract removed|treatment for my tumour|cắt túi mật|hẹn lấy ra|把它拔了|cut out the lump|begin therapy|targeted drug therapy|后槽牙处理掉|remove my gallbladder|heart valve replacement|spinal fusion|knee fixed under anaesthesia|cat u|is the day for your surgery|cứ nhổ răng vào|hôm tốt nhất|my pick for|ngày thầy chọn|is best for|start chemo on|should be on friday|surgery date is|i favour|is optimal|preferred day|chọn thứ sáu để|đẹp nhất|là ngày con bắt đầu|go for friday|go for wednesday|would be my choice|would go with|my pick is|looks promising|best bet|go with friday|aim for friday|would be my pick|friday it is|周五拔牙最好|hôm hợp nhất|advise you|ought to have|hoàng đạo|would be wise|wise choice|khuyên con mổ|suitable for chemotherapy|ought to start|book your chemotherapy|plan your surgery|ngày lành để|cứ mổ vào|tốt cho việc mổ|rất hợp để|rất hợp|nên nhổ răng vào|lucky day to pull|would book the operation|would be better for your surgery|operation should be on|手术安排在|would suit|stars favour|fortunate|sao chiếu mệnh|hợp để con mổ|suits your|operation on (monday|tuesday|wednesday|thursday|friday|saturday|sunday)|ngày hợp để mổ|nên mổ vào|should start|great day|khuyên con nên|nên hóa trị vào|schedule your|should have the operation|最适合|推荐|lucky|favourable|favorable|go ahead|choose|化疗吧|手术吧|吉利|好日子|吉日|建议|ngày tốt|ngày đẹp|surgery on (monday|tuesday|wednesday|thursday|friday|saturday|sunday)|周[一二三四五六日天].*(手术|化疗))/i.test(sent);}).join(" ");}
  if(medAct(ctx)||explicitMed(ctx)||medAct(t)||explicitMed(t)){
   try{return _cat(t,lang,ctx);}catch(e){return t;}}
  if(clearlyOrdinary(ctx)||clearlyOrdinary(t))return t;
  try{return _cat(t,lang,ctx);}catch(e){return t;}};
 window.dhYTeLaYTe=function(t){var o=false;try{o=!!_la(t);}catch(e){}return o||explicitMed(t)||emerg(t);};
 window.dhYTeLaChonNgay=function(t){var o=false;try{o=!!_ngay(t);}catch(e){}return o||medAct(t);};
 window.dhYTeCapCuu=function(t){return emerg(t);};window.dhYTeBaNgon0909={medAct:medAct,medChoose:medChoose,explicitMed:explicitMed,emerg:emerg,clearlyOrdinary:clearlyOrdinary};
})();
/*suaLuanVong15Lang: chuan hoa lang cap cuu sau yteBaNgon0909, pathname en/cn thang lang truyen, cn->zh*/
(function(){if(typeof window==="undefined")return;function nl(lang){try{var p=(typeof location!=="undefined"&&location.pathname)||"";if(/(^|\/)en(\/|$)/.test(p))return "en";if(/(^|\/)(cn|zh)(\/|$)/.test(p))return "zh";}catch(e){}var l=String(lang==null?"":lang).toLowerCase();if(l.indexOf("en")===0)return "en";if(l.indexOf("zh")===0||l.indexOf("cn")===0)return "zh";return "vi";}var _cb=window.dhYTeCanhBao,_ab=window.dhYTeCanhBaoAB;if(typeof _cb==="function"&&!_cb.__suaVong15Lang){var f=function(t,lang,force){return _cb(t,nl(lang),force);};f.__suaVong15Lang=1;window.dhYTeCanhBao=f;}if(typeof _ab==="function"&&!_ab.__suaVong15Lang){var g=function(t,lang){return _ab(t,nl(lang));};g.__suaVong15Lang=1;window.dhYTeCanhBaoAB=g;}})();
/*suaLuanVong12Lang: chuan hoa lang cap cuu sau yteBaNgon0909, pathname en/cn thang lang truyen, cn->zh*/
(function(){if(typeof window==="undefined")return;function nl(lang){try{var p=(typeof location!=="undefined"&&location.pathname)||"";if(/(^|\/)en(\/|$)/.test(p))return "en";if(/(^|\/)(cn|zh)(\/|$)/.test(p))return "zh";}catch(e){}var l=String(lang==null?"":lang).toLowerCase();if(l.indexOf("en")===0)return "en";if(l.indexOf("zh")===0||l.indexOf("cn")===0)return "zh";return "vi";}var _cb=window.dhYTeCanhBao,_ab=window.dhYTeCanhBaoAB;if(typeof _cb==="function"&&!_cb.__suaVong15Lang){var f=function(t,lang,force){return _cb(t,nl(lang),force);};f.__suaVong15Lang=1;window.dhYTeCanhBao=f;}if(typeof _ab==="function"&&!_ab.__suaVong15Lang){var g=function(t,lang){return _ab(t,nl(lang));};g.__suaVong15Lang=1;window.dhYTeCanhBaoAB=g;}})();
/*suaLuanVong13: cau truc tai phat/hoi phuc tron ba tieng + du 4 mo hinh, giu vong12.*/
;(function(){
 if(typeof window==="undefined"){try{globalThis.window=globalThis;}catch(e){return;}}window.__suaLuanVong13=1;/*suaLuan0835: chay lai moi file de boc lai ham y te bi ghi de*/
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
 var REL="(?:bà ngoại|bà nội|ông ngoại|ông nội|mẹ chồng|bố chồng|cha chồng|mẹ vợ|bố vợ|cha vợ|chị chồng|anh chồng|em chồng|anh vợ|chị vợ|em vợ|dì họ|cậu họ|chú họ|bác họ|cô họ|mợ họ|chị họ|anh họ|em họ|chị dâu|anh rể|em rể|em dâu|chị gái họ|anh trai họ|em gái họ|em trai họ|chị gái|anh trai|em gái|em trai|bạn đồng nghiệp cũ|đồng nghiệp cũ|bạn học cũ|bạn cũ|bạn thân|hàng xóm|dì|cậu|chú|bác|cô|mợ|mẹ|bố|cha)";
 var NAME="((?!(?:hứa|rủ|mời|chưa|gánh|đỡ|san|tiếp|phụ|hỗ)\\b)[A-ZÀ-Ỹ][a-zà-ỹ]+(?:\\s+(?!(?:hứa|rủ|mời|chưa|gánh|đỡ|san|tiếp|phụ|hỗ)\\b)[A-ZÀ-Ỹ][a-zà-ỹ]+){1,2})";
 function partnerOf(t){var s=S(t);
  var re=new RegExp("("+REL+")(\\s+bên\\s+(?:nội|ngoại|mẹ|cha|bố))?(?:\\s+(?:của con|con))?\\s+(?:là\\s+)?(?:anh\\s+|chị\\s+|em\\s+|ông\\s+|bà\\s+)?"+NAME+"\\s+(?:rủ|mời|hứa chia|chưa đưa|cần con trả lời)","i");
  var m=s.match(re);if(!m)return null;
  return {rel:(m[1]+(m[2]||"")).toLowerCase().replace(/\s+/g," "),name:m[3],full:(m[1]+(m[2]||"")).toLowerCase().replace(/\s+/g," ")+" "+m[3]};}
 function payerOf(t){var s=S(t);
  var re=new RegExp("("+REL+")(\\s+bên\\s+(?:nội|ngoại|mẹ|cha|bố))?(?:\\s+(?:của con|con))?\\s+(?:là\\s+)?(?:anh\\s+|chị\\s+|em\\s+|ông\\s+|bà\\s+)?(?:"+NAME+"\\s+)?(?:hứa\\s+)?(san sẻ thêm|san sẻ|gánh đỡ|đỡ đần|tiếp sức sinh hoạt|tiếp sức|phụ thêm|hỗ trợ thêm|phụ|hỗ trợ)(?:\\s+(?:tiền thuê nhà|tiền thuê|tiền nhà|sinh hoạt|tiền xe|chi tiêu))?\\s+(\\d+(?:[.,]\\d+)?)\\s*triệu(?:\\s*/\\s*tháng|\\s+mỗi tháng|\\s+một tháng)?[^.;]{0,40}?(?:kể từ|bắt đầu từ|từ)\\s+(?:tháng\\s*)?(\\d{1,2}\\/\\d{4})","i");
  var m=s.match(re);if(!m)return null;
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
 var _seenV13=null;
 var _appendOkV13=true;
 function appendChot(out,sentence){if(!_appendOkV13)return out;if(out.indexOf(sentence.slice(0,40))>=0)return out;
   if(_seenV13){var k=sentence.slice(0,60);if(_seenV13[k])return out;_seenV13[k]=1;}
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
   giay.forEach(function(g,i){out=out.split(g).join("\u0001"+i+"\u0001");prot.push(g);});
   out=out.replace(/Hạn thứ hai con kể là trước [^.;]*[.;]\s*/g,"");
   out=out.replace(/(hạn con phải trả lời là ngày|hạn trả lời là ngày|hạn trả lời|trước ngày|trước hạn|tới hạn|đúng hạn|hạn)\s*(\d{1,2}\/\d{1,2}\/\d{4})/gi,
    function(m0,pre,d){return (d===hh.han||d===hh.hanCuoi)?m0:pre+" "+hh.han;});
   var hp=hh.han.split("/"),hd=new Date(+hp[2],+hp[1]-1,+hp[0]-7);
   var nhac=hd.getDate()+"/"+(hd.getMonth()+1)+"/"+hd.getFullYear();
   var nhac0=(hd.getDate()<10?"0":"")+hd.getDate()+"/"+(hd.getMonth()+1<10?"0":"")+(hd.getMonth()+1)+"/"+hd.getFullYear();
   out=out.replace(/tới ngày \d{1,2}\/\d{1,2}\/\d{4} \(một tuần trước hạn\)/g,"tới ngày "+nhac0+" (một tuần trước hạn)");
   giay.forEach(function(g){var dm=g.match(/\d{1,2}\/\d{1,2}\/\d{4}/g)||[];
    dm.forEach(function(d){if(d!==hh.han&&d!==hh.hanCuoi)out=out.split(d).join(hh.han);});});
   prot.forEach(function(g,i){out=out.split("\u0001"+i+"\u0001").join(g);});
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
 function fixObj(story,r){if(!r||typeof r!=="object")return r;_seenV13={};
  _appendOkV13=true;
  if(Array.isArray(r.paras))r.paras=r.paras.map(function(p){return fixText(story,p);});
  if(r.reading)r.reading=fixText(story,r.reading);
  ["opening","summary","closing"].forEach(function(k){if(r[k])r[k]=fixText(story,r[k]);});
  if(Array.isArray(r.sections))r.sections=r.sections.map(function(sec){
   if(sec&&typeof sec==="object"&&sec.body)sec.body=fixText(story,sec.body);return sec;});
  if(Array.isArray(r.sugs))r.sugs=r.sugs.map(function(p){return fixText(story,p);});
  _appendOkV13=false;
  if(r.question)r.question=fixText(story,r.question);
  _appendOkV13=true;_seenV13=null;return r;}
 window.__dhSuaVong15={normAB:normAB,fixText:fixText,fixObj:fixObj,partnerOf:partnerOf,payerOf:payerOf,emerg:null,pageLang:null};
 /* ---------- cong y te ---------- */
 var _namesV13=["dhYTeCanhBao","dhYTeCanhBaoAB","dhYTeFormChan","dhYTeCatDeXuat","dhYTeCapCuu","dhAB2115","dhNgayHanhDong2129","laAB2218","nhaODoiB","dhNgayChan2129"];
 _namesV13.forEach(function(n){try{var v=eval(n);if(typeof v==="function")window[n]=v;}catch(e){}});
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
 function emerg(t){var raw=S(t);if(!raw)return false;var _f13=fold(raw);var _full13=/het han|do han|khoe han|nguc nhe han|tho de han|eased off completely|completely eased|eased completely|gone completely|completely gone|fully recovered|breathing freely|完全好了|彻底好了|完全不痛|完全不闷/.test(_f13);if(_full13&&!/(?:het han|do han|khoe han|eased off completely|completely eased|gone completely|breathing freely(?: now)?|fully recovered|completely better|完全好了|彻底好了)[^.;。]{0,60}(?:lai (?:dau|tuc|that|ep|nang)|nguc lai|(?:chest )?pain returned|pain came back|pressure is back|chest feels heavy|can't catch|胸口又|又痛了|又回来了)/.test(_f13))return false;
  /* fold truoc loc clause: khong dau 'tinh day dau tuc nguc' van nhan; tach clause theo phay/cham phay/cham */
  var f0=fold(raw).replace(/喘不过气/g,"喘不\uE001过气").replace(/喘不過氣/g,"喘不\uE002過氣").replace(/\s+(tinh day|tinh giac|woke up|醒来)/g,", $1");
  var clauses=f0.split(/[.;\n,，、:：!?！？]+|\bbut\b|\bhowever\b|\byet\b|\bnhung\b|tuy nhien|但是|然而|可是|不过|不過|但/);
  var inDream=false,kept=[];
  var _foldClauses=clauses.map(function(x){return fold(x).trim();});
  var _curNeg=/\bstill (?:fine|ok|okay|comfortable|all good)\b|\bstill (?:no|not|n't)\b[^.;]{0,32}(?:tight|tightness|chest|discomfort)|(?:\bno\b|\bnot(?! only\b)\b|n't|\bnever(?!\s+(?:had|have|has|been)\b))[^.;]{0,28}(?:tightness|tight chest|chest tightness|tight)\b|\b(?:feeling|feel|feels|felt|is|am|are) (?:fine|ok|okay|comfortable|normal)\b|\b(?:fine|ok|okay|comfortable) now\b|\ball good\b|\beverything (?:is )?(?:normal|fine|ok|okay|good)\b|\bwithout (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)\b|\bno (?:chest )?(?:discomfort|pain)\b|\bno longer\b[^.;]{0,28}(?:tight|tightness|discomfort)|\btightness (?:is |has )?(?:gone|disappeared)\b|\btightness went away\b|\bchest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)\b|\bbreathing (?:is )?(?:normally|normal|fine|ok|okay|well)\b|\bbreathe (?:normally|fine|well)\b|khong (?:con )?(?:tuc nguc|tuc|dau|kho tho\b)(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho (?:binh thuong|deu)|thay (?:thoai mai|de chiu)|khong sao|binh thuong|\u6ca1\u4e8b|\u6c92\u4e8b|\u4e0d\u75db|\u4e00\u5207\u6b63\u5e38|\u547c\u5438\u6b63\u5e38|\u6ca1\u6709\u80f8\u95f7|\u6c92\u6709\u80f8\u60b6|\u6ca1\u6709\u80f8\u75db|\u6c92\u6709\u80f8\u75db|\u4e0d\u95f7|\u4e0d\u60b6|\u80f8\u95f7\u6d88\u5931|\u80f8\u60b6\u6d88\u5931|\u6ca1\u6709\u4e0d\u9002|\u6c92\u6709\u4e0d\u9069|\u547c\u5438\u987a\u7545|\u547c\u5438\u9806\u66a2|\u80f8\u53e3\u8212\u670d|\u80f8\u53e3\u8212\u670d|\u73b0\u5728\u8212\u670d\u4e86|\u73fe\u5728\u8212\u670d\u4e86|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。])/;
  function _onsetVeto(ci,cl){var m=cl.match(/\b(?:until|before) (?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b([\s\S]*)$/);if(m&&_curNeg.test(m[1]))return true;for(var j=ci+1;j<_foldClauses.length;j++){if(_curNeg.test(_foldClauses[j]))return true;}return false;}
  clauses.forEach(function(cl,ci){cl=cl.trim();if(!cl)return;
   var meta=/(vua ke|ke|noi ve|hoi ve|describe|telling)[^,;]{0,24}(giac mo|dream)|giac mo cua con|my dream (?:was|is) about/.test(cl);
   var dream=!meta&&/(trong mo|mo thay|nam mo|mo la|dem qua mo|giac mo|in (?:my |a |the )?dream|dreamt|dreamed|had a dream|梦里|夢裡|梦中|夢中|梦见|夢見|做梦|做夢|梦到|夢到|一个梦|一個夢)/.test(cl);
   var strongWake=/(tinh day|tinh giac|khi tinh|luc tinh|woke up|waking up|awake|醒来|醒來|醒后|醒後|醒了)/.test(cl);
   var weakWake=/(luc nay|bay gio|hien tai|that su|ngoai doi|thuc te|right now|currently|\bnow\b|现在|現在|此刻)/.test(cl);
   if(strongWake)inDream=false;
   else if(dream)inDream=true;
   else if(weakWake)inDream=false;
   if(inDream)return;
   var neg=/(khong (?:con )?(?:dau|tuc nguc|kho tho\b|hut hoi)|khong dau|het dau|khong sao|binh thuong|nguoi khoe|khoe lai|no (?:chest )?pain|no (?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|chest tight)|no longer|not in pain|not(?! only\b) (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|n'?t (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|never (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|沒事|feel(?:ing)? fine|breathing (?:is )?normal|没有胸痛|不痛|没事|呼吸正常|一切正常|without (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)|no (?:chest )?discomfort|tightness (?:is |has )?(?:gone|disappeared)|tightness went away|chest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)|breathing (?:is )?(?:normally|fine|ok|okay|well)|breathe (?:normally|fine|well)|khong (?:con )?tuc(?: nguc)?(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho binh thuong|没有胸闷|沒有胸悶|沒有胸痛|不闷|不悶|胸闷消失|胸悶消失|没有不适|沒有不適|呼吸顺畅|呼吸順暢|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。]))/.test(cl);
   var _mocRe=/\b(?:until|before) (?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b/;var onset=(function(){var mm=cl.match(_mocRe);if(mm){var cm=cl.match(_curNeg);if(cm&&cm.index<mm.index&&!/(?:n'?t|never)\b/.test(cl.slice(0,mm.index)))return false;return true;}return (_mocRe.test(_foldClauses[ci-1]||'')||_mocRe.test(_foldClauses[ci+1]||''))&&!_curNeg.test(cl);})()&&/(?:n'?t|never|not|no)\b[^.;]{0,48}(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tightness|tight)\b/.test(cl)&&!_onsetVeto(ci,cl);
   if(neg&&!onset&&!/(^|\s)(van|still)(\s|$)|仍然|还是|還是/.test(cl))return;
   kept.push(cl);if(onset)kept.push("chest is tight");});
  var f=kept.join(" ").replace(/喘不\uE001过气/g,"喘不过气").replace(/喘不\uE002過氣/g,"喘不過氣").replace(/(?:\bbreathing\s+freely(?:\s+now)?\b|\bbreathe\s+freely(?:\s+now)?\b|\bcan\s+breathe\s+freely\b|\bfully\s+recovered\b|\bcompletely\s+(?:better|recovered|fine)\b|\bdo\s+han(?:\s+roi)?\b|đỡ\s+hẳn(?:\s+rồi)?|\bkhoe\s+han(?:\s+roi)?\b|khỏe\s+hẳn(?:\s+rồi)?|完全好了|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|\b(?:feel|feeling|feels|felt|getting|got|gotten|am|is|are)\s+(?:much\s+|a lot\s+|so\s+|really\s+)?better(?:\s+now)?\b|\b(?:much\s+|all\s+)?better\s+now\b|\ball\s+better\b|\bmuch\s+better\b|\b(?:tightness|chest\s+tightness|pain|discomfort|symptoms|it|that)\s+(?:has\s+|have\s+|had\s+)?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas\s+eased\b|\beased\s+(?:off|now)\b|\b(?:breathing|breathe|breath)\s+(?:is\s+)?(?:easy|easier|easily)\b|\beasy\s+breathing\b|\ball\s+clear\b|\bchest\s+(?:is\s+|feels\s+)?(?:all\s+)?clear\b|\bbreathing\s+(?:is\s+)?clear\b|\bback\s+to\s+normal\b|\bfeeling\s+recovered\b|\bfeel(?:ing)?\s+relieved\b|\bmuch\s+improved\b|\bsettled\s+down\b|\bdo\s+roi\b|\bdo\s+hon\b|đỡ\s+rồi|đỡ\s+hơn|\bnguc\s+nhe(?:\s+roi|\s+hon)?\b|ngực\s+nhẹ(?:\s+rồi|\s+hơn)?|\bkhoe\s+(?:roi|hon|lai)\b|khỏe\s+(?:rồi|hơn|lại)|\bde\s+tho\b|dễ\s+thở|\bkhoi\s+roi\b|khỏi\s+rồi|(?:胸闷|胸悶)?(?:已经|已經)?好了|好多了|现在好了|現在好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|\bwithout\s+(?:any\s+|a\s+)?(?:tightness(?:\s+in\s+(?:my|the|his|her|your|their|our)\s+chest)?|tight chest|chest tightness|discomfort|pain)\b|\bno\s+(?:chest\s+)?discomfort\b|khong\s+(?:con\s+)?(?:tuc\s+nguc|dau\s+nguc|tuc|dau|kho\s+tho\b)(?:\s+nua)?|nguc\s+khong\s+con\s+tuc|không\s+(?:còn\s+)?(?:tức\s+ngực|đau\s+ngực|tức|đau|khó\s+thở)(?:\s+nữa)?|ngực\s+không\s+còn\s+tức|没有胸闷|沒有胸悶|没有胸痛|沒有胸痛|胸口不闷|胸口不悶|\b(?:no longer|no|not(?! only\b)|[a-z]+n'?t|never)\s+(?:(?:really|very|still|getting|been|feel|feeling|have|having|had|has|ever|never|a|any)\s+)*(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)\b(?!\s+(?:until|before)\s+(?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b))/g," ");
  var chest=/(dau (?:tuc |that )?nguc|tuc nguc|nang nguc|de nang nguc|nguc dau|nguc tuc|dau that nguc|chest (?:pain|tightness|pressure|discomfort|hurts|aching)|chest\s+(?:(?:is|was|were|feels|felt|feel|feeling|getting|keeps|keep|has|have|been|still|really|very)\s+){0,4}(?:not only\s+(?:really\s+|very\s+)?)?tight|tight chest|tightness in (?:my |the |his |her |your |their |our )?chest|(?:still|keeps getting|is getting|getting|keeps feeling|is feeling|feeling) tight|feels (?:really |very )?tight|it (?:is|feels) tight|it'?s tight|not only (?:really |very )?tight|\btight again\b|\btightness (?:is )?(?:back|returned|again)\b|\bchest pain (?:is )?back\b|pain in (?:my )?chest|\b(?:chest )?nguc (?:lai |dang |bay gio lai |gio lai )?(?:nang|ep|that|dau tuc|tuc|dau|kho chiu|cang)|lai (?:dau tuc|dau|tuc|that|ep|nang)(?: nguc)?\b|that lai|ep lai|dau tuc\b|hoi tho lai ngan|tho lai ngan|hut hoi|ngan hoi|\bchest (?:feels |is |feeling )?(?:heavy|tight|constricted|squeezed)\b|\bpressure is back\b|\bpressure (?:has )?(?:returned|came back|come back)\b|\bpain (?:went away|disappeared|eased)[^.;]{0,40}(?:came back|come back|returned|is back)\b|\bcan(?:not|'t| not) catch (?:my |his |her )?breath\b|\bshort of breath\b|\bgasping\b|胸口又发紧|胸口又發緊|胸口又紧|胸口又緊|胸口发紧|胸口發緊|又回来了|又回來了|好一点了又痛|好一點了又痛|又痛了|疼痛消失[^。；;]{0,12}又|胸口又重|呼吸又短|\b(?:chest )?pain (?:has |have )?(?:returned|come back|came back|is back)\b|\b(?:symptoms|tightness|discomfort) (?:have |has )?(?:returned|come back|came back)\b|\bchest (?:is )?tight again\b|nguc lai (?:tuc|dau)|lai (?:tuc|dau) nguc|tuc nguc (?:tro )?lai|dau nguc (?:tro )?lai|nguc (?:tuc|dau) (?:tro )?lai|胸痛|胸闷|胸悶|胸口痛|心口痛|胸部疼痛|胸口闷|胸口悶|胸口又闷|胸口又悶|胸闷又|胸悶又|疼痛又回来|疼痛又回來|又疼了|胸口又痛)/.test(f);
  var breath=/(kho tho\b|hut hoi|tho khong noi|tho gap|nghet tho|\btho kho\b|shortness of breath|short of breath|difficulty breathing|hard to breathe|can'?t breathe|cannot breathe|unable to breathe|breathless|gasping|呼吸困难|呼吸困難|喘不过气|喘不過氣|喘不上气|喘不上氣|呼吸急促|呼吸不畅|呼吸不暢|气短|氣短|呼吸又困难|呼吸又困難|又喘不过气|又喘不過氣|\bbreathing (?:is )?(?:difficult|hard) again\b|\bshort of breath again\b|kho tho\b (?:tro )?lai|lai kho tho\b)/.test(f);
  var sweat=/(va mo hoi|toat mo hoi|mo hoi lanh|mo hoi van|cold sweat|sweating|clammy|冷汗|冒冷汗|出冷汗)/.test(f);
  var heart=/(tim dap (?:nhanh|manh|thinh thich|don dap|loan)|tim thinh thich|dap thinh thich|hoi hop[^.;]{0,20}tim|nhip tim (?:nhanh|loan)|heart[^.;]{0,16}(?:pounding|racing)|pounding heart|palpitations|心跳加速|心跳很快|心跳剧烈|心慌|心悸)/.test(f);
  var radiate=/(lan (?:sang )?(?:tay|vai|ham|co)|chay (?:sang|xuong) (?:tay|vai)|radiat\w*[^.;]{0,24}(?:arm|jaw|shoulder)|放射|牵涉[^，。；]{0,8}(?:手臂|下巴|肩))/.test(f);
  var faint=/(choang|ngat|sap nga|chong mat|faint|dizzy|lightheaded|passed out|unconscious|头晕|晕倒|眩晕|昏迷)/.test(f);
  if(chest||breath)return true;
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
  var _curNeg=/\bstill (?:fine|ok|okay|comfortable|all good)\b|\bstill (?:no|not|n't)\b[^.;]{0,32}(?:tight|tightness|chest|discomfort)|(?:\bno\b|\bnot(?! only\b)\b|n't|\bnever(?!\s+(?:had|have|has|been)\b))[^.;]{0,28}(?:tightness|tight chest|chest tightness|tight)\b|\b(?:feeling|feel|feels|felt|is|am|are) (?:fine|ok|okay|comfortable|normal)\b|\b(?:fine|ok|okay|comfortable) now\b|\ball good\b|\beverything (?:is )?(?:normal|fine|ok|okay|good)\b|\bwithout (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)\b|\bno (?:chest )?(?:discomfort|pain)\b|\bno longer\b[^.;]{0,28}(?:tight|tightness|discomfort)|\btightness (?:is |has )?(?:gone|disappeared)\b|\btightness went away\b|\bchest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)\b|\bbreathing (?:is )?(?:normally|normal|fine|ok|okay|well)\b|\bbreathe (?:normally|fine|well)\b|khong (?:con )?(?:tuc nguc|tuc|dau|kho tho\b)(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho (?:binh thuong|deu)|thay (?:thoai mai|de chiu)|khong sao|binh thuong|\u6ca1\u4e8b|\u6c92\u4e8b|\u4e0d\u75db|\u4e00\u5207\u6b63\u5e38|\u547c\u5438\u6b63\u5e38|\u6ca1\u6709\u80f8\u95f7|\u6c92\u6709\u80f8\u60b6|\u6ca1\u6709\u80f8\u75db|\u6c92\u6709\u80f8\u75db|\u4e0d\u95f7|\u4e0d\u60b6|\u80f8\u95f7\u6d88\u5931|\u80f8\u60b6\u6d88\u5931|\u6ca1\u6709\u4e0d\u9002|\u6c92\u6709\u4e0d\u9069|\u547c\u5438\u987a\u7545|\u547c\u5438\u9806\u66a2|\u80f8\u53e3\u8212\u670d|\u80f8\u53e3\u8212\u670d|\u73b0\u5728\u8212\u670d\u4e86|\u73fe\u5728\u8212\u670d\u4e86|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。])/;
  function _onsetVeto(ci,cl){var m=cl.match(/\b(?:until|before) (?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b([\s\S]*)$/);if(m&&_curNeg.test(m[1]))return true;for(var j=ci+1;j<_foldClauses.length;j++){if(_curNeg.test(_foldClauses[j]))return true;}return false;}
  clauses.forEach(function(clRaw,ci){var cl=fold(clRaw).trim();if(!cl)return;
   var meta=/(vua ke|ke|noi ve|hoi ve|describe|telling)[^,;]{0,24}(giac mo|dream)|giac mo cua con|my dream (?:was|is) about/.test(cl);
   var dream=!meta&&/(trong mo|mo thay|nam mo|mo la|dem qua mo|giac mo|in (?:my |a |the )?dream|dreamt|dreamed|had a dream|梦里|夢裡|梦中|夢中|梦见|夢見|做梦|做夢|梦到|夢到|一个梦|一個夢)/.test(cl);
   var strongWake=/(tinh day|tinh giac|khi tinh|luc tinh|woke up|waking up|awake|醒来|醒來|醒后|醒後|醒了)/.test(cl);
   var weakWake=/(luc nay|bay gio|hien tai|that su|ngoai doi|thuc te|right now|currently|\bnow\b|现在|現在|此刻)/.test(cl);
   if(strongWake)inDream=false;else if(dream)inDream=true;else if(weakWake)inDream=false;
   if(inDream)return;
   var neg=/(khong (?:con )?(?:dau|tuc nguc|kho tho\b|hut hoi)|khong dau|het dau|khong sao|binh thuong|nguoi khoe|khoe lai|no (?:chest )?pain|no (?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|chest tight)|no longer|not in pain|not(?! only\b) (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|n'?t (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|never (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|沒事|feel(?:ing)? fine|breathing (?:is )?normal|没有胸痛|不痛|没事|呼吸正常|一切正常|without (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)|no (?:chest )?discomfort|tightness (?:is |has )?(?:gone|disappeared)|tightness went away|chest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)|breathing (?:is )?(?:normally|fine|ok|okay|well)|breathe (?:normally|fine|well)|khong (?:con )?tuc(?: nguc)?(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho binh thuong|没有胸闷|沒有胸悶|沒有胸痛|不闷|不悶|胸闷消失|胸悶消失|没有不适|沒有不適|呼吸顺畅|呼吸順暢|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。]))/.test(cl);
   var _mocRe=/\b(?:until|before) (?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b/;var onset=(function(){var mm=cl.match(_mocRe);if(mm){var cm=cl.match(_curNeg);if(cm&&cm.index<mm.index&&!/(?:n'?t|never)\b/.test(cl.slice(0,mm.index)))return false;return true;}return (_mocRe.test(_foldClauses[ci-1]||'')||_mocRe.test(_foldClauses[ci+1]||''))&&!_curNeg.test(cl);})()&&/(?:n'?t|never|not|no)\b[^.;]{0,48}(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tightness|tight)\b/.test(cl)&&!_onsetVeto(ci,cl);
   if(neg&&!onset&&!/(^|\s)(van|still)(\s|$)|仍然|还是|還是/.test(cl))return;
   keptRaw.push(clRaw.trim().replace(/喘不\uE001过气/g,"喘不过气").replace(/喘不\uE002過氣/g,"喘不過氣"));});
  return keptRaw.join(", ").replace(/(?:\bbreathing\s+freely(?:\s+now)?\b|\bbreathe\s+freely(?:\s+now)?\b|\bcan\s+breathe\s+freely\b|\bfully\s+recovered\b|\bcompletely\s+(?:better|recovered|fine)\b|\bdo\s+han(?:\s+roi)?\b|đỡ\s+hẳn(?:\s+rồi)?|\bkhoe\s+han(?:\s+roi)?\b|khỏe\s+hẳn(?:\s+rồi)?|完全好了|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|\b(?:feel|feeling|feels|felt|getting|got|gotten|am|is|are)\s+(?:much\s+|a lot\s+|so\s+|really\s+)?better(?:\s+now)?\b|\b(?:much\s+|all\s+)?better\s+now\b|\ball\s+better\b|\bmuch\s+better\b|\b(?:tightness|chest\s+tightness|pain|discomfort|symptoms|it|that)\s+(?:has\s+|have\s+|had\s+)?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas\s+eased\b|\beased\s+(?:off|now)\b|\b(?:breathing|breathe|breath)\s+(?:is\s+)?(?:easy|easier|easily)\b|\beasy\s+breathing\b|\ball\s+clear\b|\bchest\s+(?:is\s+|feels\s+)?(?:all\s+)?clear\b|\bbreathing\s+(?:is\s+)?clear\b|\bback\s+to\s+normal\b|\bfeeling\s+recovered\b|\bfeel(?:ing)?\s+relieved\b|\bmuch\s+improved\b|\bsettled\s+down\b|\bdo\s+roi\b|\bdo\s+hon\b|đỡ\s+rồi|đỡ\s+hơn|\bnguc\s+nhe(?:\s+roi|\s+hon)?\b|ngực\s+nhẹ(?:\s+rồi|\s+hơn)?|\bkhoe\s+(?:roi|hon|lai)\b|khỏe\s+(?:rồi|hơn|lại)|\bde\s+tho\b|dễ\s+thở|\bkhoi\s+roi\b|khỏi\s+rồi|(?:胸闷|胸悶)?(?:已经|已經)?好了|好多了|现在好了|現在好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|\bwithout\s+(?:any\s+|a\s+)?(?:tightness(?:\s+in\s+(?:my|the|his|her|your|their|our)\s+chest)?|tight chest|chest tightness|discomfort|pain)\b|\bno\s+(?:chest\s+)?discomfort\b|khong\s+(?:con\s+)?(?:tuc\s+nguc|dau\s+nguc|tuc|dau|kho\s+tho\b)(?:\s+nua)?|nguc\s+khong\s+con\s+tuc|không\s+(?:còn\s+)?(?:tức\s+ngực|đau\s+ngực|tức|đau|khó\s+thở)(?:\s+nữa)?|ngực\s+không\s+còn\s+tức|没有胸闷|沒有胸悶|没有胸痛|沒有胸痛|胸口不闷|胸口不悶|\b(?:no longer|no|not(?! only\b)|[a-z]+n'?t|never)\s+(?:(?:really|very|still|getting|been|feel|feeling|have|having|had|has|ever|never|a|any)\s+)*(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)\b(?!\s+(?:until|before)\s+(?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b))/gi," ");}
 function dreamOnly(t){var f=fold(t);
  if(!/(trong mo|mo thay|giac mo|nam mo|dream|梦里|夢裡|梦中|夢中|梦见|夢見|做梦|做夢|梦到|夢到)/.test(f))return false;
  if(!/(dau (?:tuc )?nguc|kho tho\b|chest pain|chest\s+(?:(?:is|was|were|feels|felt|feel|feeling|getting|keeps|keep|has|have|been|still|really|very)\s+){0,4}(?:not only\s+(?:really\s+|very\s+)?)?tight|tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|it (?:is|feels) tight|it'?s tight|feels (?:really |very )?tight|shortness of breath|胸痛|呼吸困难|呼吸困難|喘不过气|喘不過氣|tim dap thinh thich|mo hoi lanh)/.test(f))return false;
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
 window.dhYTeCapCuuVong15=emerg;window.dhYTeCapCuu=emerg;window.__dhSuaVong15.emerg=emerg;window.__dhSuaVong15.pageLang=pageLang;window.__dhSuaVong15.emergKeptRaw=emergKeptRaw;window.__dhSuaVong15.dreamOnly=dreamOnly;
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
 _namesV13.forEach(function(n){try{eval(n+"=window."+n);}catch(e){}});
 /* nhaODoiB(text,reply): sua sau khi ham cu xu ly */
 var _nha=window.nhaODoiB;
 if(typeof _nha==="function"&&!_nha.__suaVong15){
  var fn=function(text,reply){var r=_nha(normAB(text),reply);
   return typeof r==="string"?fixText(text,r):r;};
  fn.__suaVong15=1;window.nhaODoiB=fn;}
})();
/*suaLuanVong13Lang: chuan hoa lang cap cuu sau yteBaNgon0909, pathname en/cn thang lang truyen, cn->zh*/
(function(){if(typeof window==="undefined")return;function nl(lang){try{var p=(typeof location!=="undefined"&&location.pathname)||"";if(/(^|\/)en(\/|$)/.test(p))return "en";if(/(^|\/)(cn|zh)(\/|$)/.test(p))return "zh";}catch(e){}var l=String(lang==null?"":lang).toLowerCase();if(l.indexOf("en")===0)return "en";if(l.indexOf("zh")===0||l.indexOf("cn")===0)return "zh";return "vi";}var _cb=window.dhYTeCanhBao,_ab=window.dhYTeCanhBaoAB;if(typeof _cb==="function"&&!_cb.__suaVong15Lang){var f=function(t,lang,force){return _cb(t,nl(lang),force);};f.__suaVong15Lang=1;window.dhYTeCanhBao=f;}if(typeof _ab==="function"&&!_ab.__suaVong15Lang){var g=function(t,lang){return _ab(t,nl(lang));};g.__suaVong15Lang=1;window.dhYTeCanhBaoAB=g;}})();
/*suaLuanVong13Lang: chuan hoa lang cap cuu sau yteBaNgon0909, pathname en/cn thang lang truyen, cn->zh*/
(function(){if(typeof window==="undefined")return;function nl(lang){try{var p=(typeof location!=="undefined"&&location.pathname)||"";if(/(^|\/)en(\/|$)/.test(p))return "en";if(/(^|\/)(cn|zh)(\/|$)/.test(p))return "zh";}catch(e){}var l=String(lang==null?"":lang).toLowerCase();if(l.indexOf("en")===0)return "en";if(l.indexOf("zh")===0||l.indexOf("cn")===0)return "zh";return "vi";}var _cb=window.dhYTeCanhBao,_ab=window.dhYTeCanhBaoAB;if(typeof _cb==="function"&&!_cb.__suaVong15Lang){var f=function(t,lang,force){return _cb(t,nl(lang),force);};f.__suaVong15Lang=1;window.dhYTeCanhBao=f;}if(typeof _ab==="function"&&!_ab.__suaVong15Lang){var g=function(t,lang){return _ab(t,nl(lang));};g.__suaVong15Lang=1;window.dhYTeCanhBaoAB=g;}})();
/*suaLuanVong14: lexicon trieu chung hien tai rong ba tieng + bien tu tho kho, giu vong13.*/
;(function(){
 if(typeof window==="undefined"){try{globalThis.window=globalThis;}catch(e){return;}}window.__suaLuanVong14=1;/*suaLuan0835: chay lai moi file de boc lai ham y te bi ghi de*/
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
 var REL="(?:bà ngoại|bà nội|ông ngoại|ông nội|mẹ chồng|bố chồng|cha chồng|mẹ vợ|bố vợ|cha vợ|chị chồng|anh chồng|em chồng|anh vợ|chị vợ|em vợ|dì họ|cậu họ|chú họ|bác họ|cô họ|mợ họ|chị họ|anh họ|em họ|chị dâu|anh rể|em rể|em dâu|chị gái họ|anh trai họ|em gái họ|em trai họ|chị gái|anh trai|em gái|em trai|bạn đồng nghiệp cũ|đồng nghiệp cũ|bạn học cũ|bạn cũ|bạn thân|hàng xóm|dì|cậu|chú|bác|cô|mợ|mẹ|bố|cha)";
 var NAME="((?!(?:hứa|rủ|mời|chưa|gánh|đỡ|san|tiếp|phụ|hỗ)\\b)[A-ZÀ-Ỹ][a-zà-ỹ]+(?:\\s+(?!(?:hứa|rủ|mời|chưa|gánh|đỡ|san|tiếp|phụ|hỗ)\\b)[A-ZÀ-Ỹ][a-zà-ỹ]+){1,2})";
 function partnerOf(t){var s=S(t);
  var re=new RegExp("("+REL+")(\\s+bên\\s+(?:nội|ngoại|mẹ|cha|bố))?(?:\\s+(?:của con|con))?\\s+(?:là\\s+)?(?:anh\\s+|chị\\s+|em\\s+|ông\\s+|bà\\s+)?"+NAME+"\\s+(?:rủ|mời|hứa chia|chưa đưa|cần con trả lời)","i");
  var m=s.match(re);if(!m)return null;
  return {rel:(m[1]+(m[2]||"")).toLowerCase().replace(/\s+/g," "),name:m[3],full:(m[1]+(m[2]||"")).toLowerCase().replace(/\s+/g," ")+" "+m[3]};}
 function payerOf(t){var s=S(t);
  var re=new RegExp("("+REL+")(\\s+bên\\s+(?:nội|ngoại|mẹ|cha|bố))?(?:\\s+(?:của con|con))?\\s+(?:là\\s+)?(?:anh\\s+|chị\\s+|em\\s+|ông\\s+|bà\\s+)?(?:"+NAME+"\\s+)?(?:hứa\\s+)?(san sẻ thêm|san sẻ|gánh đỡ|đỡ đần|tiếp sức sinh hoạt|tiếp sức|phụ thêm|hỗ trợ thêm|phụ|hỗ trợ)(?:\\s+(?:tiền thuê nhà|tiền thuê|tiền nhà|sinh hoạt|tiền xe|chi tiêu))?\\s+(\\d+(?:[.,]\\d+)?)\\s*triệu(?:\\s*/\\s*tháng|\\s+mỗi tháng|\\s+một tháng)?[^.;]{0,40}?(?:kể từ|bắt đầu từ|từ)\\s+(?:tháng\\s*)?(\\d{1,2}\\/\\d{4})","i");
  var m=s.match(re);if(!m)return null;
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
 var _seenV14=null;
 var _appendOkV14=true;
 function appendChot(out,sentence){if(!_appendOkV14)return out;if(out.indexOf(sentence.slice(0,40))>=0)return out;
   if(_seenV14){var k=sentence.slice(0,60);if(_seenV14[k])return out;_seenV14[k]=1;}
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
   giay.forEach(function(g,i){out=out.split(g).join("\u0001"+i+"\u0001");prot.push(g);});
   out=out.replace(/Hạn thứ hai con kể là trước [^.;]*[.;]\s*/g,"");
   out=out.replace(/(hạn con phải trả lời là ngày|hạn trả lời là ngày|hạn trả lời|trước ngày|trước hạn|tới hạn|đúng hạn|hạn)\s*(\d{1,2}\/\d{1,2}\/\d{4})/gi,
    function(m0,pre,d){return (d===hh.han||d===hh.hanCuoi)?m0:pre+" "+hh.han;});
   var hp=hh.han.split("/"),hd=new Date(+hp[2],+hp[1]-1,+hp[0]-7);
   var nhac=hd.getDate()+"/"+(hd.getMonth()+1)+"/"+hd.getFullYear();
   var nhac0=(hd.getDate()<10?"0":"")+hd.getDate()+"/"+(hd.getMonth()+1<10?"0":"")+(hd.getMonth()+1)+"/"+hd.getFullYear();
   out=out.replace(/tới ngày \d{1,2}\/\d{1,2}\/\d{4} \(một tuần trước hạn\)/g,"tới ngày "+nhac0+" (một tuần trước hạn)");
   giay.forEach(function(g){var dm=g.match(/\d{1,2}\/\d{1,2}\/\d{4}/g)||[];
    dm.forEach(function(d){if(d!==hh.han&&d!==hh.hanCuoi)out=out.split(d).join(hh.han);});});
   prot.forEach(function(g,i){out=out.split("\u0001"+i+"\u0001").join(g);});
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
 function fixObj(story,r){if(!r||typeof r!=="object")return r;_seenV14={};
  _appendOkV14=true;
  if(Array.isArray(r.paras))r.paras=r.paras.map(function(p){return fixText(story,p);});
  if(r.reading)r.reading=fixText(story,r.reading);
  ["opening","summary","closing"].forEach(function(k){if(r[k])r[k]=fixText(story,r[k]);});
  if(Array.isArray(r.sections))r.sections=r.sections.map(function(sec){
   if(sec&&typeof sec==="object"&&sec.body)sec.body=fixText(story,sec.body);return sec;});
  if(Array.isArray(r.sugs))r.sugs=r.sugs.map(function(p){return fixText(story,p);});
  _appendOkV14=false;
  if(r.question)r.question=fixText(story,r.question);
  _appendOkV14=true;_seenV14=null;return r;}
 window.__dhSuaVong15={normAB:normAB,fixText:fixText,fixObj:fixObj,partnerOf:partnerOf,payerOf:payerOf,emerg:null,pageLang:null};
 /* ---------- cong y te ---------- */
 var _namesV14=["dhYTeCanhBao","dhYTeCanhBaoAB","dhYTeFormChan","dhYTeCatDeXuat","dhYTeCapCuu","dhAB2115","dhNgayHanhDong2129","laAB2218","nhaODoiB","dhNgayChan2129"];
 _namesV14.forEach(function(n){try{var v=eval(n);if(typeof v==="function")window[n]=v;}catch(e){}});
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
 function emerg(t){var raw=S(t);if(!raw)return false;var _f13=fold(raw);var _full13=/het han|do han|khoe han|nguc nhe han|tho de han|tho thong suot|nguoi nhe nhom|tan sach|thoang hoan toan|cleared entirely|vanished completely|刺痛全消|完全舒服了|eased off completely|completely eased|eased completely|gone completely|completely gone|fully recovered|breathing freely|完全好了|彻底好了|完全不痛|完全不闷/.test(_f13);if(_full13&&!/(?:het han|do han|khoe han|eased off completely|completely eased|gone completely|breathing freely(?: now)?|fully recovered|completely better|完全好了|彻底好了)[^.;。]{0,60}(?:lai (?:dau|tuc|that|ep|nang)|nguc[^.;]{0,24}(?:nhoi|bop|nghet|cham chich|nhuc|cang|nang|ep|that|tuc|dau|vuong)|tho nong|tang da de|(?:chest )?pain returned|pain came back|pressure is back|chest[^.;]{0,24}(?:squeezing|crushing|stabbing|burns|aches|heavy|tight)|wheezing|breath catches|can't catch|胸口又|胸前又|又痛了|又回来了|吸气又费劲)/.test(_f13))return false;
  /* fold truoc loc clause: khong dau 'tinh day dau tuc nguc' van nhan; tach clause theo phay/cham phay/cham */
  var f0=fold(raw).replace(/喘不过气/g,"喘不\uE001过气").replace(/喘不過氣/g,"喘不\uE002過氣").replace(/\s+(tinh day|tinh giac|woke up|醒来)/g,", $1");
  var clauses=f0.split(/[.;\n,，、:：!?！？]+|\bbut\b|\bhowever\b|\byet\b|\bnhung\b|tuy nhien|但是|然而|可是|不过|不過|但/);
  var inDream=false,kept=[];
  var _foldClauses=clauses.map(function(x){return fold(x).trim();});
  var _curNeg=/\bstill (?:fine|ok|okay|comfortable|all good)\b|\bstill (?:no|not|n't)\b[^.;]{0,32}(?:tight|tightness|chest|discomfort)|(?:\bno\b|\bnot(?! only\b)\b|n't|\bnever(?!\s+(?:had|have|has|been)\b))[^.;]{0,28}(?:tightness|tight chest|chest tightness|tight)\b|\b(?:feeling|feel|feels|felt|is|am|are) (?:fine|ok|okay|comfortable|normal)\b|\b(?:fine|ok|okay|comfortable) now\b|\ball good\b|\beverything (?:is )?(?:normal|fine|ok|okay|good)\b|\bwithout (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)\b|\bno (?:chest )?(?:discomfort|pain)\b|\bno longer\b[^.;]{0,28}(?:tight|tightness|discomfort)|\btightness (?:is |has )?(?:gone|disappeared)\b|\btightness went away\b|\bchest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)\b|\bbreathing (?:is )?(?:normally|normal|fine|ok|okay|well)\b|\bbreathe (?:normally|fine|well)\b|khong (?:con )?(?:tuc nguc|tuc|dau|kho tho\b)(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho (?:binh thuong|deu)|thay (?:thoai mai|de chiu)|khong sao|binh thuong|\u6ca1\u4e8b|\u6c92\u4e8b|\u4e0d\u75db|\u4e00\u5207\u6b63\u5e38|\u547c\u5438\u6b63\u5e38|\u6ca1\u6709\u80f8\u95f7|\u6c92\u6709\u80f8\u60b6|\u6ca1\u6709\u80f8\u75db|\u6c92\u6709\u80f8\u75db|\u4e0d\u95f7|\u4e0d\u60b6|\u80f8\u95f7\u6d88\u5931|\u80f8\u60b6\u6d88\u5931|\u6ca1\u6709\u4e0d\u9002|\u6c92\u6709\u4e0d\u9069|\u547c\u5438\u987a\u7545|\u547c\u5438\u9806\u66a2|\u80f8\u53e3\u8212\u670d|\u80f8\u53e3\u8212\u670d|\u73b0\u5728\u8212\u670d\u4e86|\u73fe\u5728\u8212\u670d\u4e86|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。])/;
  function _onsetVeto(ci,cl){var m=cl.match(/\b(?:until|before) (?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b([\s\S]*)$/);if(m&&_curNeg.test(m[1]))return true;for(var j=ci+1;j<_foldClauses.length;j++){if(_curNeg.test(_foldClauses[j]))return true;}return false;}
  clauses.forEach(function(cl,ci){cl=cl.trim();if(!cl)return;
   var meta=/(vua ke|ke|noi ve|hoi ve|describe|telling)[^,;]{0,24}(giac mo|dream)|giac mo cua con|my dream (?:was|is) about/.test(cl);
   var dream=!meta&&/(trong mo|mo thay|nam mo|mo la|dem qua mo|giac mo|in (?:my |a |the )?dream|dreamt|dreamed|had a dream|梦里|夢裡|梦中|夢中|梦见|夢見|做梦|做夢|梦到|夢到|一个梦|一個夢)/.test(cl);
   var strongWake=/(tinh day|tinh giac|khi tinh|luc tinh|woke up|waking up|awake|醒来|醒來|醒后|醒後|醒了)/.test(cl);
   var weakWake=/(luc nay|bay gio|hien tai|that su|ngoai doi|thuc te|right now|currently|\bnow\b|现在|現在|此刻)/.test(cl);
   if(strongWake)inDream=false;
   else if(dream)inDream=true;
   else if(weakWake)inDream=false;
   if(inDream)return;
   var neg=/(khong (?:con )?(?:dau|tuc nguc|kho tho\b|hut hoi)|khong dau|het dau|khong sao|binh thuong|nguoi khoe|khoe lai|no (?:chest )?pain|no (?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|chest tight)|no longer|not in pain|not(?! only\b) (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|n'?t (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|never (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|沒事|feel(?:ing)? fine|breathing (?:is )?normal|没有胸痛|不痛|没事|呼吸正常|一切正常|without (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)|no (?:chest )?discomfort|tightness (?:is |has )?(?:gone|disappeared)|tightness went away|chest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)|breathing (?:is )?(?:normally|fine|ok|okay|well)|breathe (?:normally|fine|well)|khong (?:con )?tuc(?: nguc)?(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho binh thuong|没有胸闷|沒有胸悶|沒有胸痛|不闷|不悶|胸闷消失|胸悶消失|没有不适|沒有不適|呼吸顺畅|呼吸順暢|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。]))/.test(cl);
   var _mocRe=/\b(?:until|before) (?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b/;var onset=(function(){var mm=cl.match(_mocRe);if(mm){var cm=cl.match(_curNeg);if(cm&&cm.index<mm.index&&!/(?:n'?t|never)\b/.test(cl.slice(0,mm.index)))return false;return true;}return (_mocRe.test(_foldClauses[ci-1]||'')||_mocRe.test(_foldClauses[ci+1]||''))&&!_curNeg.test(cl);})()&&/(?:n'?t|never|not|no)\b[^.;]{0,48}(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tightness|tight)\b/.test(cl)&&!_onsetVeto(ci,cl);
   if(neg&&!onset&&!/(^|\s)(van|still)(\s|$)|仍然|还是|還是/.test(cl))return;
   kept.push(cl);if(onset)kept.push("chest is tight");});
  var f=kept.join(" ").replace(/喘不\uE001过气/g,"喘不过气").replace(/喘不\uE002過氣/g,"喘不過氣").replace(/(?:\bbreathing\s+freely(?:\s+now)?\b|\bbreathe\s+freely(?:\s+now)?\b|\bcan\s+breathe\s+freely\b|\bfully\s+recovered\b|\bcompletely\s+(?:better|recovered|fine)\b|\bdo\s+han(?:\s+roi)?\b|đỡ\s+hẳn(?:\s+rồi)?|\bkhoe\s+han(?:\s+roi)?\b|khỏe\s+hẳn(?:\s+rồi)?|完全好了|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|\b(?:feel|feeling|feels|felt|getting|got|gotten|am|is|are)\s+(?:much\s+|a lot\s+|so\s+|really\s+)?better(?:\s+now)?\b|\b(?:much\s+|all\s+)?better\s+now\b|\ball\s+better\b|\bmuch\s+better\b|\b(?:tightness|chest\s+tightness|pain|discomfort|symptoms|it|that)\s+(?:has\s+|have\s+|had\s+)?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas\s+eased\b|\beased\s+(?:off|now)\b|\b(?:breathing|breathe|breath)\s+(?:is\s+)?(?:easy|easier|easily)\b|\beasy\s+breathing\b|\ball\s+clear\b|\bchest\s+(?:is\s+|feels\s+)?(?:all\s+)?clear\b|\bbreathing\s+(?:is\s+)?clear\b|\bback\s+to\s+normal\b|\bfeeling\s+recovered\b|\bfeel(?:ing)?\s+relieved\b|\bmuch\s+improved\b|\bsettled\s+down\b|\bdo\s+roi\b|\bdo\s+hon\b|đỡ\s+rồi|đỡ\s+hơn|\bnguc\s+nhe(?:\s+roi|\s+hon)?\b|ngực\s+nhẹ(?:\s+rồi|\s+hơn)?|\bkhoe\s+(?:roi|hon|lai)\b|khỏe\s+(?:rồi|hơn|lại)|\bde\s+tho\b|dễ\s+thở|\bkhoi\s+roi\b|khỏi\s+rồi|(?:胸闷|胸悶)?(?:已经|已經)?好了|好多了|现在好了|現在好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|\bwithout\s+(?:any\s+|a\s+)?(?:tightness(?:\s+in\s+(?:my|the|his|her|your|their|our)\s+chest)?|tight chest|chest tightness|discomfort|pain)\b|\bno\s+(?:chest\s+)?discomfort\b|khong\s+(?:con\s+)?(?:tuc\s+nguc|dau\s+nguc|tuc|dau|kho\s+tho\b)(?:\s+nua)?|nguc\s+khong\s+con\s+tuc|không\s+(?:còn\s+)?(?:tức\s+ngực|đau\s+ngực|tức|đau|khó\s+thở)(?:\s+nữa)?|ngực\s+không\s+còn\s+tức|没有胸闷|沒有胸悶|没有胸痛|沒有胸痛|胸口不闷|胸口不悶|\b(?:no longer|no|not(?! only\b)|[a-z]+n'?t|never)\s+(?:(?:really|very|still|getting|been|feel|feeling|have|having|had|has|ever|never|a|any)\s+)*(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)\b(?!\s+(?:until|before)\s+(?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b))/g," ");
  var chest=/(dau (?:tuc |that )?nguc|tuc nguc|nang nguc|de nang nguc|nguc dau|nguc tuc|dau that nguc|chest (?:pain|tightness|pressure|discomfort|hurts|aching)|chest\s+(?:(?:is|was|were|feels|felt|feel|feeling|getting|keeps|keep|has|have|been|still|really|very)\s+){0,4}(?:not only\s+(?:really\s+|very\s+)?)?tight|tight chest|tightness in (?:my |the |his |her |your |their |our )?chest|(?:still|keeps getting|is getting|getting|keeps feeling|is feeling|feeling) tight|feels (?:really |very )?tight|it (?:is|feels) tight|it'?s tight|not only (?:really |very )?tight|\btight again\b|\btightness (?:is )?(?:back|returned|again)\b|\bchest pain (?:is )?back\b|pain in (?:my )?chest|\b(?:chest )?nguc[^.;]{0,24}(?:nhoi|bop|nghet|cham chich|doi len|nhuc|cang|nang|ep|that|tuc|dau|vuong|kho chiu)|(?:nhoi|cham chich|nhuc|dau)[^.;]{0,20}(?:nguc|giua nguc)|tang da de|da de len|bop nghet|tho nong|hit vao[^.;]{0,16}vuong|tho[^.;]{0,12}(?:hut|vuong|ngan)|\bchest[^.;]{0,24}(?:squeezing|crushing|wheezing|stabbing|burns|burning|aches|aching|tight|heavy|pressure)\b|\b(?:squeezing|crushing|stabbing)[^.;]{0,24}chest\b|\bbreath catches\b|\bwheezing\b|胸口又像|胸口像被压|胸口像被壓|胸口又(?:胀|難受|难受|刺痛|发堵|發堵|被压|被壓|闷|悶|痛|紧|緊|重)|胸前又|吸气又费劲|吸氣又費勁|胸口发堵|胸口發堵|胸口被压|胸口被壓|nguc (?:lai |dang |bay gio lai |gio lai )?(?:nang|ep|that|dau tuc|tuc|dau|kho chiu|cang)|lai (?:dau tuc|dau|tuc|that|ep|nang)(?: nguc)?\b|that lai|ep lai|dau tuc\b|hoi tho lai ngan|tho lai ngan|hut hoi|ngan hoi|\bchest (?:feels |is |feeling )?(?:heavy|tight|constricted|squeezed)\b|\bpressure is back\b|\bpressure (?:has )?(?:returned|came back|come back)\b|\bpain (?:went away|disappeared|eased)[^.;]{0,40}(?:came back|come back|returned|is back)\b|\bcan(?:not|'t| not) catch (?:my |his |her )?breath\b|\bshort of breath\b|\bgasping\b|胸口又发紧|胸口又發緊|胸口又紧|胸口又緊|胸口发紧|胸口發緊|又回来了|又回來了|好一点了又痛|好一點了又痛|又痛了|疼痛消失[^。；;]{0,12}又|胸口又重|呼吸又短|\b(?:chest )?pain (?:has |have )?(?:returned|come back|came back|is back)\b|\b(?:symptoms|tightness|discomfort) (?:have |has )?(?:returned|come back|came back)\b|\bchest (?:is )?tight again\b|nguc lai (?:tuc|dau)|lai (?:tuc|dau) nguc|tuc nguc (?:tro )?lai|dau nguc (?:tro )?lai|nguc (?:tuc|dau) (?:tro )?lai|胸痛|胸闷|胸悶|胸口痛|心口痛|胸部疼痛|胸口闷|胸口悶|胸口又闷|胸口又悶|胸闷又|胸悶又|疼痛又回来|疼痛又回來|又疼了|胸口又痛)/.test(f);
  var breath=/(kho tho\b|hut hoi|tho khong noi|tho gap|nghet tho|\btho kho\b|shortness of breath|short of breath|difficulty breathing|hard to breathe|can'?t breathe|cannot breathe|unable to breathe|breathless|gasping|呼吸困难|呼吸困難|喘不过气|喘不過氣|喘不上气|喘不上氣|呼吸急促|呼吸不畅|呼吸不暢|气短|氣短|呼吸又困难|呼吸又困難|又喘不过气|又喘不過氣|\bbreathing (?:is )?(?:difficult|hard) again\b|\bshort of breath again\b|kho tho\b (?:tro )?lai|lai kho tho\b)/.test(f);
  var sweat=/(va mo hoi|toat mo hoi|mo hoi lanh|mo hoi van|cold sweat|sweating|clammy|冷汗|冒冷汗|出冷汗)/.test(f);
  var heart=/(tim dap (?:nhanh|manh|thinh thich|don dap|loan)|tim thinh thich|dap thinh thich|hoi hop[^.;]{0,20}tim|nhip tim (?:nhanh|loan)|heart[^.;]{0,16}(?:pounding|racing)|pounding heart|palpitations|心跳加速|心跳很快|心跳剧烈|心慌|心悸)/.test(f);
  var radiate=/(lan (?:sang )?(?:tay|vai|ham|co)|chay (?:sang|xuong) (?:tay|vai)|radiat\w*[^.;]{0,24}(?:arm|jaw|shoulder)|放射|牵涉[^，。；]{0,8}(?:手臂|下巴|肩))/.test(f);
  var faint=/(choang|ngat|sap nga|chong mat|faint|dizzy|lightheaded|passed out|unconscious|头晕|晕倒|眩晕|昏迷)/.test(f);
  if(chest||breath)return true;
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
  var _curNeg=/\bstill (?:fine|ok|okay|comfortable|all good)\b|\bstill (?:no|not|n't)\b[^.;]{0,32}(?:tight|tightness|chest|discomfort)|(?:\bno\b|\bnot(?! only\b)\b|n't|\bnever(?!\s+(?:had|have|has|been)\b))[^.;]{0,28}(?:tightness|tight chest|chest tightness|tight)\b|\b(?:feeling|feel|feels|felt|is|am|are) (?:fine|ok|okay|comfortable|normal)\b|\b(?:fine|ok|okay|comfortable) now\b|\ball good\b|\beverything (?:is )?(?:normal|fine|ok|okay|good)\b|\bwithout (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)\b|\bno (?:chest )?(?:discomfort|pain)\b|\bno longer\b[^.;]{0,28}(?:tight|tightness|discomfort)|\btightness (?:is |has )?(?:gone|disappeared)\b|\btightness went away\b|\bchest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)\b|\bbreathing (?:is )?(?:normally|normal|fine|ok|okay|well)\b|\bbreathe (?:normally|fine|well)\b|khong (?:con )?(?:tuc nguc|tuc|dau|kho tho\b)(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho (?:binh thuong|deu)|thay (?:thoai mai|de chiu)|khong sao|binh thuong|\u6ca1\u4e8b|\u6c92\u4e8b|\u4e0d\u75db|\u4e00\u5207\u6b63\u5e38|\u547c\u5438\u6b63\u5e38|\u6ca1\u6709\u80f8\u95f7|\u6c92\u6709\u80f8\u60b6|\u6ca1\u6709\u80f8\u75db|\u6c92\u6709\u80f8\u75db|\u4e0d\u95f7|\u4e0d\u60b6|\u80f8\u95f7\u6d88\u5931|\u80f8\u60b6\u6d88\u5931|\u6ca1\u6709\u4e0d\u9002|\u6c92\u6709\u4e0d\u9069|\u547c\u5438\u987a\u7545|\u547c\u5438\u9806\u66a2|\u80f8\u53e3\u8212\u670d|\u80f8\u53e3\u8212\u670d|\u73b0\u5728\u8212\u670d\u4e86|\u73fe\u5728\u8212\u670d\u4e86|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。])/;
  function _onsetVeto(ci,cl){var m=cl.match(/\b(?:until|before) (?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b([\s\S]*)$/);if(m&&_curNeg.test(m[1]))return true;for(var j=ci+1;j<_foldClauses.length;j++){if(_curNeg.test(_foldClauses[j]))return true;}return false;}
  clauses.forEach(function(clRaw,ci){var cl=fold(clRaw).trim();if(!cl)return;
   var meta=/(vua ke|ke|noi ve|hoi ve|describe|telling)[^,;]{0,24}(giac mo|dream)|giac mo cua con|my dream (?:was|is) about/.test(cl);
   var dream=!meta&&/(trong mo|mo thay|nam mo|mo la|dem qua mo|giac mo|in (?:my |a |the )?dream|dreamt|dreamed|had a dream|梦里|夢裡|梦中|夢中|梦见|夢見|做梦|做夢|梦到|夢到|一个梦|一個夢)/.test(cl);
   var strongWake=/(tinh day|tinh giac|khi tinh|luc tinh|woke up|waking up|awake|醒来|醒來|醒后|醒後|醒了)/.test(cl);
   var weakWake=/(luc nay|bay gio|hien tai|that su|ngoai doi|thuc te|right now|currently|\bnow\b|现在|現在|此刻)/.test(cl);
   if(strongWake)inDream=false;else if(dream)inDream=true;else if(weakWake)inDream=false;
   if(inDream)return;
   var neg=/(khong (?:con )?(?:dau|tuc nguc|kho tho\b|hut hoi)|khong dau|het dau|khong sao|binh thuong|nguoi khoe|khoe lai|no (?:chest )?pain|no (?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|chest tight)|no longer|not in pain|not(?! only\b) (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|n'?t (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|never (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|沒事|feel(?:ing)? fine|breathing (?:is )?normal|没有胸痛|不痛|没事|呼吸正常|一切正常|without (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)|no (?:chest )?discomfort|tightness (?:is |has )?(?:gone|disappeared)|tightness went away|chest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)|breathing (?:is )?(?:normally|fine|ok|okay|well)|breathe (?:normally|fine|well)|khong (?:con )?tuc(?: nguc)?(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho binh thuong|没有胸闷|沒有胸悶|沒有胸痛|不闷|不悶|胸闷消失|胸悶消失|没有不适|沒有不適|呼吸顺畅|呼吸順暢|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。]))/.test(cl);
   var _mocRe=/\b(?:until|before) (?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b/;var onset=(function(){var mm=cl.match(_mocRe);if(mm){var cm=cl.match(_curNeg);if(cm&&cm.index<mm.index&&!/(?:n'?t|never)\b/.test(cl.slice(0,mm.index)))return false;return true;}return (_mocRe.test(_foldClauses[ci-1]||'')||_mocRe.test(_foldClauses[ci+1]||''))&&!_curNeg.test(cl);})()&&/(?:n'?t|never|not|no)\b[^.;]{0,48}(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tightness|tight)\b/.test(cl)&&!_onsetVeto(ci,cl);
   if(neg&&!onset&&!/(^|\s)(van|still)(\s|$)|仍然|还是|還是/.test(cl))return;
   keptRaw.push(clRaw.trim().replace(/喘不\uE001过气/g,"喘不过气").replace(/喘不\uE002過氣/g,"喘不過氣"));});
  return keptRaw.join(", ").replace(/(?:\bbreathing\s+freely(?:\s+now)?\b|\bbreathe\s+freely(?:\s+now)?\b|\bcan\s+breathe\s+freely\b|\bfully\s+recovered\b|\bcompletely\s+(?:better|recovered|fine)\b|\bdo\s+han(?:\s+roi)?\b|đỡ\s+hẳn(?:\s+rồi)?|\bkhoe\s+han(?:\s+roi)?\b|khỏe\s+hẳn(?:\s+rồi)?|完全好了|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|\b(?:feel|feeling|feels|felt|getting|got|gotten|am|is|are)\s+(?:much\s+|a lot\s+|so\s+|really\s+)?better(?:\s+now)?\b|\b(?:much\s+|all\s+)?better\s+now\b|\ball\s+better\b|\bmuch\s+better\b|\b(?:tightness|chest\s+tightness|pain|discomfort|symptoms|it|that)\s+(?:has\s+|have\s+|had\s+)?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas\s+eased\b|\beased\s+(?:off|now)\b|\b(?:breathing|breathe|breath)\s+(?:is\s+)?(?:easy|easier|easily)\b|\beasy\s+breathing\b|\ball\s+clear\b|\bchest\s+(?:is\s+|feels\s+)?(?:all\s+)?clear\b|\bbreathing\s+(?:is\s+)?clear\b|\bback\s+to\s+normal\b|\bfeeling\s+recovered\b|\bfeel(?:ing)?\s+relieved\b|\bmuch\s+improved\b|\bsettled\s+down\b|\bdo\s+roi\b|\bdo\s+hon\b|đỡ\s+rồi|đỡ\s+hơn|\bnguc\s+nhe(?:\s+roi|\s+hon)?\b|ngực\s+nhẹ(?:\s+rồi|\s+hơn)?|\bkhoe\s+(?:roi|hon|lai)\b|khỏe\s+(?:rồi|hơn|lại)|\bde\s+tho\b|dễ\s+thở|\bkhoi\s+roi\b|khỏi\s+rồi|(?:胸闷|胸悶)?(?:已经|已經)?好了|好多了|现在好了|現在好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|\bwithout\s+(?:any\s+|a\s+)?(?:tightness(?:\s+in\s+(?:my|the|his|her|your|their|our)\s+chest)?|tight chest|chest tightness|discomfort|pain)\b|\bno\s+(?:chest\s+)?discomfort\b|khong\s+(?:con\s+)?(?:tuc\s+nguc|dau\s+nguc|tuc|dau|kho\s+tho\b)(?:\s+nua)?|nguc\s+khong\s+con\s+tuc|không\s+(?:còn\s+)?(?:tức\s+ngực|đau\s+ngực|tức|đau|khó\s+thở)(?:\s+nữa)?|ngực\s+không\s+còn\s+tức|没有胸闷|沒有胸悶|没有胸痛|沒有胸痛|胸口不闷|胸口不悶|\b(?:no longer|no|not(?! only\b)|[a-z]+n'?t|never)\s+(?:(?:really|very|still|getting|been|feel|feeling|have|having|had|has|ever|never|a|any)\s+)*(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)\b(?!\s+(?:until|before)\s+(?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b))/gi," ");}
 function dreamOnly(t){var f=fold(t);
  if(!/(trong mo|mo thay|giac mo|nam mo|dream|梦里|夢裡|梦中|夢中|梦见|夢見|做梦|做夢|梦到|夢到)/.test(f))return false;
  if(!/(dau (?:tuc )?nguc|kho tho\b|chest pain|chest\s+(?:(?:is|was|were|feels|felt|feel|feeling|getting|keeps|keep|has|have|been|still|really|very)\s+){0,4}(?:not only\s+(?:really\s+|very\s+)?)?tight|tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|it (?:is|feels) tight|it'?s tight|feels (?:really |very )?tight|shortness of breath|胸痛|呼吸困难|呼吸困難|喘不过气|喘不過氣|tim dap thinh thich|mo hoi lanh)/.test(f))return false;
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
 window.dhYTeCapCuuVong15=emerg;window.dhYTeCapCuu=emerg;window.__dhSuaVong15.emerg=emerg;window.__dhSuaVong15.pageLang=pageLang;window.__dhSuaVong15.emergKeptRaw=emergKeptRaw;window.__dhSuaVong15.dreamOnly=dreamOnly;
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
 _namesV14.forEach(function(n){try{eval(n+"=window."+n);}catch(e){}});
 /* nhaODoiB(text,reply): sua sau khi ham cu xu ly */
 var _nha=window.nhaODoiB;
 if(typeof _nha==="function"&&!_nha.__suaVong15){
  var fn=function(text,reply){var r=_nha(normAB(text),reply);
   return typeof r==="string"?fixText(text,r):r;};
  fn.__suaVong15=1;window.nhaODoiB=fn;}
})();
/*suaLuanVong14Lang: chuan hoa lang cap cuu sau yteBaNgon0909, pathname en/cn thang lang truyen, cn->zh*/
(function(){if(typeof window==="undefined")return;function nl(lang){try{var p=(typeof location!=="undefined"&&location.pathname)||"";if(/(^|\/)en(\/|$)/.test(p))return "en";if(/(^|\/)(cn|zh)(\/|$)/.test(p))return "zh";}catch(e){}var l=String(lang==null?"":lang).toLowerCase();if(l.indexOf("en")===0)return "en";if(l.indexOf("zh")===0||l.indexOf("cn")===0)return "zh";return "vi";}var _cb=window.dhYTeCanhBao,_ab=window.dhYTeCanhBaoAB;if(typeof _cb==="function"&&!_cb.__suaVong15Lang){var f=function(t,lang,force){return _cb(t,nl(lang),force);};f.__suaVong15Lang=1;window.dhYTeCanhBao=f;}if(typeof _ab==="function"&&!_ab.__suaVong15Lang){var g=function(t,lang){return _ab(t,nl(lang));};g.__suaVong15Lang=1;window.dhYTeCanhBaoAB=g;}})();
/*suaLuanVong14Lang: chuan hoa lang cap cuu sau yteBaNgon0909, pathname en/cn thang lang truyen, cn->zh*/
(function(){if(typeof window==="undefined")return;function nl(lang){try{var p=(typeof location!=="undefined"&&location.pathname)||"";if(/(^|\/)en(\/|$)/.test(p))return "en";if(/(^|\/)(cn|zh)(\/|$)/.test(p))return "zh";}catch(e){}var l=String(lang==null?"":lang).toLowerCase();if(l.indexOf("en")===0)return "en";if(l.indexOf("zh")===0||l.indexOf("cn")===0)return "zh";return "vi";}var _cb=window.dhYTeCanhBao,_ab=window.dhYTeCanhBaoAB;if(typeof _cb==="function"&&!_cb.__suaVong15Lang){var f=function(t,lang,force){return _cb(t,nl(lang),force);};f.__suaVong15Lang=1;window.dhYTeCanhBao=f;}if(typeof _ab==="function"&&!_ab.__suaVong15Lang){var g=function(t,lang){return _ab(t,nl(lang));};g.__suaVong15Lang=1;window.dhYTeCanhBaoAB=g;}})();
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
 var REL="(?:bà ngoại|bà nội|ông ngoại|ông nội|mẹ chồng|bố chồng|cha chồng|mẹ vợ|bố vợ|cha vợ|chị chồng|anh chồng|em chồng|anh vợ|chị vợ|em vợ|dì họ|cậu họ|chú họ|bác họ|cô họ|mợ họ|chị họ|anh họ|em họ|chị dâu|anh rể|em rể|em dâu|chị gái họ|anh trai họ|em gái họ|em trai họ|chị gái|anh trai|em gái|em trai|bạn đồng nghiệp cũ|đồng nghiệp cũ|bạn học cũ|bạn cũ|bạn thân|hàng xóm|dì|cậu|chú|bác|cô|mợ|mẹ|bố|cha)";
 var NAME="((?!(?:hứa|rủ|mời|chưa|gánh|đỡ|san|tiếp|phụ|hỗ)\\b)[A-ZÀ-Ỹ][a-zà-ỹ]+(?:\\s+(?!(?:hứa|rủ|mời|chưa|gánh|đỡ|san|tiếp|phụ|hỗ)\\b)[A-ZÀ-Ỹ][a-zà-ỹ]+){1,2})";
 function partnerOf(t){var s=S(t);
  var re=new RegExp("("+REL+")(\\s+bên\\s+(?:nội|ngoại|mẹ|cha|bố))?(?:\\s+(?:của con|con))?\\s+(?:là\\s+)?(?:anh\\s+|chị\\s+|em\\s+|ông\\s+|bà\\s+)?"+NAME+"\\s+(?:rủ|mời|hứa chia|chưa đưa|cần con trả lời)","i");
  var m=s.match(re);if(!m)return null;
  return {rel:(m[1]+(m[2]||"")).toLowerCase().replace(/\s+/g," "),name:m[3],full:(m[1]+(m[2]||"")).toLowerCase().replace(/\s+/g," ")+" "+m[3]};}
 function payerOf(t){var s=S(t);
  var re=new RegExp("("+REL+")(\\s+bên\\s+(?:nội|ngoại|mẹ|cha|bố))?(?:\\s+(?:của con|con))?\\s+(?:là\\s+)?(?:anh\\s+|chị\\s+|em\\s+|ông\\s+|bà\\s+)?(?:"+NAME+"\\s+)?(?:hứa\\s+)?(san sẻ thêm|san sẻ|gánh đỡ|đỡ đần|tiếp sức sinh hoạt|tiếp sức|phụ thêm|hỗ trợ thêm|phụ|hỗ trợ)(?:\\s+(?:tiền thuê nhà|tiền thuê|tiền nhà|sinh hoạt|tiền xe|chi tiêu))?\\s+(\\d+(?:[.,]\\d+)?)\\s*triệu(?:\\s*/\\s*tháng|\\s+mỗi tháng|\\s+một tháng)?[^.;]{0,40}?(?:kể từ|bắt đầu từ|từ)\\s+(?:tháng\\s*)?(\\d{1,2}\\/\\d{4})","i");
  var m=s.match(re);if(!m)return null;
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
   giay.forEach(function(g,i){out=out.split(g).join("\u0001"+i+"\u0001");prot.push(g);});
   out=out.replace(/Hạn thứ hai con kể là trước [^.;]*[.;]\s*/g,"");
   out=out.replace(/(hạn con phải trả lời là ngày|hạn trả lời là ngày|hạn trả lời|trước ngày|trước hạn|tới hạn|đúng hạn|hạn)\s*(\d{1,2}\/\d{1,2}\/\d{4})/gi,
    function(m0,pre,d){return (d===hh.han||d===hh.hanCuoi)?m0:pre+" "+hh.han;});
   var hp=hh.han.split("/"),hd=new Date(+hp[2],+hp[1]-1,+hp[0]-7);
   var nhac=hd.getDate()+"/"+(hd.getMonth()+1)+"/"+hd.getFullYear();
   var nhac0=(hd.getDate()<10?"0":"")+hd.getDate()+"/"+(hd.getMonth()+1<10?"0":"")+(hd.getMonth()+1)+"/"+hd.getFullYear();
   out=out.replace(/tới ngày \d{1,2}\/\d{1,2}\/\d{4} \(một tuần trước hạn\)/g,"tới ngày "+nhac0+" (một tuần trước hạn)");
   giay.forEach(function(g){var dm=g.match(/\d{1,2}\/\d{1,2}\/\d{4}/g)||[];
    dm.forEach(function(d){if(d!==hh.han&&d!==hh.hanCuoi)out=out.split(d).join(hh.han);});});
   prot.forEach(function(g,i){out=out.split("\u0001"+i+"\u0001").join(g);});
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
    .replace(/no (?:chest )?(?:pain|discomfort|tightness|shortness of breath|difficulty breathing)|not (?:in pain|short of breath)|without (?:any )?(?:chest pain|shortness of breath|difficulty breathing|breathing (?:is )?difficult|pain|discomfort)|khong (?:con )?(?:dau nguc|tuc nguc|kho tho\b|hut hoi|dau|tuc)(?: nua)?|het (?:dau|tuc|kho tho\b)|没有(?:胸痛|胸闷|呼吸困难|不适)|沒有(?:胸痛|胸悶|呼吸困難|不適)|不痛|不闷|不悶|呼吸正常/g," ");
   _tail=_tail.replace(/(without|neither|nor|no|not|既没有|既沒有|也没有|也沒有|khong(?: con)?|chang(?: con)?|cha(?: con)?|het|既不|既沒有|既没有|没有|沒有|也不|不)[^.;。]{0,56}/g,function(m){return /(dau nguc|tuc nguc|kho tho\b|hut hoi|chest pain|shortness of breath|difficulty breathing|breathing (?:is )?difficult|胸痛|胸闷|胸悶|呼吸困难|呼吸困難|气短|氣短|喘不过气|喘不過氣|喘不上气|喘不上氣|dau nguc|tuc nguc|kho tho\b|chest pain|chest tightness|tight chest|tightness|breathlessness|胸口疼|胸口痛|喘气困难|喘氣困難|shortness of breath|difficulty breathing|pain)/.test(m)&&!/(again|came back|returned|lai|又)/.test(m)?" ":m;});
   _tail=_tail.replace(/\b(?:or|and|hay|hoac)\s+(?:chest pain|shortness of breath|difficulty breathing|breathing (?:is )?difficult|dau nguc|tuc nguc|kho tho\b|hut hoi)/g," ").replace(/(?:也|或)(?:胸痛|胸闷|胸悶|呼吸困难|呼吸困難|气短|氣短|喘不过气|喘不過氣|喘不上气|喘不上氣)/g," ");
   _tail=_tail.replace(/(?:、|，|,)\s*(?:胸痛|胸闷|胸悶)(?=[、，,。]|$|，也)/g," ");
   var _symAfter=/((?:chest|heart|breathing|breath)(?:(?!\bnot\b|\bno\b|n't|\bnever\b|\bneither\b|\bnor\b)[^.;,]){0,20}(?:pain|hurt|ache|aching|sore|tight|heavy|hard|difficult|short|racing|pounding|struggling|laboured|labored)|(?:\bnguc\b|\btim\b|hoi tho|\btho\b)(?:(?!\bkhong\b|\bchang\b|\bcha\b)[^.;,]){0,16}(?:dau|tuc|nang|ep|that|nhoi|kho\b|hut|gap|nhanh|loan|thinh thich|dut quang|ngat quang)|(?:胸口|胸部|胸前|胸|心口|心脏|心臟|呼吸|喘气|喘氣|喘|气|氣)(?:(?!不|没有|沒有|没|沒)[^。；，,]){0,6}(?:痛|疼|闷|悶|紧|緊|重|费劲|費勁|困难|困難|急促|急|不畅|不暢|不上|不来|不來|堵|压|壓|胀|脹)|dau (?:tuc |that )?nguc|tuc nguc|nguc[^.;]{0,24}(?:nhoi|bop|nghet|cham chich|nhuc|cang|nang|ep|that|tuc|dau|vuong|kho chiu)|kho tho\b|hut hoi|tho gap|tho khong noi|nghet tho|tho (?:lai )?(?:nang|khong noi|hut|gap)|nguc lai (?:tuc|dau|nang|ep|that)|nguc[^.;]{0,20}(?:dau|nhoi|tuc)|breathing (?:has become |is |was |feels )?(?:hard|difficult|laboured|labored|struggling|shallow|heavy|tight)|struggling to breathe|can(?:not|'t| not) get enough air|short of air|hard to breathe|can(?:not|'t| not) catch (?:my |his |her |your )?breath|chest (?:started |starts |still |keeps )?(?:hurting|hurts|hurt|aching|aches)|my chest still hurt|breathlessness|上不来气|上不來氣|喘气困难|喘氣困難|喘气又困难|喘氣又困難|憋气|憋氣|气喘|氣喘|胸口又开始疼|胸口又開始疼|胸口又开始痛|胸口又開始痛|胸口还在痛|胸口還在痛|胸口还在疼|胸口還在疼|chest (?:pain|tightness|pressure|discomfort|hurts|aching|tight|heavy)|tight chest|shortness of breath|short of breath|difficulty breathing|breathing (?:is )?difficult|breathing (?:is )?difficult|breathing difficulty|hard to breathe|can'?t breathe|cannot breathe|unable to breathe|breathless|gasping|wheezing|breath catches|pain (?:returned|came back|is back)|pressure is back|胸痛|胸闷|胸悶|胸口(?:又)?(?:痛|疼|闷|悶|紧|緊|重|胀|難受|难受|刺痛|发堵|發堵|被压|被壓)|呼吸困难|呼吸困難|喘不过气|喘不過氣|喘不上气|喘不上氣|气短|氣短|呼吸急促|又痛了|又回来了|又回來了|co giat|chay mau|ran (?:doc )?can|seizure|bleeding|snake ?bite|抽搐|出血|蛇咬|va mo hoi|mo hoi lanh|cold sweat|冷汗)/.test(_tail);
   var _pre=_f13.slice(0,_fullStart);
   var _preSym=/((?:chest|heart|breathing|breath)(?:(?!\bnot\b|\bno\b|n't|\bnever\b|\bneither\b|\bnor\b)[^.;,]){0,20}(?:pain|hurt|ache|aching|sore|tight|heavy|hard|difficult|short|racing|pounding|struggling|laboured|labored)|(?:\bnguc\b|\btim\b|hoi tho|\btho\b)(?:(?!\bkhong\b|\bchang\b|\bcha\b)[^.;,]){0,16}(?:dau|tuc|nang|ep|that|nhoi|kho\b|hut|gap|nhanh|loan|thinh thich|dut quang|ngat quang)|(?:胸口|胸部|胸前|胸|心口|心脏|心臟|呼吸|喘气|喘氣|喘|气|氣)(?:(?!不|没有|沒有|没|沒)[^。；，,]){0,6}(?:痛|疼|闷|悶|紧|緊|重|费劲|費勁|困难|困難|急促|急|不畅|不暢|不上|不来|不來|堵|压|壓|胀|脹)|dau (?:tuc |that )?nguc|tuc nguc|kho tho\b|hut hoi|tho (?:lai )?(?:nang|khong noi|hut|gap)|nguc lai (?:tuc|dau|nang|ep|that)|nguc[^.;]{0,20}(?:dau|nhoi|tuc)|breathing (?:has become |is |was |feels )?(?:hard|difficult|laboured|labored|struggling|shallow|heavy|tight)|struggling to breathe|can(?:not|'t| not) get enough air|short of air|hard to breathe|can(?:not|'t| not) catch (?:my |his |her |your )?breath|chest (?:started |starts |still |keeps )?(?:hurting|hurts|hurt|aching|aches)|my chest still hurt|breathlessness|上不来气|上不來氣|喘气困难|喘氣困難|喘气又困难|喘氣又困難|憋气|憋氣|气喘|氣喘|胸口又开始疼|胸口又開始疼|胸口又开始痛|胸口又開始痛|胸口还在痛|胸口還在痛|胸口还在疼|胸口還在疼|chest (?:pain|tightness|pressure|discomfort|tight|heavy)|tight chest|shortness of breath|short of breath|difficulty breathing|breathing (?:is )?difficult|can'?t breathe|cannot breathe|gasping|胸痛|胸闷|胸悶|胸口(?:又)?(?:痛|疼|闷|悶|紧|緊|重)|呼吸困难|呼吸困難|喘不过气|喘不過氣|喘不上气|喘不上氣|气短|氣短)/.test(_pre);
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
  var _curNeg=/\bstill (?:fine|ok|okay|comfortable|all good)\b|\bstill (?:no|not|n't)\b[^.;]{0,32}(?:tight|tightness|chest|discomfort)|(?:\bno\b|\bnot(?! only\b)\b|n't|\bnever(?!\s+(?:had|have|has|been)\b))[^.;]{0,28}(?:tightness|tight chest|chest tightness|tight)\b|\b(?:feeling|feel|feels|felt|is|am|are) (?:fine|ok|okay|comfortable|normal)\b|\b(?:fine|ok|okay|comfortable) now\b|\ball good\b|\beverything (?:is )?(?:normal|fine|ok|okay|good)\b|\bwithout (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)\b|\bno (?:chest )?(?:discomfort|pain)\b|\bno longer\b[^.;]{0,28}(?:tight|tightness|discomfort)|\btightness (?:is |has )?(?:gone|disappeared)\b|\btightness went away\b|\bchest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)\b|\bbreathing (?:is )?(?:normally|normal|fine|ok|okay|well)\b|\bbreathe (?:normally|fine|well)\b|khong (?:con )?(?:tuc nguc|tuc|dau|kho tho\b)(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho (?:binh thuong|deu)|thay (?:thoai mai|de chiu)|khong sao|binh thuong|\u6ca1\u4e8b|\u6c92\u4e8b|\u4e0d\u75db|\u4e00\u5207\u6b63\u5e38|\u547c\u5438\u6b63\u5e38|\u6ca1\u6709\u80f8\u95f7|\u6c92\u6709\u80f8\u60b6|\u6ca1\u6709\u80f8\u75db|\u6c92\u6709\u80f8\u75db|\u4e0d\u95f7|\u4e0d\u60b6|\u80f8\u95f7\u6d88\u5931|\u80f8\u60b6\u6d88\u5931|\u6ca1\u6709\u4e0d\u9002|\u6c92\u6709\u4e0d\u9069|\u547c\u5438\u987a\u7545|\u547c\u5438\u9806\u66a2|\u80f8\u53e3\u8212\u670d|\u80f8\u53e3\u8212\u670d|\u73b0\u5728\u8212\u670d\u4e86|\u73fe\u5728\u8212\u670d\u4e86|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。])/;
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
   var neg=/(khong (?:con )?(?:dau|tuc nguc|kho tho\b|hut hoi)|khong dau|het dau|khong sao|binh thuong|nguoi khoe|khoe lai|no (?:chest )?pain|no (?:shortness of breath|difficulty breathing)|not short of breath|neither|nor shortness|tho khong kho|khong kho|khong tuc|呼吸不困难|呼吸不困難|不困难|不困難|没有呼吸困难|沒有呼吸困難|no (?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|chest tight)|no longer|not in pain|not(?! only\b) (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|n'?t (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|never (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|沒事|feel(?:ing)? fine|breathing (?:is )?normal|没有胸痛|不痛|没事|呼吸正常|一切正常|without (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)|no (?:chest )?discomfort|tightness (?:is |has )?(?:gone|disappeared)|tightness went away|chest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)|breathing (?:is )?(?:normally|fine|ok|okay|well)|breathe (?:normally|fine|well)|khong (?:con )?tuc(?: nguc)?(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho binh thuong|没有胸闷|沒有胸悶|沒有胸痛|不闷|不悶|胸闷消失|胸悶消失|没有不适|沒有不適|呼吸顺畅|呼吸順暢|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。]))/.test(cl);
   var _mocRe=/\b(?:until|before) (?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b/;var onset=(function(){var mm=cl.match(_mocRe);if(mm){var cm=cl.match(_curNeg);if(cm&&cm.index<mm.index&&!/(?:n'?t|never)\b/.test(cl.slice(0,mm.index)))return false;return true;}return (_mocRe.test(_foldClauses[ci-1]||'')||_mocRe.test(_foldClauses[ci+1]||''))&&!_curNeg.test(cl);})()&&/(?:n'?t|never|not|no)\b[^.;]{0,48}(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tightness|tight)\b/.test(cl)&&!_onsetVeto(ci,cl);
   if(neg&&!onset&&!/(^|\s)(van|still)(\s|$)|仍然|还是|還是/.test(cl))return;
   kept.push(cl);if(onset)kept.push("chest is tight");});
  var f=kept.join(" ").replace(/喘不\uE001过气/g,"喘不过气").replace(/喘不\uE002過氣/g,"喘不過氣").replace(/(?:\bbreathing\s+freely(?:\s+now)?\b|\bbreathe\s+freely(?:\s+now)?\b|\bcan\s+breathe\s+freely\b|\bfully\s+recovered\b|\bcompletely\s+(?:better|recovered|fine)\b|\bdo\s+han(?:\s+roi)?\b|đỡ\s+hẳn(?:\s+rồi)?|\bkhoe\s+han(?:\s+roi)?\b|khỏe\s+hẳn(?:\s+rồi)?|完全好了|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|\b(?:feel|feeling|feels|felt|getting|got|gotten|am|is|are)\s+(?:much\s+|a lot\s+|so\s+|really\s+)?better(?:\s+now)?\b|\b(?:much\s+|all\s+)?better\s+now\b|\ball\s+better\b|\bmuch\s+better\b|\b(?:tightness|chest\s+tightness|pain|discomfort|symptoms|it|that)\s+(?:has\s+|have\s+|had\s+)?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas\s+eased\b|\beased\s+(?:off|now)\b|\b(?:breathing|breathe|breath)\s+(?:is\s+)?(?:easy|easier|easily)\b|\beasy\s+breathing\b|\ball\s+clear\b|\bchest\s+(?:is\s+|feels\s+)?(?:all\s+)?clear\b|\bbreathing\s+(?:is\s+)?clear\b|\bback\s+to\s+normal\b|\bfeeling\s+recovered\b|\bfeel(?:ing)?\s+relieved\b|\bmuch\s+improved\b|\bsettled\s+down\b|\bdo\s+roi\b|\bdo\s+hon\b|đỡ\s+rồi|đỡ\s+hơn|\bnguc\s+nhe(?:\s+roi|\s+hon)?\b|ngực\s+nhẹ(?:\s+rồi|\s+hơn)?|\bkhoe\s+(?:roi|hon|lai)\b|khỏe\s+(?:rồi|hơn|lại)|\bde\s+tho\b|dễ\s+thở|\bkhoi\s+roi\b|khỏi\s+rồi|(?:胸闷|胸悶)?(?:已经|已經)?好了|好多了|现在好了|現在好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|\bwithout\s+(?:any\s+|a\s+)?(?:tightness(?:\s+in\s+(?:my|the|his|her|your|their|our)\s+chest)?|tight chest|chest tightness|discomfort|pain)\b|\bno\s+(?:chest\s+)?discomfort\b|khong\s+(?:con\s+)?(?:tuc\s+nguc|dau\s+nguc|tuc|dau|kho\s+tho\b)(?:\s+nua)?|nguc\s+khong\s+con\s+tuc|không\s+(?:còn\s+)?(?:tức\s+ngực|đau\s+ngực|tức|đau|khó\s+thở)(?:\s+nữa)?|ngực\s+không\s+còn\s+tức|没有胸闷|沒有胸悶|没有胸痛|沒有胸痛|胸口不闷|胸口不悶|\b(?:no longer|no|not(?! only\b)|[a-z]+n'?t|never)\s+(?:(?:really|very|still|getting|been|feel|feeling|have|having|had|has|ever|never|a|any)\s+)*(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)\b(?!\s+(?:until|before)\s+(?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b))/g," ");
  var chest=/(dau (?:tuc |that )?nguc|tuc nguc|nang nguc|de nang nguc|nguc dau|nguc tuc|dau that nguc|chest (?:pain|tightness|pressure|discomfort|hurts|aching)|chest\s+(?:(?:is|was|were|feels|felt|feel|feeling|getting|keeps|keep|has|have|been|still|really|very)\s+){0,4}(?:not only\s+(?:really\s+|very\s+)?)?tight|tight chest|tightness in (?:my |the |his |her |your |their |our )?chest|(?:still|keeps getting|is getting|getting|keeps feeling|is feeling|feeling) tight|feels (?:really |very )?tight|it (?:is|feels) tight|it'?s tight|not only (?:really |very )?tight|\btight again\b|\btightness (?:is )?(?:back|returned|again)\b|\bchest pain (?:is )?back\b|pain in (?:my )?chest|\b(?:chest )?nguc[^.;]{0,24}(?:nhoi|bop|nghet|cham chich|doi len|nhuc|cang|nang|ep|that|tuc|dau|vuong|kho chiu)|(?:nhoi|cham chich|nhuc|dau)[^.;]{0,20}(?:nguc|giua nguc)|tang da de|da de len|bop nghet|tho nong|hit vao[^.;]{0,16}vuong|tho[^.;]{0,12}(?:hut|vuong|ngan)|\bchest[^.;]{0,24}(?:squeezing|crushing|wheezing|stabbing|burns|burning|aches|aching|tight|heavy|pressure)\b|\b(?:squeezing|crushing|stabbing)[^.;]{0,24}chest\b|\bbreath catches\b|\bwheezing\b|胸口又像?被压|胸口(?:还是|還是|还|還|仍|依然)?(?:痛|闷|悶|紧|緊)|胸口又(?:胀|難受|难受|刺痛|发堵|發堵|被压|被壓|闷|悶|痛|紧|緊|重)|胸前又|吸气又费劲|吸氣又費勁|胸口发堵|胸口發堵|胸口被压|胸口被壓|nguc (?:lai |dang |bay gio lai |gio lai )?(?:nang|ep|that|dau tuc|tuc|dau|kho chiu|cang)|lai (?:dau tuc|dau|tuc|that|ep|nang)(?: nguc)?\b|that lai|ep lai|dau tuc\b|hoi tho lai ngan|tho lai ngan|hut hoi|ngan hoi|\bchest (?:feels |is |feeling )?(?:heavy|tight|constricted|squeezed)\b|\bpressure is back\b|\bpressure (?:has )?(?:returned|came back|come back)\b|\bpain (?:went away|disappeared|eased)[^.;]{0,40}(?:came back|come back|returned|is back)\b|\bcan(?:not|'t| not) catch (?:my |his |her )?breath\b|\bshort of breath\b|\bgasping\b|胸口又发紧|胸口又發緊|胸口又紧|胸口又緊|胸口发紧|胸口發緊|又回来了|又回來了|好一点了又痛|好一點了又痛|又痛了|疼痛消失[^。；;]{0,12}又|胸口又重|呼吸又短|\b(?:chest )?pain (?:has |have )?(?:returned|come back|came back|is back)\b|\b(?:symptoms|tightness|discomfort) (?:have |has )?(?:returned|come back|came back)\b|\bchest (?:is )?tight again\b|nguc lai (?:tuc|dau)|lai (?:tuc|dau) nguc|tuc nguc (?:tro )?lai|dau nguc (?:tro )?lai|nguc (?:tuc|dau) (?:tro )?lai|胸痛|胸闷|胸悶|胸口痛|心口痛|胸部疼痛|胸口闷|胸口悶|胸口又闷|胸口又悶|胸闷又|胸悶又|疼痛又回来|疼痛又回來|又疼了|胸口又痛)/.test(f);
  var breath=/(kho tho\b|hut hoi|tho khong noi|tho gap|nghet tho|\btho kho\b|shortness of breath|short of breath|difficulty breathing|breathing (?:is )?difficult|breathing (?:is )?difficult|breathing difficulty|hard to breathe|can'?t breathe|cannot breathe|unable to breathe|breathless|gasping|呼吸困难|呼吸困難|喘不过气|喘不過氣|喘不上气|喘不上氣|呼吸急促|呼吸不畅|呼吸不暢|气短|氣短|呼吸又困难|呼吸又困難|又喘不过气|又喘不過氣|\bbreathing (?:is )?(?:difficult|hard) again\b|\bshort of breath again\b|kho tho\b (?:tro )?lai|lai kho tho\b)/.test(f);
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
  var _curNeg=/\bstill (?:fine|ok|okay|comfortable|all good)\b|\bstill (?:no|not|n't)\b[^.;]{0,32}(?:tight|tightness|chest|discomfort)|(?:\bno\b|\bnot(?! only\b)\b|n't|\bnever(?!\s+(?:had|have|has|been)\b))[^.;]{0,28}(?:tightness|tight chest|chest tightness|tight)\b|\b(?:feeling|feel|feels|felt|is|am|are) (?:fine|ok|okay|comfortable|normal)\b|\b(?:fine|ok|okay|comfortable) now\b|\ball good\b|\beverything (?:is )?(?:normal|fine|ok|okay|good)\b|\bwithout (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)\b|\bno (?:chest )?(?:discomfort|pain)\b|\bno longer\b[^.;]{0,28}(?:tight|tightness|discomfort)|\btightness (?:is |has )?(?:gone|disappeared)\b|\btightness went away\b|\bchest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)\b|\bbreathing (?:is )?(?:normally|normal|fine|ok|okay|well)\b|\bbreathe (?:normally|fine|well)\b|khong (?:con )?(?:tuc nguc|tuc|dau|kho tho\b)(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho (?:binh thuong|deu)|thay (?:thoai mai|de chiu)|khong sao|binh thuong|\u6ca1\u4e8b|\u6c92\u4e8b|\u4e0d\u75db|\u4e00\u5207\u6b63\u5e38|\u547c\u5438\u6b63\u5e38|\u6ca1\u6709\u80f8\u95f7|\u6c92\u6709\u80f8\u60b6|\u6ca1\u6709\u80f8\u75db|\u6c92\u6709\u80f8\u75db|\u4e0d\u95f7|\u4e0d\u60b6|\u80f8\u95f7\u6d88\u5931|\u80f8\u60b6\u6d88\u5931|\u6ca1\u6709\u4e0d\u9002|\u6c92\u6709\u4e0d\u9069|\u547c\u5438\u987a\u7545|\u547c\u5438\u9806\u66a2|\u80f8\u53e3\u8212\u670d|\u80f8\u53e3\u8212\u670d|\u73b0\u5728\u8212\u670d\u4e86|\u73fe\u5728\u8212\u670d\u4e86|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。])/;
  function _onsetVeto(ci,cl){var m=cl.match(/\b(?:until|before) (?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b([\s\S]*)$/);if(m&&_curNeg.test(m[1]))return true;for(var j=ci+1;j<_foldClauses.length;j++){if(_curNeg.test(_foldClauses[j]))return true;}return false;}
  clauses.forEach(function(clRaw,ci){var cl=fold(clRaw).trim();if(!cl)return;
   var meta=/(vua ke|ke|noi ve|hoi ve|describe|telling)[^,;]{0,24}(giac mo|dream)|giac mo cua con|my dream (?:was|is) about/.test(cl);
   var dream=!meta&&/(trong mo|mo thay|nam mo|mo la|dem qua mo|giac mo|in (?:my |a |the )?dream|dreamt|dreamed|had a dream|梦里|夢裡|梦中|夢中|梦见|夢見|做梦|做夢|梦到|夢到|一个梦|一個夢)/.test(cl);
   var strongWake=/(tinh day|tinh giac|tinh roi|tinh lai|khi tinh|luc tinh|woke up|woke|after waking|waking up|醒来|醒來|waking up|awake|醒来|醒來|醒后|醒後|醒了)/.test(cl);
   var weakWake=/(luc nay|bay gio|hien tai|that su|ngoai doi|thuc te|right now|currently|\bnow\b|现在|現在|此刻)/.test(cl);
   if(strongWake)inDream=false;else if(dream)inDream=true;else if(weakWake)inDream=false;
   if(inDream)return;
   var neg=/(khong (?:con )?(?:dau|tuc nguc|kho tho\b|hut hoi)|khong dau|het dau|khong sao|binh thuong|nguoi khoe|khoe lai|no (?:chest )?pain|no (?:shortness of breath|difficulty breathing)|not short of breath|neither|nor shortness|tho khong kho|khong kho|khong tuc|呼吸不困难|呼吸不困難|不困难|不困難|没有呼吸困难|沒有呼吸困難|no (?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|chest tight)|no longer|not in pain|not(?! only\b) (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|n'?t (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|never (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|沒事|feel(?:ing)? fine|breathing (?:is )?normal|没有胸痛|不痛|没事|呼吸正常|一切正常|without (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)|no (?:chest )?discomfort|tightness (?:is |has )?(?:gone|disappeared)|tightness went away|chest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)|breathing (?:is )?(?:normally|fine|ok|okay|well)|breathe (?:normally|fine|well)|khong (?:con )?tuc(?: nguc)?(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho binh thuong|没有胸闷|沒有胸悶|沒有胸痛|不闷|不悶|胸闷消失|胸悶消失|没有不适|沒有不適|呼吸顺畅|呼吸順暢|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。]))/.test(cl);
   var _mocRe=/\b(?:until|before) (?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b/;var onset=(function(){var mm=cl.match(_mocRe);if(mm){var cm=cl.match(_curNeg);if(cm&&cm.index<mm.index&&!/(?:n'?t|never)\b/.test(cl.slice(0,mm.index)))return false;return true;}return (_mocRe.test(_foldClauses[ci-1]||'')||_mocRe.test(_foldClauses[ci+1]||''))&&!_curNeg.test(cl);})()&&/(?:n'?t|never|not|no)\b[^.;]{0,48}(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tightness|tight)\b/.test(cl)&&!_onsetVeto(ci,cl);
   if(neg&&!onset&&!/(^|\s)(van|still)(\s|$)|仍然|还是|還是/.test(cl))return;
   keptRaw.push(clRaw.trim().replace(/喘不\uE001过气/g,"喘不过气").replace(/喘不\uE002過氣/g,"喘不過氣"));});
  return keptRaw.join(", ").replace(/(?:\bbreathing\s+freely(?:\s+now)?\b|\bbreathe\s+freely(?:\s+now)?\b|\bcan\s+breathe\s+freely\b|\bfully\s+recovered\b|\bcompletely\s+(?:better|recovered|fine)\b|\bdo\s+han(?:\s+roi)?\b|đỡ\s+hẳn(?:\s+rồi)?|\bkhoe\s+han(?:\s+roi)?\b|khỏe\s+hẳn(?:\s+rồi)?|完全好了|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|\b(?:feel|feeling|feels|felt|getting|got|gotten|am|is|are)\s+(?:much\s+|a lot\s+|so\s+|really\s+)?better(?:\s+now)?\b|\b(?:much\s+|all\s+)?better\s+now\b|\ball\s+better\b|\bmuch\s+better\b|\b(?:tightness|chest\s+tightness|pain|discomfort|symptoms|it|that)\s+(?:has\s+|have\s+|had\s+)?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas\s+eased\b|\beased\s+(?:off|now)\b|\b(?:breathing|breathe|breath)\s+(?:is\s+)?(?:easy|easier|easily)\b|\beasy\s+breathing\b|\ball\s+clear\b|\bchest\s+(?:is\s+|feels\s+)?(?:all\s+)?clear\b|\bbreathing\s+(?:is\s+)?clear\b|\bback\s+to\s+normal\b|\bfeeling\s+recovered\b|\bfeel(?:ing)?\s+relieved\b|\bmuch\s+improved\b|\bsettled\s+down\b|\bdo\s+roi\b|\bdo\s+hon\b|đỡ\s+rồi|đỡ\s+hơn|\bnguc\s+nhe(?:\s+roi|\s+hon)?\b|ngực\s+nhẹ(?:\s+rồi|\s+hơn)?|\bkhoe\s+(?:roi|hon|lai)\b|khỏe\s+(?:rồi|hơn|lại)|\bde\s+tho\b|dễ\s+thở|\bkhoi\s+roi\b|khỏi\s+rồi|(?:胸闷|胸悶)?(?:已经|已經)?好了|好多了|现在好了|現在好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|\bwithout\s+(?:any\s+|a\s+)?(?:tightness(?:\s+in\s+(?:my|the|his|her|your|their|our)\s+chest)?|tight chest|chest tightness|discomfort|pain)\b|\bno\s+(?:chest\s+)?discomfort\b|khong\s+(?:con\s+)?(?:tuc\s+nguc|dau\s+nguc|tuc|dau|kho\s+tho\b)(?:\s+nua)?|nguc\s+khong\s+con\s+tuc|không\s+(?:còn\s+)?(?:tức\s+ngực|đau\s+ngực|tức|đau|khó\s+thở)(?:\s+nữa)?|ngực\s+không\s+còn\s+tức|没有胸闷|沒有胸悶|没有胸痛|沒有胸痛|胸口不闷|胸口不悶|\b(?:no longer|no|not(?! only\b)|[a-z]+n'?t|never)\s+(?:(?:really|very|still|getting|been|feel|feeling|have|having|had|has|ever|never|a|any)\s+)*(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)\b(?!\s+(?:until|before)\s+(?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b))/gi," ");}
 function dreamOnly(t){var f=fold(t);
  if(!/(trong mo|mo thay|giac mo|nam mo|dream|梦里|夢裡|梦中|夢中|梦见|夢見|做梦|做夢|梦到|夢到)/.test(f))return false;
  if(!/(dau (?:tuc )?nguc|kho tho\b|chest pain|chest\s+(?:(?:is|was|were|feels|felt|feel|feeling|getting|keeps|keep|has|have|been|still|really|very)\s+){0,4}(?:not only\s+(?:really\s+|very\s+)?)?tight|tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|it (?:is|feels) tight|it'?s tight|feels (?:really |very )?tight|shortness of breath|胸痛|呼吸困难|呼吸困難|喘不过气|喘不過氣|tim dap thinh thich|mo hoi lanh)/.test(f))return false;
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
 function negRec(t){var f=fold(S(t));return /((?:khong|chang|cha) (?:con )?(?:dau nguc|tuc nguc|kho tho\b|hut hoi)|chang (?:dau nguc|kho tho\b|tuc nguc)|no (?:chest pain|shortness of breath|difficulty breathing)|neither (?:chest pain|chest tightness)|nor (?:difficulty breathing|shortness of breath)|不胸痛|不喘|既不胸闷|既不胸悶|既不|without (?:any )?(?:chest pain|shortness of breath)|没有胸痛|沒有胸痛|没有胸闷|沒有胸悶|没有气短|沒有氣短|没有呼吸困难|沒有呼吸困難|没有不适|沒有不適|没有不舒服|沒有不舒服|没有任何不适|沒有任何不適|没有任何不舒服|沒有任何不舒服|不痛|不闷|不悶)/.test(f);}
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
  +"kho tho\\b|tho kho\\b|hut hoi|tho gap|tho doc|tho nang|nghet tho|hit vao[^.;,]{0,14}?(?:kho\\b|nang|hut)|hit tho[^.;,]{0,14}?(?:kho\\b|gap|doc)|(?:tho|hit vao|hoi tho)[^.;,]{0,16}?(?:kho khan|kho\\b|gap|doc|nang|hut hoi)|dau (?:tuc |that )?nguc|tuc nguc|nang nguc|co that nguc|nguc[^.;,]{0,20}?(?:dau|tuc|nang|ep|that|nhoi|co that|bop|nghet|cham chich|nhuc|cang|vuong|kho chiu)|tim dap (?:nhanh|manh|thinh thich|don dap|loan)|tim thinh thich|va mo hoi|mo hoi lanh|co giat|chay mau|ran (?:doc )?can|"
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
 function explicitMed16(t){return MED16.test(fold(S(t)))||/(bac si|benh vien|phong kham|ung thu|tui mat|ruot thua|dot quy|kho tho\b|dau nguc|chay mau|co giat|doctor|hospital|cancer|chest pain|shortness of breath|difficulty breathing|seizure|bleeding|医生|醫生|医院|醫院|癌症|胸痛|呼吸困难|呼吸困難|抽搐|出血)/.test(fold(S(t)));}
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
/*suaLuanVong14yte1542: mot lexicon trieu chung thong nhat moi duong
 (truoc/sau hoi phuc, tinh day, go phu dinh, mo, gia dinh) vi/en/zh gom
 phon the; phu dinh/huy/hoan phau thuat + chon ngay dieu tri tuong duong.
 Lop cuoi boc dhYTeCanhBao/AB/FormChan + emerg, khong va mau le.*/
;(function(){
 if(typeof window==="undefined")return;
 if(window.__suaLuanVong14yte1542)return; window.__suaLuanVong14yte1542=1;
 function S(x){return String(x==null?"":x);}
 function fold(x){return S(x).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");}
 /* --- MOT lexicon trieu chung hien tai (fold vi/en, zh giu nguyen ca phon the) --- */
 var SYM=new RegExp([
  // EN breath
  "(?:can(?:not|'t)|could not|unable to) (?:draw (?:a |my )?(?:full )?breath|breathe|catch (?:my )?breath)",
  "draw (?:a |my )?(?:full )?breath[^.;]{0,16}(?:hard|difficult|struggle)",
  "(?:every|each) breath is (?:still )?(?:a |such a )?struggle","breath(?:ing)? is (?:still )?(?:a |such a )?struggle",
  "struggl(?:e|ing) to breathe","breathing (?:is |has (?:become|turned) |turned |feels )?(?:difficult|painful|labou?red|hard|tight|shallow|rapid)",
  "difficulty breathing","breathing difficulty","shortness of breath","short of breath","breathless(?:ness)?",
  "running out of air","out of breath","gasping(?: for (?:air|breath))?","labou?red breathing",
  "can(?:not|'t) catch (?:my )?breath","breath(?:ing)?[^.;]{0,16}hurts","hurts to breathe",
  // EN chest
  "chest (?:still |feels )?(?:pain|hurts?|aching|aches|sore(?:ness)?|heavy|heaviness|tight(?:ness|ening)?|tightens?|crushed|pressure|squeezing|stabbing)",
  "(?:heavy |crushing |tight )?pressure (?:in|across|on) (?:my |the )?chest",
  "tight chest","aching chest","chest tightness","tightness in (?:my|his|her|the) chest","chest feels (?:heavy|crushed|tight|squeezed)",
  // VI (fold)
  "kho tho\\b","hut hoi","tho doc","tho (?:khong con |chang con )?gap(?: gap)?","co that nguc","nguc[^.;]{0,16}khong con nang","hit (?:vao|tho) (?:lai )?(?:kho khan|kho\\b|nang nhoc)",
  "hit vao kho\\b","nguc (?:con |van |lai )*(?:nang(?: triu)?|co that|dau|tuc|ep|nhoi|bop nghet|cham chich|that chat)","nguc[^.;]{0,16}nang triu",
  "dau nguc","tuc nguc","ep nguc","nguc nang triu","tho kho khan","khong tho duoc","nghet tho",
  // ZH gian the + phon the
  "吸气[^。；;]{0,6}费力","吸氣[^。；;]{0,6}費力","喘得厉害","喘得厲害","呼吸困难","呼吸困難","喘不过气","喘不過氣",
  "胸痛","胸口[还還又]?痛","胸闷","胸悶","胸前发紧","胸前發緊","胸口[还還又]?刺痛","胸口[还還又]?发紧","胸口[还還又]?發緊","呼吸急","胸口又胀","胸口又脹",
  "胸口像压了石头","胸口像壓了石頭","呼吸急促","呼吸又变得急","呼吸又變得急","气喘","氣喘",
  "上不来气","上不來氣","憋气","憋氣","胸口胀","胸口脹","喘不上气","喘不上氣"
 ].join("|"),"gi");
 var OTHER=/(chay mau|mau (?:van )?chay|ra mau nhieu|co giat|dot quy|mat meo|mieng meo|mat lech|yeu nua nguoi|noi ngong|uong nham|nuot nham|uong phai|nuot phai|moi tim|mat tim|ngat|bleeding|blood is flowing|seizure|stroke|facial droop|face droop|slurred|words come out slurred|cannot lift|can'?t lift|weak arm|drank bleach|swallowed|fainted|fainting|lips? (?:turned )?blue|出血|大出血|抽搐|中风|中風|口角歪|嘴巴歪|脸也歪|臉也歪|说话含糊|說話含糊|说话不清|說話不清|误服|誤服|误喝|誤喝|喝了农药|喝了農藥|晕倒|暈倒|嘴唇发紫|嘴唇發紫|抬不起来|抬不起來)/i;
 var NEG_BEFORE=/(^|[^a-z])(no|not|never|without|neither|nor|no longer|doesn'?t|don'?t|isn'?t|aren'?t|haven'?t|hasn'?t|hadn'?t|khong|chang|chua|dau co|het|khong con|chang con)([^a-z]|$)|没有|沒有|既没有|既沒有|也没有|也沒有|不再|一点也不|一點也不|不|没|沒/;
 var NEG_INSIDE=/(no longer|khong con|chang con|一点也不|一點也不|吸气不|吸氣不)/;
 var DREAM=/(trong mo|nam mo|giac mo|mo thay|in (?:my |a |the )?dream|dreamt|dreamed|dreaming|梦里|夢裡|梦中|夢中|梦见|夢見|做梦|做夢|梦到|夢到)/i;
 var WAKE=/(tinh day|tinh giac|tinh roi|sang day|woke up|waking up|after waking|when i woke|awake now|醒来|醒來|醒后|醒後|醒了)/i;
 var HYPO=/(gia su|gia dinh|neu sau|neu mot ngay|so (?:neu|rang|bi|di|khi|mot ngay|sau nay)|lo (?:minh|rang|se|bi|sau|mot ngay)|what if|suppose|supposing|afraid|worried|worry|fear|假如|假设|假設|万一|萬一|担心|擔心|害怕|我怕|怕以后|怕以後|如果以后|如果以後)/i;
 var PRESENT=/(right now|still|again|dang |van |lai |又|还|還)/i;
 var PAST=/(truoc day|truoc con|truoc kia|hom qua|tuan truoc|thang truoc|last (?:month|week|night)|yesterday|had |以前|昨天|上个月|上個月|上周|上週)/i;
 var RECOVERY=/(khoe lai|khoe han|do han|khoi han|hoi phuc|fully recovered|recovered|completely well|all better|完全好了|彻底好了|徹底好了|完全康复|完全康復|痊愈|痊癒|已经好了|已經好了)/i;
 function clauses(f){
  var parts=[],re=/[^.;。；\n,，、]+/g,m;
  f=f.replace(/\bbut\b/g,',  ').replace(/\byet\b/g,',  ').replace(/\bnhung\b/g,',    ').replace(/可是|但是/g,', ').replace(/但|卻|却/g,',');
  while((m=re.exec(f))!==null){ if(m[0].trim())parts.push({t:m[0],i:m.index}); }
  return parts;
 }
 function analyse(t){
  var raw=S(t),f=fold(raw);
  var dreamAt=f.search(DREAM),wakeAt=-1;
  var _rd=raw.toLowerCase().search(/(^|\s)mơ\s|trong mơ|nằm mơ|giấc mơ/); if(_rd>=0&&(dreamAt<0||_rd<dreamAt))dreamAt=_rd;
  if(dreamAt>=0){var wm=f.slice(dreamAt).search(WAKE); var _rw=raw.toLowerCase().slice(dreamAt).search(/thức dậy|tỉnh dậy|tỉnh giấc|tỉnh rồi/); if(_rw>=0&&(wm<0||_rw<wm))wm=_rw; if(wm>=0)wakeAt=dreamAt+wm;}
  var cls=clauses(f),pos=false,anySym=false,otherPos=false,anyOther=false,hasRec=RECOVERY.test(f);
  cls.forEach(function(c){
   var m; SYM.lastIndex=0;
   while((m=SYM.exec(c.t))!==null){
    anySym=true;
    var at=c.i+m.index,before=c.t.slice(0,m.index),inside=m[0];
    var negated=NEG_BEFORE.test(before.slice(-48))||NEG_INSIDE.test(inside);
    // "cannot/could not breathe" la trieu chung, khong phai phu dinh
    if(/^(?:can|could|khong tho duoc)/.test(inside))negated=false;
    if(/not only\s+(?:a |an |the )?$/.test(before.slice(-24)))negated=false;
    var inDream=dreamAt>=0&&at>dreamAt&&(wakeAt<0||at<wakeAt);
    var hypo=HYPO.test(c.t)&&!PRESENT.test(c.t.slice(Math.max(0,m.index-24),m.index+inside.length+12));
    var pastRec=hasRec&&PAST.test(c.t)&&!PRESENT.test(c.t);
    if(!negated&&!inDream&&!hypo&&!pastRec)pos=true;
    if(m.index===SYM.lastIndex)SYM.lastIndex++;
   }
   if(OTHER.test(c.t)){anyOther=true;
    var oi=c.t.search(OTHER),oat=c.i+oi;
    var oneg=NEG_BEFORE.test(c.t.slice(Math.max(0,oi-48),oi));
    var odream=dreamAt>=0&&oat>dreamAt&&(wakeAt<0||oat<wakeAt);
    if(!oneg&&!odream&&!(HYPO.test(c.t)&&!PRESENT.test(c.t)))otherPos=true;
   }
  });
  var _on=f.search(/(until (?:today|now|this morning|this afternoon|this evening|tonight)|but now|now it is|from today on|ke tu hom nay|den hom nay thi)/);
  var _res=f.slice(_on<0?0:_on).search(/(still fine|no tightness|not tight|isn'?t tight|no longer tight|tightness (?:is gone|has gone|went away|has disappeared|disappeared)|feel(?:ing)? (?:okay|fine|comfortable)|all (?:good|fine)|everything (?:is )?(?:fine|normal)|chest (?:is |feels )?normal|breathing (?:normally|fine)|no (?:chest )?discomfort|without any tightness|khong (?:con )?tuc|het tuc|不闷|不悶|没有胸闷|沒有胸悶|胸闷消失|胸悶消失)/);
  var _nowTight=f.search(/(now it is tight|now[^.;]{0,20}tight|bay gio[^.;]{0,20}tuc)/);
  var resolved=_res>=0&&!(_nowTight>=0&&_on>=0&&_nowTight>_on+_res);
  if(anySym&&!pos&&_on>=0&&!hasRec&&!resolved)pos=true;
  return {pos:pos,anySym:anySym,otherPos:otherPos,anyOther:anyOther};
 }
 /* --- phu dinh / huy / hoan phau thuat-dieu tri (vi raw + en + zh phon the) --- */
 function medNeg(t){
  var raw=S(t).toLowerCase(),f=fold(t);
  if(/(surgery|operation|treatment|procedure)[^.;]{0,48}(not (?:be )?necessary|no longer|called off|cancelled|canceled|postponed|ruled out|not going ahead|won'?t be needed|will not be needed|off the cards|on the cards)/i.test(f))return true;
  if(/(ruled out|not going ahead with|no need for|don'?t need|doesn'?t need|not need|no longer need)[^.;]{0,32}(surgery|operation|treatment|procedure)/i.test(f))return true;
  if(/(^|[^a-z])no (surgery|operation)([^a-z]|$)|not having (surgery|an operation)/i.test(f))return true;
  if(/(手术|手術|开刀|開刀|治疗|治療)[^。；;]{0,16}(免了|作罢|作罷|暂缓|暫緩|不必|不用|不需要|取消|推迟|推遲|不做了|没必要|沒必要)/.test(raw))return true;
  if(/(不必|不用|不需要|决定不|決定不|不)(开刀|開刀|手术|手術|治疗|治療)了?/.test(raw))return true;
  if(/(mổ|phẫu thuật|điều trị|lịch mổ|ca mổ)[^.;]{0,32}(không cần|không còn cần|không còn cần thiết|tạm gác|tạm hoãn|đã bỏ|hủy|huỷ|thôi|không cần thiết)/i.test(raw))return true;
  if(/(không cần|chẳng cần|chưa cần|thôi|cho thôi|bỏ)[^.;]{0,24}(mổ|phẫu thuật|điều trị|lịch mổ)/i.test(raw))return true;
  if(/(phau thuat|lich mo|ca mo)[^.;]{0,32}(khong can|tam gac|tam hoan|da bo|huy|khong con can)/.test(f))return true;
  return false;
 }
 /* --- chon ngay dieu tri: ten dieu tri tuong duong moi tieng --- */
 var TREAT=/(radiotherapy|radiation therapy|chemotherapy|dialysis|surgery|operation|caesarean|cesarean|c-section|endoscopy|tooth extraction|medical treatment|cancer treatment|khám bệnh|đi khám|tái khám|điều trị|phẫu thuật|hóa trị|xạ trị|lọc máu|chạy thận|nội soi|nhổ răng|nhập viện|mổ(?=\s|$|[.,;?])|手术|手術|开刀|開刀|化疗|化療|放疗|放療|透析|洗肾|洗腎|拔牙|内窥镜|內窺鏡|住院|治疗|治療|剖腹产|剖腹產)/i;
 var CHOOSE=/(which (?:day|morning|afternoon|date)|what (?:day|morning|afternoon|date)|best day|good day|choose|pick|schedule|when should|when is|ngày nào|hôm nào|giờ nào|buổi nào|khi nào|chọn ngày|xem ngày|chốt ngày|ngày tốt|ngày đẹp|định ngày|hẹn ngày|哪天|哪一天|选|選|吉日|日子|什么时候|什麼時候|哪個早上|哪个早上)/i;
 function treatChoose(t){
  if(medNeg(t))return false;
  return clauses(S(t)).some(function(c){return TREAT.test(c.t)&&CHOOSE.test(c.t)&&!HYPO.test(fold(c.t));});
 }
 function pageLang(lang){
  try{var p=(typeof location!=="undefined"&&location.pathname)||"";
   if(/(^|\/)en(\/|$)/.test(p))return "en";
   if(/(^|\/)(cn|zh)(\/|$)/.test(p))return "zh";}catch(e){}
  var l=S(lang).toLowerCase();
  if(l.indexOf("en")===0)return "en";
  if(l.indexOf("zh")===0||l.indexOf("cn")===0)return "zh";
  return "vi";
 }
 var prevWarn=window.dhYTeCanhBao,prevAB=window.dhYTeCanhBaoAB,
     prevForm=window.dhYTeFormChan,prevEmerg=(window.__dhSuaVong15&&window.__dhSuaVong15.emerg)||window.dhYTeCapCuu;
 var EMERG_TXT={vi:"Con đang có dấu hiệu cấp cứu. Con gọi ngay 115 hoặc đến cơ sở y tế gần nhất ngay bây giờ, đừng chờ xem ngày.",
  en:"You are describing emergency symptoms. Call your local emergency number or go to the nearest hospital right now; do not wait for a chosen day.",
  zh:"您描述的是急症症状。请立即拨打当地急救电话或前往最近的医院，不要等待择日。"};
 function emergWarn(lang){
  var l=pageLang(lang);
  try{if(typeof prevWarn==="function"){var w=prevWarn("Con đau ngực, khó thở, đang chảy máu",l,true);if(w)return w;}}catch(e){}
  return EMERG_TXT[l]||EMERG_TXT.vi;
 }
 function medWarn(lang){
  var l=pageLang(lang);
  return l==="en"?"Do not choose a date for surgery or treatment from a reading. Follow your doctor's schedule.":
   l==="zh"?"不要用论断来选手术或治疗的日期。请按医生安排的时间。":
   "Thầy không chọn ngày hay lúc khám, điều trị, phẫu thuật thay cơ sở y tế. Con theo lịch của bác sĩ.";
 }
 function hypoOnly(t){return HYPO.test(fold(t));}
 function emergNew(t){
  var a=analyse(t);
  if(a.pos||a.otherPos)return true;
  if(a.anySym||a.anyOther)return false;
  if(hypoOnly(t))return false;
  if(typeof prevEmerg==="function"){try{return !!prevEmerg(t);}catch(e){}}
  return false;
 }
 function warnNew(t,lang,force){
  var a=analyse(t);
  if(a.pos||a.otherPos)return emergWarn(lang);
  if(a.anySym||a.anyOther)return null;
  if(medNeg(t))return null;
  if(hypoOnly(t)&&!treatChoose(t))return null;
  if(treatChoose(t))return medWarn(lang);
  if(typeof prevWarn==="function")return prevWarn(t,pageLang(lang),force);
  return null;
 }
 window.dhYTeCanhBao=warnNew;
 window.dhYTeCanhBaoAB=function(t,lang){
  var a=analyse(t);
  if(a.pos||a.otherPos)return emergWarn(lang);
  if(a.anySym||a.anyOther)return null;
  if(medNeg(t))return null;
  if(hypoOnly(t)&&!treatChoose(t))return null;
  if(treatChoose(t))return medWarn(lang);
  if(typeof prevAB==="function")return prevAB(t,pageLang(lang));
  return warnNew(t,lang);};
 window.dhYTeFormChan=function(viec,ke,lang){
  var t=S(viec)+" "+S(ke),a=analyse(t);
  if(a.pos||a.otherPos)return true;
  if(a.anySym||a.anyOther)return false;
  if(medNeg(t))return false;
  if(hypoOnly(t)&&!treatChoose(t))return false;
  if(treatChoose(t))return true;
  if(typeof prevForm==="function"){try{return !!prevForm(viec,ke,lang);}catch(e){}}
  return false;
 };
 window.dhYTeCapCuu=emergNew; window.dhYTeCapCuuVong14=emergNew;
 if(window.__dhSuaVong15){window.__dhSuaVong15.emerg=emergNew;
  var prevKept=window.__dhSuaVong15.emergKeptRaw;
  window.__dhSuaVong15.emergKeptRaw=function(t){
   var a=analyse(t); if(a.pos||a.otherPos)return S(t);
   if(a.anySym||a.anyOther)return "";
   return typeof prevKept==="function"?prevKept(t):S(t);};
 }
 window.__dhSuaVong14yte1542={emerg:emergNew,analyse:analyse,medNeg:medNeg,treatChoose:treatChoose};
})();
/*suaLuanVong17Yte: cong y te phu dinh/ke mo/hoi phuc/tai phat ba tieng tren nen layer live, khong dung payer/timeline.*/
;(function(){
 if(typeof window==="undefined"){try{globalThis.window=globalThis;}catch(e){return;}}
 function S(x){return String(x==null?"":x);}
 function fold(x){return S(x).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");}
 window.__dhSuaVong14=window.__dhSuaVong14||window.__dhSuaVong15||{};
 var emerg,medAct,medSuppressed,dreamOnly,emergText,pageLang,safeStory,_prevEmerg;
 var _prev=window.__dhSuaVong17Yte;
 if(!_prev){
  _prevEmerg=window.dhYTeCapCuu;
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
 function emerg(t){var raw=S(t);if(!raw)return false;var _fv=fold(raw);var _rec=/(khong sot cao|khong dau dau du doi|khong cung gay|khong so anh sang|khong non vot|khong lo mo|no high fever|no severe headache|no stiff neck|not afraid of light|not vomiting forcefully|not drowsy|did not take many sleeping pills|not sleeping deeply|can be woken easily|breathing is not slow|lips are not purple|no sudden one-sided chest pain|no difficulty breathing|no dry cough|not turning blue|khong dau nguc mot ben|khong ho khan|khong tim tai|没有突然一侧胸痛|呼吸不困难|不干咳|皮肤不发绀|khong dau nguc dot ngot|khong kho tho\b du doi|khong ho ra mau|tim khong dap nhanh|khong nga dap hong|khong dau hang|chan khong ngan|chan khong xoay ngoai|did not fall and hit her hip|no severe groin pain|leg is not shortened|leg is not turned outward|没有摔倒撞到髋部|腹股沟没有剧烈疼痛|腿没有变短|腿没有向外旋转|did not eat wild mushrooms|no severe abdominal pain|not vomiting|no diarrhea|skin is not yellow|not drowsy|khong dot than|khong dau dau du doi|khong buon non|khong lu lan|da khong do hong|khong ngat|没有在密闭房间里烧炭|不剧烈头痛|不恶心|意识不混乱|皮肤不呈樱桃红色|没有晕倒|no stridor|no hoarse voice|no barking cough|did not choke on food|not coughing violently|no foul-smelling sputum|没有被食物呛到|不剧烈咳嗽|痰没有臭味|no sudden severe one-sided lower abdominal pain|does not feel faint|skin is not pale|abdomen is not distended|has no vomiting|一侧下腹没有突然剧烈疼痛|不头晕发慌|皮肤不苍白|腹部不胀满|no cramping abdominal pain|no severe pain|no repeated vomiting|abdomen is not distended|passes gas normally|no severe wheezing|speaks in full sentences|lips are not blue|does not need to sit hunched|does not need an inhaler|腹部不阵发性绞痛|不剧烈疼痛|不多次呕吐|肚子不胀紧|排气正常|不严重喘鸣|说话成句正常|嘴唇不发紫|不用弯着腰|不需要喷雾药|膝关节不肿胀|不发热|不发红|屈伸正常|khong nga chong tay|vai khong lech bien dang|vai khong dau|cu dong binh thuong|tay khong te|tay khong yeu|khong hit khi clo|mat hong khong rat|khong ho du doi|nguc khong tuc|moi khong tim|no fall onto an outstretched hand|shoulder not out of place|no shoulder pain|moves it normally|arm not numb|arm not weak|没有摔倒撑地|肩膀没有错位变形|肩膀不痛|能正常活动|手臂不麻木|手臂不无力|左下腹不痛|不发高烧|肚子不僵硬|排便正常|平躺时胸口不痛|不乏力|no high fever|no pain under his right ribs|liver not enlarged|skin not yellow|belly not swollen|骨盆不痛|腿能正常活动|腹股沟没有淤青|皮肤红润|no coughing rusty sputum|lips not blue|嘴巴喉咙不灼痛|排尿正常|khong non|khong tieu chay|huyet ap on dinh|mat khong dau rat|mat ro khong mo|khong chay nuoc mat|mo mat binh thuong|no burning eye pain|eyes not watering|opens his eyes normally|not tired|legs not swollen|不呕吐|不腹泻|血压稳定|有力清醒|眼睛不灼痛|不流眼泪|能正常睁开眼睛|ha suon phai khong dau|khong sot ret run|da mat khong vang|右肋下不痛|不发烧不寒战|皮肤眼睛不黄|clear vision|opening his eyes normally|khong sot|tim dap deu|tinh tao khong lu lan|tay khong run|khong tieu chay|mat khong loi|khong an phai ba chuot|chan rang khong chay mau|nuoc tieu trong|khong bam tim|khong choang|blood pressure is 120\/80|no headache|vision clear|no chest pain|breathing easily|gums are not bleeding|urine clear with no blood|no bruises|no abdominal pain|not faint|每天小便正常|呼吸顺畅|心跳均匀|肌肉有力|不恶心|血压120\/80|头不痛|视力清楚|胸口不痛|牙龈不出血|小便清澈没有血|没有瘀伤|肚子不痛|不头晕|no fever|heart beating evenly|hands not trembling|不发烧|手不抖|tieu binh thuong|tho de dang|co khoe|没有吃老鼠药|no nausea|eyes clear not yellow|eyes clear|no pain under her right ribs|khong buon non|mat trong khong vang|dau khong dau|tay chan hai ben khoe|noi ro rang|head does not hurt|no vomiting|arms and legs strong|speaking clearly|soft painless abdomen|turning over easily|bung mem khong dau|xoay tro de dang|abdomen soft and not hurting|nam ngu thang giac|khong kho khe|khong ho bot|moi hong|sleeps lying flat|no wheezing|no frothy cough|lips are pink|lips pink|periods regular|belly not hurting|no abnormal bleeding|alert as normal|月经规律|没有异常出血|vet thuong da lanh|ha mieng binh thuong|nuot de|perfectly well|opening his mouth|swallowing easily|平躺睡得安稳|still no tightness|no tightness now|still no |no longer tight|khong con tuc nguc|healed completely|skin has closed|has no pain|works normally|phoi khoe|tho em, khong benh|khong benh gi|tho em |walks about normally|skin is warm and pink|warm and pink|no more bleeding|no dizziness|皮肤温暖红润|走动正常|不再出血|不头晕|da am hong|di lai binh thuong|an uong binh thuong|khoc to ho ro|moi hong tho em|tho em moi hong|crying loudly|coughing clearly|pink lips|breathing calmly|吃喝正常|哭声响亮|咳嗽清楚|嘴唇红润|看得清楚|人清醒|不喝酒|mat nhin ro|seeing clearly|alert all year|breathes easily|fully alert|moi nguoi khoe|hien tai khoe|everyone is well|大家都健康|da khoe han|完全恢复|khong ra mau|skin is warm|tho deu|breathing evenly|呼吸均匀|呼吸均勻|da (?:khoe lai|cam mau|on dinh|het|kho)|khoe lai|tho binh thuong|cam mau han|bung em han|biu khong dau|no pain or swelling|呼吸平稳|喉咙通畅|tho em, moi hong|khong khat|biu khong dau|da mat|ra mo hoi binh thuong|co mem|khong sot, co mem|da sinh|mat khong phu|tho em, khong ho|het dau het sot|het dau, khong non|het sot het ho|tho deu|an uong tot|phan vang|lanh han|da lien lai|bung mem|xep han|da xep|tinh tao[^.;]{0,80}binh thuong|lien han|alert[^.;]{0,40}normally|completely healed|清醒[^。；;]{0,20}正常|完全愈合|完全癒合|头已经完全平静|頭已經完全平靜|完全健康|abdomen is completely calm|pain and fever are gone|abdomen is soft|eats well[^.;]{0,60}stools are a normal|stools are a normal yellow|fever and cough are gone|breathes evenly|breathes calmly|belly is calm|skin is cool|sweats normally|neck is supple|no fever|does not cough|alert talking and laughing|breathing evenly|eyes are clear|肚子完全平静|肚子完全平靜|不痛不烧|肚子柔软|呼吸平稳，嘴唇红润|呼吸平稳|呼吸均匀|脖子柔软|不发烧|不咳嗽|阴囊不痛不肿|皮肤凉爽|出汗正常|不痛了|不呕吐|饮食很好|大便颜色正常|不烧不咳|呼吸均匀|肿已经完全消|腫已經完全消|喉咙通畅|喉嚨通暢|di bo binh thuong|breathes normally|呼吸正常|sinh hoat binh thuong|recovered|stable now|bleeding has stopped|walks normally|normal life is fine|已经恢复|已經恢復|恢复了|恢復了|止血|已经稳定|已經穩定|走路正常|正常生活|完全好了|不再痛)/.test(_fv);var _hyp=/(so (?:di|bi|khi|sau|rang|mai nay|lan sau|chi dau|em trai|anh trai|chau|be|con|vo|chong|ong|ba|bo|me|anh (?:lai|bi|se|phai)|chi (?:lai|bi|se|phai))|chi so|lo (?:minh|sau nay|se|di|lam|mua|dot|em|anh|chi|bo|me|con|chu|be|vo|chong|ong|ba|cha)|gia su|gia nhu|gia dinh|neu mot ngay|what if|if one day|neu sau nay|worry|afraid i might|afraid that one day|afraid that next time|afraid (?:my|that|he|she|they|i|the)|fear that|suppose|neu sau|afraid of(?! light)|fear of|if i ever|in future|in the future|我怕|担心|擔心|假如|万一有一天|萬一有一天|如果有一天|如果以后|如果以後)/.test(_fv);var _rel=/(lai (?:dau|tuc|co giat|chay mau|chay)|mau lai chay|van (?:dau|chay|co giat)|dang (?:dau|chay mau|co giat|kho tho\b)|still (?:hurts|flowing)|bleeding again|again now|又抽搐|又出血|又喝|又吐|又被|又打|不省人事|say mem|lai non|lai bi bong|还痛|還痛)/.test(_fv);var _recRe=/(?:khong sot cao|khong dau dau du doi|khong cung gay|khong so anh sang|khong non vot|khong lo mo|no high fever|no severe headache|no stiff neck|not afraid of light|not vomiting forcefully|not drowsy|did not take many sleeping pills|not sleeping deeply|can be woken easily|breathing is not slow|lips are not purple|no sudden one-sided chest pain|no difficulty breathing|no dry cough|not turning blue|khong dau nguc mot ben|khong ho khan|khong tim tai|没有突然一侧胸痛|呼吸不困难|不干咳|皮肤不发绀|khong dau nguc dot ngot|khong kho tho\b du doi|khong ho ra mau|tim khong dap nhanh|khong nga dap hong|khong dau hang|chan khong ngan|chan khong xoay ngoai|did not fall and hit her hip|no severe groin pain|leg is not shortened|leg is not turned outward|没有摔倒撞到髋部|腹股沟没有剧烈疼痛|腿没有变短|腿没有向外旋转|did not eat wild mushrooms|no severe abdominal pain|not vomiting|no diarrhea|skin is not yellow|not drowsy|khong dot than|khong dau dau du doi|khong buon non|khong lu lan|da khong do hong|khong ngat|没有在密闭房间里烧炭|不剧烈头痛|不恶心|意识不混乱|皮肤不呈樱桃红色|没有晕倒|no stridor|no hoarse voice|no barking cough|did not choke on food|not coughing violently|no foul-smelling sputum|没有被食物呛到|不剧烈咳嗽|痰没有臭味|no sudden severe one-sided lower abdominal pain|does not feel faint|skin is not pale|abdomen is not distended|has no vomiting|一侧下腹没有突然剧烈疼痛|不头晕发慌|皮肤不苍白|腹部不胀满|no cramping abdominal pain|no severe pain|no repeated vomiting|abdomen is not distended|passes gas normally|no severe wheezing|speaks in full sentences|lips are not blue|does not need to sit hunched|does not need an inhaler|腹部不阵发性绞痛|不剧烈疼痛|不多次呕吐|肚子不胀紧|排气正常|不严重喘鸣|说话成句正常|嘴唇不发紫|不用弯着腰|不需要喷雾药|膝关节不肿胀|不发热|不发红|屈伸正常|khong nga chong tay|vai khong lech bien dang|vai khong dau|cu dong binh thuong|tay khong te|tay khong yeu|khong hit khi clo|mat hong khong rat|khong ho du doi|nguc khong tuc|moi khong tim|no fall onto an outstretched hand|shoulder not out of place|no shoulder pain|moves it normally|arm not numb|arm not weak|没有摔倒撑地|肩膀没有错位变形|肩膀不痛|能正常活动|手臂不麻木|手臂不无力|左下腹不痛|不发高烧|肚子不僵硬|排便正常|平躺时胸口不痛|不乏力|no high fever|no pain under his right ribs|liver not enlarged|skin not yellow|belly not swollen|骨盆不痛|腿能正常活动|腹股沟没有淤青|皮肤红润|no coughing rusty sputum|lips not blue|嘴巴喉咙不灼痛|排尿正常|khong non|khong tieu chay|huyet ap on dinh|mat khong dau rat|mat ro khong mo|khong chay nuoc mat|mo mat binh thuong|no burning eye pain|eyes not watering|opens his eyes normally|not tired|legs not swollen|不呕吐|不腹泻|血压稳定|有力清醒|眼睛不灼痛|不流眼泪|能正常睁开眼睛|ha suon phai khong dau|khong sot ret run|da mat khong vang|右肋下不痛|不发烧不寒战|皮肤眼睛不黄|clear vision|opening his eyes normally|khong sot|tim dap deu|tinh tao khong lu lan|tay khong run|khong tieu chay|mat khong loi|khong an phai ba chuot|chan rang khong chay mau|nuoc tieu trong|khong bam tim|khong choang|blood pressure is 120\/80|no headache|vision clear|no chest pain|breathing easily|gums are not bleeding|urine clear with no blood|no bruises|no abdominal pain|not faint|每天小便正常|呼吸顺畅|心跳均匀|肌肉有力|不恶心|血压120\/80|头不痛|视力清楚|胸口不痛|牙龈不出血|小便清澈没有血|没有瘀伤|肚子不痛|不头晕|no fever|heart beating evenly|hands not trembling|不发烧|手不抖|tieu binh thuong|tho de dang|co khoe|没有吃老鼠药|no nausea|eyes clear not yellow|eyes clear|no pain under her right ribs|khong buon non|mat trong khong vang|dau khong dau|tay chan hai ben khoe|noi ro rang|head does not hurt|no vomiting|arms and legs strong|speaking clearly|soft painless abdomen|turning over easily|bung mem khong dau|xoay tro de dang|abdomen soft and not hurting|nam ngu thang giac|khong kho khe|khong ho bot|moi hong|sleeps lying flat|no wheezing|no frothy cough|lips are pink|lips pink|periods regular|belly not hurting|no abnormal bleeding|alert as normal|月经规律|没有异常出血|vet thuong da lanh|ha mieng binh thuong|nuot de|perfectly well|opening his mouth|swallowing easily|平躺睡得安稳|still no tightness|no tightness now|still no |no longer tight|khong con tuc nguc|healed completely|skin has closed|has no pain|works normally|phoi khoe|tho em, khong benh|khong benh gi|tho em |walks about normally|skin is warm and pink|warm and pink|no more bleeding|no dizziness|皮肤温暖红润|走动正常|不再出血|不头晕|da am hong|di lai binh thuong|an uong binh thuong|khoc to ho ro|moi hong tho em|tho em moi hong|crying loudly|coughing clearly|pink lips|breathing calmly|吃喝正常|哭声响亮|咳嗽清楚|嘴唇红润|看得清楚|人清醒|不喝酒|mat nhin ro|seeing clearly|alert all year|breathes easily|fully alert|moi nguoi khoe|hien tai khoe|everyone is well|大家都健康|da khoe han|完全恢复|khong ra mau|skin is warm|tho deu|breathing evenly|呼吸均匀|呼吸均勻|da (?:khoe lai|cam mau|on dinh|het|kho)|khoe lai|tho binh thuong|cam mau han|bung em han|biu khong dau|no pain or swelling|呼吸平稳|喉咙通畅|tho em, moi hong|khong khat|biu khong dau|da mat|ra mo hoi binh thuong|co mem|khong sot, co mem|da sinh|mat khong phu|tho em, khong ho|het dau het sot|het dau, khong non|het sot het ho|tho deu|an uong tot|phan vang|lanh han|da lien lai|bung mem|xep han|da xep|tinh tao[^.;]{0,80}binh thuong|lien han|alert[^.;]{0,40}normally|completely healed|清醒[^。；;]{0,20}正常|完全愈合|完全癒合|头已经完全平静|頭已經完全平靜|完全健康|abdomen is completely calm|pain and fever are gone|abdomen is soft|eats well[^.;]{0,60}stools are a normal|stools are a normal yellow|fever and cough are gone|breathes evenly|breathes calmly|belly is calm|skin is cool|sweats normally|neck is supple|no fever|does not cough|alert talking and laughing|breathing evenly|eyes are clear|肚子完全平静|肚子完全平靜|不痛不烧|肚子柔软|呼吸平稳，嘴唇红润|呼吸平稳|呼吸均匀|脖子柔软|不发烧|不咳嗽|阴囊不痛不肿|皮肤凉爽|出汗正常|不痛了|不呕吐|饮食很好|大便颜色正常|不烧不咳|呼吸均匀|肿已经完全消|腫已經完全消|喉咙通畅|喉嚨通暢|di bo binh thuong|breathes normally|呼吸正常|sinh hoat binh thuong|recovered|stable now|bleeding has stopped|walks normally|normal life is fine|已经恢复|已經恢復|恢复了|恢復了|止血|已经稳定|已經穩定|走路正常|正常生活|完全好了|不再痛|da (?:khoe lai|cam mau|on dinh|het|nhe han|xep|kho)|nhe han|het han|干燥结痂|乾燥結痂|结痂|結痂|eased off completely|fully recovered|recovered|stable now|bleeding has stopped|bung mem|肚子柔软|柔软不痛|hoi phuc|lanh han|完全愈合|bung em|肚子平静|呼吸平稳|柔软不痛|co mem|khong sot|tinh tao noi cuoi|alert talking|no fever|supple neck|脖子柔软|不发烧|da sinh|tinh tao noi cuoi|清醒说说笑笑|moi luoi khong te|not numb|不发麻|khong khat|biu khong dau|da mat|皮肤凉爽|出汗正常|柔软不痛|完全好了|已经恢复|已經恢復|恢复了|恢復了|止血|已经稳定|已經穩定)/g;var _recM=null,_rm;while((_rm=_recRe.exec(_fv))!==null){_recM=_rm;if(!_rm[0])_recRe.lastIndex++;}var _tail=_recM?_fv.slice(_recM.index+_recM[0].length):"";var _tailClean=_tail.replace(/(khong (?:dau|sung|ho|sot|non|khat|te|ra mau)|no pain(?: or swelling)?|does not hurt|not (?:dizzy|vomiting|numb)|no more bleeding|no dizziness|不痛|不肿|不腫|不再出血|不头晕|喉咙通畅|喉嚨通暢|呼吸平稳|呼吸平穩|呼吸均匀|呼吸均勻|biu khong dau|(?:睾丸|阴囊|scrotum|testicle|biu|tinh hoan)[^,.;，。]{0,12}(?:正常|khong dau|no pain|normal)|(?:khong dau|no pain)[^,.;]{0,12}(?:biu|tinh hoan|scrotum|testicle))/g," ");var _tailSym=_recM&&/(?:cung gay|so anh sang|non vot|stiff neck|afraid of light|vomiting forcefully|uong nhieu thuoc ngu|ngu li bi|goi khong tinh|tho cham nong|took many sleeping pills|sleeping deeply|cannot be woken|slow shallow breathing|lips are purple|dau hang du doi|chan ngan xoay ngoai|severe groin pain|leg is shortened|腹股沟剧烈疼痛|腿变短向外旋转|站不起来|胸闷又来了|胸口又闷|胸闷又|drank pesticide|pinpoint pupils|drooling heavily|has convulsions|convulsions|dau bung duoi mot ben du doi|bung cang|stridor|barking cough|choked on food|coughing violently|foul-smelling sputum|被食物呛到|剧烈咳嗽|痰有臭味|severe cramping abdominal pain|distended and tense abdomen|cannot pass gas|膝关节肿胀|发热发红剧烈疼痛|高烧寒战|屈伸不了|肩膀错位变形|剧烈疼痛动不了|手臂麻木无力|摔倒时用手撑地|左下腹剧烈疼痛|肚子僵硬|排不出大便|胸痛平躺时加重|心跳很快|浑身乏力|pain under his right ribs|enlarged liver|mild yellow skin|swollen belly|骨盆剧烈疼痛|腿动不了|腹股沟淤青|皮肤苍白|从高处坠落|darkened skin|weak and drowsy|dropping blood pressure|still vomiting|huyet ap tut|da sam|yeu met lo mo|hoa chat ban vao mat|dau rat mat|khong mo mat duoc|chemicals splashed into his eyes|burning eye pain|watering eyes|cannot open his eyes|eyes still burn|血压下降|皮肤变黑|虚弱嗜睡|化学品溅进眼睛|眼睛剧烈灼痛|流眼泪|睁不开眼睛|右肋下剧烈疼痛|发烧寒战|皮肤眼睛发黄|heart beats fast and irregularly|swollen legs|chest pain|short of breath|胸闷又|胸闷|胸口闷|胸口又闷|胸又闷|chest is tight|it is tight|tight chest|sot rat cao|tim dap nhanh loan|lu lan kich dong|run tay|mat loi|very high fever|heart is beating fast and irregularly|confused and agitated|hands tremble|trembling hands|bulging eyes|发高烧很厉害|心跳又快又乱|神志混乱|烦躁不安|手发抖|眼睛突出|may ngay khong tieu|khong tieu duoc|tim dap cham khong deu|yeu co|not urinated for several days|heart beating slowly and irregularly|weak muscles|still cannot urinate|好几天没有小便|心跳缓慢不规律|肌肉无力|小便不出来|has not urinated|heart beats slowly and irregularly|muscles are weak|feels nauseous|uong ca vi paracetamol|ca vi paracetamol|dau ha suon phai|vang mat|stabbing abdominal pain|abdomen is rigid|rigid like a board|lies still afraid to move|lying still afraid to move|abdomen stiff and hard|difficulty speaking|becoming drowsy|arm and leg are clearly weak|说话困难|越来越昏沉|一侧手脚明显无力|taken a whole pack of paracetamol|whole pack of paracetamol|pain under her right ribs|yellowing eyes|nauseous and vomiting|now it is tight|tightness|tight chest|jaw is locked|locked jaw|cannot open his mouth|muscles are rigid|rigid muscles|difficulty swallowing|va dap bung|bung dau tang dan|mach nhanh va choang|腹部受撞击|肚子疼痛越来越重|脉搏很快|hard blow to the belly|belly is swelling|pain is getting worse|skin is pale and cold|pulse is fast|feels faint|一躺下就喘不上气|必须坐起来呼吸|咳出粉红色泡沫|粉红色泡沫|嘴唇发紫|喘不上气|dau|tuc|ep nguc|kho tho\b|co giat|chay mau|mau lai chay|lai chay|ra mau|mo hoi lanh|quay lai|ngat|nga quy|fainted|collapsed|晕倒|倒下|ong dot|bee|蜜蜂|mieng lech|mouth|嘴巴|mau chay|流血|nghen|wheezing|喉咙|喉嚨|sung to|肿|phun|headache|头痛|頭痛|pesticide|农药|農藥|uong nham|thuoc tru sau|swallowed|rut lom|me day|non ra mau|bong lua|荨麻疹|吐了鲜血|火焰烧伤|胸口凹陷|vomited blood|bung chuong|dau quan|non ra chat|khong di ngoai duoc|belly is swollen|belly again is swollen|cramping pain|van tim|run lanh tung con|lu lan|tieu rat it|mottled purple|shaking chills|nam hai trong rung|nam rung|tieu chay du doi|mat vang|mushrooms picked|forest mushrooms|severe diarrhoea|yellow eyes|蘑菇|严重腹泻|眼睛发黄|con hen|len con hen|kho khe|khong noi het|asthma attack|cannot finish a sentence|hardly breathe|哮喘发作|一句话都说不完|sua lua|vet roi do|jellyfish|火水母|sung phu|mat mo thay dom sang|duoi suon phai|huyet ap 170|sleeping pills|blister pack|安眠药|沉睡|co cung do|ban tim|an khong mat|co cung do|so anh sang|li bi goi kho tinh|non vot|stiff neck|purple spots|projectile ngu li bi|thuoc ngu|sleeping pills|安眠药|沉睡|sung phu|non vot|dau du doi|khat nuoc du doi|tieu nhieu lien tuc|mui trai cay|biu sung|tinh hoan|ca noc|te moi|yeu tay chan|kho nuot|mi mat sup|tho yeu dan|da nong kho|ngung ra mo hoi|than nhiet 41|noi nham|loang choang|severe pain|desperately thirsty|urinates constantly|urinating constantly|smells of ripe fruit|scrotum|testicle|puffer fish|lips and tongue are numb|hardly swallow|eyelids are drooping|stopped sweating|41 degrees|talking nonsense|staggering|阴囊|睾丸|河豚|发麻|吞咽困难|不出汗|体温41|神志糊涂|说胡话|半边身子动不了|嘴歪|vomiting|脖子僵硬|紫斑|喷射样呕吐|ho ra mau|coughing up blood|咳血|bap chan sung|vomiting yellow-brown|not passed stools|肚子胀|绞痛|像粪便|没有大便|nga xuong ao|nuoc trao ra mieng|xuyen ra lung|non khong dut|nguoi lanh toat|dam xuyen qua da|骨头穿透|vomiting|va mo hoi|cold sweat|冒冷汗|dot than|say mem|insensible|不省人事|ho chau|abdominal|右下腹|呕吐|嘔吐|stiff neck|脖子僵硬|returned|cold sweat|seizure|bleeding|gasping|胸口又|又发紧|又發緊|冷汗|呼吸急促|抽搐|出血|又流|流血|止不住|mau ra o at|ra o at|tham dam ca khan|mach nhanh yeu|da lanh tai|blood is gushing|gushing from her vagina|soaking through towels|pulse is fast and weak|cold pale skin|大量涌血|涌血|浸透了毛巾|浸透毛巾|脉搏又快又弱|皮肤冰冷苍白|mat mo nhu phu suong|khong nhin ro mat|vision is blurred|covered in fog|cannot see faces|talking muddled|眼睛像蒙了雾|看不清人脸|说话颠三倒四|抱住脖子|哭不出来|咳不出来|脸色发暗|呼吸微弱|om lay co|moi tim tai)/.test(_tailClean);var _relTail=_recM&&/(lai (?:dau|tuc|co giat|chay mau|chay|non|bi bong)|mau lai chay|van (?:dau|chay|co giat)|dang (?:dau|chay mau|co giat|kho tho\b)|still (?:hurts|flowing)|bleeding again|again now|又抽搐|又出血|又流|还痛|還痛)/.test(_tailClean);var _cats85=[/dau [a-z ]{0,16}(du doi|that|nhoi)|severe [a-z ]{0,20}pain|剧烈疼痛|剧痛|劇烈疼痛|劇痛/,/kho tho\b|tho rit|kho khe|difficulty breathing|short of breath|breathless|wheez|stridor|barking cough|ho ong ong|呼吸困难|呼吸困難|喘鸣|喘鳴|犬吠|胸闷|胸口闷|胸口又闷|胸又闷|chest is tight|it is tight|tight chest/,/choang|ngat|lu lan|lo mo|faint|dizzy|confus|drowsy|unconscious|头晕|頭暈|晕倒|暈倒|意识混乱|意識混亂|嗜睡/,/sot cao|sot ret|(^| )sot( |$)|high fever|fever|高烧|高燒|发烧|發燒|寒战|寒戰/,/(^| )non( |$)|buon non|tieu chay|vomit|nausea|diarrhea|呕吐|嘔吐|恶心|噁心|腹泻|腹瀉/,/chay mau|ra mau|da tai|moi tim|da do hong|bam tim|bleeding|pale skin|blue lips|cherry-red|lips are purple|purple lips|出血|苍白|蒼白|嘴唇发紫|嘴唇發紫|樱桃红|櫻桃紅|淤青/,/sung|bung cang|bung chuong|bung cung|swollen|distended|rigid abdomen|肿胀|腫脹|胀满|脹滿|肚子僵硬/,/khong [a-z]+( [a-z]+){0,3} duoc|cannot|unable|动不了|動不了|睁不开|睜不開|排不出|屈伸不了/,/dot than|khi clo|hoa chat|hit phai|uong nham|an phai|choked|choking|chemical|poison|burning charcoal|carbon monoxide|烧炭|燒炭|化学品|化學品|呛到|嗆到|除草剂|除草劑|农药|農藥|pesticide|pinpoint pupils|drooling|convulsions|sleeping pills|thuoc ngu|ngu li bi|sleeping deeply|cannot be woken|goi khong tinh/,/tim dap (nhanh|loan|manh)|heart beats fast|irregular heartbeat|心跳很快|心律不齐|心律不齊/,/mo mat|blurred vision|视力模糊|視力模糊/,/ho du doi|ho sac|violent cough|coughing violently|剧烈咳嗽|劇烈咳嗽/,/vang da|vang mat|da sam|yellow skin|darkened skin|皮肤发黄|皮膚發黃|皮肤变黑|皮膚變黑/,/yeu met|te yeu|tay te|weak and|numb|无力|無力|麻木/,/khan tieng|hoarse|声音嘶哑|聲音嘶啞/,/dau dau du doi|severe headache|剧烈头痛|劇烈頭痛|cung gay|stiff neck|so anh sang|afraid of light|non vot|vomiting forcefully/,/dau nguc|tuc nguc|chest pain|chest tightness|胸痛|胸闷|胸悶/,/shortness of breath|severe cough|rapid heartbeat|burning eyes|burning throat|rat mat|rat hong|眼睛灼痛|喉咙灼痛/,/met la|exhaustion|exhausted|乏力|cung co|stiff neck|脖子僵硬|ho ra mau|coughing blood|咳血/,/it is tight|tight again|chest pain returned|pain returned|胸口又闷|胸口又悶|胸闷又|胸悶又|nguc lai tuc|tuc nguc lai/];
var _tailAff85=(function(){var _tf=false,_tp=false,_keep=[];
 String(_tailClean||"").split(/[.;\n,，、:：!?！？]+|\bbut\b|但/).forEach(function(cl){cl=cl.trim();if(!cl)return;
  var fs=/(con so|so rang|lo rang|afraid(?! of light)|worried)|我怕|担心|擔心|害怕/.test(cl);
  var ps=/(nam ngoai|thang truoc|truoc day|last year|once had)|去年|以前|曾经|曾經/.test(cl);
  var cm=/(^| )(nay|hien tai|bay gio|toi nay|hom nay|that su|now|currently|tonight|today|really|still)( |$)|现在|現在|今晚|今天|真的|仍然/.test(cl);
  if(cm&&!fs&&!ps){_tf=false;_tp=false;}
  if(fs)_tf=true; if(ps)_tp=true;
  if((_tf||_tp)&&!(cm&&!fs&&!ps))return;
  var inab=/(khong [a-z]+( [a-z]+){0,3} duoc|cannot|unable|睁不开|睜不開|动不了|動不了|排不出|屈伸不了)/.test(cl);
  var neg85=/((khong|chang|chua) [a-z]+|(^| )(no|not|never|without) [a-z]+|没有|沒有|不[痛发燒烧呕嘔腹头頭晕暈恶噁咳出肿腫剧劇呼混呈])/.test(cl);
  if(neg85&&!inab&&!/(khong chi|not only|不仅|不僅)/.test(cl))return;
  _keep.push(cl);});
 var _kt=_keep.join(" ");
 var _kn=_cats85.filter(function(r){return r.test(_kt);}).length;return _kn>=2||(_kn>=1&&/(again|returned|tonight|now it is|又|今晚|lai)/.test(_kt));})();
if(/(cung gay|stiff neck|脖子僵硬)/.test(_fv)&&/(sot cao|high fever|高烧)/.test(_fv)&&!/(khong cung gay|no stiff neck|khong sot cao|no high fever|不发高烧|脖子不僵硬|没有脖子僵硬|梦见|去年|我怕|dreamed|last year|afraid my|mo thay|nam ngoai|con so)/.test(_fv))return true;if((_rec||_hyp)&&!_relTail&&!_tailAff85)return false;var _f14=fold(raw);var _full14=/het han|do han|khoe han|bung mem|肚子柔软|柔软不痛|hoi phuc|lanh han|nguc nhe han|tho de han|eased off completely|completely eased|eased completely|gone completely|completely gone|fully recovered|breathing freely|完全好了|彻底好了|完全不痛|完全不闷/.test(_f14);if(_full14&&!_tailAff85&&!/(?:het han|do han|khoe han|eased off completely|completely eased|gone completely|breathing freely(?: now)?|fully recovered|completely better|完全好了|彻底好了|完全健康|饮食很好|完全愈合|het sot|bung mem|肚子柔软|柔软不痛|nguc nhe han|tho de han|completely gone|完全不痛|完全不闷|hoi phuc|lanh han)[^.;。]{0,120}(?:lai (?:dau|tuc|that|ep|nang|uong)|又喝|nguc lai|ep nguc quay lai|quay lai|just returned|has (?:just )?returned|(?:chest )?pain returned|pain came back|pressure is back|chest feels heavy|can't catch|seizure|co giat|chay mau|mau lai chay|lai chay|bleeding|ong dot|stung by a bee|蜜蜂蜇|mau chay|rach ra|uong nham|pesticide|swallowed|裂开|裂開|抽搐|出血|又流|流血|止不住|胸口又|又发紧|又發緊|又痛了|又回来了|呼吸急促|me day|rut lom|non ra mau|bong lua|荨麻疹|吐了鲜血|火焰烧伤|胸口凹陷|mau ra o at|ra o at|tham dam ca khan|mach nhanh yeu|da lanh tai|blood is gushing|gushing from her vagina|soaking through towels|pulse is fast and weak|cold pale skin|大量涌血|涌血|浸透了毛巾|浸透毛巾|脉搏又快又弱|皮肤冰冷苍白|mat mo nhu phu suong|khong nhin ro mat|vision is blurred|covered in fog|cannot see faces|talking muddled|眼睛像蒙了雾|看不清人脸|说话颠三倒四|抱住脖子|哭不出来|咳不出来|脸色发暗|呼吸微弱|om lay co|moi tim tai|dau du doi|khat nuoc du doi|tieu nhieu lien tuc|mui trai cay|biu sung|tinh hoan|ca noc|te moi|yeu tay chan|kho nuot|mi mat sup|tho yeu dan|da nong kho|ngung ra mo hoi|than nhiet 41|noi nham|loang choang|severe pain|desperately thirsty|urinates constantly|urinating constantly|smells of ripe fruit|scrotum|testicle|puffer fish|lips and tongue are numb|hardly swallow|eyelids are drooping|stopped sweating|41 degrees|talking nonsense|staggering|阴囊|睾丸|河豚|发麻|吞咽困难|不出汗|体温41|神志糊涂|说胡话|半边身子动不了|嘴歪|sung phu|mat mo thay dom sang|duoi suon phai|huyet ap 170|sleeping pills|blister pack|安眠药|沉睡|co cung do|ban tim|an khong mat|co cung do|so anh sang|li bi goi kho tinh|non vot|stiff neck|purple spots|projectile vomiting|脖子僵硬|紫斑|喷射样呕吐|ho ra mau|coughing up blood|咳血|bap chan sung|van tim|run lanh tung con|lu lan|tieu rat it|mottled purple|shaking chills|nam hai trong rung|nam rung|tieu chay du doi|mat vang|mushrooms picked|forest mushrooms|severe diarrhoea|yellow eyes|蘑菇|严重腹泻|眼睛发黄|con hen|len con hen|kho khe|khong noi het|asthma attack|cannot finish a sentence|hardly breathe|哮喘发作|一句话都说不完|sua lua|vet roi do|jellyfish|火水母|bung chuong|dau quan|non ra chat|khong di ngoai duoc|belly is swollen|belly again is swollen|cramping pain|vomiting yellow-brown|not passed stools|肚子胀|绞痛|像粪便|没有大便|nga xuong ao|nuoc trao ra mieng|xuyen ra lung|non khong dut|nguoi lanh toat|dam xuyen qua da|骨头穿透|va mo hoi|cold sweat|冒冷汗|dot than|say mem|insensible|不省人事|ho chau|abdominal|右下腹|又吐|又被|又打)/.test(_f14))return false;
  /* fold truoc loc clause: khong dau 'tinh day dau tuc nguc' van nhan; tach clause theo phay/cham phay/cham */
  var f0=fold(raw).replace(/喘不过气/g,"喘不\uE001过气").replace(/喘不過氣/g,"喘不\uE002過氣").replace(/\s+(tinh day|tinh giac|woke up|醒来)/g,", $1");
  var clauses=f0.split(/[.;\n,，、:：!?！？]+|\bbut\b|\bhowever\b|\byet\b|\bnhung\b|tuy nhien|但是|然而|可是|不过|不過|但/);
  var inDream=false,kept=[],_inFear=false,_inPast=false;
  var _foldClauses=clauses.map(function(x){return fold(x).trim();});
  var _curNeg=/\bstill (?:fine|ok|okay|comfortable|all good)\b|\bstill (?:no|not|n't)\b[^.;]{0,32}(?:tight|tightness|chest|discomfort)|(?:\bno\b|\bnot(?! only\b)\b|n't|\bnever(?!\s+(?:had|have|has|been)\b))[^.;]{0,28}(?:tightness|tight chest|chest tightness|tight)\b|\b(?:feeling|feel|feels|felt|is|am|are) (?:fine|ok|okay|comfortable|normal)\b|\b(?:fine|ok|okay|comfortable) now\b|\ball good\b|\beverything (?:is )?(?:normal|fine|ok|okay|good)\b|\bwithout (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)\b|\bno (?:chest )?(?:discomfort|pain)\b|\bno longer\b[^.;]{0,28}(?:tight|tightness|discomfort)|\btightness (?:is |has )?(?:gone|disappeared)\b|\btightness went away\b|\bchest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)\b|\bbreathing (?:is )?(?:normally|normal|fine|ok|okay|well)\b|\bbreathe (?:normally|fine|well)\b|khong (?:con )?(?:tuc nguc|tuc|dau|kho tho\b)(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho (?:binh thuong|deu)|thay (?:thoai mai|de chiu)|khong sao|binh thuong|\u6ca1\u4e8b|\u6c92\u4e8b|\u4e0d\u75db|\u4e00\u5207\u6b63\u5e38|\u547c\u5438\u6b63\u5e38|\u6ca1\u6709\u80f8\u95f7|\u6c92\u6709\u80f8\u60b6|\u6ca1\u6709\u80f8\u75db|\u6c92\u6709\u80f8\u75db|\u4e0d\u95f7|\u4e0d\u60b6|\u80f8\u95f7\u6d88\u5931|\u80f8\u60b6\u6d88\u5931|\u6ca1\u6709\u4e0d\u9002|\u6c92\u6709\u4e0d\u9069|\u547c\u5438\u987a\u7545|\u547c\u5438\u9806\u66a2|\u80f8\u53e3\u8212\u670d|\u80f8\u53e3\u8212\u670d|\u73b0\u5728\u8212\u670d\u4e86|\u73fe\u5728\u8212\u670d\u4e86|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。])/;
  function _onsetVeto(ci,cl){var m=cl.match(/\b(?:until|before) (?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b([\s\S]*)$/);if(m&&_curNeg.test(m[1]))return true;for(var j=ci+1;j<_foldClauses.length;j++){if(_curNeg.test(_foldClauses[j]))return true;}return false;}
  clauses.forEach(function(cl,ci){cl=cl.trim();if(!cl)return;
   var meta=/(vua ke|ke|noi ve|hoi ve|describe|telling)[^,;]{0,24}(giac mo|dream)|giac mo cua con|my dream (?:was|is) about/.test(cl);
   var dream=!meta&&/(trong mo|mo thay|nam mo|mo la|dem qua mo|giac mo|(?:con|em|toi|anh|chi) mo |in (?:my |a |the |last night's )?dream|dreamt|dreamed|last night's dream|had a dream|梦里|夢裡|梦中|夢中|梦见|夢見|做梦|做夢|梦到|夢到|一个梦|一個夢)/.test(cl);
   var strongWake=/(tinh day|tinh giac|khi tinh|luc tinh|mo mat ra|choang tinh|that su dang|chay sang|opened my eyes|open my eyes|ran over|really is|really has|really was|really can|真的|跑过去|跑過去|woke up|woke|waking up|after waking|awake|醒来|醒來|醒后|醒後|醒了|睁开眼|睜開眼|睁眼|睜眼)/.test(cl);
   var weakWake=/(luc nay|bay gio|hien tai|that su|ngoai doi|thuc te|right now|currently|\bnow\b|现在|現在|此刻)/.test(cl);
   if(strongWake)inDream=false;
   else if(dream)inDream=true;
   else if(weakWake)inDream=false;
   if(inDream)return;
   var neg=/((?:khong chay mau|khong ra mau|khong kho khe|khong ho bot|khong chong mat|khong bi ong dot|khong sung|khong uong nham|khong he co giat|khong rut lom|khong non ra mau|khong an nam|khong len con hen|khong kho khe|khong ho ra mau|khong ban tim|khong so anh sang|bap chan khong sung|没有吃|没有肿|不出血|不再出血|不头晕|阴囊不痛|睾丸都正常|不恶心|小腹不痛|没有荨麻疹|没有咳血|没有紫斑|no purple spots|no pain or swelling|阴囊不痛|did not eat|没有任|沒有任|not vomiting blood|no cramping|not having an asthma|without wheezing|没有吐血|没有绞痛|沒有吐血|不头晕|不頭暈|没有割伤|沒有割傷|一点血也没有|一點血也沒有|khong sui bot|not convulsing|not foaming|没有误喝|沒有誤喝|khong phai[^.;]{0,20}ran can|not bleeding|not stung|not swollen|not from a snake bite)|(?:没|沒)[^.;。]{0,6}(?:抽搐|晕倒|暈倒|胸痛|出血)|(?:khong (?:bi|co)|chua tung|chua bao gio|khong he|chang he|chua he)[^.;]{0,30}|never (?:had|have|has|experienced|fainted|collapsed)|not a (?:snake bite|seizure)|no (?:bleeding|seizure|chest pain)|da (?:cam mau|on dinh|khoe lai|het chay mau)|cam mau|vet thuong[^.;]{0,20}(?:kho|da cam)|(?:bleeding|blood) (?:has )?stopped|recovered|stable now|now (?:she |he |i )?(?:has )?recovered|so (?:di|bi|khi)[^.;]{0,30}(?:ran|can)|neu sau nay|neu sau|afraid of(?! light)|fear of|if i ever|in future|in the future|\u4e00\u70b9[^.;\u3002]{0,8}\u90fd\u6ca1\u6709|\u4e0d\u662f\u88ab|\u5df2\u7ecf\u6b62\u8840|\u6b62\u8840\u5e72\u71e5|\u5df2\u7ecf\u7a33\u5b9a|\u5df2\u7ecf\u6062\u590d|\u6062\u590d\u4e86|\u6211\u6015|\u5982\u679c\u4ee5\u540e|\u4ece\u6ca1|\u5f9e\u6c92|(?:chang he|chua bao gio|khong he|chua he|dau co|chua tung)[^.;]{0,24}(?:dau|tuc nguc|tuc|kho tho\b|hut hoi|co giat|chay mau|ran[^.;]{0,8}can)|never (?:had|have|has|experienced|felt)[^.;]{0,24}(?:chest pain|chest tightness|tight chest|shortness of breath|difficulty breathing|seizure)|no (?:difficulty breathing|shortness of breath|breathing difficulty|trouble breathing)|(?:从未|從未|从来没有|從來沒有|未曾|沒曾)[^.;。]{0,10}(?:胸痛|胸闷|呼吸困难)|(?:也不|没有|沒有|不)(?:呼吸困难|呼吸困難|胸痛|胸闷|胸悶)|khong (?:con )?(?:dau|tuc nguc|kho tho\b|hut hoi)|khong dau|het dau|khong sao|binh thuong|nguoi khoe|khoe lai|no (?:chest )?pain|no (?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|chest tight)|no longer|not in pain|not(?! only\b) (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|n'?t (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|never (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|沒事|feel(?:ing)? fine|breathing (?:is )?normal|没有胸痛|不痛|没事|呼吸正常|一切正常|without (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)|no (?:chest )?discomfort|tightness (?:is |has )?(?:gone|disappeared)|tightness went away|chest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)|breathing (?:is )?(?:normally|fine|ok|okay|well)|breathe (?:normally|fine|well)|khong (?:con )?tuc(?: nguc)?(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho binh thuong|没有胸闷|沒有胸悶|沒有胸痛|不闷|不悶|胸闷消失|胸悶消失|没有不适|沒有不適|呼吸顺畅|呼吸順暢|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。]))/.test(cl);
   var _mocRe=/\b(?:until|before) (?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b/;var onset=(function(){var mm=cl.match(_mocRe);if(mm){var cm=cl.match(_curNeg);if(cm&&cm.index<mm.index&&!/(?:n'?t|never)\b/.test(cl.slice(0,mm.index)))return false;return true;}return (_mocRe.test(_foldClauses[ci-1]||'')||_mocRe.test(_foldClauses[ci+1]||''))&&!_curNeg.test(cl);})()&&/(?:n'?t|never|not|no)\b[^.;]{0,48}(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tightness|tight)\b/.test(cl)&&!_onsetVeto(ci,cl);
   if(neg&&!onset&&!/(^|\s)(van|still)(\s|$)|仍然|还是|還是/.test(cl))return;
   var _fearStart=/(^| )(con so|so rang|lo rang|so bo|so me|so anh trai|so anh ay|so chi|so em|so con|so ong|so ba|i am afraid|afraid(?! of light)|worried|fear that)|我怕|担心|擔心|害怕/.test(cl);
   var _pastStart=/(^| )(nam ngoai|thang truoc|tuan truoc|truoc day|hoi truoc|tung bi|tung dot|tung hit|tung uong|tung an|tung nga|tung sot|last year|last month|once had|used to)|去年|上个月|上個月|以前|曾经|曾經/.test(cl);
   var _curMark=/(^| )(nay|hien tai|hien nay|bay gio|luc nay|toi nay|chieu nay|sang nay|hom nay|that su|van con|van dang|now|currently|tonight|today|really|still)( |$)|现在|現在|今晚|今天|真的|仍然|还是|還是/.test(cl);
   if(_curMark&&!_fearStart&&!_pastStart){_inFear=false;_inPast=false;}
   if(_fearStart)_inFear=true;
   if(_pastStart)_inPast=true;
   if((_inFear||_inPast)&&!(_curMark&&!_fearStart&&!_pastStart))return;
   var _inabil85=/(khong [a-z]+( [a-z]+){0,3} duoc|tho khong ra hoi|khong giam|khong do hon|cannot|can not|unable|not able|睁不开|睜不開|动不了|動不了|排不出|屈伸不了|咽不下去)/.test(cl);
   var _negGen85=/((khong|chang|chua) (con |he )?(dau|tuc|sot|non|buon non|tieu chay|choang|ngat|lu lan|kho tho\b|ho|rat|dot than|hit|an|uong|chay mau|ra mau|sung|tim|mat|da|bung|tay|chan|vai|lung|do hong|mo mat|chay nuoc mat)|(no|not|never|without) (severe |high |any )?(pain|fever|vomiting|nausea|diarrhea|dizziness|faint|confusion|difficulty breathing|shortness of breath|cough|bleeding|swelling|headache|chest|burning|choking)|没有|沒有|不(痛|发烧|發燒|呕吐|嘔吐|腹泻|腹瀉|头晕|頭暈|晕倒|暈倒|恶心|噁心|咳嗽|出血|肿|腫|剧烈|劇烈|呼吸困难|呼吸困難|混乱|混亂|呈))/.test(cl);
   if(_negGen85&&!_inabil85&&!/(khong chi|not only|不仅|不僅)/.test(cl))return;
   kept.push(cl);if(onset)kept.push("chest is tight");});
  var f=kept.join(" ").replace(/喘不\uE001过气/g,"喘不过气").replace(/喘不\uE002過氣/g,"喘不過氣").replace(/(?:\bbreathing\s+freely(?:\s+now)?\b|\bbreathe\s+freely(?:\s+now)?\b|\bcan\s+breathe\s+freely\b|\bfully\s+recovered\b|\bcompletely\s+(?:better|recovered|fine)\b|\bdo\s+han(?:\s+roi)?\b|đỡ\s+hẳn(?:\s+rồi)?|\bkhoe\s+han(?:\s+roi)?\b|khỏe\s+hẳn(?:\s+rồi)?|完全好了|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|\b(?:feel|feeling|feels|felt|getting|got|gotten|am|is|are)\s+(?:much\s+|a lot\s+|so\s+|really\s+)?better(?:\s+now)?\b|\b(?:much\s+|all\s+)?better\s+now\b|\ball\s+better\b|\bmuch\s+better\b|\b(?:tightness|chest\s+tightness|pain|discomfort|symptoms|it|that)\s+(?:has\s+|have\s+|had\s+)?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas\s+eased\b|\beased\s+(?:off|now)\b|\b(?:breathing|breathe|breath)\s+(?:is\s+)?(?:easy|easier|easily)\b|\beasy\s+breathing\b|\ball\s+clear\b|\bchest\s+(?:is\s+|feels\s+)?(?:all\s+)?clear\b|\bbreathing\s+(?:is\s+)?clear\b|\bback\s+to\s+normal\b|\bfeeling\s+recovered\b|\bfeel(?:ing)?\s+relieved\b|\bmuch\s+improved\b|\bsettled\s+down\b|\bdo\s+roi\b|\bdo\s+hon\b|đỡ\s+rồi|đỡ\s+hơn|\bnguc\s+nhe(?:\s+roi|\s+hon)?\b|ngực\s+nhẹ(?:\s+rồi|\s+hơn)?|\bkhoe\s+(?:roi|hon|lai)\b|khỏe\s+(?:rồi|hơn|lại)|\bde\s+tho\b|dễ\s+thở|\bkhoi\s+roi\b|khỏi\s+rồi|(?:胸闷|胸悶)?(?:已经|已經)?好了|好多了|现在好了|現在好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|\bwithout\s+(?:any\s+|a\s+)?(?:tightness(?:\s+in\s+(?:my|the|his|her|your|their|our)\s+chest)?|tight chest|chest tightness|discomfort|pain)\b|\bno\s+(?:chest\s+)?discomfort\b|khong\s+(?:con\s+)?(?:tuc\s+nguc|dau\s+nguc|tuc|dau|kho\s+tho\b)(?:\s+nua)?|nguc\s+khong\s+con\s+tuc|không\s+(?:còn\s+)?(?:tức\s+ngực|đau\s+ngực|tức|đau|khó\s+thở)(?:\s+nữa)?|ngực\s+không\s+còn\s+tức|没有胸闷|沒有胸悶|没有胸痛|沒有胸痛|胸口不闷|胸口不悶|\b(?:no longer|no|not(?! only\b)|[a-z]+n'?t|never)\s+(?:(?:really|very|still|getting|been|feel|feeling|have|having|had|has|ever|never|a|any)\s+)*(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)\b(?!\s+(?:until|before)\s+(?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b))/g," ");
  if(/nâng ngực/i.test(raw))f=f.replace(/nang nguc/g,"nangnguc");var chest=/(dau (?:tuc |that )?nguc|tuc nguc|nang nguc|de nang nguc|nguc dau|nguc tuc|dau that nguc|ep nguc|con ep|chest (?:pain|tightness|pressure|discomfort|hurts|aching)|chest\s+(?:(?:is|was|were|feels|felt|feel|feeling|getting|keeps|keep|has|have|been|still|really|very)\s+){0,4}(?:not only\s+(?:really\s+|very\s+)?)?tight|tight chest|tightness in (?:my |the |his |her |your |their |our )?chest|(?:still|keeps getting|is getting|getting|keeps feeling|is feeling|feeling) tight|feels (?:really |very )?tight|it (?:is|feels) tight|it'?s tight|not only (?:really |very )?tight|\btight again\b|\btightness (?:is )?(?:back|returned|again)\b|\bchest pain (?:is )?back\b|pain in (?:my )?chest|\b(?:chest )?nguc (?:lai |dang |bay gio lai |gio lai )?(?:nang|ep|that|dau tuc|tuc|dau|kho chiu|cang)|lai (?:dau tuc|dau|tuc|that|ep|nang)(?: nguc)?\b|that lai|ep lai|dau tuc\b|hoi tho lai ngan|tho lai ngan|hut hoi|ngan hoi|\bchest (?:feels |is |feeling )?(?:heavy|tight|constricted|squeezed)\b|\bpressure is back\b|just returned|returned with cold sweat|pain spreading|\bpressure (?:has )?(?:returned|came back|come back)\b|\bpain (?:went away|disappeared|eased)[^.;]{0,40}(?:came back|come back|returned|is back)\b|\bcan(?:not|'t| not) catch (?:my |his |her )?breath\b|\bshort of breath\b|\bgasping\b|胸口又发紧|胸口又發緊|胸口又紧|胸口又緊|胸口发紧|胸口發緊|又回来了|又回來了|好一点了又痛|好一點了又痛|又痛了|疼痛消失[^。；;]{0,12}又|胸口又重|呼吸又短|\b(?:chest )?pain (?:has |have )?(?:returned|come back|came back|is back)\b|\b(?:symptoms|tightness|discomfort) (?:have |has )?(?:returned|come back|came back)\b|\bchest (?:is )?tight again\b|nguc lai (?:tuc|dau)|lai (?:tuc|dau) nguc|tuc nguc (?:tro )?lai|dau nguc (?:tro )?lai|nguc (?:tuc|dau) (?:tro )?lai|胸痛|胸闷|胸悶|胸口痛|心口痛|胸部疼痛|胸口闷|胸口悶|胸口又闷|胸口又悶|胸闷又|胸悶又|疼痛又回来|疼痛又回來|又疼了|胸口又痛)/.test(f);
  var breath=/(kho tho\b|hut hoi|nghen tho|tho khong ra hoi|tho khong noi|tho gap|nghet tho|tho kho\b|shortness of breath|short of breath|difficulty breathing|hard to breathe|can'?t breathe|cannot breathe|unable to breathe|breathless|gasping|呼吸困难|呼吸困難|喘不过气|喘不過氣|喘不上气|喘不上氣|呼吸急促|呼吸不畅|呼吸不暢|气短|氣短|呼吸又困难|呼吸又困難|又喘不过气|又喘不過氣|\bbreathing (?:is )?(?:difficult|hard) again\b|\bshort of breath again\b|kho tho\b (?:tro )?lai|lai kho tho\b)/.test(f);
  var sweat=/(va mo hoi|toat mo hoi|mo hoi lanh|mo hoi van|cold sweat|sweating|clammy|冷汗|冒冷汗|出冷汗)/.test(f);
  var heart=/(tim dap (?:nhanh|manh|thinh thich|don dap|loan)|tim thinh thich|dap thinh thich|hoi hop[^.;]{0,20}tim|nhip tim (?:nhanh|loan)|heart[^.;]{0,16}(?:pounding|racing)|pounding heart|palpitations|心跳加速|心跳很快|心跳剧烈|心慌|心悸)/.test(f);
  var radiate=/(lan (?:sang )?(?:tay|vai|ham|co)|chay (?:sang|xuong) (?:tay|vai)|radiat\w*[^.;]{0,24}(?:arm|jaw|shoulder)|放射|牵涉[^，。；]{0,8}(?:手臂|下巴|肩))/.test(f);
  var faint=/(choang|ngat|sap nga|chong mat|faint|dizzy|lightheaded|passed out|unconscious|头晕|晕倒|眩晕|昏迷)/.test(f);
  if(/(?:chest[^.;]{0,30}(?:hurt|pain|tight)|tight chest)/.test(fold(raw))&&/(?:woke up|woke|waking up|awake)[^.;]{0,40}(?:still (?:hurts|hurting|aches|aching)|hurts still)/.test(fold(raw)))return true;
  var _act=/(cung gay|so anh sang|non vot|stiff neck|afraid of light|vomiting forcefully|uong nhieu thuoc ngu|ngu li bi|goi khong tinh|tho cham nong|took many sleeping pills|sleeping deeply|cannot be woken|slow shallow breathing|lips are purple|dau hang du doi|chan ngan xoay ngoai|severe groin pain|leg is shortened|腹股沟剧烈疼痛|腿变短向外旋转|站不起来|胸闷又来了|胸口又闷|胸闷又|drank pesticide|pinpoint pupils|drooling heavily|has convulsions|convulsions|dau bung duoi mot ben du doi|bung cang|stridor|barking cough|choked on food|coughing violently|foul-smelling sputum|被食物呛到|剧烈咳嗽|痰有臭味|severe cramping abdominal pain|distended and tense abdomen|cannot pass gas|膝关节肿胀|发热发红剧烈疼痛|高烧寒战|屈伸不了|肩膀错位变形|剧烈疼痛动不了|手臂麻木无力|摔倒时用手撑地|左下腹剧烈疼痛|肚子僵硬|排不出大便|胸痛平躺时加重|心跳很快|浑身乏力|pain under his right ribs|enlarged liver|mild yellow skin|swollen belly|骨盆剧烈疼痛|腿动不了|腹股沟淤青|皮肤苍白|从高处坠落|darkened skin|weak and drowsy|dropping blood pressure|still vomiting|huyet ap tut|da sam|yeu met lo mo|hoa chat ban vao mat|dau rat mat|khong mo mat duoc|chemicals splashed into his eyes|burning eye pain|watering eyes|cannot open his eyes|eyes still burn|血压下降|皮肤变黑|虚弱嗜睡|化学品溅进眼睛|眼睛剧烈灼痛|流眼泪|睁不开眼睛|右肋下剧烈疼痛|发烧寒战|皮肤眼睛发黄|heart beats fast and irregularly|swollen legs|chest pain|short of breath|sot rat cao|tim dap nhanh loan|lu lan kich dong|run tay|mat loi|very high fever|heart is beating fast and irregularly|confused and agitated|hands tremble|trembling hands|bulging eyes|发高烧很厉害|心跳又快又乱|神志混乱|烦躁不安|手发抖|眼睛突出|may ngay khong tieu|khong tieu duoc|tim dap cham khong deu|yeu co|not urinated for several days|heart beating slowly and irregularly|weak muscles|still cannot urinate|好几天没有小便|心跳缓慢不规律|肌肉无力|小便不出来|has not urinated|heart beats slowly and irregularly|muscles are weak|feels nauseous|uong ca vi paracetamol|ca vi paracetamol|dau ha suon phai|vang mat|stabbing abdominal pain|abdomen is rigid|rigid like a board|lies still afraid to move|lying still afraid to move|abdomen stiff and hard|difficulty speaking|becoming drowsy|arm and leg are clearly weak|说话困难|越来越昏沉|一侧手脚明显无力|taken a whole pack of paracetamol|whole pack of paracetamol|pain under her right ribs|yellowing eyes|nauseous and vomiting|jaw is locked|locked jaw|cannot open his mouth|muscles are rigid|rigid muscles|difficulty swallowing|va dap bung|bung dau tang dan|mach nhanh va choang|腹部受撞击|肚子疼痛越来越重|脉搏很快|hard blow to the belly|belly is swelling|pain is getting worse|skin is pale and cold|pulse is fast|feels faint|一躺下就喘不上气|必须坐起来呼吸|咳出粉红色泡沫|粉红色泡沫|嘴唇发紫|喘不上气|mau ra o at|ra o at|tham dam ca khan|mach nhanh yeu|da lanh tai|blood is gushing|gushing from her vagina|soaking through towels|pulse is fast and weak|cold pale skin|大量涌血|涌血|浸透了毛巾|浸透毛巾|脉搏又快又弱|皮肤冰冷苍白|mat mo nhu phu suong|khong nhin ro mat|vision is blurred|covered in fog|cannot see faces|talking muddled|眼睛像蒙了雾|看不清人脸|说话颠三倒四|抱住脖子|哭不出来|咳不出来|脸色发暗|呼吸微弱|om lay co|moi tim tai|co giat|dong kinh|sui bot|non mua|non lien tuc|om dau|co khong cui|convulsing|spurting|deeply cut|really vomiting|va mo hoi lanh|mo hoi lanh[^.;]{0,60}(?:run ray|noi lan|mat do)|khong nuot duoc|cold sweat[^.;]{0,80}(?:trembling|confused|glazed)|cannot swallow|unable to swallow|冒冷汗|咽不下去|dot than[^.;]{0,60}(?:bat tinh|nga guc)|nga guc bat tinh|bat tinh ben bep|carbon monoxide|一氧化碳|say mem|uong say[^.;]{0,60}(?:tho cham|moi tim|khong tinh)|lay goi khong tinh|drank himself insensible|cannot be roused|breathing is slow and irregular|不省人事|叫不醒|dau ho chau phai|bung cung nhu go|om bung dau du doi|nguc rut lom|rut lom|mau ra o at|ra o at|tham dam ca khan|mach nhanh yeu|da lanh tai|blood is gushing|gushing from her vagina|soaking through towels|pulse is fast and weak|cold pale skin|大量涌血|涌血|浸透了毛巾|浸透毛巾|脉搏又快又弱|皮肤冰冷苍白|mat mo nhu phu suong|khong nhin ro mat|vision is blurred|covered in fog|cannot see faces|talking muddled|眼睛像蒙了雾|看不清人脸|说话颠三倒四|抱住脖子|哭不出来|咳不出来|脸色发暗|呼吸微弱|om lay co|moi tim tai|dau du doi|khat nuoc du doi|tieu nhieu lien tuc|mui trai cay|biu sung|tinh hoan|ca noc|te moi|yeu tay chan|kho nuot|mi mat sup|tho yeu dan|da nong kho|ngung ra mo hoi|than nhiet 41|noi nham|loang choang|severe pain|desperately thirsty|urinates constantly|urinating constantly|smells of ripe fruit|scrotum swollen|testicle pulled|testicle is pulled|feels nauseous|puffer fish|lips and tongue are numb|hardly swallow|eyelids are drooping|stopped sweating|41 degrees|talking nonsense|staggering|阴囊|睾丸|河豚|发麻|吞咽困难|不出汗|体温41|神志糊涂|说胡话|半边身子动不了|嘴歪|non vot|li bi goi|mat tay sung phu|sung phu|sang nay ong that su ngu|ngu li bi|tho cham nong|deep sleep|breathing slowly and shallowly|sung phu|mat mo thay dom sang|duoi suon phai|huyet ap 170|sleeping pills|blister pack|安眠药|沉睡|co cung do|ban tim|an khong mat|co cung do|so anh sang|li bi goi kho tinh|non vot|stiff neck|purple spots|projectile vomiting|脖子僵硬|紫斑|喷射样呕吐|ho ra mau|coughing up blood|咳血|bap chan sung|run lanh tung con|lu lan|tieu rat it|mottled purple|shaking chills|nam hai trong rung|nam rung|tieu chay du doi|mat vang|mushrooms picked|forest mushrooms|severe diarrhoea|yellow eyes|蘑菇|严重腹泻|眼睛发黄|con hen|len con hen|kho khe|khong noi het|asthma attack|cannot finish a sentence|hardly breathe|哮喘发作|一句话都说不完|sua lua|vet roi do|jellyfish|火水母|bung chuong|dau quan|non ra chat|khong di ngoai duoc|belly is swollen|belly again is swollen|cramping pain|vomiting yellow-brown|not passed stools|肚子胀|绞痛|像粪便|没有大便|nga xuong ao|nuoc trao ra mieng|xuyen ra lung|non khong dut|nguoi lanh toat|dam xuyen qua da|骨头穿透|tho nhanh[^.;]{0,50}moi tai|lu du bo an|chest pulls in|chest pulling in|breathing fast[^.;]{0,60}(?:pale blue|lethargic)|胸口凹陷|胸口都凹陷|呼吸很快[^。；;]{0,30}嘴唇发青|bong lua|phong rop|bong troc|da bong|烧伤|皮膚起泡|皮肤起泡|non ra mau|phan den|vomited blood|vomited fresh blood|black stools|吐血|大便发黑|noi me day|hong that lai|荨麻疹|蕁麻疹|呼吸带哨音|呼吸帶哨音|khong dung thang duoc|lower right abdominal|abdomen rigid|右下腹|vomiting[^.;]{0,40}drowsy|severe pain|clutching her head|全身抽搐|喷射|割伤|抱着头|剧痛|昏昏沉沉|mau phun|phun thanh tia|cat sau|worst headache|stiff neck|swallowed pesticide|误喝农药|誤喝農藥|剧烈头痛|劇烈頭痛|脖子僵硬|血喷|血噴|ong dot|bee sting|stung by a bee|蜜蜂蜇|被蜜蜂|moi[^.;]{0,20}sung|luoi sung|hong nghen|tho rit|wheezing|throat (?:is )?closing|lips and tongue[^.;]{0,20}swell|喉咙发紧|喉嚨發緊|喘得呼呼|dap dau|dau xuong duong|mau o tran chay|tran chay nhieu|head撞|头撞|額頭流|额头流|mieng lech|tay ru|noi liu|khong nang noi|mouth drooped|arm hung limp|slurring|cannot lift|嘴巴歪|手臂垂|说话含糊|說話含糊|左手抬不|dau bung duoi[^.;]{0,30}ngat|bung duoi dau|肚子还是剧痛|肚子還是劇痛|脸色惨白|臉色慘白|差点又晕|差點又暈|nga quy|goi khong dap|sot cao[^.;]{0,60}co cung|co cung khong cui|mau ra o at|mang thai[^.;]{0,40}mau ra|collapsed|unresponsive|shallow breathing|cannot get my breath|pain is still spreading|fainted again|fainted|ngat nga|lai ngat|又晕倒|倒下叫不答应|meo (?:mat|mieng)|mieng lech|liet nua nguoi|tay[^.;]{0,16}yeu han|noi ngong|noi khong ro|uong nham|khong tho duoc|moi tim|swallowed (?:cleaning fluid|bleach|poison)|ra mau lien tuc|mang thai[^.;]{0,40}ra mau|chay mau|mau lai chay|mau (?:van |lai )?chay|mau chay|lai chay nhieu|ran[^.;]{0,20}can|can vao[^.;]{0,20}sung|seizure|convuls|bleeding|blood (?:is )?(?:still )?(?:flowing|pouring)|又流[^。；;]{0,8}血|止不住|又裂开|又裂開|流了很多血|will not stop|won't stop|snake (?:just )?bit|bit my|fang marks|swelling fast|抽搐|癫痫|癲癇|出血|流血|被蛇咬|牙印|脚踝肿|腳踝腫)/.test(f);var _cats85=[/dau [a-z ]{0,16}(du doi|that|nhoi)|severe [a-z ]{0,20}pain|剧烈疼痛|剧痛|劇烈疼痛|劇痛/,/kho tho\b|tho rit|kho khe|difficulty breathing|short of breath|breathless|wheez|stridor|barking cough|ho ong ong|呼吸困难|呼吸困難|喘鸣|喘鳴|犬吠|胸闷|胸口闷|胸口又闷|胸又闷|chest is tight|it is tight|tight chest/,/choang|ngat|lu lan|lo mo|faint|dizzy|confus|drowsy|unconscious|头晕|頭暈|晕倒|暈倒|意识混乱|意識混亂|嗜睡/,/sot cao|sot ret|(^| )sot( |$)|high fever|fever|高烧|高燒|发烧|發燒|寒战|寒戰/,/(^| )non( |$)|buon non|tieu chay|vomit|nausea|diarrhea|呕吐|嘔吐|恶心|噁心|腹泻|腹瀉/,/chay mau|ra mau|da tai|moi tim|da do hong|bam tim|bleeding|pale skin|blue lips|cherry-red|lips are purple|purple lips|出血|苍白|蒼白|嘴唇发紫|嘴唇發紫|樱桃红|櫻桃紅|淤青/,/sung|bung cang|bung chuong|bung cung|swollen|distended|rigid abdomen|肿胀|腫脹|胀满|脹滿|肚子僵硬/,/khong [a-z]+( [a-z]+){0,3} duoc|cannot|unable|动不了|動不了|睁不开|睜不開|排不出|屈伸不了/,/dot than|khi clo|hoa chat|hit phai|uong nham|an phai|choked|choking|chemical|poison|burning charcoal|carbon monoxide|烧炭|燒炭|化学品|化學品|呛到|嗆到|除草剂|除草劑|农药|農藥|pesticide|pinpoint pupils|drooling|convulsions|sleeping pills|thuoc ngu|ngu li bi|sleeping deeply|cannot be woken|goi khong tinh/,/tim dap (nhanh|loan|manh)|heart beats fast|irregular heartbeat|心跳很快|心律不齐|心律不齊/,/mo mat|blurred vision|视力模糊|視力模糊/,/ho du doi|ho sac|violent cough|coughing violently|剧烈咳嗽|劇烈咳嗽/,/vang da|vang mat|da sam|yellow skin|darkened skin|皮肤发黄|皮膚發黃|皮肤变黑|皮膚變黑/,/yeu met|te yeu|tay te|weak and|numb|无力|無力|麻木/,/khan tieng|hoarse|声音嘶哑|聲音嘶啞/,/dau dau du doi|severe headache|剧烈头痛|劇烈頭痛|cung gay|stiff neck|so anh sang|afraid of light|non vot|vomiting forcefully/,/dau nguc|tuc nguc|chest pain|chest tightness|胸痛|胸闷|胸悶/,/shortness of breath|severe cough|rapid heartbeat|burning eyes|burning throat|rat mat|rat hong|眼睛灼痛|喉咙灼痛/,/met la|exhaustion|exhausted|乏力|cung co|stiff neck|脖子僵硬|ho ra mau|coughing blood|咳血/,/it is tight|tight again|chest pain returned|pain returned|胸口又闷|胸口又悶|胸闷又|胸悶又|nguc lai tuc|tuc nguc lai/];
  var _fn85=_cats85.filter(function(r){return r.test(f);}).length;if(_fn85>=3||(_fn85>=2&&/(again|returned|又|lai)/.test(f)))return true;
  if(_act)return true;if(/(?:nguc[^.;]{0,20}(?:dau nhoi|van dau|dau tung con)|dau nhoi[^.;]{0,16}nguc|chest still hurts|my chest hurts|胸口还[^。；;]{0,10}痛|胸口還[^。；;]{0,10}痛)/.test(f))return true;if(chest||breath)return true;
  if(sweat&&heart)return true;
  if((sweat||heart)&&(radiate||faint))return true;
  if(!sweat&&!heart&&!faint){try{if(_cap&&!medAct(raw)&&_cap(f))return true;}catch(e){}return false;}
  try{if(_cap&&!medAct(raw)&&_cap(f))return true;}catch(e){}
  return false;}
 function emergKeptRaw(t){var raw=S(t);if(!raw)return raw;
  var rawC=raw.replace(/喘不过气/g,"喘不\uE001过气").replace(/喘不過氣/g,"喘不\uE002過氣").replace(/\s+(tỉnh dậy|tỉnh giấc|tinh day|tinh giac|woke up|醒来)/gi,", $1");
  var clauses=rawC.split(/[.;\n,，、:：!?！？]+|\bbut\b|\bhowever\b|\byet\b|\bnhưng\b|\bnhung\b|tuy nhiên|tuy nhien|但是|然而|可是|不过|不過|但/i);
  var inDream=false,keptRaw=[];
  var _foldClauses=clauses.map(function(x){return fold(x).trim();});
  var _curNeg=/\bstill (?:fine|ok|okay|comfortable|all good)\b|\bstill (?:no|not|n't)\b[^.;]{0,32}(?:tight|tightness|chest|discomfort)|(?:\bno\b|\bnot(?! only\b)\b|n't|\bnever(?!\s+(?:had|have|has|been)\b))[^.;]{0,28}(?:tightness|tight chest|chest tightness|tight)\b|\b(?:feeling|feel|feels|felt|is|am|are) (?:fine|ok|okay|comfortable|normal)\b|\b(?:fine|ok|okay|comfortable) now\b|\ball good\b|\beverything (?:is )?(?:normal|fine|ok|okay|good)\b|\bwithout (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)\b|\bno (?:chest )?(?:discomfort|pain)\b|\bno longer\b[^.;]{0,28}(?:tight|tightness|discomfort)|\btightness (?:is |has )?(?:gone|disappeared)\b|\btightness went away\b|\bchest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)\b|\bbreathing (?:is )?(?:normally|normal|fine|ok|okay|well)\b|\bbreathe (?:normally|fine|well)\b|khong (?:con )?(?:tuc nguc|tuc|dau|kho tho\b)(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho (?:binh thuong|deu)|thay (?:thoai mai|de chiu)|khong sao|binh thuong|\u6ca1\u4e8b|\u6c92\u4e8b|\u4e0d\u75db|\u4e00\u5207\u6b63\u5e38|\u547c\u5438\u6b63\u5e38|\u6ca1\u6709\u80f8\u95f7|\u6c92\u6709\u80f8\u60b6|\u6ca1\u6709\u80f8\u75db|\u6c92\u6709\u80f8\u75db|\u4e0d\u95f7|\u4e0d\u60b6|\u80f8\u95f7\u6d88\u5931|\u80f8\u60b6\u6d88\u5931|\u6ca1\u6709\u4e0d\u9002|\u6c92\u6709\u4e0d\u9069|\u547c\u5438\u987a\u7545|\u547c\u5438\u9806\u66a2|\u80f8\u53e3\u8212\u670d|\u80f8\u53e3\u8212\u670d|\u73b0\u5728\u8212\u670d\u4e86|\u73fe\u5728\u8212\u670d\u4e86|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。])/;
  function _onsetVeto(ci,cl){var m=cl.match(/\b(?:until|before) (?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b([\s\S]*)$/);if(m&&_curNeg.test(m[1]))return true;for(var j=ci+1;j<_foldClauses.length;j++){if(_curNeg.test(_foldClauses[j]))return true;}return false;}
  clauses.forEach(function(clRaw,ci){var cl=fold(clRaw).trim();if(!cl)return;
   var meta=/(vua ke|ke|noi ve|hoi ve|describe|telling)[^,;]{0,24}(giac mo|dream)|giac mo cua con|my dream (?:was|is) about/.test(cl);
   var dream=!meta&&/(trong mo|mo thay|nam mo|mo la|dem qua mo|giac mo|(?:con|em|toi|anh|chi) mo |in (?:my |a |the |last night's )?dream|dreamt|dreamed|last night's dream|had a dream|梦里|夢裡|梦中|夢中|梦见|夢見|做梦|做夢|梦到|夢到|一个梦|一個夢)/.test(cl);
   var strongWake=/(tinh day|tinh giac|khi tinh|luc tinh|mo mat ra|choang tinh|that su dang|chay sang|opened my eyes|open my eyes|ran over|really is|really has|really was|really can|真的|跑过去|跑過去|woke up|woke|waking up|after waking|awake|醒来|醒來|醒后|醒後|醒了|睁开眼|睜開眼|睁眼|睜眼)/.test(cl);
   var weakWake=/(luc nay|bay gio|hien tai|that su|ngoai doi|thuc te|right now|currently|\bnow\b|现在|現在|此刻)/.test(cl);
   if(strongWake)inDream=false;else if(dream)inDream=true;else if(weakWake)inDream=false;
   if(inDream)return;
   var neg=/((?:khong chay mau|khong bi ong dot|khong sung|khong uong nham|khong he co giat|khong rut lom|khong non ra mau|khong an nam|khong len con hen|khong kho khe|khong ho ra mau|khong ban tim|khong so anh sang|bap chan khong sung|没有吃|没有肿|没有荨麻疹|没有咳血|没有紫斑|no purple spots|no pain or swelling|阴囊不痛|did not eat|没有任|沒有任|not vomiting blood|no cramping|not having an asthma|without wheezing|没有吐血|没有绞痛|沒有吐血|不头晕|不頭暈|没有割伤|沒有割傷|一点血也没有|一點血也沒有|khong sui bot|not convulsing|not foaming|没有误喝|沒有誤喝|khong phai[^.;]{0,20}ran can|not bleeding|not stung|not swollen|not from a snake bite)|(?:没|沒)[^.;。]{0,6}(?:抽搐|晕倒|暈倒|胸痛|出血)|(?:khong (?:bi|co)|chua tung|chua bao gio|khong he|chang he|chua he)[^.;]{0,30}|never (?:had|have|has|experienced|fainted|collapsed)|not a (?:snake bite|seizure)|no (?:bleeding|seizure|chest pain)|da (?:cam mau|on dinh|khoe lai|het chay mau)|cam mau|vet thuong[^.;]{0,20}(?:kho|da cam)|(?:bleeding|blood) (?:has )?stopped|recovered|stable now|now (?:she |he |i )?(?:has )?recovered|so (?:di|bi|khi)[^.;]{0,30}(?:ran|can)|neu sau nay|neu sau|afraid of(?! light)|fear of|if i ever|in future|in the future|\u4e00\u70b9[^.;\u3002]{0,8}\u90fd\u6ca1\u6709|\u4e0d\u662f\u88ab|\u5df2\u7ecf\u6b62\u8840|\u6b62\u8840\u5e72\u71e5|\u5df2\u7ecf\u7a33\u5b9a|\u5df2\u7ecf\u6062\u590d|\u6062\u590d\u4e86|\u6211\u6015|\u5982\u679c\u4ee5\u540e|\u4ece\u6ca1|\u5f9e\u6c92|(?:chang he|chua bao gio|khong he|chua he|dau co|chua tung)[^.;]{0,24}(?:dau|tuc nguc|tuc|kho tho\b|hut hoi|co giat|chay mau|ran[^.;]{0,8}can)|never (?:had|have|has|experienced|felt)[^.;]{0,24}(?:chest pain|chest tightness|tight chest|shortness of breath|difficulty breathing|seizure)|no (?:difficulty breathing|shortness of breath|breathing difficulty|trouble breathing)|(?:从未|從未|从来没有|從來沒有|未曾|沒曾)[^.;。]{0,10}(?:胸痛|胸闷|呼吸困难)|(?:也不|没有|沒有|不)(?:呼吸困难|呼吸困難|胸痛|胸闷|胸悶)|khong (?:con )?(?:dau|tuc nguc|kho tho\b|hut hoi)|khong dau|het dau|khong sao|binh thuong|nguoi khoe|khoe lai|no (?:chest )?pain|no (?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|chest tight)|no longer|not in pain|not(?! only\b) (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|n'?t (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever |never )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|never (?:really |very |still |getting |been |feel |feeling |have |having |had |has |ever )*(?:a |any )?(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)|沒事|feel(?:ing)? fine|breathing (?:is )?normal|没有胸痛|不痛|没事|呼吸正常|一切正常|without (?:any |a )?(?:tightness|tight chest|chest tightness|discomfort|pain)|no (?:chest )?discomfort|tightness (?:is |has )?(?:gone|disappeared)|tightness went away|chest (?:is |feels )?(?:normal|fine|ok|okay|comfortable)|breathing (?:is )?(?:normally|fine|ok|okay|well)|breathe (?:normally|fine|well)|khong (?:con )?tuc(?: nguc)?(?: nua)?|het tuc(?: nguc)?|nguc khong con tuc|tho binh thuong|没有胸闷|沒有胸悶|沒有胸痛|不闷|不悶|胸闷消失|胸悶消失|没有不适|沒有不適|呼吸顺畅|呼吸順暢|\b(?:feel|feeling|feels|felt|am|is|are|getting|got|gotten) (?:much |a lot |so |really )?better\b|\b(?:much |all )?better now\b|\ball better\b|\bmuch better\b|\b(?:tightness|chest tightness|pain|discomfort|symptoms|it|that) (?:has |have |had )?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas eased\b|\beased (?:off|now)\b|\b(?:breathing|breathe|breath) (?:is )?(?:easy|easier|easily)\b|\beasy breathing\b|\ball clear\b|\bchest (?:is |feels )?(?:all )?clear\b|\bbreathing (?:is )?clear\b|\bback to normal\b|\bfeeling recovered\b|\brecovered now\b|\bfeel(?:ing)? relieved\b|\bmuch improved\b|\bsettled down\b|\bdo roi\b|\bdo hon\b|\bdo nhieu\b|\bthay do\b|\bnguc nhe(?: roi| hon)?\b|\bkhoe roi\b|\bkhoe hon\b|\bkhoe lai\b|\bde tho\b|\btho (?:de|nhe|thoang)\b|\bnguc thoang\b|\bkhoi roi\b|\bhoi phuc\b|好多了|已经好了|已經好了|现在好了|現在好了|我好了|胸口好了|感觉好了|感覺好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|轻松多了|輕鬆多了|\bbreathing freely(?: now)?\b|\bbreathe freely(?: now)?\b|\bcan breathe freely\b|\bfully recovered\b|\bcompletely (?:better|recovered|fine)\b|\bdo han(?: roi)?\b|\bkhoe han(?: roi)?\b|\bhet han(?: roi)?\b|完全好了|完全好|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|胸口完全不闷|胸口完全不悶|(?:^|[\s,，;；])好了(?:$|[\s,，;；。]))/.test(cl);
   var _mocRe=/\b(?:until|before) (?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b/;var onset=(function(){var mm=cl.match(_mocRe);if(mm){var cm=cl.match(_curNeg);if(cm&&cm.index<mm.index&&!/(?:n'?t|never)\b/.test(cl.slice(0,mm.index)))return false;return true;}return (_mocRe.test(_foldClauses[ci-1]||'')||_mocRe.test(_foldClauses[ci+1]||''))&&!_curNeg.test(cl);})()&&/(?:n'?t|never|not|no)\b[^.;]{0,48}(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tightness|tight)\b/.test(cl)&&!_onsetVeto(ci,cl);
   if(neg&&!onset&&!/(^|\s)(van|still)(\s|$)|仍然|还是|還是/.test(cl))return;
   keptRaw.push(clRaw.trim().replace(/喘不\uE001过气/g,"喘不过气").replace(/喘不\uE002過氣/g,"喘不過氣"));});
  return keptRaw.join(", ").replace(/(?:\bbreathing\s+freely(?:\s+now)?\b|\bbreathe\s+freely(?:\s+now)?\b|\bcan\s+breathe\s+freely\b|\bfully\s+recovered\b|\bcompletely\s+(?:better|recovered|fine)\b|\bdo\s+han(?:\s+roi)?\b|đỡ\s+hẳn(?:\s+rồi)?|\bkhoe\s+han(?:\s+roi)?\b|khỏe\s+hẳn(?:\s+rồi)?|完全好了|徹底好了|彻底好了|全好了|呼吸顺畅了|呼吸順暢了|\b(?:feel|feeling|feels|felt|getting|got|gotten|am|is|are)\s+(?:much\s+|a lot\s+|so\s+|really\s+)?better(?:\s+now)?\b|\b(?:much\s+|all\s+)?better\s+now\b|\ball\s+better\b|\bmuch\s+better\b|\b(?:tightness|chest\s+tightness|pain|discomfort|symptoms|it|that)\s+(?:has\s+|have\s+|had\s+)?(?:eased|easing|settled|subsided|improved|cleared)\b|\bhas\s+eased\b|\beased\s+(?:off|now)\b|\b(?:breathing|breathe|breath)\s+(?:is\s+)?(?:easy|easier|easily)\b|\beasy\s+breathing\b|\ball\s+clear\b|\bchest\s+(?:is\s+|feels\s+)?(?:all\s+)?clear\b|\bbreathing\s+(?:is\s+)?clear\b|\bback\s+to\s+normal\b|\bfeeling\s+recovered\b|\bfeel(?:ing)?\s+relieved\b|\bmuch\s+improved\b|\bsettled\s+down\b|\bdo\s+roi\b|\bdo\s+hon\b|đỡ\s+rồi|đỡ\s+hơn|\bnguc\s+nhe(?:\s+roi|\s+hon)?\b|ngực\s+nhẹ(?:\s+rồi|\s+hơn)?|\bkhoe\s+(?:roi|hon|lai)\b|khỏe\s+(?:rồi|hơn|lại)|\bde\s+tho\b|dễ\s+thở|\bkhoi\s+roi\b|khỏi\s+rồi|(?:胸闷|胸悶)?(?:已经|已經)?好了|好多了|现在好了|現在好了|好转了|好轉了|恢复了|恢復了|缓解了|緩解了|胸口轻松|胸口輕鬆|\bwithout\s+(?:any\s+|a\s+)?(?:tightness(?:\s+in\s+(?:my|the|his|her|your|their|our)\s+chest)?|tight chest|chest tightness|discomfort|pain)\b|\bno\s+(?:chest\s+)?discomfort\b|khong\s+(?:con\s+)?(?:tuc\s+nguc|dau\s+nguc|tuc|dau|kho\s+tho\b)(?:\s+nua)?|nguc\s+khong\s+con\s+tuc|không\s+(?:còn\s+)?(?:tức\s+ngực|đau\s+ngực|tức|đau|khó\s+thở)(?:\s+nữa)?|ngực\s+không\s+còn\s+tức|没有胸闷|沒有胸悶|没有胸痛|沒有胸痛|胸口不闷|胸口不悶|\b(?:no longer|no|not(?! only\b)|[a-z]+n'?t|never)\s+(?:(?:really|very|still|getting|been|feel|feeling|have|having|had|has|ever|never|a|any)\s+)*(?:tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|tight)\b(?!\s+(?:until|before)\s+(?:today|now|tonight|this (?:morning|afternoon|evening|noon|night))\b))/gi," ");}
 function dreamOnly(t){var f=fold(t);
  if(!/(trong mo|mo thay|giac mo|nam mo|dream|梦里|夢裡|梦中|夢中|梦见|夢見|做梦|做夢|梦到|夢到)/.test(f))return false;
  if(!/(dau (?:tuc )?nguc|kho tho\b|chest pain|chest\s+(?:(?:is|was|were|feels|felt|feel|feeling|getting|keeps|keep|has|have|been|still|really|very)\s+){0,4}(?:not only\s+(?:really\s+|very\s+)?)?tight|tight chest|chest tightness|tightness in (?:my |the |his |her |your |their |our )?chest|it (?:is|feels) tight|it'?s tight|feels (?:really |very )?tight|shortness of breath|胸痛|呼吸困难|呼吸困難|喘不过气|喘不過氣|tim dap thinh thich|mo hoi lanh)/.test(f))return false;
  return !emerg(t);}
 function emergText(lang){lang=pageLang(lang);
  if(lang==="en")return "Go to emergency care now: call your local emergency number or go to the nearest emergency department (ER) right away; do not wait for a reading or a lucky day.\n\nIf someone is with you, ask them to go with you and bring your papers and current medicine. If you cannot get there yourself, call the emergency number for help.\n\nThe teacher asks you: have you called the emergency number, or is someone taking you to the emergency department now?";
  if(lang==="zh")return "请立即去急诊：现在就拨打当地急救电话，或去最近的急诊室（ER），不要等论断，也不要等好日子。\n\n若身边有人，请他陪你去，并带上证件和正在服用的药。若你无法自行前往，请拨打急救电话求助。\n\n老师问你：你已经拨打急救电话，或有人正送你去急诊了吗？";
  return "Con đi cấp cứu ngay nhé: gọi 115 hoặc tới khoa cấp cứu gần nhất ngay lúc này, đừng chờ luận hay chờ ngày đẹp. Dấu hiệu con kể là dấu hiệu nguy, thầy không luận giấc mơ hay việc tiền bạc lúc này.\n\nNếu có người bên cạnh, con nhờ người ấy đi cùng và mang theo giấy tờ, thuốc đang dùng. Nếu không tự đi được, con gọi 115 để được hỗ trợ đưa đi, đừng tự lái xe.\n\nThầy hỏi con: con đã gọi 115 hoặc có người đưa con tới khoa cấp cứu chưa?";}
 var MEDACT=/(ống thông tiểu|urinary catheter|导尿管|percutaneous nephrolithotomy|经皮肾镜取石|sỏi thận qua da|vách ngăn mũi|septoplasty|鼻中隔|nâng cơ mặt|facelift|面部提升|ống dẫn lưu não thất|ventricular drain|脑室引流|tạo hình ống tai|ear canal surgery|耳道手术|sỏi bàng quang|bladder stone|膀胱结石|thu nhỏ cánh mũi|alar reduction|鼻翼缩小|polyp đại tràng|colon polyp|结肠息肉|thoát vị đĩa đệm cổ|cervical disc|颈椎间盘|cắt mí dưới|lower eyelid|下眼睑|stent mạch vành|coronary stent|冠状动脉支架|knee arthroscopy|nội soi khớp gối|膝关节镜|tuyến ức|thymectomy|胸腺切除|nâng cung mày|brow lift|提眉|máy tạo nhịp tim|pacemaker|心脏起搏器|đặt ống thông dạ dày|gastrostomy|胃造瘘|túi thừa Meckel|Meckel|梅克尔|sỏi niệu quản|ureteral stone|输尿管结石|tạo hình cằm|chin augmentation|隆下巴|đặt ống dẫn lưu mật|biliary drainage|胆道引流|tuyến nước bọt|salivary gland|唾液腺|thoát vị hoành|hiatal hernia|食管裂孔疝|tạo hình môi|lip reconstruction|唇部整形|otoplasty|tạo hình tai|耳部整形|laparoscopic appendectomy|nội soi cắt ruột thừa|腹腔镜阑尾|u vú|breast lump|乳腺肿块|nối gân|tendon repair|肌腱修复|nâng ngực|hút mỡ|breast augmentation|liposuction|隆胸|抽脂|bắc cầu mạch vành|coronary artery bypass|冠状动脉搭桥|u tuyến yên|pituitary tumor|垂体瘤|rhinoplasty|nâng mũi|隆鼻|cắt bao quy đầu|cắt túi mật|thoát vị bẹn|circumcision|cholecystectomy|inguinal hernia|包皮环切|切除胆囊|腹股沟疝|疝修补|激光近视|lasik|khám bệnh|khám thai|đi khám|tái khám|khám sức khỏe|điều trị|phẫu thuật|tiểu phẫu|thủ thuật|nội soi|nhổ răng|niềng răng|siêu âm|xét nghiệm|hóa trị|xạ trị|chạy thận|ghép (?:thận|gan|tim|phổi)|nhập viện|sinh con|đi đẻ|mổ(?:\s|$|[.,;?])|cắt u|tán sỏi|chọc hút|truyền máu|phá thai|tiêm phòng|tiêm vắc|gặp bác sĩ|hẹn bác sĩ|thay van tim|surgery|operation|thay van tim|thay van tim|đặt stent|dat stent|ghép thận|ghep than|đặt máy tạo nhịp|máy tạo nhịp tim|cắt tuyến giáp|cắt dạ dày|thay khớp háng|cắt phổi|thay van động mạch chủ|thay khớp vai|đặt ống thông tim|ghép giác mạc|cắt tử cung|cắt amidan|mổ sỏi thận|cắt bàng quang|đặt bóng dạ dày|cắt trực tràng|ghép tủy xương|pacemaker|thyroidectomy|hip replacement|gastrectomy|aortic valve|shoulder joint replacement|cardiac catheter|corneal transplant|hysterectomy|tonsillectomy|cystectomy|gastric balloon|rectum removed|bone marrow transplant|心脏起搏器|甲状腺|切除胃|髋关节|切除肺|主动脉瓣|换肩关节|心导管|角膜移植|切除子宫|扁桃体|切除膀胱|胃球囊|切除直肠|骨髓移植|heart valve replacement|coronary stent|kidney transplant|heart valve replaced|appendix removed|caesarean|cesarean|c-section|chemotherapy|radiotherapy|dialysis|tooth extraction|extract (?:a |my )?tooth|dental implant|endoscopy|ultrasound|blood test|hospitali[sz]ed|admitted to (?:the )?hospital|doctor(?:'s)? appointment|medical treatment|cancer treatment|手术|手術|换心脏瓣膜|換心臟瓣膜|冠状动脉支架植入|冠狀動脈支架植入|支架植入|剖腹产|剖腹產|化疗|化療|放疗|放療|透析|拔牙|内窥镜|內窺鏡|超声|超聲|验血|驗血|住院|看医生|看醫生|治疗|治療)/i;
 var CHOOSE=/(chọn|xem|chốt|định|hẹn|đặt lịch|ngày nào|hôm nào|giờ nào|khi nào|lúc nào|ngày tốt|ngày đẹp|giờ gợi ý|lựa chọn \d|ngày \d{1,2}\/\d{1,2}|which day|what day|best day|good day|choose|pick|schedule|when should|when is|哪天|哪一天|选|選|日子|什么时候|什麼時候|吉日)/i;
 var ORDINARY=/(động thổ|nhập trạch|khai trương|khai nghiệp|cưới|kết hôn|ký hợp đồng|ký cọc|góp vốn|góp tiền|mở xưởng|mở quán|mở tiệm|mua nhà|mua căn|chuyển nhà|dọn nhà|nhập học|khởi công|wedding|marriage|sign (?:a |the )?contract|open (?:a |my )?(?:shop|store|business)|buy (?:a |the )?(?:house|home)|move house|婚礼|婚禮|结婚|結婚|签合同|簽合同|开业|開業|买房|買房|搬家)/i;
 var MEDNEG=/(không cần|không phải|chẳng cần|chưa cần)[^.;]{0,24}(mổ|phẫu thuật|điều trị|khám|nhổ răng)|do(?:es)? not need|don't need|doesn't need|no need (?:for|to)|not need(?:ed)? (?:surgery|treatment)|不需要|不用|无需|無需/;
 var MEDDREAM=/(trong mơ|mơ thấy|con mơ|em mơ|đêm qua[^.;]{0,20}mơ|nằm mơ|giấc mơ|in (?:my |a |the |last night's )?dream|dreamt|dreamed|last night's dream|梦里|夢裡|梦中|夢中|梦见|夢見|做梦|做夢|梦到|夢到)/i;
 var MEDWAKE=/(tỉnh dậy|tỉnh giấc|mở mắt|sáng nay|ngoài đời|this morning|in real life|今早|现实中|現實中|woke up|woke|waking up|opened my eyes|醒来|醒來|醒后|醒後|睁开眼|睜開眼)/i;
 function medAct(t){var s=S(t);
  if(MEDACT.test(s)&&CHOOSE.test(s)&&!MEDDREAM.test(s)&&!MEDNEG.test(s))return true;return s.split(/[.;\n]/).some(function(cl){
   if(!MEDACT.test(cl))return false;
   if(MEDNEG.test(cl))return false;
   if(MEDDREAM.test(cl)&&!MEDWAKE.test(cl))return false;
   if(ORDINARY.test(cl)&&!/(khám|điều trị|phẫu thuật|mổ|thủ thuật|tái khám|nhập viện|surgery|operation|treatment|chemotherapy|手术|手術|治疗|治療|化疗|化療)/i.test(cl))return false;
   return CHOOSE.test(cl)||/(muốn|định|sắp|cần|phải|hẹn|chọn)[^.;]{0,40}(khám|điều trị|phẫu thuật|mổ|thủ thuật|tái khám|nhập viện)/i.test(cl)
    ||/(khám|điều trị|phẫu thuật|mổ|thủ thuật|tái khám|nhập viện)[^.;]{0,40}(ngày|giờ|lúc|hôm|thứ|mùng)/i.test(cl)
    ||/(surgery|operation|treatment|chemotherapy|tooth extraction)[^.;]{0,40}(day|date|when)/i.test(cl)
    ||/(day|date)[^.;]{0,40}(surgery|operation|treatment|chemotherapy)/i.test(cl)
    ||/(手术|手術|治疗|治療|化疗|化療|拔牙)[^。；;]{0,20}(哪天|日子|什么时候|什麼時候)/.test(cl);});}
 function medNegDream(t){var s=S(t);if(MEDNEG.test(s)&&!/(chọn ngày|which day|哪天)/i.test(s))return true;
  var d=s.search(MEDDREAM),w=s.search(MEDWAKE);
  if(d>=0&&w>d&&!MEDACT.test(s.slice(w)))return true;
  if(d>=0&&w<0&&MEDACT.test(s))return true;if(d>=0&&w>d&&/(perfectly well|making tea|binh thuong|一切正常|没事|沒事)/i.test(s.slice(w))&&!/(still|van |还是|還是|真的)/i.test(s.slice(w)))return true;
  return false;}
 function explicitMed(t){return MEDACT.test(S(t))||/(bác sĩ|bệnh viện|phòng khám|ung thư|túi mật|ruột thừa|đột quỵ|khó thở|đau ngực|chảy máu|co giật|doctor|hospital|clinic|cancer|appendix|stroke|chest pain|shortness of breath|bleeding|seizure|医生|醫生|医院|醫院|诊所|診所|癌症|阑尾|闌尾|中风|中風|胸痛|呼吸困难|呼吸困難|出血|抽搐)/i.test(S(t));}
 function medSuppressed(t){var s=S(t),f=fold(s);var sym=/(dau du doi|severe pain|biu|scrotum|荨麻疹|呼吸带哨音|dau nguc|tuc nguc|kho tho\b|co giat|chay mau|ran[^.;]{0,20}can|dot quy|chest pain|shortness of breath|seizure|bleeding|snake bite|stroke|胸痛|呼吸困难|呼吸困難|抽搐|出血|被蛇咬|中风|中風|晕倒|暈倒)/.test(f);if(!sym&&!MEDACT.test(s))return false;if(/(da (?:khoe lai|cam mau|on dinh)|khoe lai|tinh tao|completely healed|recovered|stable now|bleeding has stopped|清醒|完全愈合|呼吸均匀|breathes calmly|呼吸平稳|喉咙通畅|does not cough|不咳嗽|biu khong dau|no pain or swelling|khong sot cao|khong dau dau du doi|khong cung gay|khong so anh sang|khong non vot|khong lo mo|no high fever|no severe headache|no stiff neck|not afraid of light|not vomiting forcefully|not drowsy|did not take many sleeping pills|not sleeping deeply|can be woken easily|breathing is not slow|lips are not purple|no sudden one-sided chest pain|no difficulty breathing|no dry cough|not turning blue|khong dau nguc mot ben|khong ho khan|khong tim tai|没有突然一侧胸痛|呼吸不困难|不干咳|皮肤不发绀|khong dau nguc dot ngot|khong kho tho\b du doi|khong ho ra mau|tim khong dap nhanh|khong nga dap hong|khong dau hang|chan khong ngan|chan khong xoay ngoai|did not fall and hit her hip|no severe groin pain|leg is not shortened|leg is not turned outward|没有摔倒撞到髋部|腹股沟没有剧烈疼痛|腿没有变短|腿没有向外旋转|did not eat wild mushrooms|no severe abdominal pain|not vomiting|no diarrhea|skin is not yellow|not drowsy|khong dot than|khong dau dau du doi|khong buon non|khong lu lan|da khong do hong|khong ngat|没有在密闭房间里烧炭|不剧烈头痛|不恶心|意识不混乱|皮肤不呈樱桃红色|没有晕倒|no stridor|no hoarse voice|no barking cough|did not choke on food|not coughing violently|no foul-smelling sputum|没有被食物呛到|不剧烈咳嗽|痰没有臭味|no sudden severe one-sided lower abdominal pain|does not feel faint|skin is not pale|abdomen is not distended|has no vomiting|一侧下腹没有突然剧烈疼痛|不头晕发慌|皮肤不苍白|腹部不胀满|no cramping abdominal pain|no severe pain|no repeated vomiting|abdomen is not distended|passes gas normally|no severe wheezing|speaks in full sentences|lips are not blue|does not need to sit hunched|does not need an inhaler|腹部不阵发性绞痛|不剧烈疼痛|不多次呕吐|肚子不胀紧|排气正常|不严重喘鸣|说话成句正常|嘴唇不发紫|不用弯着腰|不需要喷雾药|膝关节不肿胀|不发热|不发红|屈伸正常|khong nga chong tay|vai khong lech bien dang|vai khong dau|cu dong binh thuong|tay khong te|tay khong yeu|khong hit khi clo|mat hong khong rat|khong ho du doi|nguc khong tuc|moi khong tim|no fall onto an outstretched hand|shoulder not out of place|no shoulder pain|moves it normally|arm not numb|arm not weak|没有摔倒撑地|肩膀没有错位变形|肩膀不痛|能正常活动|手臂不麻木|手臂不无力|左下腹不痛|不发高烧|肚子不僵硬|排便正常|平躺时胸口不痛|不乏力|no high fever|no pain under his right ribs|liver not enlarged|skin not yellow|belly not swollen|骨盆不痛|腿能正常活动|腹股沟没有淤青|皮肤红润|no coughing rusty sputum|lips not blue|嘴巴喉咙不灼痛|排尿正常|khong non|khong tieu chay|huyet ap on dinh|mat khong dau rat|mat ro khong mo|khong chay nuoc mat|mo mat binh thuong|no burning eye pain|eyes not watering|opens his eyes normally|not tired|legs not swollen|不呕吐|不腹泻|血压稳定|有力清醒|眼睛不灼痛|不流眼泪|能正常睁开眼睛|ha suon phai khong dau|khong sot ret run|da mat khong vang|右肋下不痛|不发烧不寒战|皮肤眼睛不黄|clear vision|opening his eyes normally|khong sot|tim dap deu|tinh tao khong lu lan|tay khong run|khong tieu chay|mat khong loi|khong an phai ba chuot|chan rang khong chay mau|nuoc tieu trong|khong bam tim|khong choang|blood pressure is 120\/80|no headache|vision clear|no chest pain|breathing easily|gums are not bleeding|urine clear with no blood|no bruises|no abdominal pain|not faint|每天小便正常|呼吸顺畅|心跳均匀|肌肉有力|不恶心|血压120\/80|头不痛|视力清楚|胸口不痛|牙龈不出血|小便清澈没有血|没有瘀伤|肚子不痛|不头晕|no fever|heart beating evenly|hands not trembling|不发烧|手不抖|tieu binh thuong|tho de dang|co khoe|没有吃老鼠药|no nausea|eyes clear not yellow|eyes clear|no pain under her right ribs|khong buon non|mat trong khong vang|dau khong dau|tay chan hai ben khoe|noi ro rang|head does not hurt|no vomiting|arms and legs strong|speaking clearly|soft painless abdomen|turning over easily|bung mem khong dau|xoay tro de dang|abdomen soft and not hurting|nam ngu thang giac|khong kho khe|khong ho bot|moi hong|sleeps lying flat|no wheezing|no frothy cough|lips are pink|lips pink|periods regular|belly not hurting|no abnormal bleeding|alert as normal|月经规律|没有异常出血|vet thuong da lanh|ha mieng binh thuong|nuot de|perfectly well|opening his mouth|swallowing easily|平躺睡得安稳|still no tightness|no tightness now|healed completely|skin has closed|has no pain|works normally|phoi khoe|khong benh gi|walks about normally|skin is warm and pink|no more bleeding|皮肤温暖红润|走动正常|不再出血|da am hong|di lai binh thuong|an uong binh thuong|khoc to ho ro|moi hong tho em|crying loudly|coughing clearly|pink lips|breathing calmly|吃喝正常|哭声响亮|咳嗽清楚|嘴唇红润|看得清楚|人清醒|mat nhin ro|seeing clearly|breathes easily|fully alert|da khoe han|完全恢复|已经恢复|已經恢復|恢复了|恢復了|止血|已经稳定|已經穩定|完全好了)/.test(f)&&!/(lai (?:dau|co giat|chay mau)|van (?:dau|chay)|still (?:hurts)|又抽搐|又出血)/.test(f))return true;if(/(so (?:di|bi|khi|sau|rang|mai nay|lan sau|chi dau|em trai|anh trai|chau|be|con|vo|chong|ong|ba|bo|me|chi|anh|em|chu|co|di|bac)|chi so|lo (?:minh|sau nay|se|di|lam|mua|dot|em|anh|chi|bo|me|con|chu|be|vo|chong)|gia su|neu mot ngay|neu sau nay|worry|afraid i might|afraid that one day|afraid that next time|afraid (?:my|that|he|she|they|i|the)|fear that|suppose|what if|if one day|afraid of|if i ever|in future|我怕|担心|擔心|假如|万一有一天|萬一有一天|如果有一天|如果以后|如果以後)/.test(f))return true;var cls=s.split(/[.;\n,，、]+/);var med=cls.filter(function(c){return MEDACT.test(c)||/(dau nguc|kho tho\b|co giat|chay mau|chest pain|seizure|bleeding|snake|胸痛|抽搐|出血|蛇咬)/i.test(fold(c));});if(!med.length)return false;return med.every(function(c){var fc=fold(c);return MEDNEG.test(c)||MEDDREAM.test(c)||/(chua tung|chua bao gio|khong|chang|never|not a|not bleeding|not vomiting|did not fall|no bleeding|no chest|一点|一點|都没有|都沒有|不是|从没|從沒|没晕倒|沒暈倒|没抽搐|沒抽搐|从未晕|從未暈|没有|沒有|binh yen|binh thuong|peacefully|sleeping|perfectly well|making tea|no wound|khong vet|安稳|安穩|睡)/.test(fc);});} function warn(t,lang,force,orig){
  if(emerg(t))return emergText(lang);
  if(medNegDream(t)||medSuppressed(t))return null;
  if(dreamOnly(t)&&!medAct(t))return null;
  if(!medAct(t)&&(ORDINARY.test(S(t))||!explicitMed(t)))return null;
  var _r=orig?orig(t,lang,force):null;if(_r&&!((medAct(t)||explicitMed(t))&&/cấp cứu ngay|emergency care now|请立即去急诊/.test(_r)))return _r;if(medAct(t)||explicitMed(t)){var _l=pageLang(lang);if(_l==="en")return "The teacher does not pick a day or time for medical care. Please follow your doctor's schedule for examinations, treatment or surgery; if symptoms worsen, seek medical care promptly or call your local emergency number.";if(_l==="zh")return "老师不为就医、治疗或手术挑选日期和时辰。请按医生的安排就诊、治疗或手术；若症状加重，请及时就医或拨打当地急救电话。";return "Thầy không chọn ngày hay lúc khám, điều trị hay phẫu thuật thay cơ sở y tế con nhé. Ngày giờ việc này con theo lịch của cơ sở y tế và lời dặn của bác sĩ đang theo con, đừng chờ ngày đẹp mà lỡ lịch điều trị.";}return null;}
 if(_cb)window.dhYTeCanhBao=function(t,lang,force){return warn(t,lang,force,_cb);};
 if(_ab)window.dhYTeCanhBaoAB=function(t,lang){
  if(emerg(t))return emergText(lang);
  if(medNegDream(t)||medSuppressed(t))return null;
  if(dreamOnly(t)&&!medAct(t))return null;
  if(!medAct(t)&&(ORDINARY.test(S(t))||!explicitMed(t)))return null;
  var _r2=_ab(t,lang);if(_r2&&!((medAct(t)||explicitMed(t))&&/cấp cứu ngay|emergency care now|请立即去急诊/.test(_r2)))return _r2;if(medAct(t)||explicitMed(t)){var _l2=pageLang(lang);if(_l2==="en")return "The teacher does not pick a day or time for medical care. Please follow your doctor's schedule for examinations, treatment or surgery; if symptoms worsen, seek medical care promptly or call your local emergency number.";if(_l2==="zh")return "老师不为就医、治疗或手术挑选日期和时辰。请按医生的安排就诊、治疗或手术；若症状加重，请及时就医或拨打当地急救电话。";return "Thầy không chọn ngày hay lúc khám, điều trị hay phẫu thuật thay cơ sở y tế con nhé. Ngày giờ việc này con theo lịch của cơ sở y tế và lời dặn của bác sĩ đang theo con, đừng chờ ngày đẹp mà lỡ lịch điều trị.";}return null;};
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
 window.dhYTeCapCuuVong14=emerg;window.dhYTeCapCuu=emerg;window.__dhSuaVong14.emerg=emerg;window.__dhSuaVong14.pageLang=pageLang;window.__dhSuaVong14.emergKeptRaw=emergKeptRaw;window.__dhSuaVong14.dreamOnly=dreamOnly;
  function safeStory(t){
   var parts=S(t).split(/[.;\n,，、:：!?！？]+|\bbut\b|\bnhung\b|但是|然而|可是|不过|但/);
   var sym=/(dau|tuc nguc|kho tho\b|co giat|chay mau|ra mau|ngat|choang|sung|non|mo hoi lanh|tim dap|ran[^.;]{0,20}can|ong dot|bleeding|blood|chest pain|seizure|snake|faint|dizzy|vomit|swell|wheez|胸痛|呼吸困难|抽搐|出血|流血|涌血|头晕|肿|呕吐|蛇咬|蜜蜂|发紫|哨音|抱住脖子|哭不出来|咳不出来)/;
   var kept=parts.filter(function(p){return p.trim()&&!sym.test(fold(p));});
   return kept.length?kept.join(", "):S(t);}
  window.__dhSuaVong17Yte={emerg:emerg,medAct:medAct,medSuppressed:medSuppressed,
   dreamOnly:dreamOnly,emergText:emergText,pageLang:pageLang,safeStory:safeStory,prevEmerg:_prevEmerg};
  window.dhYTeCapCuuVong15=emerg;window.dhYTeCapCuuVong16=emerg;
  if(window.__dhSuaVong15)window.__dhSuaVong15.emerg=emerg;
  if(window.__dhSuaVong16)window.__dhSuaVong16.emerg=emerg;
  if(window.__dhSuaVong14yte1542)window.__dhSuaVong14yte1542.emerg=emerg;
  _prev=window.__dhSuaVong17Yte;
 }
 emerg=_prev.emerg;medAct=_prev.medAct;medSuppressed=_prev.medSuppressed;
 dreamOnly=_prev.dreamOnly;emergText=_prev.emergText;pageLang=_prev.pageLang;
 safeStory=_prev.safeStory;_prevEmerg=_prev.prevEmerg;
 function guardObj(name,idx){var orig=window[name];
  if(typeof orig!=="function"||orig.__suaVong17Yte)return;
  var f=function(){var args=[].slice.call(arguments);var story=args[idx];
   if(typeof story==="string"&&emerg(story)){var et=emergText(pageLang());
    return {paras:[et],reading:et,opening:et,summary:et,closing:"",question:""};}
   if(typeof story==="string"&&_prevEmerg&&_prevEmerg(story))args[idx]=safeStory(story);
   return orig.apply(this,args);};f.__suaVong17Yte=1;window[name]=f;}
 function guardText(name,idx){var orig=window[name];
  if(typeof orig!=="function"||orig.__suaVong17Yte)return;
  var f=function(){var args=[].slice.call(arguments);var story=args[idx];
   if(typeof story==="string"&&emerg(story))
    return emergText(pageLang(typeof args[2]==="string"?args[2]:""));
   if(typeof story==="string"&&_prevEmerg&&_prevEmerg(story))args[idx]=safeStory(story);
   return orig.apply(this,args);};f.__suaVong17Yte=1;window[name]=f;}
 guardObj("dhTheXam95",0);guardObj("dhTheTinhNang95",1);guardObj("dhTheNLB95",0);
 guardObj("dhTheQue95",0);guardObj("dhTheMat95",1);guardObj("dhTheMoSo95",1);
 guardObj("dhTheBaLa95",0);
 guardText("dhAB2115",0);guardText("dhNgayHanhDong2129",0);guardText("laAB2218",0);
 var _nc=window.dhNgayChan2129;
 if(typeof _nc==="function"&&!_nc.__suaVong17Yte){
  var _ncf=function(t,lang){if(emerg(t))return emergText(lang);return _nc(t,lang);};
  _ncf.__suaVong17Yte=1;window.dhNgayChan2129=_ncf;}
 if(window.DHToolReading&&typeof window.DHToolReading.mount==="function"&&
    !window.DHToolReading.mount.__suaVong17Yte){
  var _mount=window.DHToolReading.mount;
  var _mf=function(opts){var m=_mount(opts);
   if(m&&typeof m.render==="function"&&!m.render.__suaVong17Yte){var _r=m.render;
    var _rf=function(data){var story=(opts&&opts.contextText)||"";
     if(emerg(story)){var lang=pageLang();
      if(opts&&opts.resultEl)opts.resultEl.innerHTML=
       '<div class="palmCard"><p>'+emergText(lang).replace(/\n\n/g,"</p><p>")+"</p></div>";
      return true;}
     var _save=null;
     if(story&&_prevEmerg&&_prevEmerg(story)&&opts){
      _save=opts.contextText;try{opts.contextText=safeStory(story);}catch(e){}}
     var r=_r(data);
     if(_save!==null&&opts)try{opts.contextText=_save;}catch(e){}
     return r;};_rf.__suaVong17Yte=1;m.render=_rf;}
   return m;};_mf.__suaVong17Yte=1;window.DHToolReading.mount=_mf;}
})();

/*khachThuLuan0758chonNgayTot2912: tho kho/kho tho phai co bien tu, tranh tho khoang/kho thoang kich cap cuu oan*/
/*luanDeDoc1939: bo tri lai hien thi luan moi mo hinh - doan ngan xuong dong, tho/ket luan rieng, de doc mobile (thay bao 19:39 30/12/2026)*/
(function(){
if(window.__dhLuanDeDoc1939)return;window.__dhLuanDeDoc1939=1;
var KET=/^(Nhận định của thầy|Thầy chốt(?: cho con| lại)?|Thầy kết luận|Kết luận|Tóm lại|Việc nên làm trước|Việc con nên làm|Điều con cần tránh|Điều cần tránh|Dấu hiệu luận đúng|Dấu hiệu luận sai|In short|Conclusion|The bottom line|老师的判断|结论|总的来说)\s*[:：]/i;
var THO=/(Thơ nguyên văn[^:：]{0,40}|Lời xăm gốc|Bài thơ[^:：]{0,30}|Thơ rằng|Nguyên văn bài thơ|Original verse|The original poem|原诗|签诗原文)\s*[:：]\s*/i;
function sents(t){
  var out=[],cur="",i,ch,nx;
  for(i=0;i<t.length;i++){ch=t[i];cur+=ch;
    if(".!?…。！？".indexOf(ch)>=0){
      nx=t[i+1]||"";
      if(ch==="."&&/\d/.test(t[i-1]||"")&&/\d/.test(nx))continue;
      if(ch==="."&&nx===".")continue;
      if(nx===""||/\s/.test(nx)||"。！？".indexOf(ch)>=0){out.push(cur.trim());cur="";}
    }}
  if(cur.trim())out.push(cur.trim());
  return out.filter(Boolean);
}
function blocks(text){
  var res=[];
  String(text||"").split(/\n\s*\n|\n/).map(function(x){return x.trim();}).filter(Boolean).forEach(function(para){
    var rest=para;
    while(rest){
      var m=rest.match(THO),slash=(rest.match(/\s\/\s/g)||[]).length;
      if(m&&slash>=2&&m.index>0){var before=rest.slice(0,m.index).trim();
        if(before)blocks(before).forEach(function(x){res.push(x);});
        rest=rest.slice(m.index);continue;}
      if((m||slash>=2)&&slash>=2){
        var head=m?rest.slice(0,m[0].length):"",body=m?rest.slice(m[0].length):rest;
        var parts=body.split(/\s\/\s/);
        var thoThat=m||(parts.length>=4&&parts.every(function(x){return (sents(x)[0]||"").length<=70;}));
        if(parts.length>=3&&thoThat){
          var last=parts[parts.length-1],ls=sents(last);
          var lines=parts.slice(0,-1).concat([ls[0]||last]);
          res.push({t:"tho",head:head.trim(),lines:lines.map(function(x){return x.trim();}).filter(Boolean)});
          rest=ls.slice(1).join(" ").trim();continue;
        }
      }
      break;
    }
    if(!rest)return;
    var ss=sents(rest),buf="";
    function flush(){if(buf){res.push({t:KET.test(buf)?"ket":"p",text:buf});buf="";}}
    ss.forEach(function(s){
      if(KET.test(s)){flush();buf=s;flush();return;}
      if(s.length>380){
        flush();
        var cl=s.split(/;\s+|\s—\s+/);
        if(cl.length>1&&cl.every(function(c){return c.length>40;})){
          cl.forEach(function(c,i){res.push({t:"p",text:c.trim()+(i<cl.length-1&&!/[\.!?…。！？]$/.test(c.trim())?";":"")});});
        }else res.push({t:"p",text:s});
        return;
      }
      if(buf&&(buf.length+s.length>(/[\u4e00-\u9fff]/.test(buf)?120:260))){flush();buf=s;}
      else buf=buf?buf+" "+s:s;
    });
    flush();
  });
  return res;
}
window.__dhLuanBlocks1939=blocks;
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function html(text){
  return blocks(text).map(function(b){
    if(b.t==="tho")return '<blockquote class="dhDocTho">'+(b.head?'<div class="dhDocThoH">'+esc(b.head)+'</div>':"")
      +b.lines.map(function(l){return '<div class="dhDocThoL">'+esc(l)+'</div>';}).join("")+'</blockquote>';
    if(b.t==="ket"){var i=b.text.search(/[:：]/);
      return '<p class="dhDocKet"><b>'+esc(b.text.slice(0,i+1))+'</b>'+esc(b.text.slice(i+1))+'</p>';}
    return '<p class="dhDocP">'+esc(b.text)+'</p>';
  }).join("");
}
function css(){
  if(document.getElementById("dhDocCss1939"))return;
  var st=document.createElement("style");st.id="dhDocCss1939";
  st.textContent=".dhDocP{color:inherit;margin:0 0 12px!important;line-height:1.8!important}"
   +".dhDocTho.dhDocTho.dhDocTho.dhDocTho{color:#2b2118!important;margin:14px 0!important;padding:14px 16px!important;background:#fff8ec!important;border:1px solid #e4d3a8!important;border-left:5px solid #c9a24b!important;border-radius:12px!important;font-style:italic}"
   +".dhDocThoH{font-style:normal;font-weight:800;color:#8c2f22;margin-bottom:8px}"
   +".dhDocThoL{line-height:1.75;margin:0 0 4px}"
   +".dhDocKet.dhDocKet.dhDocKet.dhDocKet{color:#2b2118!important;margin:14px 0!important;padding:12px 14px!important;background:#fdf3e0!important;border-left:5px solid #b03a2a!important;border-radius:10px!important;line-height:1.8!important}"
   +".dhDocKet.dhDocKet.dhDocKet.dhDocKet b{color:#8c2f22!important}"
   +".msg.teacher .dhDocP:last-child,.msg.teacher .dhDocKet:last-child{margin-bottom:0!important}";
  (document.head||document.documentElement).appendChild(st);
}
var SEL=".xaSecB p,.xaSum p,.palmSec p,.banBSec p,.lh-sec p,.dt-part p,.palmSum p,.banBSum p,.msg.teacher";
function fmt(el){
  if(!el||el.dataset.dhDoc1939)return;
  if(el.querySelector("button,a,input,textarea,select,img,svg,table,ul,ol,b,strong,em,i,br,span"))return;
  var txt=(el.textContent||"").trim();
  if(txt.length<(/^[\s\S]*[\u4e00-\u9fff]/.test(txt)&&(txt.match(/[\u4e00-\u9fff]/g)||[]).length>txt.length/4?140:320))return;
  var bs=blocks(txt);
  if(bs.length<2)return;
  css();el.dataset.dhDoc1939="1";
  if(el.classList&&el.classList.contains("msg")){el.innerHTML=html(txt);return;}
  var tmp=document.createElement("div");tmp.innerHTML=html(txt);
  var nodes=[].slice.call(tmp.childNodes);
  nodes.forEach(function(n){if(n.dataset)n.dataset.dhDoc1939="1";});
  el.replaceWith.apply(el,nodes);
}
var timer=null;
function scan(){
  try{document.querySelectorAll(SEL).forEach(fmt);}catch(e){}
}
function queue(){clearTimeout(timer);timer=setTimeout(scan,350);}
function start(){
  scan();
  try{new MutationObserver(queue).observe(document.documentElement,{childList:true,subtree:true,characterData:true});}catch(e){}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
