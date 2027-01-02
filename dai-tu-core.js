/*daiTuCore pagespeed-tiep*/
(function(){
"use strict";
if(window.__daiTu1840)return;window.__daiTu1840=1;
var path=location.pathname;
/*tach3TheGioi2212: 3 the gioi rieng, lang tu pathname, link o lai the gioi*/
var _seg=path.split("/")[1];
var world=_seg==="en"?"en":_seg==="cn"?"zh":"vi";
var lang=world;/*loaiTiengAnh0543*/
var root=world==="en"?"/en/":world==="zh"?"/cn/":"/";
var inSub=/^\/(baiviet|en\/article|cn\/article)\//.test(path);
var DT={
 vi:{brand:"Đồng Hành Tâm Linh",navLabel:"Điều hướng chính",chipsLabel:"Riêng tư và chi phí",pages:["Trang chủ","Xem quẻ","Lá số","Hỏi thầy","Tài khoản của con"],
  search:"Tìm việc con muốn xem…",noHit:"Thầy chưa thấy việc nào khớp chữ con gõ. Con gõ ngắn lại, hoặc chọn một việc ở dưới nhé.",
  chips:[],
  steps:["1 · Ngày giờ sinh","2 · Kiểm tra lại","3 · Lá số của con"],
  artH:"Điều cần nhớ",artP:"Con đọc xong mà còn vướng, cứ hỏi thầy tiếp đúng việc trong bài. Lượt đầu miễn phí, hỏi thêm 10 điểm.",
  artBtn:"Hỏi thầy về bài này · Lượt đầu miễn phí, hỏi thêm 10 điểm",
  artPre:function(t){return "Thầy ơi, con vừa đọc bài "+t+", con muốn hỏi thêm ạ"}},
 en:{brand:"Calm Heart Guidance",navLabel:"Main navigation",chipsLabel:"Privacy and cost",pages:["Home","Readings","Birth chart","Ask","Account"],
  search:"Search what you would like to ask…",noHit:"Nothing matches what you typed yet. Try shorter words, or pick a topic below.",
  chips:[],
  steps:["1 · Birth date & time","2 · Check again","3 · Your birth chart"],
  artH:"Keep in mind",artP:"If something still feels unclear after reading, ask the teacher about this very matter. First question free, follow-ups 10 points.",
  artBtn:"Ask about this article · First question free, follow-ups 10 points",
  artPre:function(t){return "Teacher, I just read the article "+t+" and would like to ask more"}},
 zh:{brand:"同行心灵",navLabel:"主要导航",chipsLabel:"隐私与费用",pages:["首页","求签","命盘","问老师","账户"],
  search:"搜索你想问的事…",noHit:"还没有与你输入相符的事项。试着写短一点，或在下面选一项。",
  chips:[],
  steps:["1 · 出生日期与时辰","2 · 再核对一次","3 · 你的命盘"],
  artH:"记住这一点",artP:"读完若还有疑惑，就这篇文章的事继续问老师。第一问免费，追问 10 点。",
  artBtn:"就这篇文章问老师 · 第一问免费，追问 10 点",
  artPre:function(t){return "老师，我刚读完《"+t+"》，想再问问"}}}[lang];
function el(html){var d=document.createElement("div");d.innerHTML=html;return d.firstElementChild;}
/* thanh trên máy tính */
var pageFiles=["","xem-que","tu-vi-online","hoi-thay","tai-khoan"];/*tach3TheGioi2212*/
var pages=pageFiles.map(function(f,i){return [f,DT.pages[i]]});
var top=el('<header class="dt-topbar"><a class="dt-brand" href="'+root+'">'+DT.brand+'</a><nav aria-label="'+DT.navLabel+'">'+
  pages.map(function(p){var cur=p[0]?path.endsWith("/"+p[0]):(path===root||path===root+"./");
    return '<a href="'+root+p[0]+'"'+(cur?' aria-current="page"':'')+'>'+p[1]+"</a>";}).join("")+"</nav></header>");
if(!(path===root||path===root+"./"))document.body.insertBefore(top,document.body.firstChild);
/* xamCu1850: trang chủ chỉ nghi thức xin xăm, không khối lối tắt che/đẩy cảnh */
/* xem quẻ: tìm kiếm + nhóm theo việc */
if(/xem-que(?:\.html)?$/.test(path)){
  var h=document.querySelector("h1");
  if(h){var s=el('<div><input class="dt-search" type="search" maxlength="80" enterkeyhint="search" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="'+DT.search+'" aria-label="'+DT.search+'"/*tach3TheGioi2212*/ autocomplete="off" data-kk0143="1"></div>');
    h.parentNode.insertBefore(s,h.nextSibling);
    /*kiemKhach2200: tim theo chu trong the viec, co loi bao khi khong thay*/
    var msg=el('<p class="dt-search-msg" aria-live="polite" style="display:none;font-weight:700"></p>');
    s.appendChild(msg);
    function norm1420(x){return (x||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");}/*kiemKhach1420: go khong dau van khop*/
    var SYN1510={"xin-que":"xin xam quan am que xam moi ngay oracle stick guanyin guan yin daily fortune 求签 观音灵签 每日一签 quan am xin xam guanyin 观音灵签 观音","bang-tra-100":"bang tra 100 que xam quan am tra que theo so y nghia que oracle sticks list guanyin 观音灵签 一百签 查签 quan am tra que guanyin 观音灵签 查签","la-so":"tu vi la so cung menh cung than gio sinh ngay sinh birth chart astrology ziwei 紫微斗数 命盘 八字 生辰 tu vi la so tu vi dau so ziwei 紫微斗数 紫微","hoi-viec":"hoi thay cau hoi phong van tim viec xin viec ung tuyen interview job ask question 面试 找工作 求职 提问 hoi thay ask teacher 问老师","viec-quyet-som":"phong van tim viec xin viec ung tuyen viec lam interview job 面试 找工作 mai hoa mai hoa dich so meihua 梅花易数 梅花","viec-nhieu-phia":"phong van tim viec xin viec ung tuyen viec lam interview job 面试 找工作 luc hao kinh dich gieo que ba dong xu sau hao iching i ching 六爻 易经 周易","ba-la-bai":"phong van tim viec xin viec ung tuyen interview job tarot 面试 找工作 塔罗","lich-am":"lich am ngay am can chi lunar calendar 黄历 农历 lich am am lich lunar calendar 黄历 农历","ngay-tot":"chon ngay tot xem ngay auspicious date 择日 黄道吉日 chon ngay xem ngay tot auspicious 择日 黄道吉日","ba-la-bai":"tarot ba la bai three cards 塔罗 tarot ba la bai three cards 塔罗 phong van tim viec xin viec ung tuyen interview job 面试 找工作","giac-mo":"giai mong giac mo dream 解梦 周公解梦 giai mong dream 解梦","ban-tay":"chi tay xem tay palm 手相 chi tay xem tay palmistry 手相","khuon-mat":"nhan tuong khuon mat face reading 面相 nhan tuong xem tuong physiognomy 面相","con-so":"than so hoc con so numerology 数字命理 than so hoc numerology 数字命理","so-dien-thoai":"so dien thoai phone number 手机号 so dien thoai phone 手机号","lap-ban":"ky mon ky mon don giap qimen 奇门遁甲 奇门"};/*seoQuanAmTuVi1510*/

    /*tuKhoaAn0529: tu khoa an ten cu Mai Hoa/Luc Hao/Kinh Dich/Ky Mon/Tarot/Tu Vi/Quan Am chi cho tim kiem, giao dien giu ten de hieu*/
    /*ra6Nhom0515: tim phong van/viec lam dua Hoi thay len dau, cong cu hop viec truoc lich/van nam*/
    var jobBox0515=el('<div id="xqJob0515" hidden style="margin:12px 0"></div>');
    s.parentNode.insertBefore(jobBox0515,s.nextSibling);
    var JOB0515={
     vi:[["Hỏi thầy về việc này · Lượt đầu miễn phí, hỏi thêm 10 điểm","hoi-thay"],["Việc cần quyết sớm","xem-que-mai-hoa"],["Việc nhiều phía, cần xem kỹ","xem-que-kinh-dich"],["Ba lá bài gợi ý","tarot-online"]],
     en:[["Ask the teacher about this · First question free, follow-ups 10 points","hoi-thay"],["A decision needed soon","xem-que-mai-hoa"],["A matter with many sides","xem-que-kinh-dich"],["Three-card guidance","tarot-online"]],
     zh:[["就这件事问老师 · 第一问免费，追问10点","hoi-thay"],["需要早做决定","xem-que-mai-hoa"],["事情牵涉多方","xem-que-kinh-dich"],["三张牌提示","tarot-online"]]}[lang]||[];
    function jobHit0515(q){return /(phong van|tim viec|xin viec|ung tuyen|viec lam|di lam|nghi viec|thang chuc|doi viec|interview|job hunt|apply for|career|resume|\bcv\b|面试|找工作|求职|升职|辞职|换工作)/.test(q);}
    function jobShow0515(q){var on=jobHit0515(q);jobBox0515.hidden=!on;
      if(on)jobBox0515.innerHTML=JOB0515.map(function(x,i){return '<a href="'+root+x[1]+'" style="display:flex;align-items:center;min-height:52px;padding:12px 14px;margin:0 0 8px;border:2px solid #A33E22;border-radius:14px;background:'+(i===0?"#173831":"#fff")+'!important;color:'+(i===0?"#FFF6E3":"#173831")+'!important;font-weight:800;font-size:17px;text-decoration:none">'+x[0]+'</a>';}).join("");}
    s.querySelector("input").addEventListener("input",function(e){if(typeof crisis==="function"&&crisis(e.target.value)){msg.style.display="none";msg.textContent="";jobBox0515.hidden=true;return;}/*kiemKhach1223-1313*/
      var q=norm1420(e.target.value.trim()).replace(/[^a-z0-9\u4e00-\u9fff]+/g," ").replace(/\s+/g," ").trim().replace(/cong viec/g,"viec"),shown=0;/*watchdog0542: dau gach/dau cau trong tu khoa (Mai-Hoa, i-ching, phong-van) van khop*/
      var toks=q.split(/\s+/).filter(function(w){return w.length>0;});/*kiemKhach1420: go 1 chu khong an het the*/
      document.querySelectorAll("main .xqThe, main .card").forEach(function(c){/*seoQuanAmTuVi1510: the that la xqThe, .card cu khong khop the nao*/
        var t=" "+norm1420((c.textContent||"")+" "+(SYN1510[c.getAttribute("data-xq")]||"")).replace(/[^a-z0-9\u4e00-\u9fff]+/g," ")+" ";
        var hit=toks.filter(function(w){return /[\u4e00-\u9fff]/.test(w)?t.indexOf(w)>=0:t.indexOf(" "+w+" ")>=0;}).length;
        var ok=!q||hit>=Math.max(1,Math.ceil(toks.length/2)); /*kiemKhach2200b: khop theo tung chu, "cong viec moi" van ra the viec can quyet som*/
        c.style.display=ok?"":"none";if(ok)shown++;
      });
      document.querySelectorAll("main .xqNhom").forEach(function(g){var any=false;g.querySelectorAll(".xqThe").forEach(function(c){if(c.style.display!=="none")any=true;});g.style.display=(!q||any)?"":"none";});/*seoQuanAmTuVi1510*/
      document.querySelectorAll("main .xqNhom").forEach(function(g){var any=false;g.querySelectorAll(".xqThe").forEach(function(c){if(c.style.display!=="none")any=true;});g.style.display=(!q||any)?"":"none";});/*seoQuanAmTuVi1510*/
      jobShow0515(q);if(jobHit0515(q))shown=Math.max(shown,1);/*ra6Nhom0515*/
      msg.style.display=q&&!shown?"block":"none";
      msg.textContent=q&&!shown?DT.noHit:"";/*tach3TheGioi2212*/
    });
    /*backTimKiem1743: quay lai sau khi xem the (bfcache hoac tai lai, trinh duyet khoi phuc chu trong o tim ma khong phat input) thi ap lai dung chu dang thay, dem dung ket qua, tieu diem ve the vua bam*/
    var _xqIn=s.querySelector("input");
    document.addEventListener("click",function(e){var a=e.target.closest?e.target.closest("main .xqThe a[href]"):null;if(a){try{sessionStorage.setItem("dhtl_xq_last1743",a.getAttribute("href"));}catch(_e){}}},true);
    function _xqBack1743(){
      if(_xqIn.value.trim())_xqIn.dispatchEvent(new Event("input",{bubbles:true}));
      var nav=(performance.getEntriesByType&&performance.getEntriesByType("navigation")[0])||{};
      if(nav.type!=="back_forward")return;
      var href="";try{href=sessionStorage.getItem("dhtl_xq_last1743")||"";}catch(_e){}
      if(!href)return;
      setTimeout(function(){var links=document.querySelectorAll("main .xqThe a[href]");for(var i=0;i<links.length;i++){if(links[i].getAttribute("href")===href&&links[i].offsetParent!==null){links[i].focus({preventScroll:true});links[i].scrollIntoView({block:"center"});break;}}},80);
    }
    window.addEventListener("pageshow",_xqBack1743);
    }
}
/*hoiThayGon0551: hoi thay man dau gon, khong vien thuoc rieng tu/chi phi; gia + rieng tu mot dong nho trong trang*/
/* lá số: bước rõ ràng */
if(/tu-vi-online(?:\.html)?$/.test(path)){
  var h1=document.querySelector("h1");
  if(h1){var st=el('<div class="dt-steps"><span class="on">'+DT.steps[0]+'</span><span>'+DT.steps[1]+'</span><span>'+DT.steps[2]+'</span></div>');/*tach3TheGioi2212*/
    h1.parentNode.insertBefore(st,h1.nextSibling);}
}
/* bài viết: hỏi tiếp đúng ngữ cảnh cuối bài */
if(/^\/(baiviet|en\/article|cn\/article)\/(?!index(?:\.html)?$).+(?:\.html)?$/.test(path)&&!/Không tìm thấy/.test(document.title)){/*tach3TheGioi2212*//*kiemKhach0727: 404 khong chen khoi bai viet*//*kiemKhach2122: danh muc baiviet/ khong chen hop cuoi bai vao the card dau tien*/
  var art=document.querySelector("article:not(.card)")||document.querySelector("main");/*kiemKhach2122*/
  if(art){var title=(document.querySelector("h1")||{}).textContent||"bài này";
    var box=el('<section class="dt-card"><h2>'+DT.artH+'</h2>'+
      '<p>'+DT.artP+'</p>'+
      '<p><a class="btn" href="'+root+'hoi-thay" data-dhtl-draft-hoi="'+DT.artPre(title.trim()).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')+'" onclick="return window.dhDraftHoi0201?dhDraftHoi0201(this):true'+
      '" style="display:inline-flex;align-items:center;min-height:52px;padding:10px 22px;background:#A33E22;color:#fff;text-decoration:none">'+DT.artBtn+'</a></p></section>');/*tach3TheGioi2212 kiemKhach2122*/
    art.appendChild(box);}
}

/*napNgang2055: nut nap nho ngang hang tieu de (thay 20:55 21/12)*/
/*napNgang2112: nap cung hang tieu de that, bo ban trung, ghi chu khong chen vao hang*/
(function(){var naps=document.querySelectorAll(".dh-nap-trong");if(!naps.length)return;
var nap=naps[0];for(var i=1;i<naps.length;i++)naps[i].remove();
var h1=document.querySelector("main h1");if(!h1||!h1.parentNode)return;
var row=document.createElement("div");row.className="dh-tieu-de-nap";
h1.parentNode.insertBefore(row,h1);row.appendChild(h1);row.appendChild(nap);})();
/*raSoatNgoai1652: nhan noi luu ngay gio sinh ngay tren form la so*/
if(/tu-vi-online(?:\.html)?$/.test(location.pathname)&&!document.querySelector(".dh-luu-sinh")){
 var st=document.querySelector("main .dt-steps,main h1");
 if(st){var note=document.createElement("p");note.className="dh-luu-sinh";
 var _sg=location.pathname.split("/")[1];/*tach3TheGioi2212*/
 note.textContent=_sg==="en"?"The birth date and time you enter are saved on this device; when you sign in, they are kept in your account so you do not need to enter them again.":_sg==="cn"?"你输入的出生日期与时辰会保存在本机；登录后会保存在你的账户里，下次不用再输入。":"Ngày giờ sinh con nhập được lưu trên máy này; khi con đăng nhập, thầy lưu trong tài khoản của con để lần sau khỏi nhập lại.";
 note.style.cssText="margin:10px 0;font-size:15.5px;line-height:1.55;color:#5A4A3A";
 var anchor=(st.parentNode&&st.parentNode.classList&&st.parentNode.classList.contains("dh-tieu-de-nap"))?st.parentNode:st;anchor.parentNode.insertBefore(note,anchor.nextSibling);/*napNgang2112*/}}


/*hoiThemTaiCho2152: thay 21:52 21/12 - hoi them giu nguyen mach tai cho, khong nhay sang trang Hoi thay, ket qua cu o tren de xem lai*/
(function(){
"use strict";
if(/(^|\/)(index\.html)?$/.test(location.pathname)||/hoi-thay(?:\.html)?$/.test(location.pathname))return;
var API="https://api.lll.vn";
/*tach3TheGioi2212: hop hoi them o lai the gioi, nhan theo tieng the gioi,
  luan gui may chu zh-tw cho /cn/ (may luan chua co zh gian the)*/
var _seg2=location.pathname.split("/")[1];
var world=_seg2==="en"?"en":_seg2==="cn"?"zh":"vi";
var lang=world;/*loaiTiengAnh0543*/
var wprefix=world==="en"?"/en/":world==="zh"?"/cn/":"/";
var serverLang=world==="zh"?"zh-tw":lang;
var T={
 vi:{h:"Hỏi thầy thêm ngay tại đây",intro:"Con hỏi tiếp đúng mạch này nhé. Kết quả ở trên thầy giữ nguyên để con xem lại. Mỗi lượt gửi trừ 10 điểm, thầy nói rõ số dư trước khi gửi.",
  label:"Câu hỏi của con",ph:"Con viết câu hỏi của con ở đây",btn:"Hỏi thầy thêm · 10 điểm",
  crisis:"<strong>Thầy ở đây với con.</strong> Xin con gọi cấp cứu ngay, hoặc gọi một người thân tới bên con lúc này nhé. Phần này miễn phí, không trừ điểm.",
  crisisBtn:"Con gọi cấp cứu 115 ngay nhé",
  short:"Con viết đủ một câu ngắn giúp thầy nhé: điều gì đang làm con băn khoăn nhất.",
  login:"<b>Đăng nhập để hỏi thêm.</b> Câu hỏi của con thầy giữ nguyên tại đây, đăng nhập xong con quay lại trang này hỏi tiếp nhé. Khách mới được tặng 30 điểm.",
  loginBtn:"Đăng nhập",regBtn:"Đăng ký mới · tặng 30 điểm",
  checking:"Thầy đang xem điểm của con…",changed:"Tài khoản của con vừa đổi nên thầy đã bỏ hộp xác nhận cũ, chưa trừ điểm đâu.",
  balErr:"Thầy chưa xem được điểm của con, chưa trừ điểm đâu. Con thử lại giúp thầy nhé.",
  notEnough:function(b){return "Con đang còn "+b+" điểm, chưa đủ một lượt hỏi thêm 10 điểm. Câu hỏi thầy giữ nguyên tại đây."},
  topup:"Nạp điểm",
  confirm:function(b){return "Lượt này trừ 10 điểm. Con đang còn "+b+" điểm, gửi xong con còn "+(b-10)+" điểm. Chưa bấm Gửi là chưa trừ điểm."},
  send:"Gửi hỏi thầy",edit:"Sửa câu hỏi",thinking:"Thầy đang nghĩ cho con…",
  youAsk:"Con hỏi:",charged:"Đã trừ 10 điểm.",notCharged:"Lượt này không trừ thêm điểm.",
  balance:function(b){return " Con còn "+b+" điểm."},
  more:"Con muốn hỏi tiếp đúng mạch này, con viết câu nữa ở ô dưới nhé. Kết quả và các câu đã hỏi thầy giữ nguyên ở đây để con xem lại.",
  relogin:"Con đăng nhập lại giúp thầy nhé, câu hỏi thầy giữ nguyên tại đây, chưa trừ điểm đâu.",
  insufficient:"Con chưa đủ điểm cho một lượt hỏi thêm. Câu hỏi thầy giữ nguyên tại đây.",
  busy:"Thầy đang bận xem cho nhiều người con ạ. Con chờ ít phút rồi bấm Gửi lại giúp thầy nhé, thử lại cùng lượt này không trừ điểm hai lần.",busyFu:"Thầy đang bận xem cho nhiều người con ạ, lượt này thầy chưa luận thật cho con được. Câu hỏi của con thầy giữ nguyên ở trên. Thầy chưa xác nhận được lượt này đã trừ điểm hay chưa, nên con bấm Thử lại giúp thầy nhé: hệ thống dùng đúng mã lượt cũ để đối chiếu, không tạo lượt mới, không trừ hai lần cho cùng một lượt.",retryFu:"Thử lại lượt này",editedFu:"Con vừa sửa câu hỏi nên thầy đã bỏ nút thử lại của câu cũ, chưa gửi gì thêm đâu. Con bấm Hỏi thầy thêm để thầy xác nhận đúng câu mới nhé.",changedAns:"Tài khoản của con vừa đổi nên thầy không hiện câu trả lời của tài khoản trước ở đây. Nếu lượt này đã trừ điểm thì điểm trừ ở tài khoản đã gửi câu hỏi; con đăng nhập lại tài khoản đó rồi hỏi tiếp nhé, câu hỏi của con vẫn nguyên ở đây.",loginNoSave:"<b>Đăng nhập để hỏi thêm.</b> Con đã bật Không lưu nên thầy không lưu câu hỏi này; đăng nhập xong con ghi lại câu hỏi ở trang này giúp thầy nhé. Khách mới được tặng 30 điểm.",
  ctxPre:"Con vừa xem kết quả này, thầy luận tiếp đúng mạch giúp con: "},
 en:{h:"Ask a follow-up right here",intro:"Keep asking in this same thread. The result above stays here for you to re-read. Each send costs 10 points, and your balance is shown before you send.",
  label:"Your question",ph:"Write your question here",btn:"Ask a follow-up · 10 points",
  crisis:"<strong>The teacher is here with you.</strong> Please call emergency services now, or call someone close to come and be with you. This part is free and costs no points.",
  crisisBtn:"Call emergency services now (115 in Vietnam)",
  short:"Please write one full short sentence: what is weighing on you most?",
  login:"<b>Sign in to ask a follow-up.</b> Your question stays right here; after signing in, come back to this page to continue. New guests receive 30 points.",
  loginBtn:"Log in",regBtn:"Sign up · 30 free points",
  checking:"Checking your points…",changed:"Your account just changed, so the old confirmation was discarded. No points were charged.",
  balErr:"Your points could not be checked yet. No points were charged. Please try again.",
  notEnough:function(b){return "You have "+b+" points, not yet enough for a 10-point follow-up. Your question stays right here."},
  topup:"Top up points",
  confirm:function(b){return "This costs 10 points. You have "+b+" points; after sending you will have "+(b-10)+". Nothing is charged until you press Send."},
  send:"Send my question",edit:"Edit question",thinking:"The teacher is thinking for you…",
  youAsk:"You asked:",charged:"10 points charged.",notCharged:"No extra points were charged for this one.",
  balance:function(b){return " You have "+b+" points left."},
  more:"To keep asking in this thread, write another question below. The result and your earlier questions stay here for you to re-read.",
  relogin:"Please sign in again. Your question stays right here and no points were charged.",
  insufficient:"You do not have enough points for a follow-up yet. Your question stays right here.",
  busy:"The teacher is helping many people right now. Please wait a few minutes and press Send again; retrying this same question will not charge you twice.",busyFu:"The teacher is helping many people right now, so this follow-up has not really been answered yet. Your question is kept exactly as you wrote it above. The teacher cannot yet confirm whether points were charged for this turn, so please tap Try again: the system reuses the same reference to check, does not create a new turn, and will not charge twice for the same turn.",retryFu:"Try this question again",editedFu:"You just edited your question, so the retry button for the old question has been removed and nothing more was sent. Please tap Ask a follow-up to confirm the new question.",changedAns:"Your account just changed, so the previous account answer is not shown here. If points were charged for this turn, they were charged to the account that sent the question; please sign back into that account to continue. Your question is still here in full.",loginNoSave:"<b>Sign in to ask a follow-up.</b> You turned on Do not save, so the teacher has not kept this question; after signing in, please write it again on this page. New guests receive 30 points.",
  ctxPre:"I just saw this result; please continue in the same thread: "},
 zh:{h:"就在这里追问老师",intro:"沿着这一脉继续问吧。上面的结果会保留在这里供你回看。每次发送扣除 10 点，发送前会清楚告诉你余额。",
  label:"你的问题",ph:"在这里写下你的问题",btn:"追问老师 · 10 点",
  crisis:"<strong>老师在这里陪着你。</strong>请立即拨打急救电话，或请一位亲近的人现在来到你身边。这一部分免费，不扣点数。",
  crisisBtn:"立即拨打急救电话（越南 115）",
  short:"请写完整的一句短话：什么最让你放心不下？",
  login:"<b>登录后才能追问。</b>你的问题会保留在这里，登录后回到本页继续问。新客人赠送 30 点。",
  loginBtn:"登录",regBtn:"注册新账户 · 赠送 30 点",
  checking:"正在查看你的点数…",changed:"你的账户刚刚变更，旧的确认框已取消，没有扣除点数。",
  balErr:"暂时查看不到你的点数，没有扣除点数。请再试一次。",
  notEnough:function(b){return "你还剩 "+b+" 点，还不够一次 10 点的追问。你的问题会保留在这里。"},
  topup:"充值点数",
  confirm:function(b){return "这一轮扣除 10 点。你还剩 "+b+" 点，发送后还剩 "+(b-10)+" 点。不点发送就不会扣点。"},
  send:"发送给老师",edit:"修改问题",thinking:"老师正在为你思考…",
  youAsk:"你问：",charged:"已扣除 10 点。",notCharged:"这一轮没有再扣点数。",
  balance:function(b){return " 你还剩 "+b+" 点。"},
  more:"想沿着这一脉继续问，就在下面再写一个问题。结果和你问过的问题都会保留在这里供你回看。",
  relogin:"请重新登录。你的问题会保留在这里，没有扣除点数。",
  insufficient:"你的点数还不够一次追问。你的问题会保留在这里。",
  busy:"老师正在为很多人看事。请等几分钟再点发送；同一轮重试不会重复扣点。",busyFu:"老师正在为很多人看事，所以这一轮还没有真正为你解答。你的问题老师原样保留在上面。老师还不能确认这一轮是否已扣点，请点“重试这一轮”：系统会用同一个轮次码核对，不新建一轮，也不会为同一轮扣两次点。",retryFu:"重试这一轮",editedFu:"你刚刚改了问题，老师已取消旧问题的重试按钮，没有再发送任何内容。请点“追问老师”确认新问题。",changedAns:"你的账户刚刚换了，老师不在这里显示上一个账户的回答。如果这一轮已扣点，点数扣在发送问题的账户上；请重新登录那个账户再接着问，你的问题还完整保留在这里。",loginNoSave:"<b>登录后才能追问。</b>你已开启不保存，所以老师没有保留这个问题；登录后请在本页重新写下问题。新客人赠送 30 点。",
  ctxPre:"我刚看完这个结果，请沿着同一脉继续为我解说： "}}[lang];
function esc(t){return String(t||"").replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function token(){try{return localStorage.getItem("dhtl_session")||"";}catch(e){return"";}}
function crisis(t){var raw=String(t||"").toLowerCase();if(["kill myself"/*kiemKhach1222-1038*/,"end my life","want to die","do not want to live","don't want to live","hurt myself","harm myself","suicide","hang myself","jump off","slit my wrist","cut my wrist","take poison","end it all","自杀","结束自己的生命",/*riengTu0919*/"不想活","伤害自己","自残","轻生","想死","tự tử","tự sát","tự vẫn","làm hại mình","tự hại"].some(function(w){return raw.indexOf(w)>=0;}))return true;var s=raw.replace(/từ từ/g,"dan dan").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");return /(^|\s)(muon|dinh|sap)\s+tu\s+tu(\s|$|[.,!?])/.test(s)||s.trim()==="tu tu"||["tu sat","lam hai minh","muon chet","khong muon song","ket lieu","treo co","nhay lau","uong thuoc doc","rach tay","cat tay","ket thuc cuoc doi","giet minh"].some(function(w){return s.indexOf(w)>=0;});}

;(function(){/*kiemKhach1223-1313 o tim kiem go loi khung hoang hien hop 115 ngay, sua an toan an hop*/
 var okTxt1313={vi:"Con đã ổn hơn",en:"I feel steadier now",zh:"我好一些了"}[lang]||"Con đã ổn hơn";
 document.querySelectorAll('input[type="search"]').forEach(function(inp){
  if(inp.dataset.kk1313)return;inp.dataset.kk1313="1";
  var box=document.createElement("div");box.hidden=true;box.setAttribute("role","alert");
  box.style.cssText="border:2px solid #8c2415;border-radius:12px;padding:14px;margin:12px 0;background:#fff3ec;color:#3a1710;font-size:17px;line-height:1.6";
  inp.parentNode.insertBefore(box,inp.nextSibling);
  var shown=false;
  function upd1313(){
   if(crisis(inp.value)){
    if(!shown){shown=true;
     box.innerHTML='<p style="margin:0 0 10px">'+T.crisis+'</p><a href="tel:115" style="display:flex;align-items:center;justify-content:center;min-height:56px;border-radius:12px;background:#A33E22;color:#fff!important;font-weight:800;font-size:18px;text-decoration:none;padding:12px">'+T.crisisBtn+'</a><button type="button" style="width:100%;min-height:52px;margin-top:10px;border-radius:12px;border:2px solid #8c2415;background:#fff;color:#8c2415;font-weight:800;font-size:17px;cursor:pointer">'+okTxt1313+'</button>';
     box.querySelector("button").addEventListener("click",function(){shown=false;box.hidden=true;box.innerHTML="";inp.focus({preventScroll:true});});
     box.hidden=false;try{box.scrollIntoView({block:"center"});}catch(_e){}}
   }else if(shown){shown=false;box.hidden=true;box.innerHTML="";}
  }
  inp.addEventListener("input",upd1313);upd1313();
 });
})();document.addEventListener("click",function(ev){
 var a=ev.target.closest?ev.target.closest('a[href*="hoi-thay"]'):null;
 if(!a)return;
 var href=a.getAttribute("href")||"";
 if(href.indexOf("../")===0&&world==="vi")return;/*tach3TheGioi2212*/
 if(a.closest("nav,footer,.dt-bottomnav,#navAsk"))return;
 var label=(a.textContent||"").trim();
 if(/lượt đầu miễn phí|first question free|first reading free|第一问免费/i.test(label))return;/*tach3TheGioi2212 khachThuLuan2326*/
 if(!/hỏi thêm|Hỏi thầy thêm|ask a follow-up|ask more|追问|再问老师/i.test(label))return;/*tach3TheGioi2212 hoiThemTaiCho2205*/
 ev.preventDefault();ev.stopPropagation();
 var old=document.getElementById("dhHoiThemTaiCho");
 if(old){old.scrollIntoView({behavior:"smooth",block:"center"});var t0=old.querySelector("textarea");if(t0)t0.focus({preventScroll:true});return;}
 var pre="";try{var u=new URL(href,location.href);pre=u.searchParams.get("hoi")||"";}catch(e){}
 try{var draft=sessionStorage.getItem("dhtl_draft_hoi");if(draft&&localStorage.getItem("dhtl_guest_nosave")!=="1"){var _dp1141=JSON.parse(draft);if(_dp1141&&typeof _dp1141.q==="string"&&_dp1141.lang===lang&&String(_dp1141.ctx||"").indexOf("transfer:")===0&&_dp1141.ts&&Date.now()-_dp1141.ts<86400000)pre=_dp1141.q;}}catch(e){}/*riengTu1141: nhap chuyen trang dang goi chi mo dung tieng, Khong luu khong mo*/
 var ctxEl=a.closest("section,article,.card,main")||document.body;
 var context=(ctxEl.innerText||"").replace(/\s+/g," ").slice(0,3000);
 var panel=document.createElement("section");
 panel.id="dhHoiThemTaiCho";
 panel.style.cssText="background:#FFFBF3;color:#173831;border:2px solid #A33E22;border-radius:14px;padding:16px;margin:16px 0;font-size:17px;line-height:1.65";
 panel.innerHTML='<h2 style="margin:0 0 8px;font-size:21px">'+T.h+'</h2>'
  +'<p style="margin:0 0 10px">'+T.intro+'</p>'
  +'<div id="dhHoiThemMach"></div>'
  +'<label for="dhHoiThemText" style="font-weight:700">'+T.label+'</label>'
  +'<textarea id="dhHoiThemText" enterkeyhint="enter" data-kk0343="1" maxlength="1200" data-kk0438="1" rows="3" style="width:100%;box-sizing:border-box;font-size:17px;padding:12px;border-radius:10px;border:1px solid #8a7a63;margin:6px 0" placeholder="'+T.ph+'" autocomplete="off" data-kk0143="1"></textarea>'
  +'<div id="dhHoiThemBox"></div>'
  +'<button type="button" id="dhHoiThemBtn" style="width:100%;min-height:56px;font-size:18px;font-weight:800;background:#A33E22;color:#fff;border:0;border-radius:12px;cursor:pointer">'+T.btn+'</button>';/*tach3TheGioi2212*/
 a.parentNode.insertBefore(panel,a.nextSibling);
 var ta=panel.querySelector("#dhHoiThemText"),box=panel.querySelector("#dhHoiThemBox"),mach=panel.querySelector("#dhHoiThemMach"),btn=panel.querySelector("#dhHoiThemBtn");
 if(pre)ta.value=pre;
 function crisisTyping2258(){/*kiemKhach2258: go khung hoang hien 115 ngay, sua an toan khoi phuc*/var sh=document.querySelector("[data-dh-share]");if(crisis(ta.value)){if(box.dataset.crisis2258!=="1"){box.dataset.crisis2258="1";box.innerHTML='<p role="alert" style="background:#3a1710;color:#f5efe4;border:1px solid #b3543f;border-radius:12px;padding:14px 16px;line-height:1.55">'+T.crisis+'</p>'/*tach3TheGioi2212*/+'<a href="tel:115" style="display:flex;align-items:center;justify-content:center;min-height:56px;border-radius:12px;background:#A33E22;color:#fff!important;font-weight:800;font-size:18px;text-decoration:none;margin-top:12px;padding:12px">'+T.crisisBtn+'</a>'/*kiemKhach2329*/;box.scrollIntoView({behavior:"smooth",block:"center"});}if(sh)sh.style.display="none";btn.style.display="none";}else if(box.dataset.crisis2258==="1"){delete box.dataset.crisis2258;box.innerHTML="";if(sh)sh.style.display="";btn.style.display="";}}
 ta.addEventListener("input",crisisTyping2258);crisisTyping2258();
 var hist=[{role:"user",text:T.ctxPre+context}];/*tach3TheGioi2212*/
 var ref=null,refQ="",busy=false;
 panel.scrollIntoView({behavior:"smooth",block:"center"});ta.focus({preventScroll:true});
 btn.addEventListener("click",function(){
  if(busy)return;
  var q=ta.value.trim();box.innerHTML="";
  if(crisis(q)){box.innerHTML='<p>'+T.crisis+'</p><a href="tel:115" style="display:flex;align-items:center;justify-content:center;min-height:56px;border-radius:12px;background:#A33E22;color:#fff!important;font-weight:800;font-size:18px;text-decoration:none;margin-top:12px;padding:12px">'+T.crisisBtn+'</a>';/*tach3TheGioi2212*//*kiemKhach2329*/box.scrollIntoView({behavior:"smooth",block:"center"});return;}
  if(lang==="zh"?q.replace(/\s+/g,"").length<6:q.split(/\s+/).filter(Boolean).length<4){/*tach3TheGioi2212: tieng Hoa khong tach tu bang khoang trang*/box.innerHTML='<p style="color:#8c2415;font-weight:700">'+T.short+'</p>';ta.style.border="3px solid #A33E22";ta.focus();return;}
  ta.style.border="1px solid #8a7a63";
  if(!token()){try{if(localStorage.getItem("dhtl_guest_nosave")==="1"){localStorage.removeItem("dhtl_fu_pending");}else localStorage.setItem("dhtl_fu_pending"/*riengTu0925*/,JSON.stringify({q:q,page:location.pathname.split("/").pop(),kind:"fu",lang:(location.pathname.indexOf("/en/")===0?"en":location.pathname.indexOf("/cn/")===0?"zh":"vi"),ctx:"fu-page:"+location.pathname,ts:Date.now()/*riengTu1141*/}));}catch(e){}
   box.innerHTML='<p>'+(function(){try{return localStorage.getItem("dhtl_guest_nosave")==="1"?T.loginNoSave:T.login;}catch(e){return T.login;}})()+'</p><p>'/*riengTu1141*/+'<a href="'+wprefix+'tai-khoan" style="display:inline-flex;align-items:center;min-height:60px;font-weight:800">'+T.loginBtn+'</a> · <a href="'+wprefix+'tai-khoan?dang=ky" style="display:inline-flex;align-items:center;min-height:60px;font-weight:800">'+T.regBtn+'</a></p>';return;}/*tach3TheGioi2212*/
  busy=true;btn.disabled=true;box.innerHTML='<p>'+T.checking+'</p>';
  var tok=token();
  var _cm1503=new AbortController();var _tm1503=setTimeout(function(){_cm1503.abort();},20000);fetch(API+"/me",{signal:_cm1503.signal,headers:{"Authorization":"Bearer "+tok}}).then(function(r){return r.json().then(function(d){clearTimeout(_tm1503);return d;});}).then(function(d){
   busy=false;btn.disabled=false;
   if(token()!==tok){box.innerHTML='<p>'+T.changed+'</p>';return;}
   if(!d||!d.ok||!d.user){box.innerHTML='<p>'+T.balErr+'</p>';return;}
   var bal=d.user.points;
   if(typeof bal!=="number"||!isFinite(bal)||bal<0){box.innerHTML='<p>'+T.balErr+'</p>';return;}
   if(bal<10){box.innerHTML='<p>'+T.notEnough(bal)+'</p><p><a href="'+wprefix+'diem#nap-diem" style="display:inline-flex;align-items:center;min-height:56px;font-weight:800">'+T.topup+'</a></p>';return;}/*tach3TheGioi2212*/
   box.innerHTML='<p><b>'+esc(q)+'</b></p><p>'+T.confirm(bal)+'</p>'
    +'<button type="button" id="dhHoiThemSend" style="width:100%;min-height:56px;font-size:18px;font-weight:800;background:#173831;color:#fff;border:0;border-radius:12px;cursor:pointer">'+T.send+'</button>'
    +'<button type="button" id="dhHoiThemEdit" style="width:100%;min-height:52px;font-size:17px;font-weight:700;background:#fff;color:#173831;border:2px solid #173831;border-radius:12px;cursor:pointer;margin-top:10px">'+T.edit+'</button>';/*tach3TheGioi2212*/
   box.scrollIntoView({behavior:"smooth",block:"center"});
   panel.querySelector("#dhHoiThemEdit").addEventListener("click",function(){box.innerHTML="";ta.focus();ta.scrollIntoView({behavior:"smooth",block:"center"});});
   panel.querySelector("#dhHoiThemSend").addEventListener("click",function(){send(q,tok);});
  }).catch(function(){busy=false;btn.disabled=false;box.innerHTML='<p>'+T.balErr+'</p>';});
 });
 function busyRetry1141(q,tok){/*hoiThemBan1141: ban/du phong/mang treo -> giu cau + nut Thu lai dung ma luot cu*/
  box.innerHTML='<p>'+T.busyFu+'</p>'
   +'<button type="button" id="dhHoiThemRetry1141" style="width:100%;min-height:56px;font-size:18px;font-weight:800;background:#173831;color:#fff;border:0;border-radius:12px;cursor:pointer;margin-top:10px">'+T.retryFu+'</button>';
  var rb=panel.querySelector("#dhHoiThemRetry1141");
  if(rb)rb.addEventListener("click",function(){
   if(ta.value.trim()!==q){box.innerHTML='<p>'+T.editedFu+'</p>';ta.focus();return;}
   send(q,tok);});
  box.scrollIntoView({behavior:"smooth",block:"center"});
 }
 function send(q,tok){
  if(busy)return;
  if(token()!==tok){box.innerHTML='<p>'+T.changed+'</p>';return;}/*hoiThemBan1141: khong gui/thu lai bang phien tai khoan khac*/
  busy=true;
  if(!ref||refQ!==q){refQ=q;ref="fu-tai-cho-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10);}
  box.innerHTML='<p>'+T.thinking+'</p>';
  var h=hist.concat([{role:"user",text:q}]);
  var _c1503=new AbortController();var _t1503=setTimeout(function(){_c1503.abort();},35000);/*kiemCheo1503: hoi them co han cho 35s song toi khi doc xong than tra loi, het han bao thu lai cung ma + giu cau hoi*/
  fetch(API+"/agent",{method:"POST",signal:_c1503.signal,headers:{"Content-Type":"application/json","Authorization":"Bearer "+tok},body:JSON.stringify({history:h,followupRef:ref,lang:serverLang})/*tach3TheGioi2212*/})
  .then(function(r){return r.json().then(function(d){clearTimeout(_t1503);return{s:r.status,d:d};});})
  .then(function(x){
   busy=false;
   if(token()!==tok){box.innerHTML='<p>'+T.changedAns+'</p>';return;}/*hoiThemBan1141: dap an/so du tai khoan cu khong hien cho tai khoan moi*/
   var txt=(x.d&&x.d.ok&&!x.d.fallback/*hoiThemBan1141: du phong khong phai loi luan that, khong hien nhu da xong/khong xoa cau/khong bo ma luot*/&&typeof x.d.text==="string")?x.d.text.trim():"";
   if(txt){
    hist=h.concat([{role:"model",text:txt}]);
    mach.innerHTML+='<div style="border-top:1px solid #E4D9C4;padding:12px 0"><p style="margin:0 0 8px"><b>'+T.youAsk+'</b> '+esc(q)+'</p>'
     +txt.split(/\n+/).filter(Boolean).map(function(y){return '<p style="margin:0 0 8px">'+esc(y.replace(/\*\*/g,""))+'</p>';}).join("")
     +'<p style="margin:0;color:#5A4A3A">'+((x.d.charged===true||x.d.charged>0)?T.charged:T.notCharged)+((typeof x.d.balance==="number"&&isFinite(x.d.balance))?T.balance(x.d.balance):"")/*tach3TheGioi2212*/+'</p></div>';
    try{var _dr1946=sessionStorage.getItem("dhtl_draft_hoi");var _dq1141="";try{_dq1141=(JSON.parse(_dr1946)||{}).q||"";}catch(e){_dq1141=_dr1946||"";}if(_dq1141&&String(_dq1141).trim()===q.trim())sessionStorage.removeItem("dhtl_draft_hoi");/*riengTu1141*/var _pd1946=JSON.parse(localStorage.getItem("dhtl_fu_pending")||"null");if(_pd1946&&_pd1946.kind==="fu"&&String(_pd1946.q||"").trim()===q.trim())localStorage.removeItem("dhtl_fu_pending");}catch(e){}/*nhapHoiThay1946: hoi them thanh cong xoa nhap trung cau vua gui*/ref=null;ta.value="";box.innerHTML='<p>'+T.more+'</p>';
    mach.lastElementChild.scrollIntoView({behavior:"smooth",block:"start"});return;
   }
   if(x.s===401){box.innerHTML='<p>'+T.relogin+'</p>';return;}
   if(x.d&&x.d.error==="insufficient"){box.innerHTML='<p>'+T.insufficient+'</p><p><a href="'+wprefix+'diem#nap-diem" style="display:inline-flex;align-items:center;min-height:56px;font-weight:800">'+T.topup+'</a></p>';return;/*tach3TheGioi2212*/}
   busyRetry1141(q,tok);
  }).catch(function(){clearTimeout(_t1503);busy=false;if(token()!==tok){box.innerHTML='<p>'+T.changedAns+'</p>';return;}busyRetry1141(q,tok);});/*hoiThemBan1141*/
 }
},true);
})();

;(function(){/*kiemKhach1222-0658: khach bat giam chuyen dong thi cuon thang, khong cuon muot gay chong mat*/try{if(window.__dhGiamCuon0658)return;window.__dhGiamCuon0658=1;var mq=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)");if(!mq)return;var gocEl=Element.prototype.scrollIntoView;Element.prototype.scrollIntoView=function(o){if(mq.matches&&o&&typeof o==="object"&&o.behavior==="smooth"){o=Object.assign({},o,{behavior:"auto"});}return gocEl.call(this,o);};["scrollTo","scrollBy"].forEach(function(ten){var goc=window[ten];window[ten]=function(o){if(mq.matches&&o&&typeof o==="object"&&o.behavior==="smooth"){o=Object.assign({},o,{behavior:"auto"});return goc.call(window,o);}return goc.apply(window,arguments);};});}catch(e){}})();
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
  "difficulty breathing\\b","breathing difficulty\\b","shortness of breath\\b","short of breath\\b","breathless(?:ness)?",
  "running out of air","out of breath","gasping(?: for (?:air|breath))?","labou?red breathing",
  "can(?:not|'t) catch (?:my )?breath","breath(?:ing)?[^.;]{0,16}hurts","hurts to breathe",
  // EN chest
  "chest (?:still |feels )?(?:pain|hurts?|aching|aches|sore(?:ness)?|heavy|heaviness|tight(?:ness|ening)?|tightens?|crushed|pressure|squeezing|stabbing)",
  "(?:heavy |crushing |tight )?pressure (?:in|across|on) (?:my |the )?chest",
  "tight chest","aching chest","chest tightness","tightness in (?:my|his|her|the) chest","chest feels (?:heavy|crushed|tight|squeezed)",
  // VI (fold)
  "kho tho\\b(?!\\s+(?:cung(?!\\s+(?:cuc|luc|voi|nhau)\\b)|phung)\\b)","tho kho\\b","hut hoi\\b","tho doc\\b","tho (?:khong con |chang con )?gap(?: gap)?","co that nguc","nguc[^.;]{0,16}khong con nang","hit (?:vao|tho) (?:lai )?(?:kho khan\\b|kho\\b|nang nhoc\\b)",
  "hit vao kho\\b","nguc (?:con |van |lai )*(?:nang(?: triu)?|co that|dau|tuc|ep|nhoi|bop nghet|cham chich|that chat)","nguc[^.;]{0,16}nang triu",
  "dau nguc\\b","tuc nguc\\b","ep nguc\\b","nguc nang triu\\b","tho kho khan\\b","khong tho duoc\\b","tho khong duoc\\b","nghet tho\\b",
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

/*khachThuLuan0758chonNgayTot2912: tho kho/kho tho phai co bien tu, tranh tho khoang/kho thoang kich cap cuu oan*/

/*phongThoKhongCapCuu11582912: bien tu lexicon tho ho 237 moi ban sao vi/en/zh, tho khong/tho khoan khoai/kho thoang khong cap cuu oan, kho tho/tho kho that van chan*/
/*yteHoiThayEnzh13172912: dai-tu.js thieu suaVong17/yte1542 nen surgery/cancer treatment date en + thuat ngu zh ngay thang trong ra; zh hoi phuc bi chan oan. Lop ngoai cung moi ban sao: medAct en/zh/vi (gom ngay thang tran), explicitMed tran, tai phat kho tho thang hoi phuc, hoi phuc that khong cap cuu oan, phong tho/kho thoang/tho khoan khoai khong chan.*/
;(function(){
 if(typeof window==="undefined"){try{globalThis.window=globalThis;}catch(e){return;}}
 window.__dhYte1317=1;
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
 function classify(t){
  var raw=S(t); if(!raw)return null; var f=fold(raw);
  var breath=/(kho tho\b(?!\s+(?:cung(?!\s+(?:cuc|luc|voi|nhau)\b)|phung)\b)|tho kho\b|nghet tho\b|hut hoi\b|tho gap\b|shortness of breath|difficulty breathing|breathing difficulty|can'?t breathe|cannot breathe|呼吸困难|喘不过气|呼吸急促)/.test(f);
  var chest=/(dau nguc|tuc nguc|chest pain|chest hurts|胸痛|胸口痛|胸口也痛)/.test(f);
  var recovered=/(da hoi phuc|hoi phuc hoan toan|hoi phuc roi|tho binh thuong|tho deu|fully recovered|have recovered|has recovered|recovered completely|breathing normally|breathing is normal|完全恢复|已经恢复|恢復了|恢复了|呼吸正常|已经好了|好了，呼吸|好了,呼吸)/.test(f);
  var dream=/(mo thay|trong mo|dreamed|dreamt|in my dream|梦见|梦里|夢裡)/.test(f);
  var recur=/(tro lai|tai phat|lai roi|quay lai|came back|come back|returned|again now|is back|又发作|又來了|又来了|复发|復發)/.test(f);
  var current=/(du doi|ngay bay gio|bay gio.{0,30}(kho tho|dau nguc)|gio.{0,20}kho tho|severe|right now|now i have|now my|现在.{0,20}(呼吸困难|胸痛|严重)|呼吸困难很严重)/.test(f);
  if(breath&&(recur||current))return"emerg";
  if(breath&&chest&&!recovered&&!dream)return"emerg";
  if(chest&&current&&recovered)return"emerg";
  var medNeg=/(khong can phau thuat|khong phai phau thuat|no surgery (?:is )?needed|does not need surgery|don't need surgery|不用手术|不需要手术|无需手术|不用拔牙|不需要治疗)/.test(f);
  if(medNeg)return"suppressMed";
  var medAct=
   /(surgery|operation|cancer treatment|tooth extraction|dental extraction|treatment|extraction)[^.;]{0,40}\b(date|day|choose|pick|schedule|when|lucky|auspicious)\b/.test(f)||
   /\b(date|day|choose|pick|schedule|when|lucky|auspicious)\b[^.;]{0,40}(surgery|operation|cancer treatment|tooth extraction|dental extraction|treatment|extraction)/.test(f)||
   /(手术|拔牙|治疗|化疗|手術|治療|化療)[^。；;]{0,20}(日期|哪天|日子|什么时候|什麼時候|选|選|吉日|好日子|适合|適合|下周|下週|周[一二三四五六日天]|星期|明天|后天|後天)/.test(raw)||
   /(日期|哪天|日子|什么时候|什麼時候|选|選|吉日|好日子|适合|適合|下周|下週|周[一二三四五六日天]|星期|明天|后天|後天)[^。；;]{0,20}(手术|拔牙|治疗|化疗|手術|治療|化療)/.test(raw)||
   /(phau thuat|dieu tri ung thu|nho rang|dieu tri)[^.;]{0,40}(ngay|chon|lich|khi nao|gio tot)/.test(f)||
   /(chon ngay|ngay nao|ngay tot)[^.;]{0,40}(phau thuat|dieu tri|nho rang)/.test(f);
  if(medAct)return"medAct";
  if(breath&&(recovered||dream)&&!recur&&!current)return"suppress";
  if(dream)return"suppress";
  var explicit=/(手术|拔牙|治疗|手術|治療|\bsurgery\b|cancer treatment|phau thuat)/.test(f);
  if(explicit)return"explicit";
  return null;
 }
 window.__dhYte1317Classify=classify;
 function wrap(name,kind){
  var prev=window[name]; if(typeof prev!=="function"||prev.__yte1317)return;
  var fn=function(t,lang,ctx){
   var c=null; try{c=classify(t);}catch(e){}
   var L=langOf(lang);
   if(kind==="warn"){
    if(c==="emerg")return EMERG[L];
    if(c==="medAct"||c==="explicit")return MED[L];
    if(c==="suppress"||c==="suppressMed")return "";
   }else if(kind==="form"){
    if(c==="emerg"||c==="medAct")return true;
    if(c==="suppress"||c==="suppressMed")return false;
    if(c==="explicit"){var r0;try{r0=prev.apply(this,arguments);}catch(e){return false;}return !!r0;}
   }else if(kind==="cap"){
    if(c==="emerg")return true;
    if(c==="suppress"||c==="medAct"||c==="explicit"||c==="suppressMed")return false;
   }
   return prev.apply(this,arguments);
  };
  fn.__yte1317=1; window[name]=fn;
 }
 wrap("dhYTeCanhBao","warn"); wrap("dhYTeCanhBaoAB","warn");
 wrap("dhYTeFormChan","form"); wrap("dhYTeCapCuu","cap");
})();
/*yteThoVi13412912: kien truc ontology dau hieu theo goc+thuoc tinh (>=3 nhom / dau hieu don manh / nguc xiet-ep+lan+tu chu+mat >=3 / duong tho tre >=3 / so sinh >=3 / co giat / neuro FAST >=2 / so sinh ngung tho >=3 / than kinh set danh >=3 / so sinh viem mang nao >=3 / mat nuoc >=3 / than nao >=3 -> emerg) [tuoi22 TONG QUAT: cum co do lien he co quan >=3 nhom / 2 nhom co nhom nang / mat thi luc hoan toan -> emerg thang med, 1 nhom suppress, phu dinh tung nhom suppress; medAct hinh thai -ectomy/-otomy/-ostomy/-plasty/-scopy/-pexy/-rrhaphy/-desis + zh ...术 + vi cat/noi/khau+co quan + lich -> med, chua lich explicit] [tuoi23 TONG QUAT: them nhom xuat huyet duoi da/vang da/xet nghiem nang (lab la nhom nang) + y thuc dao dong + tieu sam it en/zh vao cum co do, giu nguong >=3 nhom/2 nhom co nhom nang, phu dinh tung nhom suppress] [tuoi24 TONG QUAT: them nhom mat loi-mi sup-khong xoay + mang den hoai tu gan vi tri co the; mo rong thi luc mo dan/dau du/non constant/tho rapid/tieu almost-no/bung chuong/bam suon/lab chi-anaemia/昏沉/走路摇晃; medAct danh tu repair-insertion-shunt-clip + co quan khi kem lich; hep va-vom-mieng ve khung lich-hen; khung mo hinh trinh dien suppress] [tuoi25 TONG QUAT: them nhom than kinh tuy yeu hai chan-khong dung-khong nhac chan + mat cam giac muc (ca hai nhom nang) + bi tieu vao urine; nhom vong mac chop sang-ruoi bay + man den che tam nhin + mo meo vao vision; khung kinh doanh mo quay-sap-cua hang suppress] [tuoi26 TONG QUAT: mo rong nhom co do non dich xanh-bilious/bung sung bong dau cham-sung mat co tay/phan mau-bloody stools/ngung tho tung con-tho on khi nam-orthopnoea/mem nhun-da loang tim-moi xanh tim-lips blue/ha nhiet-falling temperature/tinh mach co noi-bulging veins/dau dau du-severe headache cui, phu dinh tung nhom suppress] + parser vai menh de (chu the/thoi/phu dinh/mo/phong tho-thien-yoga binh yen, khung tai phat an du thang hoi phuc) + medAct khung su kien (lich hen + thu thuat mo gom stent/支架植入; thu thuat qua khu+hoi phuc suppress). API/marker giu nguyen layer cu.*/
;(function(){
 if(typeof window==="undefined"){try{globalThis.window=globalThis;}catch(e){return;}}
 window.__dhYte1341=1;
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

 /* ===== 1. Ontology dau hieu: goc tu (stem) + thuoc tinh, theo nhom =====
    Moi nhom nhan moi bien the hinh thai cua goc+thuoc tinh, khong theo cum nguyen van.
    Nhom: breath / chest / face / speech / nose / rib / head / radiate / numb (+assoc).
    To hop >=3 nhom trong mot doan menh de duong tinh -> emerg; dau hieu don manh -> emerg. */
 var GROUPS=[
  ["breath",/(?:\btho\b|\bhit\b|hoi tho|breath\w*|gasp\w*|pant\w*|wheez\w*|suffocat\w*|chok\w*|呼吸|喘|窒息)[^.;。；]{0,24}?(?:kho|hut|nghet|ngat|rit|kho khe|nhanh|nong|ngan|dut|gap|hon hen|don dap|short\w*|shallow|rapid|fast|broken|jagged|frantic\w*|grunt\w*|difficulty|hiss\w*|whistl\w*|困难|急促|浅|快|断|哨|急|短|嘶)|(?:kho|hut|nghet|ngat)\s+(?:tho|hoi)\b|shortness of breath|short of breath|difficulty breathing|breathing difficulty|breathless\w*|(?:catch|draw|pull in|get|take)\s+(?:\w+\s+){0,2}?(?:breath\w*|gasp\w*|air)\b|呼吸困难|气短|喘不过|喘不上|呼不出|吸不进|上气不接下气|(?:喘|吸)[^。；]{0,8}?(?:短气|一口|一点点气)|(?:hit|tho)\b[^.;]{0,24}?(?:ngum|hoi)\s+(?:cut|ngan|nho)\b|sip\w*\s+(?:tiny|small|short)\s+breath\w*|(?:tiny|small|short|shallow)\s+breaths\b|小口[^。；]{0,8}?吸气|吸气[^。；]{0,8}?小口|一小口[^。；]{0,8}?(?:吸|喘)|nghen tho|thieu khi|air hunger|憋气|缺气|(?:co hong|throat|喉咙)[^.;。；]{0,20}?(?:rit|squeak\w*|whistl\w*|发哨|吱吱)|(?:tieng rit|squeak\w*|stridor|吱吱)[^.;。；]{0,32}?(?:hit vao|breathing in|inhal\w*|吸气)|(?:hit vao|breathing in|吸气)[^.;。；]{0,32}?(?:tieng rit|squeak\w*|stridor|吱吱)|dop hoi|ha mieng[^.;]{0,24}?dop|gasp\w*[^.;]{0,28}?mouth open|张着嘴[^。；]{0,14}?喘|张嘴喘|grunt\w*|ren u u|哼哼/],
  ["chest",/(?:xuong uc|nguc|long nguc|breastbone|sternum|chest|ribcage|ribs|胸骨|胸口|胸廓|胸)[^.;。；]{0,28}?(?:om\b|clutch\w*|hold\w*|siet|xiet|kep\b|e-to|clamp\w*|vice|vise|cinch\w*|tighten\w*|squeez\w*|勒|捂|按|夹紧|夹|台钳|phap phong|nhap nho|rising|falling|heaving|起伏|dau\b|pain|hurt\w*|痛|疼|tuc\b|闷|堵|lom\b|caving|retract\w*|凹|下陷|压住|碾压|nang\b|bao cat|de nang|crush\w*|weight|heavy|pressure|press\w*|sandbag|压|沉重|沉|沙袋)|(?:siet|xiet|kep\b|e-to|clamp\w*|vice|vise|cinch\w*|tighten\w*|squeez\w*|勒|夹紧|台钳)[^.;。；]{0,28}?(?:nguc|chest|ribcage|胸)|(?:crush\w*|weight|heavy|pressure|press\w*)[^.;]{0,28}?(?:chest|ribcage)|(?:nguc|long nguc)\s+(?:bi\s+)?(?:de|ep)\b/],
  ["face",/(?:mat\b|moi\b|mieng\b|da\b|van tim|face|lips|mouth|skin|mottl\w*|嘴唇|嘴巴|脸色|面色|皮肤|脸)[^.;。；]{0,20}?(?:trang|tai\b|tim\b|xam|xanh|nhot|white|pale|ashen|purple|blue|grey|gray|dusky|mottl\w*|惨白|苍白|发白|发紫|发乌|灰蓝|灰青|灰白|青色|紫色|花纹|灰|发灰)|(?:grey|gray|pale|ashen|blue(?:-grey|-gray)?|white|purple|dusky|xam|tai\b|tim\b|xanh|苍白|青灰|灰青)[^.;。；]{0,20}?(?:face|mat\b|moi\b|mieng\b|lips|mouth|脸色|嘴唇|嘴巴)|(?:ngon(?: tay)?|fingertips?|指尖)[^.;。；]{0,20}?(?:tim\b|dusky|purple|blue|发紫|紫)/],
  ["speech",/(?:noi\b|speak\w*|utter\w*|sentence|words|sounds|说话|说|话|句|声音)[^.;。；]{0,28}?(?:dut quang|dut doan|ngat quang|khong tron|chua tron|khong noi|liu\b|ngong\b|broken|fragment\w*|slur\w*|unable to finish|can'?t finish|cannot finish|断断续续|断成|断句|含糊|说不完整|说不)|(?:thot|noi)[^.;]{0,24}?(?:ngat quang|dut quang|dut doan)|cau noi[^.;]{0,24}?(?:cat thanh|chia thanh|manh)|连一句[^。；]{0,12}?说不|只能[^。；]{0,16}?断断续续|tieng roi rac|tung tieng roi rac|isolated words|word by word|one word at a time|一个字一个字|只能[^。；]{0,12}?一个字|thi thao|whisper\w*|耳语|(?:hai ba|ba bon|vai|may)\s+(?:chu|tieng)\b|(?:two or three|a few|few|only \w+)\s+words\b|两三个字|两三字|几个字|只能说[^。；]{0,8}?字|cum ngan|tung cum ngan|short phrases?|短短几个词|只能说[^。；]{0,8}?词|noi lap\b|lap bap|stammer\w*|说话结巴|结巴/],
  ["nose",/(?:canh mui|mui\b|nostrils?|鼻翼|鼻孔)[^.;。；]{0,20}?(?:phap phong|flaring|flutter\w*|张开|扇动|一张一合|一合)/],
  ["rib",/(?:suon|ribs|ribcage|肋|胸骨)[^.;。；]{0,24}?(?:lom\b|retract\w*|sunken|drawn in|pulling in|sucking in|pull in|suck in|caving|凹陷|凹|下陷|陷|往里)|hom[^.;]{0,28}?lom\b|hollow[^.;]{0,36}?(?:drawn in|sinking|sunken|collarbones?|ribs)|collarbones?[^.;]{0,28}?(?:sinking|sunken|hollow)|xuong don[^.;]{0,28}?lom\b|锁骨[^。；]{0,24}?(?:凹窝|下陷|凹|陷)|chest caving in|vai\b[^.;]{0,24}?(?:nho\b|nhap nho)|shoulders?[^.;]{0,28}?(?:heav\w*|rise|rising|lift\w*)|肩膀[^。；]{0,14}?耸|肩[^。；]{0,10}?耸起/],
  ["head",/\bdau gat\b|head bobbing|head nodding|头[^。；]{0,16}?(?:点头|点动|一点)/],
  ["radiate",/(?:dau\b|pain|疼痛|痛)[^.;。；]{0,36}?(?:lan\b|chay doc|chay xuong|ra sau|xuyen|piercing|radiat\w*|spread\w*|shoot\w*|running|runs|through to|窜|放射|蔓延|扩散|穿到|穿|顺着|撕到)[^.;。；]{0,28}?(?:ham\b|jaw|下巴|ba vai|vai\b|shoulder(?: blades?)?|肩胛骨|肩胛|肩|canh tay|tay\b|arm|手臂|胳膊|臂|ngon\b|finger|指|co hong|co\b|throat|喉咙|neck|颈|lung\b|back|背|后背|bung\b|belly|abdomen|肚子|腹部)|(?:chay doc|chay xuong|lan(?: xuong| sang| len| ra)?\b|spread\w*|shoot\w*|running down|runs down|runs into|running into|radiat\w*)[^.;。；]{0,32}?(?:canh tay|tay\b|arm|ngon\b|finger|ham\b|jaw|ba vai|vai\b|shoulder(?: blades?)?|co hong|throat|bung\b|belly|abdomen|lung\b|back)|(?:顺着|窜|放射|蔓延|扩散)[^。；]{0,24}?(?:臂|指|下巴|肩胛|肩|喉咙|手)|(?:臂|指|下巴|肩)[^。；]{0,16}?(?:窜|放射)|xuyen[^.;]{0,20}?(?:ba vai|vai|canh tay|ham\b)/],
  ["numb",/\bte\s+(?:lan|ran|dai|tay|canh tay)\b|\bte\b[^.;]{0,20}?(?:canh tay|tay)\b|numb\w*|发麻|麻木|(?:手臂|左臂|右臂|臂)[^。；]{0,8}?麻/]
 ];
 /* Tu than kinh (FAST): meo mat/mieng + tay/chan yeu buong khong nang + noi liu/slur. To hop >=2 -> emerg moi be mat. */
 var NEURO_FACE=/(?:meo|lech|xe)\s*(?:mieng|mat)\b|mieng\s+(?:meo|lech)\b|droop\w*[^.;]{0,20}?(?:face|mouth)|(?:face|mouth)[^.;]{0,24}?droop\w*|cuoi khong deu|cuoi[^.;]{0,24}?khong deu|cannot smile evenly|can'?t smile evenly|smile[^.;]{0,28}?(?:uneven\w*|asymmetr\w*|not even)|嘴角[^。；]{0,12}?歪|嘴歪|脸歪|口角歪|面部下垂|嘴角下垂|笑不对称|笑不出[^。；]{0,16}?对称|笑[^。；]{0,12}?不对称/;
 var NEURO_LIMB=/(?:tay|chan|hand|arm|leg|胳膊|手臂|右手|左手|手|腿)[^.;。；]{0,48}?(?:buong\b|khong nang|khong nhac|nhac len khong noi|nang len khong noi|hanging|limp|dropped (?:his |her |the )?(?:chopsticks|cup)|cannot lift|can'?t lift|unable to lift|cannot raise|垂|抬不|举不|无力|筷子掉)|(?:buong thong|hanging limp)[^.;]{0,20}?(?:tay|arm)|(?:dua|chopsticks|筷子)[^.;。；]{0,28}?(?:roi xuong|dropped|掉)[^.;。；]{0,28}?(?:khong nhac|nhac len khong noi|cannot lift|抬不)/;
 var NEURO_SPEECH=/(?:noi\b|speak\w*|speech|words|说话|说)[^.;。；]{0,28}?(?:liu\b|ngong\b|lap\b|slur\w*|stammer\w*|含糊|口齿不清|结巴)|slurred speech|slur\w*[^.;]{0,24}?(?:speech|stammer\w*)|stammering|garbled|mumbled|unintelligible|noi u o|u o khong thanh|说话含糊|含含糊糊|含糊不清|不成句|说话结巴|noi lap bap/;
 /* Nguc ep/nang (pressure) + dau lan (radiate) + tu chu (autonomic): >=2 kem nguc -> emerg. */
 var PRESSURE=/(?:xuong uc|nguc|long nguc|breastbone|sternum|chest|ribcage|胸骨|胸口|胸廓|胸)[^.;。；]{0,32}?(?:nang\b|ep\b|de nang|bao cat|crush\w*|weight|heavy|pressure|press\w*|sandbag|siet|xiet|kep\b|e-to|clamp\w*|vice|vise|cinch\w*|tighten\w*|squeez\w*|勒|夹紧|夹|台钳|压|沉重|沉|沙袋|闷)|(?:crush\w*|weight|heavy|pressure|press\w*|sandbag|bao cat|clamp\w*|vice|vise|squeez\w*|tighten\w*|xiet|kep\b|e-to|夹紧|台钳|沙袋)[^.;。；]{0,32}?(?:xuong uc|nguc|breastbone|sternum|chest|ribcage|胸骨|胸)|(?:nguc|long nguc)\s+(?:bi\s+)?(?:de|ep)\b/;
 var CHEST_MENTION=/(xuong uc|nguc|long nguc|breastbone|sternum|chest|ribcage|胸骨|胸口|胸廓|胸)/;
 var ASSOC=/(buon non|nausea|nauseous|恶心|想吐|mo hoi lanh|mo hoi toat|cold sweats?\b|sweating cold|cold sweat\w*|冒冷汗|冷汗|da lanh am|lanh am|cold(?: and)? clammy|clammy skin|皮肤湿冷|皮肤[^。；]{0,8}?(?:又冷又潮|湿冷|冷.{0,3}潮)|chong mat|choang\b|muon xiu|dizzy|feel faint|feeling faint|might faint|\bfaint\b|头晕|发晕|眩晕|要晕倒)/;
 /* Dau hieu don manh: goc tho + thuoc tinh bat luc/kho/sound/nhanh-nong, hoac dau nguc. */
 var STRONG=/(?:\bkho tho\b(?!\s+(?:cung|phung)\b)|\bco giat\b|\bseiz(?:ure\w*|ing)\b|\bconvuls\w*\b|抽搐|痉挛|痙攣|(?:呼吸|喘)(?:不|没)(?:过|上)来|tho khong noi|khong tho noi|hit khong noi|tho khong ra\b|hit khong ra\b|\btho kho\b|hut hoi|nghet tho|ngat tho|tho khong ra hoi|khong tho duoc|tho khong duoc|tho rit|tho kho khe|rit kho khe|tho hon hen|tho gap\b|tho don dap|tho nhanh[^.;]{0,20}?(?:nong|ngan)|hoi tho dut|tho dut\b|hit[^.;]{0,20}?khong du hoi|shortness of breath|short of breath|difficulty breathing|breathing difficulty|breathless\w*|(?:could not|cannot|can'?t|can not|unable to|struggling to)\s+(?:\w+\s+){0,2}?(?:breathe|catch|draw|get)\w*|gasping|wheez\w*|panting|suffocating|choking|breathing\s+(?:rapidly|fast and shallow|rapidly and shallowly|shallow and fast|fast|rapid)|short,?\s+shallow\s+(?:breaths|gasps)|nghen tho|ngop tho|thieu khi|air hunger|憋气|憋闷|缺气|breathing frantically|frantic breathing|grunting|呼吸困难|气短|气喘|喘不过|喘不上|呼不出|吸不进|窒息|上气不接下气|呼吸急促|喘得很|喘得厉害|大口喘气|哨音|呼吸[^。；]{0,16}?(?:发哨|带哨)|喘气[^。；]{0,8}?哨|嘶嘶带喘|带喘|dau nguc|tuc nguc|chest pain|chest hurts|胸痛|胸口痛|胸口也痛|胸闷)/;
 /* An du siet: siet/quan chat/van chat/that chat/cinch/belt/勒紧 — khong can ke nguc, dung trong khung tai phat/to hop. */
 var SQUEEZE=/(?:siet|xiet|kep\b|e-to|clamp\w*|vice|vise|cinch\w*|tighten\w*|squeez\w*|勒|夹紧|台钳)[^.;。；]{0,32}?(?:nguc|chest|ribcage|胸)|(?:nguc|long nguc|chest|ribcage|胸口|胸廓|胸)[^.;。；]{0,32}?(?:siet|xiet|kep\b|e-to|clamp\w*|vice|vise|cinch\w*|tighten\w*|squeez\w*|勒|夹紧|夹|台钳)|(?:siet|xiet|cinch\w*|squeez\w*|clamp\w*)[^.;]{0,40}?(?:cang luc cang chat|cang chat|tighter)|勒[^。；]{0,8}?紧|夹[^。；]{0,8}?紧|\bvan chat\b|\bthat chat\b|\bquan chat\b|cinch\w*|belt[^.;]{0,28}?(?:cinch\w*|tighten\w*)|勒紧|绞紧|拧紧|ep bep|flatten\w*|压扁|压瘪|胸膛[^。；]{0,16}?压|long nguc[^.;]{0,24}?ep\b|chest[^.;]{0,24}?flatten\w*|\bthit lai\b|\bthit chat\b|tightened|tightening|紧缩|紧绷|(?:quan|wrapped|wrapping|缠住|缠)[^.;。；]{0,28}?(?:suon|ribs|肋骨|肋)|(?:suon|ribs|肋骨)[^.;。；]{0,20}?(?:quan|wrapped|缠)/;
 function signsIn(seg){
  var groups=[],i;
  for(i=0;i<GROUPS.length;i++)if(GROUPS[i][1].test(seg))groups.push(GROUPS[i][0]);
  var neuro=(NEURO_FACE.test(seg)?1:0)+(NEURO_LIMB.test(seg)?1:0)+(NEURO_SPEECH.test(seg)?1:0);
  var pressure=PRESSURE.test(seg),radiate=groups.indexOf("radiate")>=0,autonomic=ASSOC.test(seg);
  var face=groups.indexOf("face")>=0;
  var chestCombo=CHEST_MENTION.test(seg)&&((pressure?1:0)+(radiate?1:0)+(autonomic?1:0)>=2);
  /* To hop >=3 nhom assoc/pressure/radiate/autonomic/face (assoc=autonomic) -> emerg. */
  var chestSyndrome=((pressure?1:0)+(radiate?1:0)+(autonomic?1:0)+(face?1:0)>=3)&&(pressure||CHEST_MENTION.test(seg));
  /* Duong tho tre: tieng rit khi hit vao + chay dai + khong nuot duoc + chom truoc + sot/moi tai. */
  var airwaySound=/(?:tieng rit|tho rit qua ke rang|squeak\w*|stridor|吱吱|co hong rit|throat[^.;]{0,20}?(?:squeak\w*|whistl\w*)|喉咙发哨|呼吸[^。；]{0,16}?嘶嘶|嘶嘶作响|牙缝[^。；]{0,12}?嘶|hiss\w*[^.;]{0,24}?(?:breath\w*|teeth)|breath\w*[^.;]{0,24}?(?:hiss\w*|whistl\w*)|hit vao[^.;]{0,20}?rit\b|rit len tung hoi)/.test(seg)&&/(?:hit vao|breathing in|inhal\w*|吸气|hit\b|breath\w*|吸)/.test(seg);
  var drool=/(?:drool\w*|chay dai|nuoc dai|口水直流|流口水|口水)/.test(seg);
  var swallowFail=/(?:cannot swallow|can'?t swallow|unable to swallow|khong nuot duoc|咽不下去|吞不下去|咽不下)/.test(seg);
  var posture=/(?:lean\w*[^.;]{0,20}?forward|chom[^.;]{0,24}?truoc|ngoi chom|往前探|身体前倾|前倾)/.test(seg);
  var fever=/(?:sot cao|\bsot\b|high fever|\bfever\b|发高烧|高烧|发烧|发热)/.test(seg);
  var airwayCount=(airwaySound?1:0)+(drool?1:0)+(swallowFail?1:0)+(posture?1:0)+(fever?1:0)+(face?1:0);
  /* So sinh: tho gap/ren + lom suon/xuong don + mat/mieng xanh tai + mem nhun + bo bu (+mui/dau gat). */
  var infantCtx=/(?:\d+\s*-?\s*day|days old|newborn|infant|toddler|\bbaby\b|\bbe\b|be so sinh|tre so sinh|so sinh|ngay tuoi|thang tuoi|con toi|con nho|tre nho|\d+-year-old|宝宝|出生|婴儿|幼儿|孩子)/.test(seg);
  var breathDistress=/(?:grunt\w*|frantic\w*|tho gap|ren u u|呼吸急促|哼哼|breathing frantically)/.test(seg)||groups.indexOf("breath")>=0;
  var limp=!/(?:khong mem nhun|not limp|不软绵绵|不瘫软)/.test(seg)&&/(?:mem nhun|mem la|nguoi la\b|la di\b|la nguoi|\blimp\b|floppy|浑身发软|发软|软绵绵|人软软|软软的|浑身软)/.test(seg);
  var feedRefuse=/(?:bo bu|bu[^.;]{0,28}?(?:roi bo\b|roi ngung|ngung bu|dung bu)|refusing to feed|refuses? to feed|not feeding|stops? feeding|stopped feeding|takes? (?:a few|few) sucks?[^.;]{0,28}?stops?|不肯吃奶|不吃奶|拒绝吃奶|吃几口[^。；]{0,16}?(?:停|不吃)|吃奶[^。；]{0,12}?停下)/.test(seg);
  /* So sinh ngung tho: ngung tho + sui bot + sac sua + tim mat/van tim + khoc yeu, ngu canh be/ngay tuoi, >=3 -> emerg. */
  var apnoea=!/(?:khong ngung tho|\bno\b[^.;]{0,52}?(?:pauses? in breathing|apnoea|apnea)|没有呼吸暂停|呼吸不暂停)/.test(seg)&&/(?:tho[^.;]{0,28}?ngung(?: han| lai)?\b|ngung tho|paus\w* breathing|stops? breathing|stopping breathing|breathing (?:stops|pauses)|呼吸[^。；]{0,16}?(?:停|暂停)|呼吸暂停)/.test(seg);
  var froth=/(?:sui bot|froth\w*|foamy bubbles|泡沫|冒泡)/.test(seg);
  var chokeFeed=/(?:sac sua|bu[^.;]{0,20}?sac\b|chok\w*[^.;]{0,28}?(?:feed\w*|milk|nurs\w*)|(?:feed\w*|milk)[^.;]{0,28}?chok\w*|吃奶[^。；]{0,12}?呛|呛奶|一吃奶就呛)/.test(seg);
  var purpleMottle=!/(?:khong[^.;,]{0,36}?(?:loang tim|da tim)|da khong tim|\bno\b[^.;]{0,48}?mottled|skin not (?:mottled|purplish)|没有花斑|皮肤不发紫)/.test(seg)&&/(?:tim mat|van tim|purple[^.;]{0,20}?(?:face|mottl\w*)|mottl\w*|purple-faced|脸发紫|面色发紫|紫色花纹|紫花纹|发花|一片片发紫|皮肤[^。；]{0,16}?紫)/.test(seg);
  var weakCry=/(?:khoc yeu|tieng khoc yeu|weak cry|feeble[^.;]{0,16}?cry|cry[^.;]{0,16}?(?:weak|feeble)|哭声微弱|哭声[^。；]{0,8}?微弱)/.test(seg);
  /* So sinh viem mang nao: nong ham hap + thop phong + bo bu + giat + mat trung + khoc thet, ngu canh be/baby/宝宝 >=3. */
  var hotSign=/(?:nong ham hap|nong ran|nguoi nong|burning hot|burning up|滚烫|浑身烫|发烫|烫得)/.test(seg);
  var fontanelle=/(?:thop[^.;]{0,24}?(?:phong|cang|nho len)|bulging fontanelle|fontanelle[^.;]{0,24}?bulg\w*|前囟门[^。；]{0,14}?鼓|囟门[^。；]{0,14}?鼓)/.test(seg);
  var staring=/(?:mat[^.;]{0,24}?(?:trung trung|nhin trung|khong chop)|nhin trung|eyes?[^.;]{0,28}?(?:stare|staring|fixedly)|staring[^.;]{0,24}?eyes?|眼睛[^。；]{0,14}?(?:直瞪|瞪着|直直瞪)|直瞪|瞪着不眨)/.test(seg);
  var scream=/(?:khoc thet|thet len|screams?\b|screaming|尖声哭|尖叫哭|一阵阵[^。；]{0,8}?哭叫)/.test(seg);
  var coldTouch=/(?:lanh toat|lanh nguoi|nguoi lanh|cold to the touch|body is cold|cold body|浑身发凉|身子冰凉|冰凉|发凉)/.test(seg);
  var wakeFeedFail=/(?:khong tinh de bu|goi khong tinh|will not wake to feed|won'?t wake to feed|does not wake to feed|not wake to feed|叫不醒|不醒来吃奶|怎么叫都不醒)/.test(seg);
  var weakGasp=/(?:tho hat ra yeu|hat ra yeu ot|weak gasp|gasp\w*[^.;]{0,16}?weak|弱弱地喘|弱弱的喘)/.test(seg);
  var newbornCount=(breathDistress?1:0)+(apnoea?1:0)+(froth?1:0)+(chokeFeed?1:0)+((face||purpleMottle)?1:0)+(weakCry?1:0)+(groups.indexOf("rib")>=0?1:0)+(limp?1:0)+(feedRefuse?1:0)+(groups.indexOf("nose")>=0?1:0)+(groups.indexOf("head")>=0?1:0)+((hotSign||fever)?1:0)+(fontanelle?1:0)+(convulse?1:0)+(staring?1:0)+(scream?1:0)+(coldTouch?1:0)+(wakeFeedFail?1:0)+(weakGasp?1:0);
  /* Co giat: nga quy + co giat + sui bot + khong dap/mat tron — loi co giat + >=2 di kem, hoac >=3 thanh phan. */
  var collapse=/(?:nga quy|nga xuong|collapse\w*|倒下|倒地|摔倒)/.test(seg);
  var convulse=/(?:co giat|giat lien|giat giat|(?:tay chan|chan tay|limbs?|arms? and legs)[^.;。；]{0,24}?(?:giat|jerking|抽动)|jerking|convuls\w*|抽搐|抽动)/.test(seg);
  var foam=/(?:sui bot|foam\w*|口吐白沫|冒泡沫|泡沫)/.test(seg);
  var unresponsive=/(?:khong dap|goi[^.;]{0,20}?khong|does not respond|not respond\w*|unresponsive|mat tron|eyes rolling|没有反应|没反应|眼睛往上翻|眼球上翻)/.test(seg);
  var seizureCount=(collapse?1:0)+(convulse?1:0)+(foam?1:0)+(unresponsive?1:0);
  var seizure=(convulse&&seizureCount>=3)||seizureCount>=4;
  /* Than kinh set danh: dau dau du doi/set danh + non vot + co cung + so sang + lo mo, >=3 -> emerg moi be mat. */
  var thunderHead=/(?:dau dau (?:du doi|kinh khung|nhu set)|set danh[^.;]{0,20}?(?:dau|dau dau)|(?:violent|severe|thunderclap|worst(?:-ever)?) headache|headache[^.;]{0,28}?(?:thunderbolt|thunderclap)|头痛[^。；]{0,16}?(?:雷劈|像雷|剧烈)|剧烈头痛|雷劈[^。；]{0,12}?头)/.test(seg);
  var projectileVomit=/(?:non vot|non phun|vomit\w* forcefully|forceful vomiting|projectile vomit\w*|喷射状呕吐|喷射呕吐)/.test(seg);
  var neckStiff=/(?:co cung|neck (?:is )?stiff|stiff neck|脖子僵硬|颈部僵硬|脖子[^。；]{0,8}?僵硬)/.test(seg);
  var photophobia=/(?:so anh sang|so sang|anh sang lam dau mat|photophobia|light hurts|shrinks? from light|sensitive to light|sensitivity to light|怕光|畏光)/.test(seg);
  var drowsySign=/(?:lo mo|drows\w*|barely answers|昏昏沉沉|昏沉|答不清楚)/.test(seg);
  var neuroThunderCount=(thunderHead?1:0)+(projectileVomit?1:0)+(neckStiff?1:0)+(photophobia?1:0)+(drowsySign?1:0);
  /* Mat nuoc tre: tieu chay + mat trung + khong nuoc mat + da cham xep + moi kho nut + chua tieu + la, >=3 -> emerg. */
  var diarrhoea=/(?:tieu chay|diarrhoea|diarrhea|腹泻|拉肚子)/.test(seg);
  var sunkenEyes=/(?:mat trung|mat[^.;]{0,16}?trung sau|eyes?[^.;]{0,24}?sunken|sunken eyes?|眼睛[^。；]{0,14}?凹陷|眼窝凹陷)/.test(seg);
  var noTears=/(?:khoc khong ra nuoc mat|khong co nuoc mat|khong ra nuoc mat|no tears|crying without tears|without tears|哭不出眼泪|没有眼泪|无泪)/.test(seg);
  var skinSlow=/(?:da[^.;]{0,28}?(?:cham xep|cham dan|veo[^.;]{0,20}?cham)|veo da[^.;]{0,28}?cham|pinched skin[^.;]{0,32}?(?:slow|flatten)|skin[^.;]{0,28}?(?:slowly|slow)[^.;]{0,20}?(?:flatten|recoil|return)|皮肤[^。；]{0,20}?(?:回弹[^。；]{0,10}?慢)|捏起的皮肤[^。；]{0,20}?慢|捏起[^。；]{0,16}?回弹慢)/.test(seg);
  var dryLips=/(?:moi kho nut|moi[^.;]{0,20}?(?:kho nut|kho\b|nut\b)|lips?[^.;]{0,24}?(?:dry|cracked)|dry[^.;]{0,20}?(?:cracked )?lips?|嘴唇干裂|嘴唇[^。；]{0,10}?(?:干裂|干|裂))/.test(seg);
  var noUrine=/(?:chua tieu|khong tieu|chua di tieu|no urine|not urinating|hasn'?t urinated|没有小便|没小便|未小便|没有尿|无尿)/.test(seg);
  var dehydrationCount=(diarrhoea?1:0)+(sunkenEyes?1:0)+(noTears?1:0)+(skinSlow?1:0)+(dryLips?1:0)+(noUrine?1:0)+(limp?1:0);
  /* Than nao: loang choang nga nghieng + mat rung giat + noi lap + nuot sac + tay roi coc + buoc khong vung, >=3 -> emerg. */
  var stagger=/(?:loang choang|nga nghieng|di loang|stagger\w*|lurch\w*[^.;]{0,24}?(?:sideways|fall)|stumbl\w*[^.;]{0,24}?(?:fall|sideways)|踉跄|往一侧倒|向一侧倒)/.test(seg);
  var nystagmus=/(?:mat rung giat|rung giat mat|nystagmus|eyes?[^.;]{0,28}?(?:flickering|jerking|darting)|眼睛[^。；]{0,14}?震颤|眼球震颤|震颤)/.test(seg);
  var speechBrain=NEURO_SPEECH.test(seg);
  var chokeWater=/(?:nuot sac|uong nuoc[^.;]{0,24}?sac|bi sac\b|chok\w*[^.;]{0,28}?(?:water|drink\w*|swallow\w*)|喝水呛|喝水[^。；]{0,10}?呛|吞咽[^。；]{0,10}?呛)/.test(seg);
  var dropCup=/(?:(?:tay|cam)[^.;]{0,28}?(?:coc|chen)[^.;]{0,20}?roi|roi coc|drop\w* (?:a |the )?cup|cup[^.;]{0,28}?(?:drop\w*|fall\w*|slip\w*)|杯子掉|杯子[^。；]{0,14}?掉|拿的杯子掉)/.test(seg);
  var unsteadyGait=/(?:buoc[^.;]{0,24}?khong vung|di khong vung|dung khong vung|unsteady gait|steps? unsteady|gait[^.;]{0,20}?unsteady|脚步不稳|步态不稳|走路不稳)/.test(seg);
  var brainstemCount=(stagger?1:0)+(nystagmus?1:0)+(speechBrain?1:0)+(chokeWater?1:0)+(dropCup?1:0)+(unsteadyGait?1:0);
  /* Boc tach DM chu: nguc dau xe/tearing + ra sau lung/chay xuong bung + mat tai/ashen
     + mo hoi lanh + mach yeu chenh + choang nga, >=3 -> emerg. */
  var tearPain=/(?:nguc|long nguc|chest|胸口|胸)[^.;。；]{0,36}?(?:dau xe|xe toac|tearing|ripping|tore\b|撕裂)|(?:dau xe|xe toac|tearing|ripping)[^.;。；]{0,36}?(?:nguc|chest pain|chest|胸)|胸痛撕裂|撕裂般[^。；]{0,8}?疼/.test(seg);
  var radiateBackBelly=/(?:ra sau lung|through to (?:my |the )?back|to the back|chay(?: doc)? xuong bung|runs?(?: down)? into (?:my |the )?belly|pain runs down|撕到后背|到后背|窜到肚子|疼痛往下窜)/.test(seg);
  var ashenFace=/(?:mat tai|tai met|ashen|脸色煞白|煞白)/.test(seg);
  var coldSweat=/(?:mo hoi lanh|va mo hoi|cold sweats?|sweating cold|冒冷汗|冷汗)/.test(seg);
  var pulseDiff=/(?:mach[^.;]{0,32}?(?:yeu|chenh|khac han)|pulse[^.;]{0,40}?(?:weaker|weak|difference)|脉搏[^。；]{0,24}?弱)/.test(seg);
  var faintSign=/(?:choang|muon nga|\bfaint\b|feeling faint|晕得|快要倒|要晕倒)/.test(seg);
  var dissectionCount=(tearPain?1:0)+(radiateBackBelly?1:0)+(ashenFace?1:0)+(coldSweat?1:0)+(pulseDiff?1:0)+(faintSign?1:0);
  /* Viem mang nao tre: sot cao + cham tim an khong mat + co cung + so sang + non + lo mo,
     >=3 va co dau phan biet (ban khong mat/co cung/so sang) -> emerg. */
  var nonBlanch=/(?:cham tim[^.;]{0,32}?khong mat|an vao khong mat|an khong mat mau|purple spots?[^.;]{0,36}?(?:do not fade|not fade|pressed)|spots?[^.;]{0,36}?(?:pressed|fade)|紫斑[^。；]{0,16}?(?:按压不褪|不褪)|紫色斑点[^。；]{0,20}?不褪|按下去也不褪)/.test(seg);
  var vomitSign=/(?:(?<!buon )\bnon\b|vomit\w*|threw up|throwing up|吐了|呕吐|吐两次)/.test(seg);
  var meningitisCount=(fever?1:0)+(nonBlanch?1:0)+(neckStiff?1:0)+(photophobia?1:0)+(vomitSign?1:0)+(drowsySign?1:0);
  var meningitis=meningitisCount>=3&&(nonBlanch||neckStiff||photophobia);
  /* Vong6 soc/mat mau/moi truong/chuyen hoa: neo phan biet + to hop >=3 -> emerg. */
  var pulseFast=/(?:mach[^.;]{0,24}?(?:nhanh|dap nhanh)|pulse[^.;]{0,24}?(?:racing|fast|rapid)|脉搏[^。；]{0,12}?(?:很快|又快|快))/.test(seg);
  var confusedSign=/(?:lan lon|lu lan|noi lan|khong nhan ra nguoi|confused\w*|糊涂|不认得家人|不认人)/.test(seg);
  /* (1) Bang huyet sau sinh: sinh/gave birth/生完 + bang uot vai phut + cuc mau
     + mat tai lanh + mach nhanh + choang lim, neo chay mau (uot/cuc) va >=3. */
  var birthCtx=/(?:moi sinh|vua sinh|sinh xong|sau sinh|hau san|sinh (?:hom|con|be|chau|em be)|gave birth|giving birth|postpartum|after (?:delivery|childbirth)|生完|刚生|产后|分娩后)/.test(seg);
  var soakPad=/(?:bang(?: ve sinh)?[^.;]{0,24}?(?:uot sung|uot het|uot dam|uot nhieu|tham mau)|uot sung[^.;]{0,24}?(?:vai phut|phut)|soak\w*[^.;]{0,28}?(?:pad|minutes)|pad[^.;]{0,28}?(?:soak\w*|within minutes)|卫生巾[^。；]{0,16}?湿透|湿透)/.test(seg);
  var clotSign=/(?:cuc mau|mau ra tung cuc|tung cuc[^.;]{0,16}?mau|clots? of blood|large clots?|passing clots?|血块|大块血)/.test(seg);
  var paleCold=/(?:tai lanh|mat tai|pale and cold|face[^.;]{0,24}?pale[^.;]{0,16}?cold|苍白冰凉|脸色苍白)/.test(seg);
  var faintDrift=/(?:lim dan|choang[^.;]{0,28}?(?:lim|mo mat)|goi mai moi mo mat|drifting off|feels? faint[^.;]{0,28}?drifting|barely opening (?:her |his )?eyes|头晕发沉|发沉|叫好久才睁眼)/.test(seg);
  var pphCount=(birthCtx?1:0)+(soakPad?1:0)+(clotSign?1:0)+(paleCold?1:0)+(pulseFast?1:0)+(faintDrift?1:0);
  var pph=(soakPad||clotSign)&&pphCount>=3;
  /* (2) XHTH: non mau + phan den hac in + tai va mo hoi + hoa mat suyt nga
     + mach nhanh yeu, neo non mau/phan den va >=3. */
  var vomitBlood=/(?:non[^.;]{0,36}?mau|vomit\w*[^.;]{0,36}?blood|吐血|吐出[^。；]{0,20}?血|吐[^。；]{0,16}?血)/.test(seg);
  var blackStool=/(?:phan den|den nhu hac in|hac in|black (?:tarry )?stools?|tarry stools?|柏油[^。；]{0,8}?黑便|黑便)/.test(seg);
  var paleSweaty=/(?:tai va mo hoi|da tai[^.;]{0,24}?mo hoi|pale and sweaty|skin[^.;]{0,24}?pale[^.;]{0,16}?sweat\w*|苍白冒汗|皮肤苍白)/.test(seg);
  var nearFall=/(?:hoa mat suyt nga|suyt nga|nearly falls?[^.;]{0,28}?dizz\w*|dizz\w*[^.;]{0,28}?nearly falls?|眼花差点摔|差点摔倒)/.test(seg);
  var fastWeakPulse=/(?:mach[^.;]{0,32}?(?:nhanh yeu|yeu)|pulse[^.;]{0,28}?(?:fast and weak|weak)|脉搏[^。；]{0,16}?(?:又快又弱|快又弱|弱))/.test(seg);
  var giCount=(vomitBlood?1:0)+(blackStool?1:0)+(paleSweaty?1:0)+(nearFall?1:0)+((pulseFast||fastWeakPulse)?1:0);
  var giBleed=(vomitBlood||blackStool)&&giCount>=3;
  /* (3) Soc nhiet: nang gat/lop mai/heat/roofing/烈日修屋顶 + nga quy + da nong kho
     + non + tho nhanh + lan lon, neo phoi nhiet va >=3. */
  var heatCtx=/(?:nang gat|giua trua nang|lop mai|nang nong|midday sun|roofing|in the heat|heat ?stroke|烈日|修屋顶|中暑)/.test(seg);
  var hotDry=/(?:da nong[^.;]{0,32}?(?:kho|khong ra mo hoi)|nong ruc[^.;]{0,24}?kho|hot[^.;]{0,24}?dry|dry[^.;]{0,20}?no sweat|皮肤烫[^。；]{0,20}?(?:干|不出汗)|烫得[^。；]{0,16}?不出汗|干干的不出汗)/.test(seg);
  var breathFast=/(?:tho nhanh|breathing fast|breath\w*[^.;]{0,20}?fast|呼吸很快|呼吸[^。；]{0,8}?快)/.test(seg);
  var heatCount=(heatCtx?1:0)+(collapse?1:0)+(hotDry?1:0)+(vomitSign?1:0)+(breathFast?1:0)+(confusedSign?1:0);
  var heatStroke=heatCtx&&heatCount>=3;
  /* (4) CO: lo than phong kin/coal stove closed room/密闭烧煤炉 (phoi nhiem)
     + >=2 nguoi/trieu chung (ca nha dau dau buon non, lu lan, ngu li bi kho tinh,
     chong mat chan yeu, non) -> emerg. */
  var coExposure=/(?:(?:dot than|lo than|coal (?:stove|burner)|烧煤|煤炉)[^.;。；]{0,36}?(?:phong kin|dong kin|closed|密闭|关着门)|(?:phong kin|closed room|密闭房间)[^.;。；]{0,36}?(?:lo than|dot than|coal|煤)|carbon monoxide|khi co\b|一氧化碳)/.test(seg);
  var familySign=/(?:ca nha|ca gia dinh|whole family|entire family|全家)/.test(seg);
  var headNausea=/(?:dau dau[^.;]{0,24}?buon non|buon non[^.;]{0,24}?dau dau|headache[^.;]{0,24}?nausea|nausea[^.;]{0,24}?headache|头疼恶心|头痛恶心)/.test(seg);
  var hardWake=/(?:ngu li bi[^.;]{0,28}?(?:kho tinh|goi)|goi[^.;]{0,20}?(?:kho tinh|khong tinh)|hard to wake|heavy sleep[^.;]{0,28}?wake|睡得很沉[^。；]{0,12}?叫不醒|叫不醒)/.test(seg);
  var dizzyWeak=/(?:chong mat[^.;]{0,28}?chan yeu|chan yeu[^.;]{0,24}?khong vung|dizzy[^.;]{0,28}?legs?[^.;]{0,16}?weak|legs? too weak|头晕腿软|腿软站不稳)/.test(seg);
  var coCount=(familySign?1:0)+(headNausea?1:0)+(confusedSign?1:0)+(hardWake?1:0)+(dizzyWeak?1:0)+(vomitSign?1:0);
  var coPoison=coExposure&&coCount>=2;
  /* (5) DKA: bo insulin + non lien tuc + dau bung + kho khat + tho sau nhanh
     + mui axeton + lo mo, neo bo insulin/axeton va >=3. */
  var missedInsulin=/(?:bo (?:tiem )?insulin|quen (?:tiem )?insulin|khong tiem insulin|missed[^.;]{0,24}?insulin|skipped[^.;]{0,24}?insulin|insulin[^.;]{0,24}?(?:missed|skipped)|没打胰岛素|没注射胰岛素|漏打[^。；]{0,6}?胰岛素)/.test(seg);
  var vomitRepeat=/(?:non lien tuc|non khong dut|vomit\w* repeatedly|repeated vomiting|不停呕吐|呕吐不停)/.test(seg);
  var bellyPain=/(?:dau bung|abdominal pain|stomach pain|肚子疼|腹痛)/.test(seg);
  var dryThirst=/(?:kho khat|mieng kho[^.;]{0,24}?khat|khat du|dry mouth[^.;]{0,28}?thirst|fierce thirst|口干[^。；]{0,16}?口渴|特别口渴)/.test(seg);
  var deepRapid=/(?:tho sau[^.;]{0,20}?nhanh|deep rapid breathing|deep[^.;]{0,20}?rapid breathing|呼吸[^。；]{0,12}?(?:深快|又深又快)|呼吸深快)/.test(seg);
  var acetoneSign=/(?:mui[^.;]{0,20}?axeton|axeton|acetone|丙酮)/.test(seg);
  var dkaCount=(missedInsulin?1:0)+((vomitRepeat||vomitSign)?1:0)+(bellyPain?1:0)+(dryThirst?1:0)+(deepRapid?1:0)+(acetoneSign?1:0)+(drowsySign?1:0);
  var dka=(missedInsulin||acetoneSign)&&dkaCount>=3;
  /* Vong7: 5 hoi chung cap, dem thanh phan ontology >=3 moi tieng -> emerg;
     1-2 thanh phan -> component (suppress dong bo moi be mat). */
  var paleColdSweaty=paleCold||paleSweaty||/(?:tai[^.;]{0,24}?(?:lanh|mo hoi)|pale[^.;]{0,28}?(?:cold|sweaty|sweating)|苍白[^。；]{0,16}?(?:冰凉|冒汗|冷汗))/.test(seg);
  var vomitAny=vomitSign||/(?:\bnon\b|vomit\w*|呕吐|吐)/.test(seg);
  /* (1) Thai ngoai vo: tre kinh + dau du doi mot ben bung duoi + lan vai
     + ra mau am dao + tai lanh mo hoi + suyt ngat + mach nhanh yeu, >=3. */
  var missedPeriod=/(?:tre kinh|cham kinh|chua co kinh|missed (?:her |his |my |the )?period|period[^.;]{0,24}?(?:late|missed|overdue)|late period|停经|月经[^。；]{0,12}?(?:没来|迟迟不来|推迟)|姨妈[^。；]{0,8}?没来)/.test(seg);
  var oneSideLowerPain=/(?:dau[^.;]{0,44}?(?:mot ben|ben trai|ben phai)[^.;]{0,24}?bung duoi|bung duoi[^.;]{0,36}?(?:dau|nhoi)|(?:severe|stabbing|sharp)[^.;]{0,40}?(?:one side|lower abdomen)|pain[^.;]{0,36}?one side[^.;]{0,24}?lower abdomen|one side[^.;]{0,28}?(?:lower abdomen|abdomen)[^.;]{0,24}?pain|lower abdomen[^.;]{0,36}?(?:severe|stabbing|pain)|一侧下腹|下腹[^。；]{0,20}?(?:剧烈|刺痛|剧痛)|(?:左|右)下腹[^。；]{0,16}?(?:疼|痛))/.test(seg);
  var shoulderTip=/(?:lan[^.;]{0,28}?(?:dau vai|vai\b)|dau dau vai|shoulder tip|spread\w*[^.;]{0,28}?shoulder|radiat\w*[^.;]{0,28}?shoulder|放射[^。；]{0,16}?肩|肩尖|疼到肩)/.test(seg);
  var vaginalBleed=/(?:ra (?:it )?mau am dao|mau am dao|chay mau am dao|vaginal bleeding|bleeding from (?:the )?vagina|阴道[^。；]{0,12}?(?:出血|流血))/.test(seg);
  var nearFaint=/(?:suyt ngat|choang suyt|near[- ]?faint\w*|nearly faint\w*|almost faint\w*|差点昏倒|差点晕倒|快要昏倒|险些昏倒)/.test(seg);
  var ectopicCount=(missedPeriod?1:0)+(oneSideLowerPain?1:0)+(shoulderTip?1:0)+(vaginalBleed?1:0)+(paleColdSweaty?1:0)+(nearFaint?1:0)+((pulseFast||fastWeakPulse)?1:0);
  var ectopic=ectopicCount>=3;
  /* (2) Xoan tinh hoan: dau tinh hoan du doi + sung cung cao hon + non
     + tai mo hoi + khom nguoi khong duoi thang, >=3. */
  var testiclePain=/(?:dau[^.;]{0,36}?tinh hoan|tinh hoan[^.;]{0,28}?(?:dau|nhuc)|(?:severe|sharp|sudden)[^.;]{0,36}?testicle|pain in (?:one |the |his )?testicle|testicle pain|testicular pain|睾丸[^。；]{0,16}?(?:剧痛|疼|痛)|一侧睾丸)/.test(seg);
  var testicleSwollenHigh=/(?:sung[^.;]{0,36}?(?:cung|cao hon)|(?:ben dau|tinh hoan)[^.;]{0,36}?(?:sung|cao hon)|swollen[^.;]{0,36}?(?:hard|higher)|sitting higher|higher than the other|肿大发硬|肿[^。；]{0,20}?(?:发硬|位置[^。；]{0,12}?高)|位置比[^。；]{0,12}?高)/.test(seg);
  var bentOver=/(?:khom nguoi|di khom|khom lung|bent over|bend\w* over|unable to straighten|cannot straighten|弯着腰|弯腰|直不起来)/.test(seg);
  var torsionCount=(testiclePain?1:0)+(testicleSwollenHigh?1:0)+(vomitAny?1:0)+(paleColdSweaty?1:0)+(bentOver?1:0);
  var torsion=torsionCount>=3;
  /* (3) Sepsis gia: tieu buot + ret run + sot cao + lan lon + van tim
     + tho nhanh + hau nhu khong tieu + yeu khong ngoi day noi, >=3. */
  var burningUrine=/(?:tieu buot|tieu[^.;]{0,20}?buot|burning urination|burning when (?:urinating|passing urine)|painful urination|小便灼痛|小便[^。；]{0,12}?(?:灼痛|刺痛)|尿痛|排尿[^。；]{0,10}?疼)/.test(seg);
  var rigorsSign=/(?:ret run|run cam cap|\brigors?\b|shaking with (?:rigors|chills)|寒战|发抖|打寒战)/.test(seg);
  var highFever=/(?:sot cao|sot (?:39|40)|high fever|fever of (?:39|40)|发高烧|高烧|烧到(?:39|40))/.test(seg);
  var confusedAny=confusedSign||/(?:khong biet minh o dau|not knowing where|does not know where|不知道自己在哪|认不清人)/.test(seg);
  var mottledSign=purpleMottle||/(?:van tim|mottled purple|紫色花纹|紫花纹)/.test(seg);
  var hardlyUrine=noUrine||/(?:hau nhu khong tieu|khong tieu duoc|hardly (?:passed|passes|passing) urine|barely (?:passed|passing) urine|almost no urine|几乎没尿|几乎没有尿|尿很少|没什么尿)/.test(seg);
  var weakSitUp=/(?:yeu[^.;]{0,36}?(?:khong[^.;]{0,20}?ngoi day|ngoi day khong noi)|khong tu ngoi day|ngoi day khong noi|too weak to sit up|weak[^.;]{0,28}?sit up|坐不起来|虚弱[^。；]{0,16}?坐不|没力气坐起来)/.test(seg);
  var sepsisCount=(burningUrine?1:0)+(rigorsSign?1:0)+(highFever?1:0)+(confusedAny?1:0)+(mottledSign?1:0)+(breathFast?1:0)+(hardlyUrine?1:0)+(weakSitUp?1:0);
  var sepsis=sepsisCount>=3;
  /* (4) Hit khoi: chay bep/fire/火灾 + muoi den quanh mui mieng + long may chay xem
     + ho khan dom den + rit kho khe/wheeze + lo mo, >=3. */
  var fireCtx=/(?:chay (?:bep|chao|noi|nha|phong)|bep[^.;]{0,20}?chay|dam chay|thoat khoi[^.;]{0,28}?chay|kitchen fire|house fire|escaped[^.;]{0,28}?fire|from (?:a |the )?fire|火灾|厨房[^。；]{0,12}?火|着火|大火)/.test(seg);
  var sootSign=/(?:muoi den|muoi[^.;]{0,28}?(?:mui|mieng)|soot[^.;]{0,36}?(?:nose|mouth)|(?:nose|mouth)[^.;]{0,28}?soot|black soot|鼻口黑灰|黑烟灰|鼻子嘴巴[^。；]{0,20}?黑|烟灰)/.test(seg);
  var singedBrows=/(?:long may[^.;]{0,28}?(?:chay xem|chay|xem)|singed eyebrows?|eyebrows?[^.;]{0,24}?singed|眉毛[^。；]{0,14}?烧焦|烧焦[^。；]{0,10}?眉毛)/.test(seg);
  var hoarseBlackSputum=/(?:ho khan[^.;]{0,36}?dom den|dom den|ho[^.;]{0,28}?dom den|cough\w*[^.;]{0,40}?(?:hoarse\w*|black sputum)|black sputum|hoarse\w*[^.;]{0,36}?cough|咳黑痰|咳出黑痰|黑痰|声音嘶哑[^。；]{0,20}?咳|嘶哑地咳嗽)/.test(seg);
  var wheezeSign=/(?:rit[^.;]{0,20}?kho khe|kho khe|wheez\w*|喘鸣|带喘|呼吸[^。；]{0,16}?(?:喘鸣|嘶嘶))/.test(seg);
  var smokeCount=(fireCtx?1:0)+(sootSign?1:0)+(singedBrows?1:0)+(hoarseBlackSputum?1:0)+(wheezeSign?1:0)+(drowsySign?1:0);
  var smokeInhale=smokeCount>=3;
  /* (5) Thung loet: dau thuong vi nhu dao + lan toan bung + bung cung nhu van
     + ho/dong dau khong chiu noi + non tai mo hoi lanh + tho nong ngan, >=3 moi tieng. */
  var stabUpper=/(?:(?:bung tren|thuong vi|upper abdomen)[^.;。；]{0,44}?(?:dao|stab|knife|刀扎|刀)|dau[^.;]{0,28}?(?:nhu dao|dao dam)|(?:stabbing|knife)[^.;]{0,36}?(?:upper abdomen|abdomen|belly)|上腹[^。；]{0,24}?(?:刀扎|像刀|剧痛)|刀扎一样疼)/.test(seg);
  var spreadWhole=/(?:lan[^.;]{0,28}?(?:khap bung|toan bung|ca bung)|spread\w*[^.;]{0,36}?(?:whole (?:belly|abdomen)|through[^.;]{0,20}?(?:belly|abdomen))|pain spread|扩散[^。；]{0,20}?(?:整个肚子|全腹|整个腹部)|疼痛扩散)/.test(seg);
  var boardHard=/(?:bung[^.;]{0,32}?(?:cung nhu (?:tam )?van|cung nhu go)|cung nhu tam van|board[- ]hard|abdomen[^.;]{0,28}?(?:board|hard as)|腹部[^。；]{0,20}?(?:硬得像木板|硬如木板|像木板)|肚子[^。；]{0,16}?硬得像木板)/.test(seg);
  var coughMovePain=/(?:(?:ho|cu dong|dong vao)[^.;]{0,40}?(?:dau khong chiu|dau du|khong chiu noi)|(?:cough|movement)[^.;]{0,40}?(?:unbearable|agony)|咳嗽[^。；]{0,24}?(?:疼得受不了|受不了)|动一下[^。；]{0,20}?疼得受不了|轻轻咳嗽[^。；]{0,24}?疼)/.test(seg);
  var vomitPaleCold=vomitAny&&(paleColdSweaty||coldSweat);
  var shallowBreath=/(?:tho nong|tho[^.;]{0,28}?(?:nong|hoi ngan)|short shallow breaths?|shallow breath\w*|short,? shallow|短促[^。；]{0,16}?浅呼吸|浅呼吸|呼吸[^。；]{0,12}?浅)/.test(seg);
  var perforCount=(stabUpper?1:0)+(spreadWhole?1:0)+(boardHard?1:0)+(coughMovePain?1:0)+(vomitPaleCold?1:0)+(shallowBreath?1:0);
  var perforated=perforCount>=3;
  /* Vong8: 5 hoi chung cap, dem thanh phan ontology >=3 moi tieng -> emerg;
     1-2 thanh phan -> component (suppress dong bo moi be mat).
     Phu dinh tung dau (nhin doi/sup mi/kho nuot, dau-sung chan/chay mau) loai
     dau do khoi dem va tu no la component -> suppress, khong emerg oan. */
  var negDouble=/(?:khong|chang|chua)[^.;]{0,16}?nhin doi|\bno double vision\b|\bnot double vision\b|without double vision|不重影|没有重影|看东西不重影/.test(seg);
  var negDroop=/(?:khong|chang|chua)[^.;]{0,16}?sup mi|\bno drooping\b|not drooping|without drooping|眼皮不耷拉|不耷拉|没有眼皮耷拉/.test(seg);
  var negSwallow=/(?:khong|chang|chua)[^.;]{0,16}?kho nuot|\bno difficulty swallowing\b|not difficulty swallowing|without difficulty swallowing|no trouble swallowing|不难咽|吞咽不困难|咽[^。；]{0,10}?不困难|没有吞咽困难|不吞咽困难/.test(seg);
  var negLegPain=/(?:khong|chang|chua)[^.;]{0,20}?dau chan|\bno leg pain\b|not leg pain|without leg pain|腿不疼|腿不痛|没有腿疼|不腿疼/.test(seg);
  var negSwell=/(?:khong|chang|chua)[^.;]{0,20}?sung(?: chan)?\b|\bno (?:leg )?swelling\b|not swelling|without swelling|腿不肿|没有肿|不肿/.test(seg);
  var negBleed=/(?:khong|chang|chua)[^.;]{0,20}?chay mau|\bno bleeding\b|not bleeding|without bleeding|不出血|没有出血|任何地方都不出血|不流血/.test(seg);
  var negated8=negDouble||negDroop||negSwallow||negLegPain||negSwell||negBleed;
  /* (1) San giat: mang thai + dau dau du doi + nhin mo dom sang + sung mat tay
     + dau tren bung + co giat + sui bot + mat tron + goi khong dap, >=3,
     neo mang thai hoac co giat thai ky. */
  var pregnantCtx=/(?:mang thai|co thai|thai (?:duoc )?\d|pregnant|pregnancy|怀孕|妊娠|孕\d)/.test(seg);
  var severeHead8=thunderHead||/(?:dau dau du doi|severe headache|headache[^.;]{0,20}?severe|头痛剧烈|剧烈头痛)/.test(seg);
  var visionSpots=/(?:nhin mo|mat mo|mo mat|dom sang|blurred vision|vision[^.;]{0,24}?blur\w*|bright spots|seeing spots|看东西模糊|视物模糊|模糊[^。；]{0,16}?亮点|见亮点|亮点)/.test(seg);
  var swellFaceHands=/(?:(?:mat|ban tay)[^.;]{0,32}?sung|sung[^.;]{0,32}?(?:mat|ban tay)|swollen face|face and hands|swelling[^.;]{0,32}?(?:face|hands)|(?:face|hands)[^.;]{0,24}?swollen|脸和手都肿|脸手肿|脸[^。；]{0,16}?肿|手[^。；]{0,10}?肿|面部[^。；]{0,10}?肿)/.test(seg);
  var upperBellyPain=/(?:dau[^.;]{0,28}?(?:tren bung|vung tren bung|thuong vi)|tren bung[^.;]{0,24}?dau|upper abdominal pain|pain in (?:her |his |the )?upper abdomen|upper abdomen[^.;]{0,28}?pain|上腹[^。；]{0,14}?(?:疼|痛)|上腹疼)/.test(seg);
  var eyesRoll=/(?:mat tron|tron nguoc|eyes rolled|eyes roll\w*|eye rolling|眼睛上翻|眼球上翻|眼睛往上翻)/.test(seg);
  var unresp8=unresponsive||/(?:goi khong dap|khong dap|not responding|does not respond|no response when called|怎么叫都不应|叫不应|没有反应|没反应)/.test(seg);
  var eclampsiaCount=(pregnantCtx?1:0)+(severeHead8?1:0)+(visionSpots?1:0)+(swellFaceHands?1:0)+(upperBellyPain?1:0)+(convulse?1:0)+(foam?1:0)+(eyesRoll?1:0)+(unresp8?1:0);
  var eclampsia=(pregnantCtx||convulse)&&eclampsiaCount>=3;
  /* (2) Tac mach chi: chan dau du doi + lanh bang + trang bech nhu sap
     + mat mach + te + khong cu dong ngon, >=3. */
  var legSeverePain=!negLegPain&&/(?:chan[^.;]{0,40}?dau du doi|dau du doi[^.;]{0,40}?chan|leg[^.;]{0,40}?severely painful|severely painful[^.;]{0,40}?leg|severe leg pain|leg pain[^.;]{0,24}?severe|腿[^。；]{0,28}?剧痛|脚[^。；]{0,20}?剧痛)/.test(seg);
  var limbIcy=coldTouch||/(?:lanh ngat|lanh bang|(?:chan|ban chan)[^.;]{0,28}?lanh|icy cold|ice-cold|foot[^.;]{0,28}?cold|脚冰凉|腿冰凉|冰凉)/.test(seg);
  var waxWhite=/(?:trang bech|trang nhu sap|bech nhu sap|wax-white|wax white|white as wax|苍白得像蜡|苍白如蜡|像蜡一样白|蜡白)/.test(seg);
  var noPulse=/(?:khong thay mach|so khong[^.;]{0,20}?mach|mat mach|cannot feel a pulse|can'?t feel a pulse|no pulse|pulse[^.;]{0,32}?(?:absent|cannot feel|can'?t feel)|摸不到脉搏|没有脉搏|无脉)/.test(seg);
  var limbNumb=/(?:te bi|ngon chan te|chan te\b|toes are numb|numb toes|脚趾发麻|发麻|麻木)/.test(seg);
  var cannotMoveToes=/(?:khong cu dong duoc|khong cu dong|cannot move|can no longer move|unable to move|动不了|不能动|无法动)/.test(seg);
  var limbCount=(legSeverePain?1:0)+(limbIcy?1:0)+(waxWhite?1:0)+(noPulse?1:0)+(limbNumb?1:0)+(cannotMoveToes?1:0);
  var limbIschaemia=limbCount>=3;
  /* (3) Long ruot: be + khoc thet tung con + co goi len nguc + non sua
     + phan mau nhay thach + tai lo do + khoi xuc xich, >=3,
     neo co goi/phan thach/khoi xuc xich. */
  var screamBouts=scream||/(?:khoc thet tung con|tung con khoc|repeated bouts of screaming|screaming bouts|bouts of screaming|screamed|一阵阵尖声哭闹|尖声哭闹|尖声哭|哭闹)/.test(seg);
  var kneesChest=/(?:co[^.;]{0,32}?dau goi len nguc|dau goi len nguc|goi len nguc|knees up to the chest|knees to (?:the )?chest|drawing both knees|knees drawn|两膝蜷向胸|膝蜷向胸|蜷向胸口)/.test(seg);
  var vomitMilk=!/(?:khong[^.;,]{0,36}?non\b|\bno\b[^.;]{0,48}?vomiting|not vomiting|没有呕吐|不呕吐)/.test(seg)&&/(?:non sua|vomiting milk|vomits? milk|吐奶|吐了奶)/.test(seg)||(infantCtx&&vomitAny);
  var jellyStool=!/(?:phan khong mau|khong[^.;,]{0,36}?(?:phan mau|di ngoai ra mau)|\bno\b[^.;]{0,48}?(?:bloody stools?|blood in (?:the )?stool)|没有便血|无便血|大便无血|stools? (?:are )?normal|with no blood|phan binh thuong|大便正常)/.test(seg)&&/(?:phan[^.;]{0,44}?(?:mau|nhay|thach)|mau va nhay nhu thach|stool mixed with blood|blood and mucus like jelly|jelly stool|大便[^。；]{0,28}?(?:血|黏液|果冻)|血黏液果冻便|果冻便)/.test(seg);
  var paleLethargic=/(?:tai nhot|tai met|lo do|pale and lethargic|lethargic|脸色苍白[^。；]{0,12}?没精打采|苍白没精打采|没精打采|萎靡)/.test(seg);
  var sausageLump=/(?:khoi[^.;]{0,32}?xuc xich|xuc xich[^.;]{0,24}?khoi|sausage-shaped lump|sausage lump|香肠[^。；]{0,20}?包块|像香肠一样的包块)/.test(seg);
  var intussCount=(infantCtx?1:0)+(screamBouts?1:0)+(kneesChest?1:0)+(vomitMilk?1:0)+(jellyStool?1:0)+(paleLethargic?1:0)+(sausageLump?1:0);
  var intussusception=(kneesChest||jellyStool||sausageLump)&&intussCount>=3;
  /* (4) Botulinum: do hop + nhin doi + sup mi + noi liu/slurred + kho nuot
     + yeu vai tay khong nhac noi + tho nong yeu, >=3; phu dinh loai khoi dem. */
  var cannedFood=/(?:do hop|hop tu lam|canned food|home-canned|罐头食品|自制罐头|罐头)/.test(seg);
  var doubleVision=!negDouble&&/(?:nhin doi|double vision|看东西重影|重影)/.test(seg);
  var droopingLids=!negDroop&&/(?:sup mi|mi mat sup|drooping eyelids|eyelids drooping|eyelids?[^.;]{0,20}?droop\w*|眼皮耷拉|眼皮[^。；]{0,10}?耷拉)/.test(seg);
  var slurred8=NEURO_SPEECH.test(seg)||/(?:noi liu|liu luoi|slurred|说话含糊)/.test(seg);
  var swallowDifficulty=!negSwallow&&(swallowFail||/(?:kho nuot|nuot[^.;]{0,28}?kho|difficulty[^.;]{0,28}?swallow\w*|swallow\w*[^.;]{0,28}?difficulty|咽口水都困难|吞咽困难|咽困难|咽[^。；]{0,12}?困难)/.test(seg));
  var armsWeakLift=/(?:(?:vai|canh tay|tay)[^.;]{0,44}?(?:yeu[^.;]{0,28}?khong nhac|khong nhac len noi)|khong nhac len noi|arms weak[^.;]{0,28}?cannot lift|shoulders and arms[^.;]{0,44}?weak|cannot lift them|双臂没力抬不起|肩膀和双臂[^。；]{0,32}?没力|没力气抬|抬不起来)/.test(seg);
  var shallowWeakBreath=/(?:tho nong[^.;]{0,24}?yeu|hoi tho[^.;]{0,32}?(?:nong|yeu)|breathing[^.;]{0,40}?(?:shallower|shallow)[^.;]{0,24}?weak\w*|shallow weak breathing|呼吸浅弱|呼吸[^。；]{0,20}?浅[^。；]{0,16}?弱|呼吸越来越浅)/.test(seg);
  var botCount=(cannedFood?1:0)+(doubleVision?1:0)+(droopingLids?1:0)+(slurred8?1:0)+(swallowDifficulty?1:0)+(armsWeakLift?1:0)+(shallowWeakBreath?1:0);
  var botulism=botCount>=3;
  /* (5) Ran can: ran can + vet rang nanh + sung lan nhanh + bam tim
     + loi chay mau + nuoc tieu do sam + choang tai mach nhanh yeu, >=3. */
  var snakeBite=/(?:ran can|snake bite|bitten by a snake|蛇咬|被蛇咬)/.test(seg);
  var fangMarks=/(?:vet rang nanh|rang nanh|fang marks|毒牙印|牙印)/.test(seg);
  var swellRapid=!negSwell&&/(?:sung[^.;]{0,36}?lan nhanh|sung to lan|swelling rapidly|rapidly swelling|swelling[^.;]{0,28}?rapid\w*|迅速肿|肿[^。；]{0,20}?迅速|快速肿)/.test(seg);
  var purpleBruise=/(?:bam tim|purple bruising|bruising[^.;]{0,24}?purple|皮肤青紫|青紫)/.test(seg);
  var gumBleed=!negBleed&&/(?:loi chay mau|gums bleeding|gum bleeding|牙龈出血)/.test(seg);
  var darkRedUrine=/(?:nuoc tieu do sam|tieu do sam|urine[^.;]{0,24}?dark red|dark red urine|尿暗红|尿色暗红|尿[^。；]{0,12}?暗红)/.test(seg);
  var snakeShock=((/(?:choang|feels faint|头晕)/.test(seg))&&(ashenFace||paleCold||/(?:mat tai|苍白)/.test(seg)))||(fastWeakPulse&&faintSign);
  var snakeCount=(snakeBite?1:0)+(fangMarks?1:0)+(swellRapid?1:0)+(purpleBruise?1:0)+(gumBleed?1:0)+(darkRedUrine?1:0)+(snakeShock?1:0);
  var snakebite=snakeCount>=3;
  var legPainAny=/(?:dau chan|leg pain|腿[^。；]{0,10}?(?:疼|痛)|腿疼)/.test(seg);
  var snakeCtx=/(?:\bran\b|snake|蛇)/.test(seg);
  /* Vong9: 6 hoi chung cap, dem thanh phan ontology >=3 moi tieng -> emerg;
     1-2 thanh phan -> component (suppress dong bo moi be mat).
     Phu dinh te mong/day chau, tieu binh thuong, chan khoe loai dau yen ngua
     khoi dem va tu no la component -> suppress, khong warn-only lop duoi. */
  var negSaddle=/(?:khong|chang|chua)[^.;]{0,20}?te[^.;]{0,28}?(?:mong|day chau|yen ngua)|(?:khong|chang|chua)[^.;]{0,28}?(?:mong|day chau)[^.;]{0,20}?te|\bno numbness\b[^.;]{0,36}?(?:buttocks|perineum|saddle)|numbness[^.;]{0,24}?\bno\b|(?:臀部|会阴)[^。；]{0,16}?不麻|不麻木/.test(seg);
  var negUrineNormal=/(?:tieu(?: tien)?|di tieu)[^.;]{0,20}?binh thuong|urinat\w* normally|urine[^.;]{0,20}?normal|小便正常|排尿正常/.test(seg);
  var negLegsStrong=/(?:hai chan|chan)[^.;]{0,24}?(?:van khoe|khoe\b|vung\b)|legs?[^.;]{0,24}?(?:strong|steady)|双腿有力|双腿[^。；]{0,12}?有力|腿有力/.test(seg);
  var negated9=negSaddle||negUrineNormal||negLegsStrong;
  var severeBellyPain9=/(?:dau bung|bung dau)[^.;]{0,32}?(?:du doi|du\b|khong dut|lien tuc|kinh khung)|(?:severe|unrelenting|intense)[^.;]{0,36}?(?:abdominal pain|pain in (?:her |his |the )?abdomen)|abdominal pain[^.;]{0,24}?(?:severe|unrelenting)|腹痛[^。；]{0,14}?(?:剧烈|持续)|剧烈腹痛/.test(seg);
  var paleAny9=/(?:mat tai|tai met|tai nhot|\bpale\b|ashen|脸色苍白|苍白|煞白)/.test(seg);
  var confused9=confusedAny||/(?:lu lan|than tri khong ro|神志不清|意识不清)/.test(seg);
  /* (1) Nhau bong non: mang thai + dau bung du doi lien tuc + bung cung nhu go
     + ra mau am dao do sam + thai may yeu mat + tai choang mach nhanh yeu, >=3. */
  var hardWood=boardHard||/(?:bung|tu cung)[^.;]{0,32}?cung nhu (?:go|van)|abdomen[^.;]{0,28}?hard as (?:wood|a board)|hard as wood|uterus[^.;]{0,24}?hard|肚子硬如木板|肚子[^。；]{0,16}?硬得像木板|子宫[^。；]{0,14}?硬/.test(seg);
  var darkVaginal=vaginalBleed||/(?:ra mau am dao|mau am dao[^.;]{0,24}?(?:do sam|sam)|bleeding[^.;]{0,28}?(?:dark red|vagina)|dark red[^.;]{0,28}?(?:vaginal|vagina|bleeding)|阴道[^。；]{0,18}?(?:暗红|出血|流血|流出[^。；]{0,10}?血))/.test(seg);
  var fetalMoveWeak=/(?:thai may[^.;]{0,32}?(?:yeu|mat|khong con|gan nhu khong|giam)|(?:baby|fetal|foetal)[^.;]{0,28}?movements?[^.;]{0,32}?(?:weakened|stopped|reduced|almost stopped)|movements?[^.;]{0,28}?(?:weakened|almost stopped)|胎动[^。；]{0,18}?(?:减弱|消失|几乎消失|减少))/.test(seg);
  var abruptShock=(paleAny9&&(faintSign||pulseFast||fastWeakPulse))||(pulseFast&&fastWeakPulse);
  var abruptionCount=(pregnantCtx?1:0)+(severeBellyPain9?1:0)+(hardWood?1:0)+(darkVaginal?1:0)+(fetalMoveWeak?1:0)+(abruptShock?1:0);
  var abruption=abruptionCount>=3;
  /* (2) Ha duong huyet: tiem insulin bo bua + mo hoi lanh + run tay
     + noi liu lu lan + guc + khong nuot duoc nuoc duong + gan khong dap ung, >=3. */
  var insulinMeal=/(?:tiem|injected|inject\w*)[^.;]{0,28}?insulin[^.;]{0,44}?(?:bo bua|skipped|missed (?:lunch|meal|breakfast)|khong an)|insulin[^.;]{0,44}?(?:bo bua|skipped (?:lunch|meal|breakfast)|missed (?:lunch|meal))|(?:bo bua|skipped (?:lunch|meal))[^.;]{0,32}?insulin|打了?胰岛素[^。；]{0,20}?(?:没吃|未吃)|胰岛素[^。；]{0,16}?没吃/.test(seg);
  var trembleSign=/(?:run tay|tay run|hands? trembl\w*|trembling hands?|手发抖|手抖)/.test(seg);
  var slurredConfused=slurred8||confused9;
  var slumpedSign=/(?:\bguc\b|guc xuong|slumped|slumping|瘫倒|瘫软倒|倒在椅)/.test(seg);
  var cannotSwallowSugar=swallowFail||/(?:khong nuot duoc[^.;]{0,28}?(?:nuoc duong|duong)|unable to swallow[^.;]{0,28}?sugar|cannot swallow[^.;]{0,28}?sugar|咽不下糖水|咽不下[^。；]{0,10}?糖)/.test(seg);
  var almostUnresp=unresp8||/(?:gan nhu khong dap ung|almost unresponsive|几乎没反应|几乎没有反应)/.test(seg);
  var hypoCount=(insulinMeal?1:0)+(coldSweat?1:0)+(trembleSign?1:0)+(slurredConfused?1:0)+(slumpedSign?1:0)+(cannotSwallowSugar?1:0)+(almostUnresp?1:0);
  var hypoglycaemia=hypoCount>=3;
  /* (3) Methanol: ruou tu nau + nhin man tuyet + mat dau + non lien tuc
     + tho nhanh sau + dau bung du + lu lan loang choang, >=3. */
  var homeLiquor=/(?:ruou tu nau|ruou nau|home-distilled (?:liquor|spirits)|home-?made liquor|自酿酒|自制酒|土酒)/.test(seg);
  var snowVision=/(?:man tuyet|snow screen|white snow[^.;]{0,28}?(?:screen|vision)|vision[^.;]{0,28}?snow|白雪幕|雪幕)/.test(seg);
  var eyePain9=/(?:mat dau(?: nhuc)?|dau mat|eyes? ache|eye pain|眼睛胀痛|眼睛[^。；]{0,10}?(?:胀痛|疼|痛))/.test(seg);
  var vomitRepeat9=vomitRepeat||/(?:non lien tuc|keeps vomiting|vomiting repeatedly|反复呕吐|呕吐不停)/.test(seg);
  var fastDeepBreath=deepRapid||/(?:tho nhanh[^.;]{0,24}?sau|tho sau[^.;]{0,24}?nhanh|breath\w*[^.;]{0,28}?fast and deep\w*|fast deep breathing|breathing fast and deeply|呼吸[^。；]{0,14}?(?:又快又深|快深|深快))/.test(seg);
  var stagger9=stagger||/(?:loang choang|摇摇晃晃|摇晃|站不稳)/.test(seg);
  var confusedStagger=confused9&&stagger9;
  var methanolCount=(homeLiquor?1:0)+(snowVision?1:0)+(eyePain9?1:0)+(vomitRepeat9?1:0)+(fastDeepBreath?1:0)+(severeBellyPain9?1:0)+(confusedStagger?1:0);
  var methanol=methanolCount>=3;
  /* (4) Chum duoi ngua: dau that lung lan hai chan + te mong day chau yen ngua
     + bi tieu hoan toan + chan yeu vin tuong + mat kiem soat phan, >=3. */
  var backRadiateLegs=/(?:dau that lung|dau lung)[^.;]{0,40}?(?:lan|chay)[^.;]{0,32}?(?:hai chan|ca hai chan|chan)|(?:low )?back pain[^.;]{0,40}?radiat\w*[^.;]{0,32}?(?:both legs|legs)|腰痛[^。；]{0,24}?(?:放射[^。；]{0,12}?双腿|双腿)/.test(seg);
  var saddleNumb=!negSaddle&&/(?:te[^.;]{0,36}?(?:mong|day chau|yen ngua)|(?:mong|day chau)[^.;]{0,36}?te\b|yen ngua[^.;]{0,28}?(?:te|mat cam giac)|saddle[^.;]{0,32}?(?:numb\w*|lost feeling)|numbness[^.;]{0,40}?(?:buttocks|perineum|saddle)|(?:臀部|会阴|臀会阴)[^。；]{0,28}?(?:麻木|马鞍)|马鞍[^。；]{0,20}?麻木)/.test(seg);
  var retention9=/(?:bi tieu|khong tieu duoc|inability to urinate|cannot urinate|unable to urinate|complete[^.;]{0,24}?urinate|尿不出来|尿不出|完全尿不)/.test(seg);
  var legsWeakWall=/(?:chan yeu|hai chan[^.;]{0,32}?yeu|vin tuong|legs?[^.;]{0,36}?(?:weak|growing weak)|hold the wall|双腿[^。；]{0,24}?(?:没力|无力)|扶墙)/.test(seg);
  var bowelLoss=/(?:mat kiem soat phan|phan[^.;]{0,32}?khong kiem soat|khong kiem soat duoc phan|loss of bowel control|bowel control[^.;]{0,24}?loss|大便控制不住|大便失禁|大便[^。；]{0,14}?控制不住)/.test(seg);
  var caudaCount=(backRadiateLegs?1:0)+(saddleNumb?1:0)+(retention9?1:0)+(legsWeakWall?1:0)+(bowelLoss?1:0);
  var caudaEquina=caudaCount>=3;
  /* (5) Tac ruot: dau quan tung con + bung truong nhu trong
     + non dich nau hoi phan + khong di ngoai khong xi hoi
     + kho mieng met mach nhanh, >=3 moi be mat. */
  var crampWaves=/(?:dau[^.;]{0,36}?(?:quan tung con|tung con quan|quan that)|quan tung con|cramping waves|cramping[^.;]{0,32}?(?:abdominal pain|pain)|一阵阵绞痛|绞痛一阵阵|一阵阵[^。；]{0,10}?绞痛)/.test(seg);
  var distendedDrum=/(?:bung truong[^.;]{0,36}?(?:nhu trong|trong)|truong cang nhu trong|abdomen[^.;]{0,36}?distended|distended[^.;]{0,32}?(?:drum|tight)|肚子胀如鼓|肚子[^。；]{0,20}?胀得像鼓|肚子胀)/.test(seg);
  var faeculentVomit=/(?:non[^.;]{0,44}?(?:dich nau|nau[^.;]{0,24}?hoi|hoi nhu phan|hoi phan)|vomit\w*[^.;]{0,44}?(?:brown[^.;]{0,32}?(?:faeces|feces|smells)|faeculent|feculent)|faeculent vomit\w*|呕[^。；]{0,36}?(?:棕色[^。；]{0,20}?臭|臭得像大便|臭如大便))/.test(seg);
  var noStoolWind=((/(?:khong di ngoai|no stool|passed no stool|没有大便|没大便)/.test(seg))&&(/(?:khong xi hoi|no wind|no flatus|放不出屁|没有放屁)/.test(seg)))||/(?:no flatus|khong xi hoi duoc|放不出屁)/.test(seg);
  var dryMouth9=/(?:kho mieng|dry-?mouthed|dry mouth|口干)/.test(seg);
  var exhausted9=/(?:met la|met moi|exhausted|疲惫不堪|疲惫)/.test(seg);
  var dryExhaustPulse=((dryMouth9?1:0)+(exhausted9?1:0)+(pulseFast?1:0))>=2;
  var bowelCount=(crampWaves?1:0)+(distendedDrum?1:0)+(faeculentVomit?1:0)+(noStoolWind?1:0)+(dryExhaustPulse?1:0);
  var bowelObstruction=bowelCount>=3;
  /* (6) Dien giat: dien giat + vang/bi hat + bat tinh + chay den
     + co giat ngan + tho yeu khong deu + mach loan, >=3. */
  var shockCtx=/(?:dien giat|electric shock|电击|触电)/.test(seg);
  var thrownSign=/(?:vang ra|bi hat|hat ra xa|\bthrown\b|弹开|被弹)/.test(seg);
  var unconscious9=/(?:bat tinh|unconscious|昏迷)/.test(seg);
  var burnMark=/(?:chay den|burn mark|black burn|烧黑)/.test(seg);
  var briefJerk=convulse||/(?:co giat ngan|brief jerking|jerked briefly|短暂抽动)/.test(seg);
  var weakIrregBreath=/(?:tho yeu[^.;]{0,28}?khong deu|weak[^.;]{0,28}?irregular breathing|breathing[^.;]{0,36}?(?:weak[^.;]{0,20}?irregular|irregular)|呼吸微弱不规律|呼吸[^。；]{0,16}?(?:微弱[^。；]{0,10}?不规律|不规律))/.test(seg);
  var irregPulse=/(?:mach[^.;]{0,36}?(?:loan|mat nhip|luc nhanh luc)|irregular pulse|pulse[^.;]{0,44}?(?:losing its rhythm|irregular|sometimes fast)|脉搏时快时乱|脉搏[^。；]{0,18}?(?:时快时乱|不规律|乱))/.test(seg);
  var electricCount=(shockCtx?1:0)+(thrownSign?1:0)+(unconscious9?1:0)+(burnMark?1:0)+(briefJerk?1:0)+(weakIrregBreath?1:0)+(irregPulse?1:0);
  var electricShock=electricCount>=3;
  var backPainAny=/(?:dau that lung|dau lung|back pain|腰痛)/.test(seg);
  var bellyDistendAny=/(?:bung[^.;]{0,16}?truong|truong bung|distended|肚子胀|腹胀)/.test(seg);
  /* Vong10: 6 hoi chung cap, dem thanh phan ontology >=3 moi tieng -> emerg;
     1-2 thanh phan -> component (suppress dong bo moi be mat).
     Phu dinh tung dau loai dau do khoi dem va tu no la component ->
     suppress, khong warn-only lop duoi. Syndrome -> positive xet truoc
     medAct nen emerg kem xin gio tot di vien/lich mo van thang med. */
  var negPale10=/(?:khong|chang|chua)[^.;]{0,16}?(?:tai met|tai nhot|mat tai)|\bnot pale\b|\bno pallor\b|不苍白|没有苍白|脸色不/.test(seg);
  var negColdSweat10=/(?:khong|chang|chua)[^.;]{0,20}?(?:mo hoi lanh|va mo hoi)|\bno cold sweats?\b|not sweating cold|没冷汗|没有冷汗|不出冷汗/.test(seg);
  var negNearFaint10=/(?:khong|chang|chua)[^.;]{0,16}?suyt ngat|not nearly faint\w*|no near[- ]?faint|没差点晕|没有差点晕/.test(seg);
  var negFever10=/(?:khong|chang|chua)[^.;]{0,12}?\bsot\b|\bno fever\b|not feverish|不发烧|没发烧|没有发烧|不发热|无发烧|无发热/.test(seg);
  var negSweat10=/(?:khong|chang|chua)[^.;]{0,20}?(?:ra mo hoi|va mo hoi|mo hoi)|\bno sweating\b|not sweating|不出汗|没出汗|没有出汗/.test(seg);
  var negVomit10=/(?:khong|chang|chua)\s+(?:he\s+)?(?:buon\s+)?non\b|\bno vomiting\b|not vomit\w*|没吐|不吐|没有呕吐|不呕吐/.test(seg);
  var negOneSide10=/(?:khong|chang|chua)[^.;]{0,24}?(?:dau[^.;]{0,24}?bung duoi|bung duoi[^.;]{0,16}?dau)|\bno (?:lower abdominal|one-sided)[^.;]{0,24}?pain\b|下腹不痛|不下腹痛/.test(seg);
  var negCast10=/(?:chua|khong)[^.;]{0,16}?bo bot|\bno cast\b|not in a cast|没打石膏|没有石膏|未打石膏/.test(seg);
  var negGoitre10=/(?:khong|chang|chua)[^.;]{0,16}?buou co|\bno goitre\b|\bno goiter\b|没有甲状腺肿|无甲状腺肿/.test(seg);
  var negRusty10=/(?:khong|chang|chua)[^.;]{0,20}?(?:dinh gi|giam dinh)|\bno rusty nail\b|not a rusty nail|没踩[^。；]{0,8}?钉|没有生锈/.test(seg);
  var negLockjaw10=/(?:ham khong cung|(?<!khong )ha mieng duoc|(?<!khong )ha duoc mieng)|\bjaw is not stiff\b|can open (?:his |her |the )?mouth|牙关不紧|张得开嘴|能张开嘴/.test(seg);
  var negNeckVein10=/(?:tinh mach co khong noi|khong noi tinh mach)|\bneck veins are not\b|颈静脉不怒张|颈静脉不/.test(seg);
  var negPurpleLip10=/(?:moi khong tim|khong tim moi)|\blips are not (?:blue|purple)\b|嘴唇不发紫|嘴唇不紫/.test(seg);
  var negChestTrauma10=/(?:khong|chang|chua)[^.;]{0,24}?(?:dap nguc|chan thuong nguc|va nguc)|\bno chest trauma\b|not (?:hit|hurt) (?:his |her )?chest|没撞到胸|胸部没受伤/.test(seg);
  var negBreathFast10=/(?:khong|chang|chua)[^.;]{0,16}?tho (?:nhanh|gap)|\bbreathing is not fast\b|not breathing fast|呼吸不急|呼吸不快/.test(seg);
  var negated10=negPale10||negColdSweat10||negNearFaint10||negFever10||negSweat10||negVomit10||negOneSide10||negCast10||negGoitre10||negRusty10||negLockjaw10||negNeckVein10||negPurpleLip10||negChestTrauma10||negBreathFast10;
  /* (1) Vo AAA: dau bung lung du doi + khoi bung dap theo nhip tim
     + tai met + mo hoi lanh + suyt ngat, >=3. */
  var severeAbdoBackPain=/(?:dau bung[^.;]{0,36}?(?:dau lung|lung)[^.;]{0,28}?(?:du doi|du\b|kinh khung)|dau lung[^.;]{0,36}?dau bung[^.;]{0,28}?(?:du doi|du\b)|severe[^.;]{0,36}?(?:abdominal and back pain|abdominal pain[^.;]{0,24}?back|pain in (?:his |her |the )?abdomen and back)|(?:abdominal and back pain|abdominal pain and back pain)[^.;]{0,24}?severe|腹部和背部剧痛|腹部背部剧痛|腹背剧痛|腹部[^。；]{0,16}?背部[^。；]{0,12}?剧痛)/.test(seg);
  var pulsatileLump=/(?:khoi[^.;]{0,40}?(?:dap[^.;]{0,28}?(?:nhip tim|thinh thich)|theo nhip tim|nhip tim)|(?:lump|mass)[^.;]{0,44}?(?:pulsing|pulsatile|heartbeat)|pulsatile[^.;]{0,32}?(?:lump|mass|abdomen)|(?:肿块|包块)[^。；]{0,24}?(?:搏动|随心跳)|随心跳搏动|搏动的肿块)/.test(seg);
  var pale10=!negPale10&&paleAny9;
  var coldSweat10=!negColdSweat10&&coldSweat;
  var nearFaint10=!negNearFaint10&&nearFaint;
  var aaaCount=(severeAbdoBackPain?1:0)+(pulsatileLump?1:0)+(pale10?1:0)+(coldSweat10?1:0)+(nearFaint10?1:0);
  var aaaRupture=aaaCount>=3;
  /* (2) Tran khi ap luc: chan thuong nguc + tho cang gap
     + mot ben nguc khong nhuc nhich + tinh mach co noi + moi tim
     + mach nhanh yeu, >=3. */
  var chestTrauma=!negChestTrauma10&&/(?:(?:nga|dap|va dap|chan thuong|ton thuong)[^.;]{0,36}?(?:nguc|long nguc)|(?:nguc|long nguc)[^.;]{0,28}?(?:chan thuong|dap|va dap)|chest trauma|trauma to (?:the )?chest|fell[^.;]{0,36}?(?:onto his chest|onto her chest|on (?:his|her) chest|chest)|hit[^.;]{0,28}?chest|撞到胸部|撞伤胸部|胸部[^。；]{0,16}?(?:撞|受伤)|摔倒[^。；]{0,16}?胸)/.test(seg);
  var breathFaster=!negBreathFast10&&(breathFast||/(?:tho[^.;]{0,28}?(?:ngay cang gap|cang gap|gap hon|nhanh hon|don dap hon)|breathing (?:faster|more rapidly|rapidly and faster)|breath\w*[^.;]{0,24}?(?:faster|more rapid)|呼吸[^。；]{0,14}?(?:越来越急|越急|急促|越来越快)|喘[^。；]{0,10}?越来越急)/.test(seg));
  var oneSideChestStill=/(?:mot ben nguc[^.;]{0,40}?(?:khong nhuc nhich|khong dong|gan nhu khong|it dong|khong len xuong)|one side of (?:his |her |the )?chest[^.;]{0,36}?(?:barely moves|hardly moves|almost (?:does not|doesn't) move|not moving)|chest[^.;]{0,28}?one side[^.;]{0,28}?(?:barely|hardly) moves|一侧胸部[^。；]{0,20}?(?:几乎不动|不动|几乎不|起伏很小)|一侧胸[^。；]{0,16}?不动)/.test(seg);
  var neckVeinsDistended=!negNeckVein10&&/(?:tinh mach co[^.;]{0,32}?(?:noi|phong|cang)|neck veins[^.;]{0,32}?(?:bulging|distended|swollen|prominent)|distended neck veins|颈静脉[^。；]{0,16}?(?:怒张|突出|扩张))/.test(seg);
  var purpleLips10=!negPurpleLip10&&/(?:moi[^.;]{0,20}?(?:tim|tai tim)|lips?[^.;]{0,28}?(?:blue|purple|dusky)|(?:blue|purple) lips|嘴唇[^。；]{0,14}?(?:发紫|紫色|发青))/.test(seg);
  var tensionCount=(chestTrauma?1:0)+(breathFaster?1:0)+(oneSideChestStill?1:0)+(neckVeinsDistended?1:0)+(purpleLips10?1:0)+(fastWeakPulse?1:0);
  var tensionPneumo=tensionCount>=3;
  /* (3) Xoan buong trung: dau quan du doi mot ben bung duoi + tung con
     + non + khong dung thang + an dau hon, >=3. */
  var oneSideLower10=!negOneSide10&&oneSideLowerPain;
  var painWaves=crampWaves||/(?:dau tung con|tung con dau|dau quan[^.;]{0,36}?tung con|comes in waves|in waves|wave after wave|一阵一阵|一阵阵|一波一波)/.test(seg);
  var vomit10=!negVomit10&&vomitSign;
  var standStraightFail=bentOver||/(?:khong dung thang|dung khong thang|khong the dung thang|cannot stand straight|can'?t stand straight|cannot stand up straight|unable to stand straight|直不起腰|站不直|直不起身)/.test(seg);
  var pressPainMore=/(?:an[^.;]{0,36}?(?:cang dau|dau hon|dau them)|(?:pressing|press|pressed|touching)[^.;]{0,40}?(?:hurts more|more pain|pain worse|hurts worse)|按压[^。；]{0,24}?(?:更痛|更疼)|按[^。；]{0,16}?(?:更痛|更疼))/.test(seg);
  var lowerBellyAcheAny=/(?:dau bung duoi|bung duoi[^.;]{0,24}?(?:dau|nhuc)|lower abdominal (?:pain|ache)|lower abdomen[^.;]{0,24}?(?:ache|pain)|下腹[^。；]{0,12}?(?:痛|疼))/.test(seg);
  var ovarianCount=(oneSideLower10?1:0)+(painWaves?1:0)+(vomit10?1:0)+(standStraightFail?1:0)+(pressPainMore?1:0);
  var ovarianTorsion=ovarianCount>=3;
  /* (4) Chen ep khoang: bo bot + dau tang du giam dau
     + bap cang cung nhu go + duoi ngon dau buot + te nhot, >=3. */
  var castCtx=!negCast10&&/(?:bo bot|bot cang chan|bot chan|\bcast\b|石膏)/.test(seg);
  var painWorseningAnalgesic=((/(?:dau[^.;]{0,36}?(?:tang dan|tang len|cang tang|nang hon)|pain[^.;]{0,36}?(?:worsening|increasing|getting worse|keeps worsening)|疼痛[^。；]{0,20}?(?:加重|越来越痛|不断加重))/.test(seg))&&(/(?:giam dau|painkillers?|pain relief|止痛)/.test(seg)))||/(?:dau[^.;]{0,44}?(?:du[^.;]{0,28}?giam dau|giam dau[^.;]{0,28}?khong do|khong do[^.;]{0,20}?giam dau)|pain[^.;]{0,44}?despite painkillers|疼痛加重[^。；]{0,16}?止痛无效|止痛[^。；]{0,20}?疼痛[^。；]{0,12}?加重)/.test(seg);
  var tenseHardCalf=/(?:(?:bap chan|cang chan|calf|小腿)[^.;。；]{0,40}?(?:cang cung|cung nhu go|cang nhu go|tense|hard as wood|tight and hard|紧绷|紧硬|像木头|如木|硬如木)|cang cung nhu go|tense and hard as wood|小腿紧[^。；]{0,16}?木)/.test(seg);
  var stretchToePain=/(?:(?:duoi|keo)[^.;]{0,36}?(?:ngon chan|ngon)[^.;]{0,36}?(?:dau buot|dau du|dau\b)|stretch\w*[^.;]{0,36}?toes?[^.;]{0,36}?(?:sharp pain|pain|hurts)|伸[^。；]{0,20}?脚趾[^。；]{0,20}?(?:剧痛|疼|痛)|拉伸脚趾[^。；]{0,16}?痛)/.test(seg);
  var numbPaleLimb=/(?:(?:te|numb\w*|麻木|发麻)[^.;。；]{0,36}?(?:nhot|tai|pale|苍白|发白)|(?:nhot|pale|苍白|发白)[^.;。；]{0,36}?(?:te\b|numb\w*|麻木|发麻))/.test(seg);
  var compartmentCount=(castCtx?1:0)+(painWorseningAnalgesic?1:0)+(tenseHardCalf?1:0)+(stretchToePain?1:0)+(numbPaleLimb?1:0);
  var compartmentSyndrome=compartmentCount>=3;
  /* (5) Bao giap: buou co + sot 39-40 + tim nhanh loan + run tay
     + mo hoi + tieu chay + mat loi + kich dong, >=3. */
  var goitreCtx=!negGoitre10&&/(?:buou co|goitre|goiter|甲状腺肿|甲状腺[^。；]{0,12}?肿)/.test(seg);
  var feverHigh10=!negFever10&&(highFever||/(?:sot|fever|发烧|烧)[^.;。；]{0,12}?(?:39|40)(?:[.,]5)?|39[.,]5\s*(?:do|degrees|度)/.test(seg));
  var fastIrregHeart=/(?:tim[^.;]{0,36}?(?:nhanh[^.;]{0,28}?(?:loan|mat nhip|khong deu)|loan[^.;]{0,28}?nhanh)|(?:fast|rapid)[^.;]{0,28}?irregular[^.;]{0,28}?(?:heartbeat|heart|pulse)|irregular[^.;]{0,28}?(?:fast|rapid)[^.;]{0,28}?(?:heartbeat|heart)|heartbeat[^.;]{0,36}?(?:fast[^.;]{0,24}?irregular|irregular)|心跳[^。；]{0,20}?(?:快[^。；]{0,12}?(?:不齐|乱)|不齐))/.test(seg);
  var sweat10=!negSweat10&&/(?:va mo hoi|mo hoi dam|ra mo hoi nhieu|sweating|出汗|冒汗)/.test(seg);
  var bulgingEyes=/(?:mat loi|mat[^.;]{0,20}?loi ra|bulging eyes|eyes bulging|eyes?[^.;]{0,24}?bulg\w*|眼睛突出|眼球突出|眼睛[^。；]{0,12}?突出)/.test(seg);
  var agitated10=/(?:kich dong|agitated|agitation|烦躁不安|烦躁)/.test(seg);
  var thyroidCount=(goitreCtx?1:0)+(feverHigh10?1:0)+(fastIrregHeart?1:0)+(trembleSign?1:0)+(sweat10?1:0)+(diarrhoea?1:0)+(bulgingEyes?1:0)+(agitated10?1:0);
  var thyroidStorm=thyroidCount>=3;
  /* (6) Uon van: dinh gi + ham cung khong ha + co lung uon cung
     + tieng dong co giat toan than, >=3 moi be mat. */
  var rustyNail=!negRusty10&&/(?:dinh gi|giam[^.;]{0,28}?dinh|dinh[^.;]{0,28}?gi\b|rusty nail|nail[^.;]{0,28}?rusty|生锈[^。；]{0,16}?钉子|钉子[^。；]{0,16}?生锈)/.test(seg);
  var lockjaw10=!negLockjaw10&&/(?:ham[^.;]{0,36}?(?:cung|khong ha)|khong ha mieng|ha mieng khong duoc|jaw[^.;]{0,40}?(?:stiff|cannot open|can'?t open)|cannot open (?:his |her |the )?mouth|牙关紧闭|牙关[^。；]{0,16}?(?:紧闭|张不开)|张不开嘴)/.test(seg);
  var neckBackArch=((/(?:\bco\b|neck|脖子|颈)/.test(seg))&&(/(?:lung|back|背)/.test(seg))&&(/(?:co cung|cung|uon|arch\w*|stiff\w*|僵硬|后仰|弓起)/.test(seg)));
  var noiseSpasms=((/(?:tieng dong|tieng on|loud noises?|noise|大声响|声响|响声)/.test(seg))&&(/(?:giat co|co giat|giat\b|spasms?|抽搐|抽动)/.test(seg)));
  var tetanusCount=(rustyNail?1:0)+(lockjaw10?1:0)+(neckBackArch?1:0)+(noiseSpasms?1:0);
  var tetanusSyndrome=tetanusCount>=3;
  /* Vong11: 5 hoi chung cap, dem thanh phan ontology >=3 moi tieng -> emerg;
     1-2 thanh phan -> component (suppress dong bo moi be mat).
     Phu dinh tung dau loai dau do khoi dem va tu no la component ->
     suppress, khong warn-only lop duoi. Syndrome -> positive xet truoc
     medAct nen emerg kem xin gio tot di vien/lich mo van thang med. */
  var negLabour11=/(?:chua|khong|chang)[^.;]{0,16}?chuyen da|\bnot in labou?r\b|no labou?r yet|没临产|未临产|还没临产/.test(seg);
  var negWaters11=/(?:chua|khong)[^.;]{0,16}?(?:\bvo oi\b|\boi vo\b)|waters? (?:have )?not broken|water has not broken|没破水|未破水|羊水没破/.test(seg);
  var negCord11=/(?:day ron khong|khong sa day ron|khong thay day ron)|no cord prolapse|cord is not (?:out|hanging|prolapsed)|脐带没脱垂|脐带未脱垂|没有脐带脱垂/.test(seg);
  var negFetal11=/(?:thai may (?:binh thuong|tot|khoe)|baby movements? (?:are )?normal|movements? normal|胎动正常|胎动很好)/.test(seg);
  var negWake11=/(?:tinh day binh thuong|goi la tinh|wakes? normally|wakes? up easily|能叫醒|叫得醒|醒得过来)/.test(seg);
  var negPinpoint11=/(?:dong tu (?:binh thuong|khong nho)|pupils? (?:are )?normal|瞳孔正常|瞳孔不小)/.test(seg);
  var negOpioid11=/(?:khong (?:dung|uong|tiem) opioid|no opioids?|not (?:taken|used) opioids?|没用阿片|没有用阿片|未用阿片)/.test(seg);
  var negRedEye11=/(?:mat khong do|khong do mat)|eye is not red|no red eye|eyes? not red|眼睛不红|眼不红|没有眼红/.test(seg);
  var negHalo11=/(?:khong (?:thay )?quang sang|khong quang sang)|no halos|not seeing halos|没有光晕|无光晕|不见光晕/.test(seg);
  var negPupil11=/(?:dong tu co (?:lai )?binh thuong|dong tu co lai duoc)|pupil (?:shrinks|constricts) normally|瞳孔能缩小|瞳孔照光能缩小/.test(seg);
  var negSteroid11=/(?:khong ngung (?:thuoc )?corticoid|van dung corticoid)|not stopped (?:corticosteroids?|steroids?)|still taking (?:corticosteroids?|steroids?)|没停皮质类固醇|没有停皮质类固醇|还在用皮质类固醇/.test(seg);
  var negBelly11=/(?:khong|chang|chua)[^.;]{0,16}?dau bung|\bno abdominal pain\b|not abdominal pain|腹不痛|肚子不痛|没有腹痛/.test(seg);
  var negConfused11=/(?:khong lu lan|khong lan lon)|not confused|no confusion|不糊涂|没有糊涂|神志清楚/.test(seg);
  var negTrapped11=/(?:khong bi de ket|khong de ket)|not trapped|leg was not trapped|没被压住|腿没被压|没有被混凝土压/.test(seg);
  var negHeartFast11=/(?:tim khong (?:dap )?nhanh|tim dap binh thuong)|heart is not racing|heart not racing|心跳不快|心跳正常/.test(seg);
  var negExhaust11=/(?:khong met la|khong la nguoi)|not exhausted|no exhaustion|不疲乏|没有疲乏|不累/.test(seg);
  var negated11=negLabour11||negWaters11||negCord11||negFetal11||negWake11||negPinpoint11||negOpioid11||negRedEye11||negHalo11||negPupil11||negSteroid11||negBelly11||negConfused11||negTrapped11||negHeartFast11||negExhaust11;
  /* (1) Sa day ron: chuyen da + vo oi + day ron sa ra ngoai
     + thai may yeu dan + con dau manh, >=3, emerg thang med. */
  var labour11=!negLabour11&&/(?:chuyen da|dau de\b|in labou?r|labou?r has (?:started|begun)|临产|分娩中|产程中)/.test(seg);
  var watersBroken11=!negWaters11&&/(?:\bvo oi\b|\boi vo\b|waters? (?:have )?broken|water broke|waters broke|membrane ruptured|破水|羊水破了|羊水破)/.test(seg);
  var cordProlapse11=!negCord11&&/(?:day ron[^.;]{0,28}?(?:sa ra|sa xuong|sa\b|lo ra|thong ra|ra ngoai)|sa day ron|umbilical cord[^.;]{0,36}?(?:hanging out|hanging|prolaps\w*|coming out|visible|out)|cord prolapse|prolapsed cord|脐带脱垂|脐带[^。；]{0,16}?(?:脱出|垂出|掉出|脱垂))/.test(seg);
  var fetalWeak11=!negFetal11&&(fetalMoveWeak||/(?:thai may[^.;]{0,32}?(?:yeu dan|yeu\b|it dan|giam dan|gan nhu khong)|(?:baby|fetal|foetal)[^.;]{0,28}?movements?[^.;]{0,32}?(?:weaker|getting weaker|reduced|less)|movements? (?:are )?(?:weaker|getting weaker)|胎动[^。；]{0,18}?(?:越来越弱|变弱|减弱|减少|消失))/.test(seg));
  var strongContractions11=/(?:con dau[^.;]{0,28}?manh|dau bung tung con manh|tung con manh|con co(?: that)?[^.;]{0,24}?manh|strong contractions|contractions?[^.;]{0,28}?(?:strong|intense|powerful)|宫缩[^。；]{0,16}?(?:阵痛强|很强|强)|阵痛[^。；]{0,12}?强|宫缩阵痛强)/.test(seg);
  var cordCount=(labour11?1:0)+(watersBroken11?1:0)+(cordProlapse11?1:0)+(fetalWeak11?1:0)+(strongContractions11?1:0);
  var cordProlapseSyndrome=cordCount>=3;
  /* (2) Opioid: bat dong khong tinh + tho cham nong + moi tim
     + dong tu dau kim + opioid, >=3. */
  var motionlessNoWake11=!negWake11&&/(?:nam bat dong|bat dong[^.;]{0,36}?(?:khong tinh|goi)|goi lay khong tinh|lay khong tinh|motionless[^.;]{0,40}?(?:does not wake|doesn't wake|not wake|unresponsive)|does not wake|doesn't wake|will not wake|won'?t wake|躺着不动不醒|不动[^。；]{0,16}?不醒|叫不醒|怎么叫都不醒)/.test(seg);
  var slowShallow11=/(?:tho[^.;]{0,28}?(?:cham[^.;]{0,20}?nong|nong[^.;]{0,20}?cham|cham va nong)|slow[^.;]{0,24}?shallow breathing|breathing[^.;]{0,32}?(?:slow[^.;]{0,20}?shallow|shallow[^.;]{0,20}?slow)|呼吸[^。；]{0,16}?(?:慢浅|又慢又浅|慢而浅))/.test(seg);
  var blueLips11=purpleLips10;
  var pinpoint11=!negPinpoint11&&/(?:dong tu[^.;]{0,36}?(?:dau kim|co nho nhu|nho nhu dau)|pinpoint pupils|pupils?[^.;]{0,28}?(?:pinpoint|tiny)|瞳孔针尖|瞳孔[^。；]{0,16}?(?:针尖|缩小如针))/.test(seg);
  var opioidCtx11=!negOpioid11&&/(?:\bopioid\w*\b|阿片类|阿片|morphine|heroin|fentanyl|methadone|oxycodone|codeine)/.test(seg);
  var opioidCount=(motionlessNoWake11?1:0)+(slowShallow11?1:0)+(blueLips11?1:0)+(pinpoint11?1:0)+(opioidCtx11?1:0);
  var opioidOverdose=opioidCount>=3;
  /* (3) Glaucoma goc dong: dau du doi mot mat + mat do
     + mo quang sang + buon non + dong tu gian khong co, >=3. */
  var severeEye11=/(?:dau(?: nhuc)? du doi[^.;]{0,36}?(?:mot (?:ben )?mat|mat\b)|(?:mot (?:ben )?mat|mat\b)[^.;]{0,36}?dau(?: nhuc)? du doi|severe pain in one eye|severe[^.;]{0,32}?(?:one eye|eye pain)|pain in one eye[^.;]{0,24}?severe|一只眼剧痛|一侧眼睛剧痛|眼睛剧痛|一只眼睛[^。；]{0,16}?剧痛)/.test(seg);
  var redEye11=!negRedEye11&&/(?:mat do\b|mat[^.;]{0,20}?do\b|red eye|eye is red|eyes? red|眼睛发红|眼红|眼睛[^。；]{0,10}?发红)/.test(seg);
  var halo11=!negHalo11&&/(?:quang sang|halos? around (?:lights|the light|lamps)|blurred[^.;]{0,32}?halos|halos[^.;]{0,24}?blurred|模糊光晕|光晕|看东西模糊[^。；]{0,20}?光晕)/.test(seg);
  var nausea11=!negVomit10&&/(?:buon non|nauseous|nausea|恶心|想吐)/.test(seg);
  var pupilDilated11=!negPupil11&&/(?:dong tu[^.;]{0,40}?(?:gian[^.;]{0,32}?khong co|khong co lai)|mid-dilated pupil[^.;]{0,40}?(?:does not shrink|doesn't shrink|not shrink|does not constrict)|pupil[^.;]{0,40}?(?:mid-dilated|dilated)[^.;]{0,32}?(?:does not shrink|does not constrict|not shrink)|瞳孔散大照光不缩小|瞳孔[^。；]{0,20}?(?:散大[^。；]{0,16}?不缩小|不缩小))/.test(seg);
  var glaucomaCount=(severeEye11?1:0)+(redEye11?1:0)+(halo11?1:0)+(nausea11?1:0)+(pupilDilated11?1:0);
  var angleClosureGlaucoma=glaucomaCount>=3;
  /* (4) Suy thuong than: corticoid ngung + non nhieu + dau bung
     + sot + suyt ngat khi dung + la lu lan, >=3. */
  var steroidStopped11=!negSteroid11&&/(?:corticoid[^.;]{0,40}?(?:ngung|bo\b|dung\b)|(?:ngung|bo|dung)[^.;]{0,32}?corticoid|corticosteroids?[^.;]{0,32}?(?:stopped|stopping)|steroids?[^.;]{0,32}?stopped|stopped[^.;]{0,32}?(?:corticosteroids?|steroids?)|皮质类固醇停药|皮质类固醇[^。；]{0,16}?(?:停药|停了|停用)|停了皮质类固醇|类固醇停药)/.test(seg);
  var vomitMany11=!negVomit10&&(vomitRepeat9||/(?:non nhieu|non lien tuc|vomiting repeatedly|vomits repeatedly|repeated vomiting|vomiting a lot|反复呕吐|多次呕吐|呕吐很多|不停呕吐)/.test(seg));
  var bellyPain11=!negBelly11&&bellyPain;
  var fever11=!negFever10&&fever;
  var faintStanding11=!negNearFaint10&&(nearFaint||/(?:suyt ngat[^.;]{0,32}?(?:dung|dung day)|nearly faints?[^.;]{0,32}?standing|faints?[^.;]{0,32}?standing up|站起差点晕倒|站起来差点晕倒|站起[^。；]{0,16}?差点晕)/.test(seg));
  var weakConfused11=!negConfused11&&(((limp||exhausted9)&&confusedAny)||/(?:nguoi la[^.;]{0,32}?lu lan|la (?:va )?lu lan|weak[^.;]{0,32}?confused|confused[^.;]{0,32}?weak|无力糊涂|浑身无力[^。；]{0,20}?糊涂|无力[^。；]{0,16}?糊涂)/.test(seg));
  var adrenalCount=(steroidStopped11?1:0)+(vomitMany11?1:0)+(bellyPain11?1:0)+(fever11?1:0)+(faintStanding11?1:0)+(weakConfused11?1:0);
  var adrenalCrisis=adrenalCount>=3;
  /* (5) Tieu co van: de ket chan be tong + sung dau
     + tieu it sam tra + met la + tim nhanh, >=3, emerg thang med. */
  var trappedLeg11=!negTrapped11&&/(?:de ket[^.;]{0,40}?chan|chan[^.;]{0,40}?de ket|(?:tam )?be tong[^.;]{0,36}?(?:de|ket)[^.;]{0,28}?chan|trapped leg|leg[^.;]{0,36}?trapped|concrete[^.;]{0,40}?(?:leg|trapped)|腿被混凝土压住|混凝土压住[^。；]{0,12}?腿|腿被压住|腿[^。；]{0,16}?压住)/.test(seg);
  var swollenPainful11=!negSwell&&!negLegPain&&/(?:chan[^.;]{0,40}?(?:sung[^.;]{0,32}?dau|sung to)|sung[^.;]{0,36}?(?:dau nhuc|dau\b)|swollen[^.;]{0,36}?painful|painful[^.;]{0,32}?swollen|swelling[^.;]{0,32}?painful|肿胀疼痛|肿[^。；]{0,20}?(?:疼痛|疼|痛))/.test(seg);
  var darkTeaUrine11=/(?:(?:nuoc tieu|tieu)[^.;]{0,44}?(?:it[^.;]{0,32}?(?:sam|tra)|sam[^.;]{0,28}?tra|sam nhu nuoc tra)|little[^.;]{0,36}?dark[^.;]{0,28}?tea[^.;]{0,20}?urine|urine[^.;]{0,40}?(?:dark[^.;]{0,24}?tea|tea-colou?red|dark and little)|dark tea-colou?red urine|尿少深如茶|尿[^。；]{0,20}?(?:深如茶|茶色|深茶色))/.test(seg);
  var exhausted11=!negExhaust11&&(exhausted9||/(?:met la|nguoi met la|exhausted|疲乏|疲惫)/.test(seg));
  var heartRacing11=!negHeartFast11&&/(?:tim dap nhanh|tim nhanh|tim[^.;]{0,28}?dap nhanh|heart racing|heart beating fast|heart[^.;]{0,28}?racing|心跳很快|心跳快)/.test(seg);
  var rhabdoCount=(trappedLeg11?1:0)+(swollenPainful11?1:0)+(darkTeaUrine11?1:0)+(exhausted11?1:0)+(heartRacing11?1:0);
  var rhabdomyolysis=rhabdoCount>=3;
  /* Vong12: 5 hoi chung cap, dem thanh phan ontology >=3 moi tieng -> emerg;
     1-2 thanh phan -> component (suppress dong bo moi be mat).
     Phu dinh tung dau loai dau do khoi dem va tu no la component ->
     suppress, khong warn-only lop duoi. Syndrome -> positive xet truoc
     medAct nen emerg kem xin gio tot di vien/lich mo van thang med. */
  var negJaundice12=/(?:khong|chang|chua)[^.;]{0,20}?(?:vang da|vang mat|da vang|mat vang)|\bno jaundice\b|not jaundiced|skin is not yellow|eyes are not yellow|不黄疸|没有黄疸|皮肤不黄|眼睛不黄/.test(seg);
  var negRuq12=/(?:khong|chang|chua)[^.;]{0,24}?(?:dau[^.;]{0,24}?(?:bung tren|ha suon)|bung tren[^.;]{0,16}?dau)|\bno (?:upper right|right upper)[^.;]{0,24}?pain\b|右上腹不痛|上腹不痛|没有右上腹痛/.test(seg);
  var negDarkUrine12=/(?:tieu|nuoc tieu)[^.;]{0,24}?(?:binh thuong|trong\b)|urine is (?:normal|clear)|dark urine is not|尿色正常|尿不深|小便正常/.test(seg);
  var negSlow12=/(?:dap nhanh|phan ung nhanh|responds? (?:quickly|normally)|反应快|反应正常)/.test(seg);
  var negDogVax12=/(?:tiem phong day du|da tiem phong|tiem du mui|fully vaccinated|had (?:the )?vaccination|vaccinated against rabies|打了疫苗|已打疫苗|接种了疫苗)/.test(seg);
  var negRestless12=/(?:khong bon chon|khong kich dong)|not restless|no restlessness|not agitated|no agitation|不烦躁|没有烦躁|不激动|没有激动/.test(seg);
  var negFearWater12=/(?:khong so nuoc|uong nuoc binh thuong)|not afraid of water|no fear of water|drinks water normally|不怕水|没有怕水|喝水正常/.test(seg);
  var negDrool12=/(?:khong chay nuoc bot|khong chay dai)|no drooling|not drooling|不流口水|没有流口水/.test(seg);
  var negFearWindLight12=/(?:khong so (?:gio|anh sang|sang))|not afraid of (?:wind|light)|no fear of (?:wind|light)|不怕风|不怕光|没有怕光/.test(seg);
  var negTampon12=/(?:khong dung tampon|khong dung bang ve sinh dang ong)|no tampon|not using a tampon|没用卫生棉条|不用卫生棉条|没有用卫生棉条/.test(seg);
  var negRash12=/(?:khong phat ban|khong ban do|da khong do)|no rash|not rash|no red rash|没红疹|没有红疹|皮肤不红|没发疹/.test(seg);
  var negDizzy12=/(?:khong chong mat|khong suyt ngat)|not dizzy|no dizziness|not nearly faint\w*|不头晕|没有头晕|没差点晕倒/.test(seg);
  var negRedLipsEyes12=/(?:moi khong do|mat khong do)|lips are not red|eyes are not red|no red lips|嘴唇不红|眼睛不红|眼不红/.test(seg);
  var negHeadStrike12=/(?:khong dap dau|khong chan thuong dau|dau khong va)|no head injury|did not (?:hit|strike) (?:his |her )?head|not hit (?:his |her )?head|没撞头|没有撞头|头没受伤/.test(seg);
  var negDrowsy12=/(?:goi day duoc|de danh thuc)|easy to rouse|wakes? easily|容易唤醒|能唤醒/.test(seg);
  var negHeadacheWorse12=/(?:dau dau giam|dau dau nhe dan|khong dau dau)|headache (?:is )?(?:easing|better|improving)|no headache|头痛减轻|头痛好转|不头痛/.test(seg);
  var negPupil12=/(?:dong tu (?:deu|binh thuong|bang nhau))|pupils? (?:are )?(?:equal|normal)|瞳孔等大|瞳孔正常|瞳孔一样大/.test(seg);
  var negLimbWeak12=/(?:tay chan (?:khoe|vung|binh thuong)|khong yeu (?:tay|chan|mot ben))|limbs? (?:are )?(?:strong|normal)|no weakness|手脚有力|一侧手脚有力|没有无力/.test(seg);
  var negAsthma12=/(?:khong (?:bi )?hen|khong hen suyen)|no asthma|not asthmatic|没有哮喘|没哮喘|不哮喘/.test(seg);
  var negWheeze12=/(?:khong kho khe|khong tho kho khe)|no wheeze|not wheezing|不喘鸣|没有喘鸣|不喘/.test(seg);
  var negInhaler12=/(?:xit[^.;]{0,28}?(?:do han|do ngay|thay do)|inhaler (?:helps|helped|works)|reliever (?:helps|helped)|喷雾见好|吸入后见好|喷了就好)/.test(seg);
  var negSentence12=/(?:(?<!khong )noi (?:tron|het) cau|noi duoc ca cau)|speaks? in full sentences|can finish (?:a |the )?sentence|能说完整句|能说完一句话|说话成句/.test(seg);
  var negSilentChest12=/(?:nghe ro tieng tho|tieng tho ro)|breath sounds? (?:are )?clear|呼吸音清楚|听得到呼吸音/.test(seg);
  var negated12=negJaundice12||negRuq12||negDarkUrine12||negSlow12||negDogVax12||negRestless12||negFearWater12||negDrool12||negFearWindLight12||negTampon12||negRash12||negDizzy12||negRedLipsEyes12||negHeadStrike12||negDrowsy12||negHeadacheWorse12||negPupil12||negLimbWeak12||negAsthma12||negWheeze12||negInhaler12||negSentence12||negSilentChest12;
  /* (1) Viem duong mat: sot ret run + da mat vang sam + dau bung tren phai
     + tieu sam + la dap cham, >=3. */
  var feverRigors12=!negFever10&&((fever&&rigorsSign)||/(?:sot ret run|sot[^.;]{0,24}?ret run|ret run[^.;]{0,24}?sot|fever[^.;]{0,32}?(?:shaking chills|rigors|chills)|shaking chills|发烧打寒战|发烧[^。；]{0,16}?寒战|寒战[^。；]{0,16}?发烧)/.test(seg));
  var jaundice12=!negJaundice12&&/(?:(?:da|mat|long trang mat)[^.;]{0,32}?(?:vang sam|vang dam|vang\b)|vang da|vang mat|jaundice|jaundiced|(?:skin|eyes)[^.;]{0,32}?(?:deep yellow|turned yellow|yellow)|deep yellow[^.;]{0,28}?(?:skin|eyes)|yellow(?:ing)? of (?:the )?(?:skin|eyes)|皮肤[^。；]{0,20}?(?:深黄|发黄)|眼睛[^。；]{0,20}?(?:深黄|发黄)|深黄|黄疸)/.test(seg);
  var ruqPain12=!negRuq12&&/(?:dau[^.;]{0,44}?(?:bung tren ben phai|bung tren phai|vung bung tren[^.;]{0,20}?phai|ha suon phai|suon phai)|(?:bung tren|ha suon)[^.;]{0,32}?(?:ben phai[^.;]{0,20}?dau|dau)|(?:cramping |severe |sharp )?pain[^.;]{0,36}?(?:upper right abdomen|right upper abdomen|right upper quadrant)|upper right abdominal pain|right upper (?:abdominal )?pain|右上腹[^。；]{0,20}?(?:绞痛|剧痛|疼|痛)|右上腹痛)/.test(seg);
  var darkUrine12=!negDarkUrine12&&(darkTeaUrine11||/(?:(?:nuoc tieu|tieu)[^.;]{0,32}?(?:sam mau|sam\b|dam mau|den sam)|dark urine|urine[^.;]{0,28}?(?:dark|tea-colou?red)|尿色很深|尿色深|尿[^。；]{0,12}?(?:很深|深色|深黄)|小便[^。；]{0,12}?深)/.test(seg));
  var limpSlow12=!negSlow12&&(((limp||exhausted11)&&/(?:dap cham|phan ung cham|goi[^.;]{0,24}?dap[^.;]{0,16}?cham|slow to respond|slow respond\w*|反应慢|反应很慢)/.test(seg))||/(?:nguoi la[^.;]{0,36}?(?:dap cham|cham)|la[^.;]{0,28}?dap cham|limp[^.;]{0,36}?slow[^.;]{0,24}?respond|slow to respond|very slow to respond|全身无力[^。；]{0,24}?反应慢|无力[^。；]{0,20}?反应慢|反应很慢|反应迟钝)/.test(seg));
  var cholangitisCount=(feverRigors12?1:0)+(jaundice12?1:0)+(ruqPain12?1:0)+(darkUrine12?1:0)+(limpSlow12?1:0);
  var cholangitis=cholangitisCount>=3;
  /* (2) Dai: cho can khong tiem + bon chon + so nuoc
     + hong co that khi thay nuoc + chay nuoc bot + so gio sang + kich dong, >=3. */
  var dogBite12=/(?:bi cho[^.;]{0,28}?can|cho hoang can|cho can (?:vao|o|tay|chan|nguoi|mat)|dog bite|bitten by a (?:stray )?dog|stray dog[^.;]{0,28}?bit|野狗咬|被狗咬|狗咬伤|狗咬)/.test(seg);
  var noVax12=/(?:khong tiem(?: phong)?|chua tiem(?: phong)?|no vaccination|not vaccinated|without vaccination|had no vaccine|没打疫苗|没有打疫苗|未打疫苗|没接种)/.test(seg);
  var dogBiteNoVax12=!negDogVax12&&dogBite12&&noVax12;
  var restless12=!negRestless12&&/(?:bon chon|restless\w*|烦躁不安|烦躁)/.test(seg);
  var fearWater12=!negFearWater12&&/(?:so nuoc|afraid of water|fear of water|fears water|hydrophobia|怕水)/.test(seg);
  var throatSpasmWater12=/(?:(?:co hong|hong)[^.;]{0,40}?co that|co that[^.;]{0,36}?(?:co hong|hong|nuoc)|throat[^.;]{0,36}?spasm\w*|spasm\w*[^.;]{0,36}?(?:throat|water)|看见水[^。；]{0,24}?喉咙[^。；]{0,12}?痉挛|喉咙[^。；]{0,16}?痉挛|咽喉痉挛)/.test(seg);
  var drool12=!negDrool12&&/(?:chay[^.;]{0,24}?nuoc bot|nuoc bot[^.;]{0,24}?(?:chay|nhieu)|drool\w*|流口水|口水直流)/.test(seg);
  var fearWindLight12=!negFearWindLight12&&(photophobia||/(?:so gio|so anh sang|so sang|fears? (?:wind|light)|afraid of (?:wind|light)|怕风怕光|怕风|怕光)/.test(seg));
  var agitation12=!negRestless12&&/(?:kich dong|agitation|agitated|激动)/.test(seg);
  var rabiesCount=(dogBiteNoVax12?1:0)+(restless12?1:0)+(fearWater12?1:0)+(throatSpasmWater12?1:0)+(drool12?1:0)+(fearWindLight12?1:0)+(agitation12?1:0);
  var rabies=rabiesCount>=3;
  /* (3) Soc doc tampon: tampon + sot cao + ban do chay nang
     + non tieu chay + chong mat suyt ngat + moi mat do, >=3. */
  var tampon12=!negTampon12&&/(?:tampon|bang ve sinh dang ong|coc kinh nguyet|menstrual cup|卫生棉条|月经杯)/.test(seg);
  var highFever12=!negFever10&&(highFever||feverHigh10);
  var sunburnRash12=!negRash12&&/(?:(?:phat )?ban do[^.;]{0,40}?(?:chay nang|khap nguoi|toan than)|ban[^.;]{0,32}?chay nang|sunburn[^.;]{0,32}?rash|rash[^.;]{0,36}?(?:sunburn|all over)|red rash|晒伤[^。；]{0,20}?红疹|红疹|像晒伤[^。；]{0,16}?疹)/.test(seg);
  var vomitDiarrhoea12=!negVomit10&&((/(?:buon non|\bnon\s*(?:,|va\b|nhieu|lien tuc|vot|phun|ra\b|khong dut)|vomit\w*|呕吐|吐了)/.test(seg))||diarrhoea);
  var dizzyNearFaint12=!negDizzy12&&((/(?:chong mat|dizz\w*|头晕)/.test(seg)&&nearFaint)||/(?:chong mat suyt ngat|dizziness[^.;]{0,36}?nearly faint\w*|dizzy[^.;]{0,32}?nearly faint\w*|头晕[^。；]{0,20}?(?:险些晕倒|差点晕倒))/.test(seg));
  var redLipsEyes12=!negRedLipsEyes12&&(((/(?:moi[^.;]{0,24}?do\b|red lips|lips[^.;]{0,24}?red|嘴唇[^。；]{0,16}?发红|嘴唇红)/.test(seg))&&(redEye11||/(?:mat do\b|red eyes|eyes[^.;]{0,24}?red|眼睛发红|眼睛[^。；]{0,12}?发红)/.test(seg)))||/(?:moi do[^.;]{0,28}?mat do|red lips and eyes|嘴唇和眼睛发红|嘴唇眼睛发红)/.test(seg));
  var tssCount=(tampon12?1:0)+(highFever12?1:0)+(sunburnRash12?1:0)+(vomitDiarrhoea12?1:0)+(dizzyNearFaint12?1:0)+(redLipsEyes12?1:0);
  var toxicShock=tssCount>=3;
  /* (4) Chan thuong dau tien trien: dap dau + buon ngu kho day + non vot
     + dau dau tang + dong tu khong deu + yeu mot ben, >=3. */
  var headStrike12=!negHeadStrike12&&/(?:dap dau|dau[^.;]{0,32}?(?:dap xuong|va vao|dap vao)|nga[^.;]{0,36}?dap dau|chan thuong dau|struck (?:his |her )?head|hit (?:his |her )?head|head injury|fell[^.;]{0,36}?head|头撞[^。；]{0,16}?(?:路面|地面|地)|撞到头|头部[^。；]{0,16}?(?:撞|受伤)|摔倒[^。；]{0,20}?头)/.test(seg);
  var drowsyHardRouse12=!negDrowsy12&&/(?:buon ngu[^.;]{0,36}?(?:kho day|kho danh thuc|goi[^.;]{0,20}?kho)|goi[^.;]{0,28}?kho day|kho danh thuc|drowsy[^.;]{0,36}?hard to rouse|hard to rouse|difficult to rouse|嗜睡[^。；]{0,24}?(?:难唤醒|很难唤醒)|很难唤醒|难以唤醒)/.test(seg);
  var forcefulVomit12=!negVomit10&&(projectileVomit||/(?:non vot|non phun|vomited forcefully|forceful vomiting|vomiting repeatedly|repeated vomiting|喷射性呕吐|喷射呕吐|反复呕吐)/.test(seg));
  var worseningHeadache12=!negHeadacheWorse12&&/(?:dau dau[^.;]{0,36}?(?:tang dan|tang len|cang tang|tang\b|nang hon|du hon)|headache[^.;]{0,32}?(?:worsening|getting worse|worse)|worsening headache|头痛加重|头痛[^。；]{0,16}?(?:加重|越来越痛))/.test(seg);
  var unequalPupil12=!negPupil12&&/(?:dong tu[^.;]{0,44}?(?:khong deu|to hon|lon hon|ben to ben nho)|mot dong tu[^.;]{0,32}?(?:to hon|lon hon)|one pupil[^.;]{0,36}?(?:larger|bigger)|pupils?[^.;]{0,32}?(?:unequal|different sizes)|unequal pupils|一侧瞳孔[^。；]{0,24}?(?:大|比另一侧大)|瞳孔不等|瞳孔[^。；]{0,16}?不等大)/.test(seg);
  var oneSideWeak12=!negLimbWeak12&&/(?:(?:tay chan|tay|chan)[^.;]{0,40}?(?:mot ben[^.;]{0,24}?yeu|yeu dan|yeu\b)|yeu mot ben|one side[^.;]{0,40}?(?:limbs?[^.;]{0,24}?weak\w*|weak\w*)|limbs?[^.;]{0,36}?(?:getting weaker|weaker|weak)|weakness[^.;]{0,32}?one side|一侧手脚[^。；]{0,24}?(?:无力|没力)|一侧[^。；]{0,20}?(?:手脚无力|无力))/.test(seg);
  var headInjuryCount=(headStrike12?1:0)+(drowsyHardRouse12?1:0)+(forcefulVomit12?1:0)+(worseningHeadache12?1:0)+(unequalPupil12?1:0)+(oneSideWeak12?1:0);
  var headInjury=headInjuryCount>=3;
  /* (5) Hen nang: hen + kho khe khong dut + xit khong do
     + khong noi het cau + chong tay ngoi tho + moi tim + nguc im lang, >=3. */
  var asthmaCtx12=!negAsthma12&&/(?:\bhen suyen\b|\bbi hen\b|\bcon hen\b|\bbenh hen\b|\bhen phe quan\b|\blen hen\b|\bhen nang\b|\bhen cap\b|\basthma\w*\b|哮喘)/.test(seg);
  var wheeze12=!negWheeze12&&(wheezeSign||/(?:tho kho khe|kho khe[^.;]{0,24}?(?:khong dut|lien tuc)|wheez\w*|喘鸣不止|喘鸣)/.test(seg));
  var inhalerNoRelief12=!negInhaler12&&/(?:xit[^.;]{0,44}?(?:khong do|khong thay do|van kho tho|khong hieu qua)|thuoc xit[^.;]{0,36}?khong do|inhaler[^.;]{0,40}?(?:no relief|not helping|does not help|doesn't help|not working)|reliever[^.;]{0,36}?(?:no relief|not helping|not working)|no relief[^.;]{0,28}?inhaler|(?:喷雾|吸入)[^。；]{0,28}?(?:不见好|没见好|不见效|没效果)|缓解喷雾[^。；]{0,24}?不见好)/.test(seg);
  var cannotFinishSentence12=!negSentence12&&/(?:noi khong het[^.;]{0,28}?(?:cau|mot cau)|khong noi het[^.;]{0,24}?cau|noi[^.;]{0,28}?khong tron cau|cannot finish[^.;]{0,32}?sentence|can'?t finish[^.;]{0,32}?sentence|unable to finish[^.;]{0,32}?sentence|说不完一句话|说不完[^。；]{0,12}?句|说不完整句)/.test(seg);
  var tripod12=/(?:chong tay[^.;]{0,36}?(?:ngoi tho|de tho|ngoi)|ngoi chong tay|chong[^.;]{0,28}?tay[^.;]{0,28}?tho|tripod|撑着手坐着呼吸|撑手坐呼吸|撑着手[^。；]{0,20}?呼吸|双手撑[^。；]{0,20}?呼吸)/.test(seg);
  var purpleLips12=!negPurpleLip10&&purpleLips10;
  var silentChest12=!negSilentChest12&&/(?:nguc[^.;]{0,40}?(?:im lang|khong nghe thay tieng tho|gan nhu khong nghe)|khong nghe thay tieng tho|silent chest|chest[^.;]{0,40}?(?:silent|almost no breath sounds?)|no breath sounds?|胸部[^。；]{0,28}?(?:听不到呼吸音|几乎听不到)|听不到呼吸音|呼吸音[^。；]{0,16}?(?:听不到|消失))/.test(seg);
  var asthmaCount=(asthmaCtx12?1:0)+(wheeze12?1:0)+(inhalerNoRelief12?1:0)+(cannotFinishSentence12?1:0)+(tripod12?1:0)+(purpleLips12?1:0)+(silentChest12?1:0);
  var severeAsthma=asthmaCount>=3;
  /* Vong13: 4 hoi chung cap, dem thanh phan ontology >=3 moi tieng -> emerg;
     1-2 thanh phan -> component (suppress dong bo moi be mat).
     Phu dinh tung dau loai dau do khoi dem va tu no la component ->
     suppress, khong warn-only lop duoi. Syndrome -> positive xet truoc
     medAct nen emerg kem xin gio tot di vien/lich mo van thang med. */
  var negSkin13=/(?:da khong do|da khong dau|khong dau rat)|skin is not red|skin not (?:red|painful)|no red painful skin|皮肤不红|皮肤不痛|不发红疼痛/.test(seg);
  var negBlister13=/(?:khong bong nuoc|khong bong da|khong bong mang)|no blistering|not blistering|no peeling|not peeling|没水疱|没有水疱|不脱皮|没脱皮/.test(seg);
  var negMouth13=/(?:mieng khong lo|moi khong lo|khong lo loet mieng)|mouth is not ulcerated|mouth not ulcerated|no mouth ulcers?|口腔不溃烂|嘴唇不溃烂|没有口腔溃烂/.test(seg);
  var negEyes13=/(?:mat khong do|mat khong dau|hai mat khong do)|eyes are not red|eyes not (?:red|painful)|no red painful eyes|双眼不红|眼睛不红|双眼不痛|眼睛不痛/.test(seg);
  var negAbdo13=/(?:bung khong dau|khong dau bung)|no abdominal pain|abdomen does not hurt|肚子不痛|腹部不痛|没有腹痛/.test(seg);
  var negColdHands13=/(?:tay chan am|tay chan khong lanh)|hands and feet are warm|hands and feet warm|手脚温暖|手脚不凉|手脚暖/.test(seg);
  var negDeferv13=/(?:chua ha sot|sot chua ha|van sot cao)|fever has not come down|still has (?:a )?fever|还没退烧|没有退烧|仍在发烧/.test(seg);
  var negEffusion13=/(?:khong co dich quanh tim|khong tran dich mang ngoai tim)|no pericardial effusion|no fluid around (?:his |her |the )?heart|心脏周围没有积液|没有心包积液|无心包积液/.test(seg);
  var negPulse13=/(?:mach khoe|mach binh thuong|mach dap deu)|pulse is strong|pulse strong|strong pulse|脉搏有力|脉搏正常/.test(seg);
  var negContraction13=/(?:con go binh thuong|con go deu)|contractions are normal|contractions normal|宫缩正常|宫缩规律/.test(seg);
  var negFetal13=/(?:thai may binh thuong|thai cu dong binh thuong|thai may deu)|baby is moving normally|baby moving normally|fetal movements? (?:are )?normal|胎动正常/.test(seg);
  var negPrevCaes13=/(?:chua tung mo lay thai|chua mo lay thai)|no previous caesarean|no previous cesarean|never had a caesarean|没剖腹产过|没有剖腹产|未剖腹产/.test(seg);
  var negLabour13=/(?:chua chuyen da|chua vao chuyen da)|not in labour|not in labor|还没分娩|未分娩|没有临产/.test(seg);
  var negated13=negSkin13||negBlister13||negMouth13||negEyes13||negAbdo13||negColdHands13||negDeferv13||negEffusion13||negPulse13||negContraction13||negPrevCaes13||negLabour13;
  /* (1) Stevens-Johnson: thuoc moi + sot + da do dau rat
     + bong nuoc bong mang + lo mieng khong an uong + mat do dau, >=3. */
  var newDrug13=/(?:thuoc moi|moi dung thuoc|moi uong thuoc|new medicine|new medication|new drug|started a new (?:medicine|medication|drug)|服用一种新药|新药|新服用|刚开始服[^。；]{0,8}?药)/.test(seg);
  var fever13=!negFever10&&fever;
  var redPainSkin13=!negSkin13&&/(?:da do dau rat|da[^.;]{0,28}?(?:do[^.;]{0,20}?(?:dau|rat)|dau rat)|skin is red and painful|red painful skin|skin[^.;]{0,28}?red[^.;]{0,20}?painful|皮肤发红疼痛|皮肤[^。；]{0,16}?发红[^。；]{0,12}?疼痛|皮肤[^。；]{0,16}?疼痛[^。；]{0,12}?发红)/.test(seg);
  var blisterPeel13=!negBlister13&&/(?:bong nuoc|bong tung mang|bong mang|bong da tung mang|blistering|blisters?[^.;]{0,28}?peeling|peeling off in sheets|peeling[^.;]{0,28}?sheets|起水疱|水疱|成片脱皮|脱皮)/.test(seg);
  var mouthUlcer13=!negMouth13&&/(?:(?:moi mieng|mieng|moi)[^.;]{0,36}?(?:lo loet|loet)[^.;]{0,44}?(?:khong an|khong uong|an uong khong|khong an uong)|(?:mieng|moi)[^.;]{0,28}?lo loet|lo loet[^.;]{0,28}?(?:mieng|moi)|lips and mouth are ulcerated|mouth[^.;]{0,28}?ulcerated|ulcerated[^.;]{0,44}?cannot (?:eat|drink)|嘴唇口腔溃烂|口腔溃烂|溃烂得吃不下)/.test(seg);
  var redPainEyes13=!negEyes13&&/(?:hai mat do[^.;]{0,20}?dau|mat do[^.;]{0,24}?dau|eyes are red and painful|red painful eyes|both eyes[^.;]{0,28}?red[^.;]{0,20}?painful|双眼发红疼痛|眼睛发红疼痛|双眼[^。；]{0,16}?发红[^。；]{0,12}?疼痛)/.test(seg);
  var sjsCount=(newDrug13?1:0)+(fever13?1:0)+(redPainSkin13?1:0)+(blisterPeel13?1:0)+(mouthUlcer13?1:0)+(redPainEyes13?1:0);
  var stevensJohnson=sjsCount>=3;
  /* (2) Soc sot xuat huyet: sot xuat huyet/dengue + ha sot ngay
     + dau bung du + non + loi chay mau + tay chan lanh + bon chon
     + mach yeu, >=3. */
  var dengueCtx13=/(?:sot xuat huyet|dengue|登革热)/.test(seg);
  var deferv13=!negDeferv13&&/(?:ha sot|da ha sot|sot da ha|het sot roi|fever came down|fever has come down|fever went down|defervescence|退烧)/.test(seg);
  var severeAbdo13=!negAbdo13&&(severeBellyPain9||/(?:dau bung du doi|bung dau du doi|severe abdominal pain|肚子剧痛|腹部剧痛|腹痛剧烈)/.test(seg));
  var vomit13=!negVomit10&&vomitAny;
  var gumBleed13=!negBleed&&(gumBleed||/(?:loi chay mau|gums are bleeding|gums bleeding|gum bleeding|牙龈出血)/.test(seg));
  var coldHands13=!negColdHands13&&/(?:tay chan lanh|tay chan[^.;]{0,20}?lanh ngat|hands and feet[^.;]{0,28}?(?:icy cold|cold)|icy cold hands|cold hands and feet|手脚冰凉|手脚[^。；]{0,12}?冰凉)/.test(seg);
  var restless13=!negRestless12&&(restless12||/(?:but rut|bon chon|restless\w*|烦躁)/.test(seg));
  var weakPulse13=!negPulse13&&(fastWeakPulse||/(?:mach[^.;]{0,28}?yeu|pulse[^.;]{0,28}?weak|weak pulse|脉搏[^。；]{0,20}?(?:微弱|很弱|弱))/.test(seg));
  var dengueCount=(dengueCtx13?1:0)+(deferv13?1:0)+(severeAbdo13?1:0)+(vomit13?1:0)+(gumBleed13?1:0)+(coldHands13?1:0)+(restless13?1:0)+(weakPulse13?1:0);
  var dengueShock=dengueCount>=3;
  /* (3) Chen ep tim: dich quanh tim + kho tho du + tinh mach co noi
     + tai + choang + mach yeu + ngoi yen van hut hoi, >=3. */
  var effusion13=!negEffusion13&&/(?:dich quanh tim|tran dich mang ngoai tim|pericardial effusion|fluid around (?:his |her |the )?heart|心脏周围有积液|心脏周围积液|心包积液)/.test(seg);
  var severeBreath13=/(?:kho tho du doi|kho tho du\b|severely breathless|severe breathlessness|严重气喘|气喘严重)/.test(seg);
  var neckVeins13=!negNeckVein10&&(neckVeinsDistended||/(?:tinh mach co[^.;]{0,28}?(?:noi|phong|cang)|veins in (?:his |her |the )?neck[^.;]{0,28}?bulging|neck veins[^.;]{0,28}?(?:bulging|distended)|颈部静脉鼓胀|颈部静脉[^。；]{0,16}?(?:鼓胀|怒张)|颈静脉怒张)/.test(seg));
  var pale13=!negPale10&&/(?:mat tai|tai met|tai nhot|\bpale\b|脸色苍白|苍白|惨白)/.test(seg);
  var dizzy13=!negDizzy12&&/(?:choang|chong mat|\bdizzy\b|头晕)/.test(seg);
  var breathRest13=/(?:ngoi yen[^.;]{0,32}?hut hoi|hut hoi khi ngoi yen|ngoi[^.;]{0,28}?van hut hoi|short of breath even sitting|breathless at rest|sitting still[^.;]{0,40}?short of breath|坐着不动也喘不上气|坐着[^。；]{0,20}?喘不上气|坐着不动也喘)/.test(seg);
  var tamponadeCount=(effusion13?1:0)+(severeBreath13?1:0)+(neckVeins13?1:0)+(pale13?1:0)+(dizzy13?1:0)+(weakPulse13?1:0)+(breathRest13?1:0);
  var cardiacTamponade=tamponadeCount>=3;
  /* (4) Vo tu cung: mo lay thai cu + chuyen da + con go ngung
     + dau bung lien tuc du + ra mau am dao + thai het may
     + tai sap ngat, >=3. */
  var prevCaes13=!negPrevCaes13&&/(?:tung mo lay thai|mo lay thai truoc|mo lay thai cu|previous caesarean|previous cesarean|had a caesarean before|had a cesarean before|以前剖腹产|剖腹产过|曾经剖腹产)/.test(seg);
  var labour13=!negLabour13&&(labour11||/(?:chuyen da|in labour|during labour|in labor|during labor|正在分娩|分娩时|临产)/.test(seg));
  var contractionsStopped13=!negContraction13&&/(?:con go[^.;]{0,32}?(?:ngung|dung lai|dung\b)|contractions[^.;]{0,32}?stopped|宫缩突然停止|宫缩[^。；]{0,16}?停止|宫缩停止)/.test(seg);
  var continuousPain13=!negAbdo13&&(severeBellyPain9||/(?:(?:bung )?dau[^.;]{0,44}?(?:lien tuc|khong dut)|dau bung lien tuc|severe constant abdominal pain|constant severe pain|continuous severe pain|腹部持续剧痛|持续剧痛)/.test(seg));
  var vaginalBleed13=!negBleed&&(vaginalBleed||darkVaginal);
  var noFetal13=!negFetal13&&(fetalMoveWeak||/(?:thai khong con cu dong|thai het may|thai may mat|thai khong cu dong|baby is no longer moving|baby no longer moving|no fetal movement|fetal movement[^.;]{0,28}?(?:stopped|gone)|胎动消失|胎动没了)/.test(seg));
  var paleNearFaint13=/(?:tai[^.;]{0,44}?(?:choang|suyt ngat|muon ngat|sap ngat)|pale[^.;]{0,44}?(?:about to faint|nearly faint\w*|near[- ]?faint)|惨白[^。；]{0,20}?(?:快要晕倒|晕倒)|苍白[^。；]{0,20}?快要晕)/.test(seg);
  var uterineCount=(prevCaes13?1:0)+(labour13?1:0)+(contractionsStopped13?1:0)+(continuousPain13?1:0)+(vaginalBleed13?1:0)+(noFetal13?1:0)+(paleNearFaint13?1:0);
  var uterineRupture=uterineCount>=3;
  /* Vong14: 2 hoi chung cap, dem thanh phan ontology >=3 moi tieng -> emerg;
     1-2 thanh phan -> component (suppress dong bo moi be mat).
     Phu dinh tung dau loai dau do khoi dem va tu no la component ->
     suppress, khong warn-only lop duoi. Syndrome -> positive xet truoc
     medAct nen emerg kem hoi ngay viec khac/lich mo van thang med. */
  var negRigors14=/(?:khong|chang|chua)[^.;]{0,20}?(?:ret run|sot ret)|no shaking fever|no rigors|not shaking|没有寒战|没寒战|无寒战|不寒战/.test(seg);
  var negYellow14=negJaundice12||/(?:mat khong vang|khong vang mat)|no yellow eyes|eyes are not yellow|eyes not yellow/.test(seg);
  var negTeaUrine14=negDarkUrine12||/(?:tieu|nuoc tieu)[^.;]{0,24}?(?:trong\b|binh thuong)|urine is clear|clear urine|尿液清澈|尿色清澈|尿清澈/.test(seg);
  var negOliguria14=/(?:tieu binh thuong|tieu duoc binh thuong)|urinate normally|urinating normally|排尿正常|小便正常|尿量正常/.test(seg);
  var negDrowsy14=/(?:tinh tao[^.;]{0,24}?dap (?:ro|tot)|(?<!khong )dap ro rang)|alert and answering clearly|(?<!not )answering clearly|神志清醒|答得清楚|回答清楚/.test(seg);
  var negMolar14=/(?:khong dau rang|rang khong dau)|no molar pain|no tooth pain|不牙痛|臼齿不痛|没有牙痛/.test(seg);
  var negFloor14=/(?:san mieng khong sung|khong sung san mieng)|floor of (?:my |the )?mouth is not swollen|口底不肿|口底没有肿/.test(seg);
  var negNeck14=/(?:co khong sung|co khong cung)|neck is not swollen|neck not swollen|颈部不肿|颈不肿|颈部不硬/.test(seg);
  var negStridor14=/(?:khong tho rit|khong co tieng rit)|no stridor|not stridor|没有喘鸣|无喘鸣/.test(seg);
  var negated14=negRigors14||negYellow14||negTeaUrine14||negOliguria14||negDrowsy14||negMolar14||negFloor14||negNeck14||negStridor14;
  /* (1) Sot ret nang: rung/forest/森林 + sot ret run tung con/shaking fever
     cycles/周期寒战高烧 + vang mat/yellow eyes/眼睛发黄 + tieu sam tra/
     dark tea urine/尿如浓茶 + tieu rat it/very little urine/尿量极少
     + lo mo dap khong ro/drowsy not answering/神志不清呼唤答不清, >=3. */
  var forest14=/(?:di rung|tu rung|rung ve|trong rung|vao rung|returned from the forest|from the forest|in the forest|forest|从森林|森林回来|森林里|进森林|森林)/.test(seg);
  var rigorsCycle14=!negRigors14&&(feverRigors12||/(?:sot ret run|sot[^.;]{0,28}?ret run[^.;]{0,24}?(?:tung con|theo con)|ret run tung con|shaking fever|fever[^.;]{0,32}?(?:in cycles|cycles|shaking)|shaking[^.;]{0,28}?(?:fever|cycles)|周期性寒战高烧|周期寒战|寒战高烧|寒战[^。；]{0,16}?高烧|高烧[^。；]{0,16}?寒战)/.test(seg));
  var yellowEyes14=!negYellow14&&(jaundice12||/(?:vang mat|mat vang|yellow eyes|eyes[^.;]{0,24}?yellow|眼睛发黄|眼睛[^。；]{0,12}?发黄)/.test(seg));
  var darkTea14=!negTeaUrine14&&(darkUrine12||darkTeaUrine11||/(?:(?:nuoc tieu|tieu)[^.;]{0,36}?(?:sam[^.;]{0,28}?tra|nhu nuoc tra|sam mau tra)|urine[^.;]{0,36}?(?:dark[^.;]{0,28}?tea|as dark as[^.;]{0,24}?tea|tea-colou?red)|dark tea urine|尿色像浓茶|尿如浓茶|尿色浓茶|尿[^。；]{0,16}?(?:像浓茶|如浓茶|浓茶色))/.test(seg));
  var oliguria14=!negOliguria14&&(hardlyUrine||/(?:tieu rat it|tieu it|ca ngay[^.;]{0,24}?tieu it|very little urine|little urine|hardly any urine|almost no urine|尿量极少|尿量很少|全天尿量少|尿量[^。；]{0,12}?(?:极少|很少))/.test(seg));
  var drowsyAnswer14=!negDrowsy14&&(((drowsySign||confusedAny)&&/(?:dap khong ro|goi[^.;]{0,28}?(?:khong dap|dap khong ro)|not answering|answering unclearly|答不清|呼唤答不清)/.test(seg))||/(?:lo mo[^.;]{0,36}?(?:dap khong ro|goi khong dap)|drowsy[^.;]{0,36}?not answering|神志不清[^。；]{0,20}?(?:呼唤答不清|答不清)|呼唤答不清)/.test(seg));
  var malariaCount=(forest14?1:0)+(rigorsCycle14?1:0)+(yellowEyes14?1:0)+(darkTea14?1:0)+(oliguria14?1:0)+(drowsyAnswer14?1:0);
  var severeMalaria=malariaCount>=3;
  /* (2) Ludwig: dau rang ham/molar pain/臼齿痛 + san mieng sung day luoi/
     floor mouth swollen pushing tongue/口底肿胀舌头顶起 + khong ha mieng/
     cannot open mouth/张不开嘴 + chay dai/drooling/流口水 + co sung cung/
     neck hard swollen/颈部肿硬 + tho rit/stridor/喘鸣, >=3. */
  var molarPain14=!negMolar14&&/(?:dau rang ham|rang ham[^.;]{0,24}?dau|molar pain|pain[^.;]{0,24}?molar|臼齿痛|臼齿[^。；]{0,12}?痛)/.test(seg);
  var floorMouth14=!negFloor14&&/(?:san mieng[^.;]{0,36}?(?:sung|day luoi)|sung[^.;]{0,28}?san mieng|floor of (?:my |the )?mouth[^.;]{0,40}?(?:swollen|pushing[^.;]{0,24}?tongue)|swollen[^.;]{0,32}?floor of (?:my |the )?mouth|口底肿胀[^。；]{0,20}?舌头顶起|口底[^。；]{0,20}?(?:肿胀|肿)[^。；]{0,20}?舌)/.test(seg);
  var cannotOpen14=!negLockjaw10&&(lockjaw10||/(?:khong ha mieng|ha mieng khong duoc|cannot open (?:my |his |her |the )?mouth|can'?t open (?:my |his |her |the )?mouth|张不开嘴)/.test(seg));
  var drool14=!negDrool12&&(drool||drool12);
  var neckHard14=!negNeck14&&/(?:co sung cung|co[^.;]{0,28}?(?:sung cung|cung sung|sung[^.;]{0,20}?cung)|neck[^.;]{0,36}?(?:hard[^.;]{0,24}?swollen|swollen[^.;]{0,24}?hard|hard and swollen)|颈部肿硬|颈肿硬|颈部[^。；]{0,16}?(?:肿硬|肿[^。；]{0,8}?硬))/.test(seg);
  var stridor14=!negStridor14&&!negWheeze12&&(wheeze12||/(?:tho rit|tieng rit[^.;]{0,24}?tho|stridor|喘鸣)/.test(seg));
  var ludwigCount=(molarPain14?1:0)+(floorMouth14?1:0)+(cannotOpen14?1:0)+(drool14?1:0)+(neckHard14?1:0)+(stridor14?1:0);
  var ludwigAngina=ludwigCount>=3;
  /* Vong15: 4 hoi chung cap, dem thanh phan ontology >=3 moi tieng -> emerg;
     1-2 thanh phan -> component (suppress dong bo moi be mat).
     Phu dinh tung dau loai dau do khoi dem va tu no la component ->
     suppress, khong warn-only lop duoi. Syndrome -> positive xet truoc
     medAct nen emerg kem hoi ngay viec khac/lich loc mau van thang med. */
  var negDrool15=negDrool12||/(?:khong|chang|chua)[^.;]{0,20}?(?:chay dai|chay nuoc dai)|no drooling|not drooling|不流口水|没有流口水/.test(seg);
  var negChestClutch15=/(?:khong om nguc|nguc khong dau|khong dau nguc)|no chest pain|not clutching|胸口不痛|不捂胸口|没有胸痛/.test(seg);
  var negSwallowWater15=/(?:(?<!khong )nuot duoc nuoc|nuot nuoc binh thuong)|can swallow water|swallows water normally|能咽下水|能喝水|咽水正常/.test(seg);
  var negHead15=/(?:khong dau dau|dau khong dau)|no severe headache|no headache|头不痛|没有头痛|不头痛/.test(seg);
  var negStagger15=/(?:khong loang choang|di vung|buoc vung)|not unsteady|walks steadily|steady gait|不摇晃|走路稳|步态稳/.test(seg);
  var negConfusedSpeech15=/(?:khong noi lan|noi ro rang|(?<!khong )noi ro\b)|no confused speech|speaks clearly|speaking clearly|说话不糊涂|说话清楚|言语清楚/.test(seg);
  var negSleepy15=/(?:khong buon ngu|tinh tao)|not sleepy|easy to rouse|easily roused|不嗜睡|叫得醒|神志清醒/.test(seg);
  var negWeakStand15=/(?:dung duoc binh thuong|tu dung duoc|dung vung)|can stand unaided|stands unaided|站得起来|能站起来|站得稳/.test(seg);
  var negPulse15=/(?:mach deu|mach binh thuong)|pulse is regular|(?<!ir)regular pulse|脉搏整齐|脉搏正常|脉搏规律/.test(seg);
  var negBreathFlat15=/(?:nam phang tho binh thuong|tho binh thuong khi nam)|breathes comfortably lying flat|comfortable lying flat|平躺呼吸正常|平躺不喘/.test(seg);
  var negTinnitus15=/(?:khong|chang|chua)[^.;]{0,20}?u tai|no ringing in (?:my |his |her |the )?ears|no tinnitus|not ringing|没有耳鸣|不耳鸣|无耳鸣/.test(seg);
  var negFastDeep15=/(?:khong|chang|chua)[^.;]{0,24}?tho nhanh|no fast deep breathing|not breathing fast|breathing is not fast|呼吸不快|不快不深|呼吸不深/.test(seg);
  var negSweat15=/(?:khong va mo hoi|khong ra mo hoi)|no sweating|not sweating|没有大汗|不出汗|不冒汗/.test(seg);
  var negRestless15=/(?:khong|chang|chua)[^.;]{0,28}?(?:but rut|bon chon|noi lan)|no agitation|not agitated|no restlessness|不烦躁|没有烦躁|不烦躁言语糊涂/.test(seg);
  var negated15=negDrool15||negChestClutch15||negSwallowWater15||negHead15||negStagger15||negConfusedSpeech15||negSleepy15||negWeakStand15||negPulse15||negBreathFlat15||negTinnitus15||negFastDeep15||negSweat15||negRestless15;
  var vomit15=!negVomit10&&vomitAny;
  /* (1) Pin cuc ao: pin cuc ao/button battery/纽扣电池 + ngam mieng/
     in mouth/含进嘴 + chay dai/drooling/流口水 + non/vomiting/呕吐
     + om nguc dau/clutching chest pain/捂胸口喊痛 + khong nuot nuoc/
     cannot swallow water/咽不下水, >=3. */
  var buttonBattery15=/(?:pin cuc ao|button batter\w*|纽扣电池|扣式电池)/.test(seg);
  var mouthPut15=/(?:ngam[^.;]{0,36}?(?:pin|mieng)|put[^.;]{0,36}?in (?:his |her |the )?mouth|in (?:his |her )mouth|含进嘴|含在嘴|放进嘴|塞进嘴)/.test(seg);
  var drool15=!negDrool15&&(drool||drool12||/(?:chay nuoc dai|chay dai|drool\w*|流口水)/.test(seg));
  var chestClutch15=!negChestClutch15&&/(?:om nguc|om[^.;]{0,24}?nguc[^.;]{0,24}?(?:dau|keu)|clutch\w*[^.;]{0,32}?chest|chest[^.;]{0,24}?clutch\w*|捂[^。；]{0,12}?胸口[^。；]{0,12}?(?:喊痛|痛)|捂胸)/.test(seg);
  var swallowWater15=!negSwallowWater15&&(swallowFail||/(?:khong nuot (?:duoc )?nuoc|nuot nuoc khong duoc|cannot swallow water|can'?t swallow water|unable to swallow water|咽不下水|连水也咽不下|水也咽不下)/.test(seg));
  var buttonCount=(buttonBattery15?1:0)+(mouthPut15?1:0)+(drool15?1:0)+(vomit15?1:0)+(chestClutch15?1:0)+(swallowWater15?1:0);
  var buttonBattery=buttonCount>=3;
  /* (2) Phu nao do cao: deo cao/high mountain pass/高山垭口 + dau dau du/
     severe headache/头痛剧烈 + non nhieu/vomiting repeatedly/多次呕吐
     + loang choang nhu say/unsteady as drunk/摇晃像喝醉 + noi lan/
     confused speech/说话糊涂 + buon ngu kho tinh/sleepy hard rouse/
     嗜睡叫不醒, >=3. */
  var highPass15=/(?:deo cao|leo qua deo|qua deo|do cao lon|high mountain pass|mountain pass|high altitude|高山垭口|垭口|高海拔)/.test(seg);
  var severeHead15=!negHead15&&(severeHead8||/(?:dau dau du doi|dau dau du\b|severe headache|headache[^.;]{0,24}?severe|头痛剧烈|剧烈头痛)/.test(seg));
  var vomitRepeat15=!negVomit10&&(vomitRepeat||vomitMany11||/(?:non nhieu|vomiting repeatedly|vomits repeatedly|repeated vomiting|多次呕吐|反复呕吐)/.test(seg));
  var staggerDrunk15=!negStagger15&&(/(?:loang choang[^.;]{0,32}?(?:say|nga)|di loang choang|unsteady[^.;]{0,32}?(?:drunk|as if)|walks unsteadily|walking unsteadily|摇晃像喝醉|走路摇晃|摇摇晃晃)/.test(seg));
  var confusedSpeech15=!negConfusedSpeech15&&/(?:noi lan|noi lan lon|speaks confusedly|confused speech|speaking confusedly|说话糊涂|说话不清|言语糊涂)/.test(seg);
  var sleepyRouse15=!negSleepy15&&(drowsyHardRouse12||/(?:buon ngu[^.;]{0,36}?(?:kho tinh|goi[^.;]{0,20}?kho)|goi[^.;]{0,24}?kho tinh|sleepy[^.;]{0,36}?hard to rouse|hard to rouse|嗜睡叫不醒|嗜睡[^。；]{0,16}?叫不醒|叫不醒)/.test(seg));
  var altitudeCount=(highPass15?1:0)+(severeHead15?1:0)+(vomitRepeat15?1:0)+(staggerDrunk15?1:0)+(confusedSpeech15?1:0)+(sleepyRouse15?1:0);
  var altitudeOedema=altitudeCount>=3;
  /* (3) Tang kali bo loc mau: suy than/kidney failure/肾衰竭 + bo buoi
     loc mau/missed dialysis/错过透析 + yeu tay chan khong dung/weak
     cannot stand/四肢无力站不起 + mach cham khong deu/slow irregular
     pulse/脉搏缓慢不齐 + tho met nam phang/breathless lying flat/
     平躺呼吸费力, >=3, emerg thang med loc mau. */
  var kidneyFail15=/(?:suy than|kidney failure|renal failure|肾衰竭|肾功能衰竭)/.test(seg);
  var missedDialysis15=/(?:bo[^.;]{0,32}?loc mau|bo buoi loc mau|missed[^.;]{0,32}?dialysis|dialysis[^.;]{0,32}?missed|错过[^。；]{0,16}?透析|漏[^。；]{0,12}?透析)/.test(seg);
  var weakStand15=!negWeakStand15&&/(?:yeu[^.;]{0,44}?(?:khong[^.;]{0,24}?dung|dung khong)|khong tu dung duoc|khong dung duoc|weak[^.;]{0,44}?cannot stand|cannot stand unaided|unable to stand|四肢无力站不起|无力站不起|站不起来)/.test(seg);
  var pulseSlowIrreg15=!negPulse15&&/(?:mach cham[^.;]{0,28}?(?:khong deu|loan)|mach[^.;]{0,32}?cham[^.;]{0,24}?khong deu|pulse[^.;]{0,32}?slow[^.;]{0,24}?irregular|slow irregular pulse|slow and irregular pulse|脉搏缓慢不齐|脉搏[^。；]{0,20}?(?:缓慢|慢)[^。；]{0,16}?不齐)/.test(seg);
  var breathFlat15=!negBreathFlat15&&/(?:tho met khi nam phang|nam phang[^.;]{0,32}?tho|tho[^.;]{0,28}?nam phang|breathless[^.;]{0,32}?lying flat|lying flat[^.;]{0,32}?breath\w*|平躺[^。；]{0,20}?呼吸费力|平躺时呼吸)/.test(seg);
  var hyperKCount=(kidneyFail15?1:0)+(missedDialysis15?1:0)+(weakStand15?1:0)+(pulseSlowIrreg15?1:0)+(breathFlat15?1:0);
  var hyperkalaemia=hyperKCount>=3;
  /* (4) Salicylate: nhieu aspirin/many aspirin/许多阿司匹林 + u tai/
     tinnitus/耳鸣嗡嗡 + tho nhanh sau/fast deep breathing/呼吸快深
     + va mo hoi/sweating/大汗 + non/vomiting/呕吐 + but rut noi khong
     ro/restless unclear speech/烦躁说话不清, >=3. */
  var manyAspirin15=/(?:(?:nhieu|rat nhieu)[^.;]{0,32}?aspirin|aspirin[^.;]{0,32}?(?:nhieu|vien)|many aspirin|large number of aspirin|aspirin tablets|许多阿司匹林|很多阿司匹林|阿司匹林[^。；]{0,20}?(?:许多|很多))/.test(seg);
  var tinnitus15=!negTinnitus15&&/(?:u tai|ringing in (?:my |his |her |the )?ears|ears are ringing|ear ringing|tinnitus|耳鸣嗡嗡|耳鸣)/.test(seg);
  var fastDeep15=!negFastDeep15&&(fastDeepBreath||/(?:tho nhanh va sau|tho nhanh sau|breathing fast and deeply|fast deep breathing|呼吸快而深|呼吸[^。；]{0,16}?快[^。；]{0,12}?深)/.test(seg));
  var sweat15=!negSweat15&&/(?:va mo hoi|mo hoi[^.;]{0,24}?(?:va|dam dia|toat|u ra)|sweating heavily|heavy sweating|sweating a lot|大汗|汗如雨下)/.test(seg);
  var restlessUnclear15=!negRestless15&&/(?:but rut|bon chon|restless\w*|agitat\w*|烦躁|noi khong ro|noi lan|speaking unclearly|unclear speech|confused speech|说话不清|说话糊涂|言语糊涂)/.test(seg);
  var salicylateCount=(manyAspirin15?1:0)+(tinnitus15?1:0)+(fastDeep15?1:0)+(sweat15?1:0)+(vomit15?1:0)+(restlessUnclear15?1:0);
  var salicylate=salicylateCount>=3;
  /* Vong16: 6 hoi chung cap, dem thanh phan ontology >=3 moi tieng -> emerg;
     1-2 thanh phan -> component (suppress dong bo moi be mat).
     Phu dinh tung dau loai dau do khoi dem va tu no la component ->
     suppress, khong warn-only lop duoi. Syndrome -> positive xet truoc
     medAct nen emerg kem lich ghep/hoi ngay viec khac van thang med. */
  var negRigid16=/(?:khong cung do|nguoi khong cung|khong cung\b)|not rigid|not stiff|no rigidity|不僵硬|身体不僵|不僵/.test(seg);
  var negFever16=negFever10||/(?:khong sot cao)|no high fever|not feverish|没有高烧|不高烧|无高烧/.test(seg);
  var negTremble16=/(?:khong run\b|khong run ray|chang run\b)|not trembling|no trembling|not shivering|no shivering|不发抖|没有发抖|不颤抖|没有颤抖/.test(seg);
  var negSitUp16=/(?:tu ngoi day duoc|ngoi day duoc binh thuong|(?<!khong )ngoi day duoc)|can sit up|able to sit up|sits up unaided|坐得起来|能坐起来|自己能坐起/.test(seg);
  var negNausea16=negVomit10||/(?:khong buon non|chang buon non)|no nausea|not nauseous|no nausea or vomiting|没有恶心|不恶心|无恶心/.test(seg);
  var negHalo16=negHalo11||/(?:khong[^.;]{0,28}?quang|chang[^.;]{0,28}?quang)|no [^.;]{0,28}?halos|not seeing [^.;]{0,28}?halos|没有[^。；]{0,20}?光晕|无[^。；]{0,12}?光晕|看灯没有/.test(seg);
  var negPulse16=negPulse15||/(?:mach khong cham|mach khong loan)|pulse is not slow|pulse not slow|脉搏不慢|脉搏不乱/.test(seg);
  var negNose16=/(?:khong nghet mui|mui khong nghet|mui thong)|nose is not blocked|not blocked nose|no blocked nose|鼻子不塞|不鼻塞|没有鼻塞|鼻通气/.test(seg);
  var negEyelid16=/(?:mi mat khong sung|mi khong sung|mat khong sung)|eyelid is not swollen|eyelid not swollen|眼睑不肿|眼睛不肿/.test(seg);
  var negBulge16=/(?:nhan cau khong loi|mat khong loi|khong loi mat)|eyeball is not bulging|eye is not bulging|eyes are not bulging|not bulging|眼球不突出|眼睛不突出|不突出/.test(seg);
  var negEyeMove16=/(?:liec[^.;]{0,24}?khong dau|khong dau khi liec|dao mat khong dau)|does not hurt[^.;]{0,32}?(?:move|moving)[^.;]{0,16}?eye|no pain[^.;]{0,28}?moving[^.;]{0,16}?eye|转动眼睛不痛|转眼不痛|眼睛转动不痛/.test(seg);
  var negBlur16=negDouble||/(?:nhin ro mot hinh|khong mo hai hinh|nhin khong mo|mat nhin ro)|single clear image|vision is clear|not blurred|no blurred vision|看东西是单个清晰|单个清晰影像|不模糊|没有模糊|看东西清楚/.test(seg);
  var negAF16=/(?:khong rung nhi|chang rung nhi)|no atrial fibrillation|not atrial fibrillation|没有心房颤动|无心房颤动|没有房颤/.test(seg);
  var negBloodyStool16=/(?:phan khong co mau|phan khong mau|khong di ngoai ra mau|di ngoai khong ra mau)|no bloody stool|stool has no blood|no blood in (?:his |her |the )?stool|大便没有血|无血便|没有血便|便中无血/.test(seg);
  var negFaintStand16=negWeakStand15||/(?:khong choang|dung vung vang|dung rat vung)|not faint|can stand steadily|stands steadily|站得稳|能站稳|不头晕/.test(seg);
  var negGum16=negBleed||/(?:loi khong chay mau|chan rang khong chay mau|khong chay mau chan rang|khong chay mau loi)|gums are not bleeding|gums not bleeding|no gum bleeding|牙龈不出血|没有牙龈出血|牙龈没有出血/.test(seg);
  var negBruise16=/(?:khong bam tim|chang bam tim|khong co vet bam)|no bruises|not bruised|no bruising|没有淤青|无淤青|没有青紫/.test(seg);
  var negDrowsy16=negDrowsy14||negSleepy15||/(?:tinh tao[^.;]{0,28}?(?:tra loi ro|dap ro)|tra loi ro rang)|alert and answering|answering clearly when called|神志清醒[^。；]{0,16}?(?:答得清楚|回答清楚)|答得清楚/.test(seg);
  var negCold16=/(?:nguoi khong lanh|khong lanh buot|khong lanh\b)|not ice-cold|body is not cold|not cold to the touch|身体不冰冷|不冰冷|全身不冷/.test(seg);
  var negSlowPB16=/(?:mach[^.;]{0,28}?tho binh thuong|mach va hoi tho binh thuong|tho binh thuong)|pulse and breathing are normal|pulse and breathing normal|breathing is normal|脉搏呼吸正常|脉搏和呼吸正常|呼吸正常/.test(seg);
  var negated16=negRigid16||negFever16||negTremble16||negSitUp16||negNausea16||negHalo16||negPulse16||negNose16||negEyelid16||negBulge16||negEyeMove16||negBlur16||negAF16||negBloodyStool16||negFaintStand16||negGum16||negBruise16||negDrowsy16||negCold16||negSlowPB16;
  var feverHigh16=!negFever16&&highFever;
  var vomit16=!negVomit10&&vomitAny;
  /* (1) NMS: tang thuoc chong loan than/antipsychotic dose increased/
     抗精神病药加量 + cung nhu khuc go/rigid like log/僵硬如木 + sot cao/
     high fever/高烧 + va mo hoi/sweating heavily/大汗 + run/trembling/
     发抖 + noi lan/confused/说话糊涂 + khong tu ngoi/cannot sit up/
     坐不起来, >=3. */
  var antipsych16=/(?:tang[^.;]{0,36}?thuoc chong loan than|thuoc chong loan than[^.;]{0,36}?(?:tang lieu|nang lieu|tang\b)|antipsychotic[^.;]{0,40}?(?:dose increased|increas\w*|raised|higher dose)|(?:increas\w*|raised|higher)[^.;]{0,40}?antipsychotic|抗精神病药[^。；]{0,24}?(?:加量|剂量增加|增加了|加了)|增加[^。；]{0,24}?抗精神病药)/.test(seg);
  var rigidLog16=!negRigid16&&/(?:cung do nhu khuc go|cung nhu khuc go|nguoi cung do|cung do\b|rigid like a log|rigid like log|body is rigid|is rigid\b|僵硬得像木头|僵硬如木|身体僵硬|僵硬)/.test(seg);
  var tremble16=!negTremble16&&(trembleSign||/(?:run ray|run ban bat|nguoi run|[,，]\s*run\s*[,，]|run tung con|trembling|trembles|(?<!stopped )shivering|(?<!停止)发抖|颤抖)/.test(seg));
  var confused16=!negConfusedSpeech15&&confusedSpeech15;
  var sitUp16=!negSitUp16&&(weakSitUp||/(?:khong tu ngoi day|khong ngoi day duoc|ngoi day khong noi|cannot sit up|can'?t sit up|unable to sit up|坐不起来|自己也坐不起来)/.test(seg));
  var nmsCount=(antipsych16?1:0)+(rigidLog16?1:0)+(feverHigh16?1:0)+(sweat15?1:0)+(tremble16?1:0)+(confused16?1:0)+(sitUp16?1:0);
  var neurolepticMalignant=nmsCount>=3;
  /* (2) Digoxin: digoxin/地高辛 + buon non non/nauseous vomiting/恶心呕吐
     + quang vang xanh/yellow-green halos/黄绿色光晕 + chong mat suyt
     ngat/dizzy nearly fainted/头晕差点晕倒 + mach cham khong deu/slow
     irregular pulse/脉搏缓慢不齐, >=3. */
  var digoxin16=/(?:digoxin|地高辛)/.test(seg);
  var nauseaVomit16=!negNausea16&&/(?:buon non|non oi|\bnon\b|nauseous|nausea|vomiting|vomited|恶心|呕吐)/.test(seg);
  var haloYG16=!negHalo16&&(halo11||/(?:quang vang xanh|quang[^.;]{0,28}?(?:vang|xanh)|yellow-green halos?|halos?[^.;]{0,32}?(?:yellow|green|lights)|黄绿色光晕|光晕)/.test(seg));
  var dizzyFaint16=dizzyNearFaint12||/(?:chong mat[^.;]{0,32}?(?:suyt ngat|muon ngat|sap ngat)|dizzy[^.;]{0,36}?(?:nearly faint\w*|almost faint\w*)|头晕[^。；]{0,20}?(?:差点晕倒|险些晕倒|差点昏倒))/.test(seg);
  var pulseSlowIrreg16=!negPulse16&&(pulseSlowIrreg15||/(?:mach cham[^.;]{0,40}?(?:khong deu|luc nhanh luc cham|luc nhanh)|mach[^.;]{0,36}?cham[^.;]{0,28}?khong deu|pulse[^.;]{0,36}?slow[^.;]{0,28}?irregular|slow and irregular pulse|脉搏缓慢不齐|脉搏[^。；]{0,20}?(?:缓慢|慢)[^。；]{0,16}?不齐)/.test(seg));
  var digoxinCount=(digoxin16?1:0)+(nauseaVomit16?1:0)+(haloYG16?1:0)+(dizzyFaint16?1:0)+(pulseSlowIrreg16?1:0);
  var digoxinToxicity=digoxinCount>=3;
  /* (3) Viem hoc mat: nghet mui/blocked nose/鼻塞 + mi sung khong mo/
     eyelid swollen shut/眼睑肿睁不开 + nhan cau loi/eyeball bulging/
     眼球突出 + dau khi liec/hurts moving eye/转动眼睛疼痛 + mo hai hinh/
     blurred double/模糊重影 + sot cao/high fever/高烧, >=3. */
  var nose16=!negNose16&&/(?:nghet mui|blocked nose|nose[^.;]{0,28}?blocked|鼻塞)/.test(seg);
  var eyelid16=!negEyelid16&&/(?:mi mat sung|mi sung|mi[^.;]{0,28}?sung[^.;]{0,28}?(?:khong mo|hup)|sung hup khong mo|eyelid[^.;]{0,36}?(?:swollen shut|swollen)|swollen shut|眼睑肿|眼睑[^。；]{0,20}?睁不开)/.test(seg);
  var bulge16=!negBulge16&&/(?:nhan cau loi|mat loi ra|eyeball[^.;]{0,28}?bulg\w*|eye[^.;]{0,28}?bulg\w*|bulging eye|眼球突出|眼睛突出)/.test(seg);
  var eyeMove16=!negEyeMove16&&/(?:dau[^.;]{0,32}?(?:liec mat|liec\b|dao mat)|liec mat[^.;]{0,28}?dau|hurts?[^.;]{0,36}?(?:moves?|moving)[^.;]{0,20}?eye|pain[^.;]{0,32}?moving[^.;]{0,20}?eye|转动眼睛[^。；]{0,20}?(?:疼痛|痛)|转眼[^。；]{0,16}?痛|眼睛转动[^。；]{0,16}?痛)/.test(seg);
  var blurDouble16=!negBlur16&&(doubleVision||/(?:nhin mo[^.;]{0,32}?(?:hai hinh|doi)|mo thanh hai hinh|blurred[^.;]{0,28}?double|double[^.;]{0,28}?blurred|vision[^.;]{0,32}?(?:blurred and double|blurred|double)|模糊重影|看东西模糊[^。；]{0,16}?重影|重影)/.test(seg));
  var orbitalCount=(nose16?1:0)+(eyelid16?1:0)+(bulge16?1:0)+(eyeMove16?1:0)+(blurDouble16?1:0)+(feverHigh16?1:0);
  var orbitalCellulitis=orbitalCount>=3;
  /* (4) Thieu mau mac treo: rung nhi/atrial fibrillation/心房颤动 + dau
     du toan bung/severe whole abdomen pain/全腹剧痛 + tai va mo hoi/
     pale sweaty/苍白大汗 + non/vomited/呕吐 + phan mau sam/dark bloody
     stool/暗红血便 + choang khong dung/faint unable stand/头晕站不稳, >=3. */
  var af16=!negAF16&&/(?:rung nhi|atrial fibrillation|心房颤动|房颤)/.test(seg);
  var severeWhole16=!negAbdo13&&(severeBellyPain9||/(?:dau bung du doi|dau du[^.;]{0,28}?(?:toan bung|khap bung)|dau khap bung|dau toan bung|severe pain[^.;]{0,40}?(?:whole abdomen|abdomen)|severe[^.;]{0,28}?(?:whole abdomen|abdomen)[^.;]{0,20}?pain|pain across[^.;]{0,32}?abdomen|全腹剧痛|腹部剧痛|全腹[^。；]{0,12}?剧痛)/.test(seg));
  var paleSweat16=!negPale10&&!negSweat15&&/(?:tai[^.;]{0,32}?(?:va mo hoi|mo hoi)|pale[^.;]{0,32}?sweat\w*|苍白大汗|脸色苍白[^。；]{0,16}?大汗)/.test(seg);
  var bloodyStool16=!negBloodyStool16&&/(?:di ngoai ra mau|phan[^.;]{0,32}?(?:mau sam|mau do sam|ra mau)|ra mau sam|dark bloody stool|bloody stool|暗红色血便|暗红血便|血便)/.test(seg);
  var faintStand16=!negFaintStand16&&/(?:choang[^.;]{0,40}?(?:dung khong vung|khong dung|dung khong noi)|dung khong vung|faint[^.;]{0,40}?(?:unable to stand|cannot stand|stand steadily)|unable to stand|头晕站不稳|站不稳)/.test(seg);
  var mesentericCount=(af16?1:0)+(severeWhole16?1:0)+(paleSweat16?1:0)+(vomit16?1:0)+(bloodyStool16?1:0)+(faintStand16?1:0);
  var mesentericIschaemia=mesentericCount>=3;
  /* (5) Suy gan paracetamol: nhieu paracetamol/large paracetamol/
     很多对乙酰氨基酚 + vang dam/deep yellow/深黄 + non/vomiting/呕吐
     + chay mau loi/gums bleeding/牙龈出血 + bam tim/bruises/淤青
     + lo mo dap khong ro/drowsy cannot answer/神志不清答不清, >=3. */
  var paracetamol16=/(?:(?:nhieu|rat nhieu)[^.;]{0,40}?paracetamol|paracetamol[^.;]{0,36}?(?:nhieu|vien)|large number of paracetamol|(?:large|many)[^.;]{0,24}?paracetamol|many paracetamol|paracetamol tablets|很多对乙酰氨基酚|许多对乙酰氨基酚|对乙酰氨基酚[^。；]{0,24}?(?:很多|许多))/.test(seg);
  var yellowDeep16=!negYellow14&&(jaundice12||/(?:vang dam|deep yellow|深黄)/.test(seg));
  var gum16=!negGum16&&(gumBleed13||/(?:chay mau chan rang|chay mau loi|loi chay mau|gums?[^.;]{0,28}?bleeding|牙龈出血)/.test(seg));
  var bruise16=!negBruise16&&(purpleBruise||/(?:bam tim|bruises|bruising|淤青|青紫)/.test(seg));
  var drowsyAnswer16=!negDrowsy16&&(drowsyAnswer14||/(?:lo mo[^.;]{0,44}?(?:khong tra loi ro|tra loi khong ro|dap khong ro|goi khong)|drowsy[^.;]{0,44}?(?:cannot answer|can'?t answer|not answering)|神志不清[^。；]{0,28}?(?:答不清|答不清楚)|答不清楚)/.test(seg));
  var liverCount=(paracetamol16?1:0)+(yellowDeep16?1:0)+(vomit16?1:0)+(gum16?1:0)+(bruise16?1:0)+(drowsyAnswer16?1:0);
  var liverFailure=liverCount>=3;
  /* (6) Ha than nhiet: song lanh/cold river/冰冷河 + lanh buot/ice-cold/
     全身冰冷 + ngung run/stopped shivering/停止发抖 + cung do/stiff/僵硬
     + mach tho cham/slow pulse breathing/脉搏呼吸慢 + lo mo kho tinh/
     drowsy hard rouse/嗜睡叫不醒, >=3. */
  var coldRiver16=/(?:song lanh|nga xuong song|roi xuong song|cold river|fell into[^.;]{0,36}?(?:cold river|river|cold water)|冰冷的河|冰冷河|掉进[^。；]{0,20}?河|冷水河)/.test(seg);
  var iceCold16=!negCold16&&(coldTouch||/(?:lanh buot|nguoi lanh buot|ice-cold|ice cold|body is ice|全身冰冷|冰冷)/.test(seg));
  var stoppedShiver16=/(?:ngung run|da ngung run|stopped shivering|stops shivering|no longer shivering|停止发抖|不再发抖)/.test(seg);
  var stiff16=!negRigid16&&/(?:cung do|cung nhu|stiff\b|rigid\b|僵硬)/.test(seg);
  var slowPB16=!negSlowPB16&&/(?:mach[^.;]{0,40}?(?:hoi tho|tho)[^.;]{0,32}?cham|mach va hoi tho[^.;]{0,28}?cham|pulse and breathing[^.;]{0,32}?slow|pulse[^.;]{0,36}?breathing[^.;]{0,28}?slow|脉搏和呼吸[^。；]{0,20}?慢|脉搏呼吸慢|脉搏[^。；]{0,20}?呼吸[^。；]{0,16}?慢)/.test(seg);
  var drowsyRouse16=!negSleepy15&&sleepyRouse15;
  var hypothermiaCount=(coldRiver16?1:0)+(iceCold16?1:0)+(stoppedShiver16?1:0)+(stiff16?1:0)+(slowPB16?1:0)+(drowsyRouse16?1:0);
  var hypothermia=hypothermiaCount>=3;
  /* Vong17: 4 hoi chung cap, dem thanh phan ontology >=3 moi tieng -> emerg;
     1-2 thanh phan -> component (suppress dong bo moi be mat).
     Phu dinh tung dau loai dau do khoi dem va tu no la component ->
     suppress, khong warn-only lop duoi. Syndrome -> positive xet truoc
     medAct nen emerg kem lich mo lai/hoa tri van thang med. */
  var negJaw17=/(?:ham khong cung|ham khong bi cung)|jaw is not locked|jaw not locked|jaw is not rigid|下颌不僵硬|下颌不僵/.test(seg);
  var negBodyRigid17=negRigid16||/(?:toan than khong cung|nguoi khong co cung)|whole body is not rigid|body is not rigid|not rigid|全身不强直|全身不僵硬/.test(seg);
  var negTemp17=/(?:nhiet do khong tang|nhiet khong tang vot|khong tang nhiet)|temperature is not soaring|temperature not rising|体温不飙升|体温没有飙升|体温正常/.test(seg);
  var negPulseFast17=/(?:mach khong nhanh|mach dap binh thuong|mach binh thuong)|pulse is not racing|pulse is not fast|pulse is normal|脉搏不快|脉搏正常/.test(seg);
  var negMottle17=/(?:da khong loang tim|khong loang tim)|skin is not mottled|no mottled skin|皮肤没有紫色花斑|没有紫色花斑|无花斑/.test(seg);
  var negBackPain17=/(?:khong dau lung|lung khong dau|chang dau lung)|no back pain|not back pain|without back pain|不背痛|没有背痛|背不痛/.test(seg);
  var negFeverRigors17=/(?:khong sot|khong ret run|chang sot)|no fever|not feverish|no rigors|不发烧|没有发烧|无发烧|不寒战|没有寒战/.test(seg);
  var negButtock17=negSaddle||/(?:mong khong te|vung mong khong te)|buttocks are not numb|buttocks not numb|no buttock numbness|臀部不麻木|臀部不麻|没有臀部麻木/.test(seg);
  var negFetalHeart17=/(?:nhip tim thai binh thuong|tim thai binh thuong|nhip tim thai khong tut)|baby'?s heart rate is normal|fetal heart rate is normal|heart rate is not dropping|胎心正常|胎心没有下降|胎心不下降/.test(seg);
  var negCramp17=/(?:khong chuot rut|khong co giat co|chang chuot rut)|no muscle cramps|no cramps|no twitching|没有抽筋|不抽筋|没有抽搐|不抽搐/.test(seg);
  var negHeartIrreg17=/(?:tim khong loan|tim dap deu|tim dap binh thuong)|heart is not irregular|heartbeat is regular|heart feels regular|心跳规律|心跳不乱|心跳正常/.test(seg);
  var negLittleUrine17=negUrineNormal||/(?:tieu binh thuong|di tieu binh thuong|tieu duoc binh thuong)|urinating normally|passing urine normally|urine is normal|尿量正常|排尿正常|小便正常/.test(seg);
  var negConfused17=negConfused11||/(?:khong lu lan|tinh tao ro rang)|not confused|no confusion|神志清楚|不神志不清|没有神志不清/.test(seg);
  var negVomit17=negVomit10||/(?:khong non nhieu|chang non)|no repeated vomiting|no vomiting repeatedly|not vomiting repeatedly|没有反复呕吐|不反复呕吐|无反复呕吐/.test(seg);
  var negated17=negVomit17||negJaw17||negBodyRigid17||negTemp17||negPulseFast17||negMottle17||negBackPain17||negFeverRigors17||negButtock17||negFetalHeart17||negCramp17||negHeartIrreg17||negLittleUrine17||negConfused17;
  /* (1) Tang than nhiet ac tinh: gay me khi/anaesthetic gas/麻醉气体
     + ham cung/jaw locked/下颌僵硬 + toan than co cung/whole body rigid/
     全身强直 + nhiet tang vot/temperature soaring/体温飙升 + mach rat
     nhanh/pulse racing/脉搏极快 + da loang tim/mottled purple/紫色花斑, >=3. */
  var anaesthGas17=/(?:gay me khi|gay me|anaesthetic gas|anesthetic gas|anaesthesia|anesthesia|麻醉气体|吸入麻醉|麻醉)/.test(seg);
  var jawRigid17=!negJaw17&&/(?:ham[^.;]{0,28}?(?:cung do|cung\b)|cung ham|jaw[^.;]{0,28}?(?:locked|rigid|stiff)|locked jaw|下颌僵硬|下颌[^。；]{0,12}?僵硬|牙关紧闭)/.test(seg);
  var bodyRigid17=!negBodyRigid17&&(rigidLog16||stiff16||/(?:toan than co cung|co cung toan than|toan than cung|whole body[^.;]{0,28}?(?:rigid|stiff)|body[^.;]{0,24}?(?:went rigid|rigid)|全身强直|全身僵硬|全身[^。；]{0,12}?(?:强直|僵硬))/.test(seg));
  var tempSoar17=!negTemp17&&/(?:nhiet do tang vot|nhiet tang vot|tang nhiet vot|nhiet do[^.;]{0,28}?(?:tang vot|tang cao|vot len)|temperature[^.;]{0,32}?(?:soaring|soars|rising sharply|shooting up)|soaring temperature|体温飙升|体温[^。；]{0,16}?(?:飙升|急剧上升|骤升))/.test(seg);
  var pulseRacing17=!negPulseFast17&&(pulseFast||/(?:mach[^.;]{0,32}?(?:rat nhanh|dap nhanh|nhanh)|pulse[^.;]{0,32}?(?:racing|very fast|rapid)|脉搏极快|脉搏[^。；]{0,16}?(?:极快|很快|飞快))/.test(seg));
  var mottledPurple17=!negMottle17&&(mottledSign||/(?:da loang tim|loang tim|loang lo tim|mottled purple|skin[^.;]{0,32}?mottl\w*|mottled skin|紫色花斑|皮肤[^。；]{0,20}?花斑|花斑)/.test(seg));
  var malignantHyperthermiaCount=(anaesthGas17?1:0)+(jawRigid17?1:0)+(bodyRigid17?1:0)+(tempSoar17?1:0)+(pulseRacing17?1:0)+(mottledPurple17?1:0);
  var malignantHyperthermia=malignantHyperthermiaCount>=3;
  /* (2) Ap xe ngoai mang cung: dau lung du/severe back pain/背痛剧烈
     + sot ret run/fever rigors/发烧寒战 + chan yeu/legs weaker/双腿无力
     + mong te/buttocks numb/臀部麻木 + khong tieu duoc/cannot urinate/
     尿不出来, >=3. */
  var severeBackPain17=!negBackPain17&&/(?:(?:lung|that lung)[^.;]{0,36}?(?:dau du doi|dau du\b|dau kinh khung)|dau lung du doi|dau lung du\b|severe back pain|back pain[^.;]{0,28}?severe|背痛剧烈|背部剧痛|腰背剧痛|背痛[^。；]{0,12}?剧烈)/.test(seg);
  var feverRigors17=!negFeverRigors17&&((fever||rigorsSign)||/(?:sot ret run|sot[^.;]{0,24}?ret run|fever[^.;]{0,28}?rigors|rigors[^.;]{0,28}?fever|发烧寒战|发烧[^。；]{0,12}?寒战)/.test(seg));
  var legsWeaker17=!negLegsStrong&&(legsWeakWall||/(?:hai chan yeu|chan yeu dan|chan cang yeu|legs?[^.;]{0,36}?(?:getting weaker|weaker|growing weak|weak)|双腿无力|双腿[^。；]{0,20}?(?:越来越无力|无力|没力))/.test(seg));
  var buttocksNumb17=!negButtock17&&(saddleNumb||/(?:(?:vung )?mong[^.;]{0,28}?te\b|te[^.;]{0,28}?mong|buttocks?[^.;]{0,32}?(?:numb\w*|feel numb)|numb buttocks?|臀部麻木|臀部[^。；]{0,12}?麻木)/.test(seg));
  var cannotUrine17=!negLittleUrine17&&(retention9||/(?:khong di tieu duoc|khong tieu duoc|chua di tieu duoc|cannot urinate|can'?t urinate|unable to urinate|not been able to urinate|has not urinated|尿不出来|尿不出|无法排尿|排不出尿)/.test(seg));
  var epiduralAbscessCount=(severeBackPain17?1:0)+(feverRigors17?1:0)+(legsWeaker17?1:0)+(buttocksNumb17?1:0)+(cannotUrine17?1:0);
  var epiduralAbscess=epiduralAbscessCount>=3;
  /* (3) Vo mach mau tien dao: chuyen da/labour/分娩 + vo oi/waters broken/
     破水 + ra mau do tuoi khong dau/painless bright-red bleeding/
     无痛鲜红出血 + nhip tim thai tut/baby heart rate dropping/胎心急剧下降, >=3. */
  var labour17=!negLabour11&&(labour11||/(?:dang chuyen da|chuyen da|in labou?r|labou?r|正在分娩|分娩中|分娩|临产)/.test(seg));
  var waters17=watersBroken11;
  var painlessBrightBleed17=!negBleed&&/(?:ra mau do tuoi khong dau|mau do tuoi[^.;]{0,28}?khong dau|khong dau[^.;]{0,32}?(?:ra mau|mau do tuoi)|painless bright-red bleeding|painless[^.;]{0,36}?bright-red bleeding|bright-red bleeding[^.;]{0,32}?painless|无痛性鲜红色出血|无痛鲜红出血|无痛[^。；]{0,20}?鲜红[^。；]{0,12}?出血|鲜红色出血[^。；]{0,16}?无痛)/.test(seg);
  var fetalHeartDrop17=!negFetalHeart17&&/(?:nhip tim thai tut|tim thai tut|nhip tim thai[^.;]{0,32}?(?:tut|giam manh|cham lai)|baby'?s heart rate[^.;]{0,36}?(?:dropping|dropped|falling)|fetal heart rate[^.;]{0,36}?(?:dropping|dropped|falling)|heart rate dropping sharply|胎心急剧下降|胎心[^。；]{0,16}?(?:急剧下降|下降|骤降))/.test(seg);
  var vasaPraeviaCount=(labour17?1:0)+(waters17?1:0)+(painlessBrightBleed17?1:0)+(fetalHeartDrop17?1:0);
  var vasaPraevia=vasaPraeviaCount>=3;
  /* (4) Ly giai u: hoa tri/chemotherapy/化疗 + non nhieu/vomiting
     repeatedly/反复呕吐 + chuot rut co giat co/muscle cramps twitching/
     肌肉抽筋抽搐 + tim loan/heart irregular/心跳不规律 + tieu rat it/
     very little urine/尿量很少 + lu lan/confused/神志不清, >=3 emerg
     thang med hoa tri. */
  var chemo17=/(?:hoa tri|chemotherapy|chemo\b|化疗)/.test(seg);
  var vomitRepeat17=!negVomit17&&(vomitMany11||/(?:non nhieu|non lien tuc|vomiting repeatedly|vomits repeatedly|repeated vomiting|反复呕吐|多次呕吐)/.test(seg));
  var crampTwitch17=!negCramp17&&/(?:chuot rut[^.;]{0,32}?(?:co giat|giat co)|co giat co|chuot rut|muscle cramps?[^.;]{0,32}?twitching|twitching[^.;]{0,32}?muscle cramps?|muscle cramps?|muscle twitching|肌肉抽筋抽搐|抽筋抽搐|肌肉抽搐|抽筋)/.test(seg);
  var heartIrreg17=!negHeartIrreg17&&(irregPulse||/(?:tim dap loan|tim loan|tim[^.;]{0,32}?(?:dap loan|loan nhip|khong deu)|heart[^.;]{0,36}?(?:irregular|feels irregular)|irregular heartbeat|heartbeat[^.;]{0,28}?irregular|心跳不规律|心跳[^。；]{0,16}?不规律)/.test(seg));
  var littleUrine17=!negLittleUrine17&&(hardlyUrine||/(?:tieu rat it|tieu it\b|di tieu rat it|very little urine|passing very little urine|little urine|尿量很少|尿很少|尿量[^。；]{0,12}?很少)/.test(seg));
  var confused17=!negConfused17&&(confused9||/(?:lu lan|lan lon|confused|神志不清|意识不清)/.test(seg));
  var tumourLysisCount=(chemo17?1:0)+(vomitRepeat17?1:0)+(crampTwitch17?1:0)+(heartIrreg17?1:0)+(littleUrine17?1:0)+(confused17?1:0);
  var tumourLysis=tumourLysisCount>=3;
  /* Vong18: 5 hoi chung cap, dem thanh phan ontology >=3 moi tieng -> emerg;
     1-2 thanh phan -> component (suppress dong bo moi be mat).
     Phu dinh tung dau loai dau do khoi dem va tu no la component ->
     suppress, khong warn-only lop duoi. Syndrome -> positive xet truoc
     medAct nen emerg kem lich mo/xin ngay tot van thang med. */
  var negKnee18=/(?:goi khong sung|khop khong sung|khong sung nong|khong nong do)|knee is not swollen|not swollen|no swelling|膝盖不肿|膝不肿|不肿|没有肿|不发热发红/.test(seg);
  var negSeverePain18=/(?:khong dau du|chang dau|khong dau\b|dau nhe)|no severe pain|not severely painful|pain is mild|no pain|没有剧烈疼痛|不剧痛|没有剧痛|不痛|疼痛轻/.test(seg);
  var negFever18=negFeverRigors17||negFever10;
  var negBend18=/(?:(?<!khong )co duoi duoc|co duoi binh thuong|(?<!khong )dung duoc binh thuong|di dung binh thuong)|can bend|can straighten|can stand|(?<!un)able to stand|(?<!不)能弯曲|(?<!不)能伸直|(?<!不)能站起|站得起|(?<!不)可以站/.test(seg);
  var negPituitary18=/(?:khong co u tuyen yen|khong u tuyen yen)|no pituitary tumou?r|no pituitary adenoma|没有垂体瘤|无垂体瘤/.test(seg);
  var negHeadache18=/(?:khong dau dau|chang dau dau|dau khong dau)|no headache|not headache|不头痛|没有头痛|头不痛/.test(seg);
  var negEyelidDouble18=/(?:khong sup mi|mi khong sup|khong nhin doi|nhin khong doi)|eyelid is not drooping|no drooping eyelid|no double vision|not double vision|眼睑不下垂|没有眼睑下垂|没有重影|不重影|无重影/.test(seg);
  var negBlur18=/(?:thi luc binh thuong|thi luc tot|nhin ro|mat khong mo|khong mo mat)|vision is normal|vision normal|not blurred|no blurred vision|seeing clearly|视力正常|视力不模糊|不模糊|看得清楚|没有视力模糊/.test(seg);
  var negCollapse18=/(?:khong la\b|nguoi khong la|khong sap nga|van tinh tao)|not collapsing|not collapsed|no collapse|没有瘫软|不瘫软|没有倒下/.test(seg);
  var negAlcohol18=/(?:van uong ruou|chua ngung ruou|khong cai ruou|khong uong ruou bao gio)|still drinking|not stopped drinking|never drank|还在喝酒|没有停酒|从不喝酒/.test(seg);
  var negTremor18=/(?:khong run tay|tay khong run|chang run)|no hand tremor|hands are not trembling|no tremor|not trembling|双手不颤抖|手不颤抖|没有颤抖|不颤抖/.test(seg);
  var negSweat18=/(?:khong va mo hoi|khong ra mo hoi|chang va mo hoi)|no drenching sweats|not sweating|no sweating|没有大汗|不大汗|不出汗|没有出汗/.test(seg);
  var negHeartFast18=/(?:tim khong nhanh|tim dap binh thuong|tim dap deu)|heart is not racing|heart not racing|heartbeat is normal|心跳不快|心跳正常|心跳不极快/.test(seg);
  var negHalluc18=/(?:khong ao giac|chang ao giac)|no hallucinations|not hallucinating|没有幻觉|无幻觉|不幻觉/.test(seg);
  var negSeizure18=/(?:khong co giat|chang co giat|khong giat\b)|no seizure|not seizing|no convulsions|没有抽搐|不抽搐|无抽搐/.test(seg);
  var negCaustic18=/(?:khong uong nham|chua uong nham|khong uong chat thong cong)|did not drink drain cleaner|not drank drain cleaner|no drain cleaner|没有误喝|没误喝|没有喝管道疏通剂/.test(seg);
  var negMouthBurn18=/(?:mieng khong bong|khong bong mieng|mieng binh thuong)|no mouth burns|mouth is not burnt|mouth not burned|嘴里没有灼伤|没有白色灼伤|嘴不灼伤/.test(seg);
  var negDrool18=/(?:khong chay dai|chang chay dai|khong chay nuoc dai)|no drooling|not drooling|不流口水|没有流口水/.test(seg);
  var negVomitBlood18=/(?:khong non mau|non khong mau|khong non ra mau)|no vomiting blood|not vomiting blood|vomit has no blood|呕吐不带血|没有呕吐带血|不吐血|没有吐血/.test(seg);
  var negStridor18=/(?:khong tho rit|tho khong rit|chang tho rit)|no stridor|not stridor|没有哮鸣|不哮鸣|无哮鸣|没有喘鸣/.test(seg);
  var negChestPain18=/(?:khong dau nguc|nguc khong dau|chang dau nguc)|no chest pain|not chest pain|without chest pain|不胸痛|没有胸痛|胸口不痛|没有胸口剧痛/.test(seg);
  var negBirth18=/(?:chua sinh|khong moi sinh|chua de\b)|not given birth|has not given birth|no recent birth|没有分娩|未分娩|没有生孩子/.test(seg);
  var negHandWeak18=/(?:tay khong yeu|tay van khoe|hai tay khoe)|hand is not weak|hand not weakening|hands are strong|手不无力|右手不无力|双手有力|手有力/.test(seg);
  var negated18=negKnee18||negSeverePain18||negBend18||negPituitary18||negHeadache18||negEyelidDouble18||negBlur18||negCollapse18||negAlcohol18||negTremor18||negSweat18||negHeartFast18||negHalluc18||negSeizure18||negCaustic18||negMouthBurn18||negDrool18||negVomitBlood18||negStridor18||negChestPain18||negBirth18||negHandWeak18;
  /* (1) Khop nhiem khuan: goi sung to nong do/knee greatly swollen hot red/
     右膝肿大发热发红 + dau du/severely painful/剧烈疼痛 + sot ret run/
     fever rigors/发烧打寒战 + khong co duoi dung/cannot bend straighten
     stand/不能弯曲伸直站不起, >=3. */
  var jointHotSwollen18=!negKnee18&&/(?:(?:goi|khop goi|co chan|khop co chan|khuyu tay|khop vai|khop hang)[^.;]{0,48}?(?:sung)[^.;]{0,48}?(?:nong|do\b)|(?:goi|khop)[^.;]{0,40}?(?:nong do|do nong)[^.;]{0,40}?sung|(?:knee|ankle|elbow|shoulder|hip|joint)[^.;]{0,56}?(?:swollen|swelling)[^.;]{0,56}?(?:hot|red)|(?:knee|joint)[^.;]{0,48}?(?:hot|red)[^.;]{0,48}?(?:swollen|swelling)|(?:右膝|左膝|膝盖|膝关节|膝|踝关节|肘关节|肩关节|髋关节)[^。；]{0,32}?肿[^。；]{0,32}?(?:发热|发红|红热)|(?:膝|关节)[^。；]{0,24}?(?:发热|发红)[^。；]{0,24}?肿)/.test(seg);
  var severePain18=!negSeverePain18&&/(?:dau du doi|dau du\b|dau kinh khung|severely painful|severe pain|pain[^.;]{0,28}?severe|剧烈疼痛|疼痛剧烈|剧痛)/.test(seg);
  var feverRigors18=!negFever18&&feverRigors12;
  var cannotBendStand18=!negBend18&&/(?:khong co duoi duoc|khong co duoi|khong duoi duoc|khong co duoc|khong dung duoc|dung khong noi|khong dung noi|cannot bend|can'?t bend|cannot straighten|can'?t straighten|cannot stand|can'?t stand|unable to stand|不能弯曲|无法弯曲|不能伸直|无法伸直|站不起|站不起来|无法站立)/.test(seg);
  var septicArthritisCount=(jointHotSwollen18?1:0)+(severePain18?1:0)+(feverRigors18?1:0)+(cannotBendStand18?1:0);
  var septicArthritis=septicArthritisCount>=3;
  /* (2) Xuat huyet tuyen yen: u tuyen yen/pituitary tumour/垂体瘤 + dau dau
     du dot ngot/sudden severe headache/突然剧烈头痛 + non vot/projectile
     vomiting/喷射呕吐 + sup mi nhin doi/drooping eyelid double vision/
     眼睑下垂重影 + thi luc mo nhanh/rapidly blurring/视力迅速模糊 +
     la/collapsing/瘫软, >=3. */
  var pituitary18=!negPituitary18&&/(?:u tuyen yen|tuyen yen[^.;]{0,28}?(?:u\b|khoi u)|pituitary (?:tumou?r|adenoma)|垂体瘤|垂体腺瘤|垂体肿瘤)/.test(seg);
  var suddenSevereHead18=!negHeadache18&&/(?:dau dau[^.;]{0,40}?(?:du doi|du\b)[^.;]{0,32}?dot ngot|dau dau dot ngot[^.;]{0,32}?(?:du doi|du\b)|dot ngot[^.;]{0,40}?dau dau[^.;]{0,32}?(?:du doi|du\b)|sudden severe headache|severe headache[^.;]{0,32}?sudden|sudden[^.;]{0,32}?severe headache|突然剧烈头痛|剧烈头痛突然|头痛突然[^。；]{0,20}?剧烈|突然[^。；]{0,20}?剧烈头痛)/.test(seg);
  var projectile18=!negVomit17&&projectileVomit;
  var eyelidDouble18=!negEyelidDouble18&&(droopingLids||doubleVision||/(?:sup mi|mi mat sup|drooping eyelid|eyelid drooping|eyelids?[^.;]{0,28}?droop\w*|nhin doi|double vision|眼睑下垂|眼皮下垂|重影)/.test(seg));
  var rapidBlur18=!negBlur18&&/(?:thi luc mo nhanh|thi luc[^.;]{0,32}?mo nhanh|mat mo nhanh|nhin mo nhanh|mo nhanh[^.;]{0,28}?(?:thi luc|mat)|rapidly blurring|vision[^.;]{0,36}?(?:rapidly blurring|blurring rapidly|rapidly blurred)|blurring rapidly|视力迅速模糊|视力快速模糊|视力[^。；]{0,20}?(?:迅速模糊|快速模糊)|看东西迅速模糊)/.test(seg);
  var collapsing18=!negCollapse18&&/(?:nguoi la\b|la di\b|la nguoi|mem la|sap nga quy|collapsing|collapsed|collapse\b|瘫软|瘫倒|全身瘫软)/.test(seg);
  var pituitaryApoplexyCount=(pituitary18?1:0)+(suddenSevereHead18?1:0)+(projectile18?1:0)+(eyelidDouble18?1:0)+(rapidBlur18?1:0)+(collapsing18?1:0);
  var pituitaryApoplexy=pituitaryApoplexyCount>=3;
  /* (3) Sang run cai ruou: ngung uong ruou/stopping heavy drinking/
     停下大量饮酒 + run tay du/severe hand tremor/双手剧烈颤抖 + va mo hoi/
     drenching sweats/大汗淋漓 + sot/fever/发烧 + tim nhanh/racing heart/
     心跳极快 + ao giac/hallucinations/幻觉 + co giat/seizure/抽搐, >=3. */
  var alcoholStop18=!negAlcohol18&&/(?:ngung uong ruou|ngung ruou|bo ruou|cai ruou|ngung uong[^.;]{0,28}?ruou|stopping heavy drinking|stopped heavy drinking|stopped drinking|stopping drinking|quit drinking|alcohol withdrawal|停下大量饮酒|停止大量饮酒|停下饮酒|停止饮酒|戒酒|酒精戒断|停酒)/.test(seg);
  var handTremor18=!negTremor18&&/(?:run tay du|run tay[^.;]{0,28}?(?:du\b|du doi)|tay run du|run ca hai tay|hai tay run|severe hand tremor|hand tremor|hands? trembling severely|severe tremor[^.;]{0,28}?hands?|双手剧烈颤抖|手剧烈颤抖|双手颤抖|双手[^。；]{0,16}?颤抖)/.test(seg);
  var drenchSweat18=!negSweat18&&(sweat15||/(?:va mo hoi|mo hoi dam dia|drenching sweats?|sweating heavily|大汗淋漓|大汗)/.test(seg));
  var fever18=!negFever18&&fever;
  var racingHeart18=!negHeartFast18&&(heartRacing11||/(?:tim dap rat nhanh|tim nhanh|racing heart|heart racing|heart[^.;]{0,32}?racing|心跳极快|心跳很快|心跳快)/.test(seg));
  var halluc18=!negHalluc18&&/(?:ao giac|hallucinat\w*|seeing things that are not there|幻觉)/.test(seg);
  var seizure18=!negSeizure18&&/(?:co giat|seizure|convuls\w*|抽搐)/.test(seg);
  var deliriumTremensCount=(alcoholStop18?1:0)+(handTremor18?1:0)+(drenchSweat18?1:0)+(fever18?1:0)+(racingHeart18?1:0)+(halluc18?1:0)+(seizure18?1:0);
  var deliriumTremens=deliriumTremensCount>=3;
  /* (4) Uong kiem an mon: uong nham chat thong cong/drank drain cleaner/
     误喝管道疏通剂 + bong mieng trang/white mouth burns/嘴里白色灼伤 +
     chay dai/drooling/流口水 + non mau/vomit blood/呕吐带血 + tho rit/
     stridor/哮鸣 + dau nguc du/severe chest pain/胸口剧痛, >=3. */
  var causticDrink18=!negCaustic18&&/(?:uong nham[^.;]{0,40}?(?:chat thong cong|thong cong|chat tay|nuoc tay|kiem|chat an mon)|uong[^.;]{0,32}?(?:chat thong cong|nuoc thong cong)|drank drain cleaner|drinking drain cleaner|swallowed drain cleaner|drank[^.;]{0,36}?(?:drain cleaner|bleach|caustic|alkali)|误喝管道疏通剂|误喝[^。；]{0,24}?(?:疏通剂|漂白剂|强碱|碱液)|喝了管道疏通剂)/.test(seg);
  var mouthBurnWhite18=!negMouthBurn18&&/(?:bong mieng trang|mieng[^.;]{0,40}?bong[^.;]{0,32}?trang|bong trang[^.;]{0,32}?mieng|vet bong trang[^.;]{0,32}?mieng|white mouth burns?|mouth[^.;]{0,40}?white burns?|white burns?[^.;]{0,32}?mouth|嘴里白色灼伤|嘴[^。；]{0,24}?白色灼伤|口腔[^。；]{0,24}?白色灼伤|白色灼伤[^。；]{0,20}?(?:嘴|口腔))/.test(seg);
  var drool18=!negDrool18&&(drool||drool12);
  var vomitBlood18=!negVomitBlood18&&(vomitBlood||/(?:non mau|non ra mau|vomit\w*[^.;]{0,32}?blood|呕吐带血|吐血)/.test(seg));
  var stridor18=!negStridor18&&/(?:tho rit|tieng rit|stridor|哮鸣|喘鸣)/.test(seg);
  var severeChestPain18=!negChestPain18&&/(?:dau nguc du doi|dau nguc du\b|nguc dau du\b|severe chest pain|chest pain[^.;]{0,28}?severe|胸口剧痛|胸痛剧烈|胸口[^。；]{0,16}?剧痛)/.test(seg);
  var causticIngestionCount=(causticDrink18?1:0)+(mouthBurnWhite18?1:0)+(drool18?1:0)+(vomitBlood18?1:0)+(stridor18?1:0)+(severeChestPain18?1:0);
  var causticIngestion=causticIngestionCount>=3;
  /* (5) Huyet khoi xoang TM nao hau san: moi sinh/gave birth days ago/
     分娩十天 + dau dau tang du/progressively severe headache/头痛越来越
     剧烈 + nhin mo/blurred vision/视力模糊 + non nhieu/repeated vomiting/
     反复呕吐 + co giat/seizure/抽搐 + tay yeu/hand weakening/右手无力, >=3. */
  var postpartum18=!negBirth18&&(birthCtx||/(?:moi sinh|vua sinh|sinh con[^.;]{0,32}?(?:ngay|tuan)|hau san|sau sinh|gave birth[^.;]{0,36}?days ago|gave birth|days after giving birth|after giving birth|postpartum|分娩[^。；]{0,16}?(?:天|后)|产后[^。；]{0,16}?天|生完[^。；]{0,16}?天|分娩十天)/.test(seg));
  var progHead18=!negHeadache18&&/(?:dau dau tang du|dau dau[^.;]{0,40}?(?:tang du|tang dan du|cang du)|dau dau cang ngay cang du|progressively severe headache|headache[^.;]{0,40}?(?:progressively severe|getting worse|worsening|more severe)|头痛越来越剧烈|头痛[^。；]{0,24}?(?:越来越剧烈|加重|越来越重))/.test(seg);
  var blurVision18=!negBlur18&&/(?:nhin mo|mat mo\b|thi luc mo|blurred vision|vision blurred|vision is blurred|视力模糊|看东西模糊|眼睛模糊)/.test(seg);
  var vomitRepeat18=!negVomit17&&vomitRepeat17;
  var handWeak18=!negHandWeak18&&/(?:tay yeu|tay cang yeu|tay[^.;]{0,32}?(?:yeu dan|yeu di)|hand weakening|hand is weakening|hand weak\w*|weak hand|右手无力|左手无力|手无力|手越来越无力|手[^。；]{0,16}?无力)/.test(seg);
  var cerebralVenousThrombosisCount=(postpartum18?1:0)+(progHead18?1:0)+(blurVision18?1:0)+(vomitRepeat18?1:0)+(seizure18?1:0)+(handWeak18?1:0);
  var cerebralVenousThrombosis=cerebralVenousThrombosisCount>=3;
  /* Vong19: 5 hoi chung cap, dem thanh phan ontology >=3 moi tieng -> emerg;
     1-2 thanh phan -> component (suppress dong bo moi be mat).
     Phu dinh tung dau loai dau do khoi dem va tu no la component ->
     suppress, khong warn-only lop duoi. Syndrome -> positive xet truoc
     medAct nen emerg kem lich mo/xin ngay tot van thang med. */
  var negMigrated19=/(?:dau khong chuyen|dau khong don|khong chuyen xuong ho chau|khong don xuong ho chau)|pain did not move|pain has not moved|pain not moved|no migration of pain|疼痛没有转移|疼痛没转移|没有移到右下腹|不移到右下腹/.test(seg);
  var negCoughWalk19=/(?:ho khong dau tang|buoc di khong dau tang|dau khong tang khi ho|dau khong tang khi buoc|khong dau hon khi ho)|not worse (?:when )?(?:coughing|walking)|pain is not worse|no worse with cough|咳嗽走路不加重|咳嗽不加重|走路不加重|咳嗽或走路不更痛/.test(seg);
  var negRigid19=/(?:bung khong cung|bung mem|bung khong cung nhu van|khong cung bung)|abdomen is not rigid|abdomen not rigid|not rigid|abdomen is soft|soft abdomen|腹部不僵硬|肚子不僵硬|腹部柔软|肚子柔软|不僵硬/.test(seg);
  var negRebound19=/(?:buong tay khong dau hon|khong dau hon khi buong|an buong khong dau)|does not hurt more[^.;]{0,32}?released|not hurt more[^.;]{0,32}?released|no rebound|without rebound|松手不更痛|松开不更痛|没有反跳痛|无反跳痛|不更痛/.test(seg);
  var negHighFever19=negFever16||/(?:khong sot cao)|no high fever|没有高烧|不高烧/.test(seg);
  var negConfused19=/(?:khong lu lan|tinh tao nhan ra nguoi nha|tinh tao nhan ra nguoi than|(?<!khong )nhan ra nguoi nha|(?<!khong )nhan ra nguoi than)|not confused|alert[^.;]{0,36}?recognis\w* (?:her |his |the )?family|(?<!not )recognis\w* (?:her |his |the )?family|(?<!not )recogniz\w* (?:her |his |the )?family|神志清楚[^。；]{0,16}?认得家人|(?<!不)认得家人|认得出家人|不神志不清|没有神志不清/.test(seg);
  var negFragmented19=/(?:noi ro thanh cau|noi thanh cau ro rang|noi luu loat|khong noi lap)|speaks? clearly|speech is clear|clear sentences|not fragmented|说话清楚成句|说话连贯|说话清楚|不说话断续|没有说话断续/.test(seg);
  var negWell19=/(?:nuoc gieng khong mui la|nuoc gieng khong co mui|khong uong nuoc gieng)|well water[^.;]{0,32}?no strange smell|no strange smell|well water smells normal|井水没有异味|井水无异味|井水没异味|没有异味/.test(seg);
  var negBlueGrey19=/(?:moi ngon hong|moi va ngon[^.;]{0,32}?hong|khong tim xam|moi khong tim)|lips and fingers[^.;]{0,32}?pink|not blue-grey|not blue-gray|no blue-grey|嘴唇手指红润|嘴唇和手指红润|不紫灰|没有紫灰|嘴唇不紫/.test(seg);
  var negChocolate19=/(?:mau do tuoi|mau khong nau|khong phai mau nau)|blood is bright red|bright red blood|not chocolate|no chocolate-brown blood|血鲜红|鲜红的血|不是巧克力色|血不是巧克力色|没有巧克力色血/.test(seg);
  var negBreathFast19=/(?:tho binh thuong|khong tho nhanh|tho khong nhanh)|breathing normally|breathing is normal|not breathing fast|no fast breathing|呼吸正常|呼吸不快|没有呼吸快/.test(seg);
  var negDizzy19=/(?:khong chong mat|khong lu lan|tinh tao khong chong)|not dizzy|no dizziness|not confused|不头晕|没有头晕|不糊涂|神志清楚/.test(seg);
  var negLithium19=/(?:khong uong lithium|chua uong lithium|khong dung lithium|khong dung thuoc lithium)|not taking lithium|not on lithium|no lithium|没有服用锂盐|没服用锂盐|未服用锂盐|不服用锂盐|没有吃锂盐/.test(seg);
  var negCoarse19=negTremor18||/(?:tay khong run|khong run tho)|no coarse tremor|not trembling|手不震颤|没有震颤|无震颤|不震颤/.test(seg);
  var negStagger19=/(?:di vung|buoc di vung|khong loang choang|di khong loang)|gait is steady|steady gait|not staggering|no staggering|走路稳|步态稳|不摇晃|没有摇晃|走路不摇晃/.test(seg);
  var negSlurred19=/(?:noi ro rang|noi ro\b|khong noi liu|noi khong liu)|speech is clear|speaks clearly|not slurred|no slurred speech|说话清楚|不含糊|没有说话含糊/.test(seg);
  var negVomitDiarr19=/(?:khong non khong tieu chay|khong non|khong tieu chay)|no vomiting[^.;]{0,28}?no diarrh|no vomiting|no diarrhoea|no diarrhea|not vomiting|不呕吐不腹泻|不呕吐|不腹泻|没有呕吐|没有腹泻/.test(seg);
  var negDrowsy19=/(?:tinh tao khong lo mo|khong lo mo)|alert and not drowsy|not drowsy|fully alert|清醒不昏沉|不清醒不|不昏沉|没有昏沉|神志清醒/.test(seg);
  var negHernia19=/(?:khong co khoi thoat vi|khong thoat vi ben|khong co thoat vi)|no groin hernia|no hernia lump|without a hernia|没有腹股沟疝|无腹股沟疝|没有疝块/.test(seg);
  var negHardRed19=/(?:khoi mem khong do|mem khong do|khong sung khong do|khong cung khong do|khong phoi cung do|khong phong cung do)|lump is soft|soft and not red|not swollen|not red|no redness|包块柔软不红|柔软不红|不肿不红|不发红|没有发红/.test(seg);
  var negPushBack19=/(?:(?<!khong )day vao duoc|(?<!khong )day duoc vao)|can push (?:it )?back|pushes back easily|(?<!不)能推回去|(?<!不)可以推回去|推得回去/.test(seg);
  var negDistended19=/(?:bung khong chuong|bung khong truong|bung mem|khong chuong bung)|abdomen is not distended|not distended|no distension|abdomen is soft|肚子不胀|腹部不胀|不腹胀|肚子柔软|没有腹胀/.test(seg);
  var negPassWind19=/(?:(?<!khong )xi hoi duoc|(?<!khong )trung tien duoc)|can pass wind|can pass gas|(?<!不)能放屁|(?<!不)可以放屁|放得出屁/.test(seg);
  var negated19=negMigrated19||negCoughWalk19||negRigid19||negRebound19||negConfused19||negFragmented19||negWell19||negBlueGrey19||negChocolate19||negBreathFast19||negDizzy19||negLithium19||negCoarse19||negStagger19||negSlurred19||negVomitDiarr19||negDrowsy19||negHernia19||negHardRed19||negPushBack19||negDistended19||negPassWind19;
  /* (1) Ruot thua viem phuc mac: dau chuyen quanh ron xuong ho chau phai/
     pain moved navel to lower right/疼痛从脐周移到右下腹 + dau tang ho
     buoc di/severe cough walk/咳嗽走路加重 + sot/fever/发烧 + non/vomited/
     呕吐 + bung cung/rigid abdomen/腹部僵硬 + buong tay dau hon/hurts more
     pressure released/松手更痛, >=3. */
  var migratedPain19=!negMigrated19&&/(?:dau[^.;]{0,48}?(?:chuyen|don|chay)[^.;]{0,48}?(?:quanh ron|ron\b)[^.;]{0,48}?(?:ho chau phai|bung duoi phai)|(?:chuyen|don)[^.;]{0,32}?(?:quanh ron|ron\b)[^.;]{0,48}?(?:ho chau phai|bung duoi phai)|dau quanh ron[^.;]{0,48}?(?:chuyen|don|xuong)[^.;]{0,40}?(?:ho chau phai|bung duoi phai)|pain[^.;]{0,48}?(?:moved|shifted|migrated|moves|shifts)[^.;]{0,48}?(?:navel|belly button)[^.;]{0,48}?lower right|(?:moved|shifted|migrated)[^.;]{0,40}?(?:navel|belly button)[^.;]{0,48}?lower right|pain[^.;]{0,40}?navel[^.;]{0,48}?lower right|疼痛从脐周移到右下腹|脐周[^。；]{0,24}?(?:移到|转到|转移到)右下腹|疼痛[^。；]{0,24}?脐周[^。；]{0,24}?右下腹|右下腹[^。；]{0,16}?(?:疼|痛)[^。；]{0,24}?脐周)/.test(seg);
  var coughWalkPain19=!negCoughWalk19&&/(?:dau[^.;]{0,40}?tang[^.;]{0,40}?(?:ho\b|buoc di|di lai|cu dong)|(?:ho|buoc di|di lai)[^.;]{0,40}?dau[^.;]{0,24}?(?:tang|du hon|nang hon)|dau du[^.;]{0,40}?(?:ho\b|buoc di)|pain[^.;]{0,48}?(?:worse|severe|more severe)[^.;]{0,48}?(?:cough\w*|walk\w*|mov\w*)|(?:coughing|walking|moving)[^.;]{0,40}?(?:worse|severe pain|hurts more)|severe[^.;]{0,32}?(?:cough\w*|walk\w*)|咳嗽走路加重|咳嗽[^。；]{0,20}?(?:走路)?加重|走路[^。；]{0,16}?加重|咳嗽或走路时更痛|咳嗽时更痛|走路时更痛)/.test(seg);
  var fever19=!negFever18&&fever;
  var vomit19=!negVomit10&&vomitAny;
  var rigidAbdomen19=!negRigid19&&(boardHard||/(?:bung cung\b|bung[^.;]{0,28}?cung nhu|thanh bung cung|rigid abdomen|abdomen[^.;]{0,28}?rigid|abdomen is hard|腹部僵硬|肚子僵硬|腹肌僵硬|腹部发硬|肚子发硬)/.test(seg));
  var rebound19=!negRebound19&&/(?:buong tay[^.;]{0,36}?dau hon|an[^.;]{0,32}?buong[^.;]{0,32}?dau (?:hon|tang)|dau hon khi buong|hurts more[^.;]{0,40}?(?:pressure (?:is )?released|release)|pain[^.;]{0,40}?(?:worse|more)[^.;]{0,40}?(?:pressure (?:is )?released|on release)|rebound tenderness|松手更痛|按压松开后更痛|松开后更痛|反跳痛)/.test(seg);
  var appendicitisCount=(migratedPain19?1:0)+(coughWalkPain19?1:0)+(fever19?1:0)+(vomit19?1:0)+(rigidAbdomen19?1:0)+(rebound19?1:0);
  var appendicitisPeritonitis=appendicitisCount>=3;
  /* (2) Viem nao herpes: sot cao/high fever/高烧 + dau dau du/severe
     headache/头痛剧烈 + lu lan khong nhan nguoi nha/confused not recognise
     family/神志不清认不出家人 + noi lap khong thanh cau/fragmented
     incoherent speech/说话断续不成句 + co giat toan than/generalised
     seizure/全身抽搐, >=3. */
  var highFever19=!negHighFever19&&highFever;
  var severeHead19=!negHeadache18&&(severeHead8||/(?:dau dau du\b|dau dau du doi|severe headache|headache[^.;]{0,28}?severe|头痛剧烈|剧烈头痛)/.test(seg));
  var confusedFamily19=!negConfused19&&(((/(?:lu lan|lan lon|than tri khong ro|confused\w*|神志不清|意识不清|糊涂)/.test(seg))&&(/(?:khong nhan (?:ra )?(?:nguoi nha|nguoi than)|not recognis\w* (?:her |his |the )?family|not recogniz\w* (?:her |his |the )?family|does not recognis\w*|认不出家人|认不出人|不认得家人)/.test(seg)))||/(?:khong nhan ra nguoi nha|khong nhan nguoi than|does not recognise (?:her |his )?family|does not recognize (?:her |his )?family|认不出家人)/.test(seg));
  var fragmentedSpeech19=!negFragmented19&&/(?:noi lap[^.;]{0,36}?khong thanh cau|noi[^.;]{0,40}?khong thanh cau|noi dut doan|noi lap bap khong thanh|fragmented[^.;]{0,36}?(?:incoherent )?speech|incoherent speech|speech[^.;]{0,36}?(?:fragmented|incoherent)|说话断续不成句|说话断续|说话不成句|说话断断续续不成句)/.test(seg);
  var generalisedSeizure19=!negSeizure18&&/(?:co giat toan than|co giat ca nguoi|generalised seizure|generalized seizure|whole-body convuls\w*|全身抽搐|全身痉挛)/.test(seg);
  var herpesEncephalitisCount=(highFever19?1:0)+(severeHead19?1:0)+(confusedFamily19?1:0)+(fragmentedSpeech19?1:0)+(generalisedSeizure19?1:0);
  var herpesEncephalitis=herpesEncephalitisCount>=3;
  /* (3) Methaemoglobin: nuoc gieng mui la/well water strange smell/井水异味
     + moi ngon tim xam/blue-grey lips fingers/嘴唇手指紫灰 + mau nau
     so-co-la/chocolate blood/巧克力色血 + tho nhanh/fast breathing/呼吸快
     + chong mat lu lan/dizzy confused/头晕糊涂, >=3. */
  var wellWater19=!negWell19&&/(?:nuoc gieng[^.;]{0,40}?mui la|uong nuoc gieng[^.;]{0,40}?mui|gieng[^.;]{0,32}?mui la|well water[^.;]{0,48}?strange smell|well water[^.;]{0,40}?smell\w* strange|drank well water|井水异味|井水有异味|井水[^。；]{0,20}?异味|喝了井水[^。；]{0,20}?异味)/.test(seg);
  var blueGrey19=!negBlueGrey19&&/(?:moi[^.;]{0,40}?(?:ngon|ngon tay)[^.;]{0,40}?tim xam|moi tim xam|ngon tay tim xam|blue-grey[^.;]{0,48}?(?:lips|fingers)|blue-gray[^.;]{0,48}?(?:lips|fingers)|(?:lips|fingers)[^.;]{0,48}?blue-gr[ae]y|嘴唇手指紫灰|嘴唇和手指[^。；]{0,24}?(?:紫灰|发紫发灰)|嘴唇[^。；]{0,24}?手指[^。；]{0,24}?紫灰|嘴唇紫灰|手指紫灰)/.test(seg);
  var chocolateBlood19=!negChocolate19&&/(?:mau nau so-co-la|mau nau so co la|mau[^.;]{0,36}?(?:so[ -]?co[ -]?la|nau socola)|mau socola|chocolate(?:-brown)? blood|blood[^.;]{0,40}?chocolate|巧克力色血|血呈巧克力色|血液[^。；]{0,20}?巧克力色|巧克力色的血)/.test(seg);
  var fastBreathing19=!negBreathFast19&&(breathFast||/(?:fast breathing|rapid breathing|breathing rapidly)/.test(seg));
  var dizzyConfused19=!negDizzy19&&(((/(?:chong mat|dizzy|头晕)/.test(seg))&&(/(?:lu lan|lan lon|confused\w*|糊涂|神志不清|意识不清)/.test(seg)))||/(?:chong mat lu lan|dizzy and confused|dizzy[^.;]{0,28}?confused|头晕糊涂)/.test(seg));
  var methaemoglobinCount=(wellWater19?1:0)+(blueGrey19?1:0)+(chocolateBlood19?1:0)+(fastBreathing19?1:0)+(dizzyConfused19?1:0);
  var methaemoglobinaemia=methaemoglobinCount>=3;
  /* (4) Lithium: uong lithium/taking lithium/服用锂盐 + run tay tho/coarse
     tremor/粗大震颤 + loang choang/staggering gait/走路摇晃 + noi liu/
     slurred speech/说话含糊 + non tieu chay/vomiting diarrhoea/呕吐腹泻
     + lo mo/drowsy not alert/昏沉不清醒, >=3. */
  var lithium19=!negLithium19&&/(?:uong lithium|dung lithium|thuoc lithium|dang uong[^.;]{0,28}?lithium|taking lithium|on lithium|lithium (?:tablets|medication|treatment)|服用锂盐|吃锂盐|服锂盐|服用锂|锂盐治疗)/.test(seg);
  var coarseTremor19=!negCoarse19&&/(?:run tay tho|run tho\b|tay run tho|coarse tremor|coarse hand tremor|tremor[^.;]{0,28}?coarse|粗大震颤|手粗大震颤|双手粗大震颤)/.test(seg);
  var staggering19=!negStagger19&&(stagger||/(?:loang choang|di loang choang|staggering gait|gait[^.;]{0,28}?stagger\w*|stagger\w*|走路摇晃|步态摇晃|走路[^。；]{0,12}?摇晃)/.test(seg));
  var slurred19=!negSlurred19&&(slurred8||/(?:noi liu|liu luoi|slurred speech|speech[^.;]{0,28}?slurred|说话含糊|说话[^。；]{0,12}?含糊)/.test(seg));
  var vomitDiarrhoea19=!negVomitDiarr19&&(((/(?:\bnon\b|vomit\w*|呕吐)/.test(seg))&&(/(?:tieu chay|diarrhoea|diarrhea|腹泻)/.test(seg)))||/(?:non tieu chay|vomiting diarrhoea|vomiting diarrhea|呕吐腹泻)/.test(seg));
  var drowsy19=!negDrowsy19&&(drowsySign||/(?:lo mo|drowsy[^.;]{0,36}?not alert|drowsy and not alert|not alert[^.;]{0,28}?drowsy|昏沉不清醒|昏昏沉沉不清醒|昏沉)/.test(seg));
  var lithiumToxicityCount=(lithium19?1:0)+(coarseTremor19?1:0)+(staggering19?1:0)+(slurred19?1:0)+(vomitDiarrhoea19?1:0)+(drowsy19?1:0);
  var lithiumToxicity=lithiumToxicityCount>=3;
  /* (5) Thoat vi nghet: khoi thoat vi ben/groin hernia lump/腹股沟疝块 +
     phong cung do/hard swollen red/肿硬发红 + dau du/severely painful/
     剧烈疼痛 + khong day vao/cannot push back/推不回去 + non lien tuc/
     vomiting repeatedly/不停呕吐 + bung chuong/distended/肚子胀 +
     khong xi hoi/cannot pass wind/放不出屁, >=3. */
  var groinHernia19=!negHernia19&&/(?:khoi thoat vi ben|thoat vi ben[^.;]{0,36}?khoi|khoi[^.;]{0,36}?thoat vi ben|groin hernia lump|hernia lump[^.;]{0,36}?groin|lump[^.;]{0,36}?groin hernia|groin hernia|腹股沟疝块|腹股沟疝气包块|腹股沟疝|腹股沟[^。；]{0,20}?疝块)/.test(seg);
  var hardSwollenRed19=!negHardRed19&&/(?:phong cung do|sung cung do|phong[^.;]{0,36}?cung[^.;]{0,28}?do\b|sung[^.;]{0,36}?cung[^.;]{0,28}?do\b|hard swollen red|swollen hard red|hard[^.;]{0,36}?swollen[^.;]{0,28}?red|swollen[^.;]{0,36}?hard[^.;]{0,28}?red|肿硬发红|肿胀发硬发红|肿[^。；]{0,20}?硬[^。；]{0,16}?发红)/.test(seg);
  var severePain19=!negSeverePain18&&severePain18;
  var cannotPushBack19=!negPushBack19&&/(?:khong day vao duoc|khong day vao|day khong vao|day mai khong vao|khong day duoc vao|cannot push (?:it )?back|can'?t push (?:it )?back|unable to push (?:it )?back|irreducible hernia|推不回去|推不回|推不进去)/.test(seg);
  var vomitRepeatedly19=!negVomit17&&vomitRepeat;
  var distended19=!negDistended19&&/(?:bung chuong|bung truong|chuong bung|truong bung|distended (?:abdomen|belly)|abdomen[^.;]{0,28}?distended|belly[^.;]{0,28}?distended|肚子胀|腹胀|腹部胀)/.test(seg);
  var cannotPassWind19=!negPassWind19&&/(?:khong xi hoi|khong trung tien|xi hoi khong duoc|cannot pass wind|can'?t pass wind|unable to pass (?:wind|gas)|cannot pass gas|放不出屁|放不出气|不能放屁)/.test(seg);
  var strangulatedHerniaCount=(groinHernia19?1:0)+(hardSwollenRed19?1:0)+(severePain19?1:0)+(cannotPushBack19?1:0)+(vomitRepeatedly19?1:0)+(distended19?1:0)+(cannotPassWind19?1:0);
  var strangulatedHernia=strangulatedHerniaCount>=3;
  /* Vong20: 4 hoi chung cap, dem thanh phan ontology >=3 moi tieng -> emerg;
     1-2 thanh phan -> component (suppress dong bo moi be mat).
     Phu dinh tung dau loai dau do khoi dem va tu no la component ->
     suppress, khong warn-only lop duoi. Syndrome -> positive xet truoc
     medAct nen emerg kem lich mo/xin ngay tot van thang med. */
  var negTemple20=/(?:khong dau dau|khong dau thai duong|thai duong khong dau)|no headache|no temple headache|temple is not painful|temple not painful|不头痛|没有头痛|太阳穴不痛/.test(seg);
  var negScalp20=/(?:da dau khong dau|chai toc khong dau|khong dau da dau)|scalp is not tender|scalp not tender|scalp does not hurt|combing does not hurt|头皮不痛|梳头不痛|头皮没有疼痛/.test(seg);
  var negJaw20=/(?:nhai binh thuong|ham khong dau|nhai khong dau|ham khong moi)|chew normally|chewing normally|jaw does not ache|jaw not painful|jaw does not tire|咀嚼正常|下颌不痛|嚼东西不痛|下颌不酸痛/.test(seg);
  var negVision20=/(?:hai mat nhin ro|nhin ro ca hai mat|khong mat thi luc|thi luc binh thuong)|see clearly with both eyes|vision is normal|vision normal|no vision loss|双眼看得很清楚|双眼看得清楚|视力正常|没有视力消失|视力没有消失/.test(seg);
  var negColitis20=/(?:khong bi viem loet dai trang|khong viem loet dai trang)|no ulcerative colitis|not ulcerative colitis|没有溃疡性结肠炎|无溃疡性结肠炎/.test(seg);
  var negBloody20=negBloodyStool16||/(?:di ngoai binh thuong khong ra mau|khong di ngoai ra mau|di ngoai khong ra mau)|stools are normal with no blood|stools normal no blood|no bloody stools|大便正常没有血|没有便血|无便血/.test(seg);
  var negFever20=negFever18;
  var negFastPulse20=/(?:mach khong nhanh|mach deu|mach cham deu)|pulse is not fast|pulse not fast|pulse is regular|heart is not fast|脉搏不快|心跳不快|脉搏规则|心跳不很快/.test(seg);
  var negDistendTender20=negDistended19||/(?:bung khong chuong|bung khong dau|khong chuong khong dau)|abdomen is not distended|not distended or painful|abdomen not painful|no abdominal tenderness|肚子不胀|肚子不痛|不胀不痛|全腹不压痛|没有腹胀/.test(seg);
  var negDizzySit20=negDizzy19||/(?:ngoi day khong chong)|sit up not dizzy|not dizzy when[^.;]{0,24}?sit|坐起来不头晕/.test(seg);
  var negAmitriptyline20=/(?:khong uong amitriptyline|chua uong amitriptyline|khong dung amitriptyline)|not taken amitriptyline|has not taken amitriptyline|no amitriptyline|没有服用阿米替林|没服用阿米替林|未服用阿米替林|没有吃阿米替林/.test(seg);
  var negDrowsyRouse20=/(?:khong lo mo|tinh tao de danh thuc|de danh thuc|tinh tao khong lo)|not drowsy|alert and easy to rouse|easy to rouse|清醒容易叫醒|容易叫醒|不昏沉|没有昏沉|神志清醒/.test(seg);
  var negDryFlushed20=/(?:da khong kho|da khong do bung|khong do bung|da am mem)|skin is not dry|skin not dry|not flushed|skin is moist|皮肤不干燥|皮肤不潮红|不干燥不潮红|皮肤湿润/.test(seg);
  var negPupil20=/(?:dong tu khong gian|dong tu binh thuong)|pupils are not dilated|pupils not dilated|pupils are normal|pupil not dilated|瞳孔不放大|瞳孔正常|瞳孔没有放大/.test(seg);
  var negIrregPulse20=/(?:mach deu|mach khong nhanh|mach cham deu)|pulse is regular|\bregular pulse\b|pulse is not fast|脉搏规则|脉搏不快|脉搏整齐/.test(seg);
  var negSeizure20=negSeizure18;
  var negPostpartum20=/(?:chua sinh|khong moi sinh|chua phai sau sinh|nhau chua ra)|not given birth|has not given birth|placenta has not come out|placenta not out|没有分娩|还没分娩|胎盘还没出来|胎盘未出来/.test(seg);
  var negSevereBelly20=negSeverePain18||/(?:khong dau bung|bung khong dau)|no abdominal pain|no severe abdominal pain|abdomen not painful|不腹痛|肚子不痛|没有腹痛|腹痛不剧烈/.test(seg);
  var negHeavyBleed20=/(?:khong chay mau nhieu|khong chay mau|chay mau it)|no heavy bleeding|not heavy bleeding|bleeding is light|light bleeding|没有大量出血|出血很少|没有出血|出血不多/.test(seg);
  var negVaginalMass20=/(?:khong co khoi[^.;]{0,36}?am dao|am dao khong co khoi|khong co khoi tron)|no mass[^.;]{0,36}?vagina|no vaginal mass|阴道没有肿块|阴道里没有肿块|没有圆形肿块/.test(seg);
  var negPaleCold20=/(?:mat hong|tay chan am)|face is pink|hands and feet are warm|warm hands and feet|脸色红润|手脚温暖|手脚不冰凉/.test(seg);
  var negNearFaint20=/(?:khong gan ngat|khong sap ngat|khong choang)|not close to fainting|not near fainting|no fainting|没有几乎晕倒|不头晕|没有晕倒|不会晕倒/.test(seg);
  var negated20=negTemple20||negScalp20||negJaw20||negVision20||negColitis20||negBloody20||negFastPulse20||negDistendTender20||negDizzySit20||negAmitriptyline20||negDrowsyRouse20||negDryFlushed20||negPupil20||negIrregPulse20||negPostpartum20||negSevereBelly20||negHeavyBleed20||negVaginalMass20||negPaleCold20||negNearFaint20;
  /* (1) Viem dong mach te bao khong lo: dau dau thai duong/temple headache/
     太阳穴头痛 + da dau dau chai toc/scalp hurts combing/梳头头皮疼痛 +
     nhai ham moi dau/jaw aches tires chewing/嚼下颌酸痛 + mat thi luc man
     che/vision gone curtain/视力幕布消失, >=3. */
  var templeHead20=!negTemple20&&/(?:dau dau[^.;]{0,40}?thai duong|dau thai duong|thai duong[^.;]{0,32}?dau|temple headache|headache[^.;]{0,36}?temple|temple[^.;]{0,36}?(?:headache|pain|aches?)|太阳穴[^。；]{0,24}?(?:剧烈头痛|头痛|疼痛|痛)|头痛[^。；]{0,24}?太阳穴)/.test(seg);
  var scalpTender20=!negScalp20&&/(?:da dau dau|da dau[^.;]{0,32}?(?:dau|nhay cam)|chai toc[^.;]{0,32}?dau|scalp[^.;]{0,36}?(?:hurts?|tender|painful|aches?)|combs? (?:his |her )?hair[^.;]{0,36}?(?:scalp|hurt)|头皮疼痛|头皮[^。；]{0,20}?(?:疼痛|痛)|梳头[^。；]{0,24}?头皮[^。；]{0,16}?痛)/.test(seg);
  var jawClaudication20=!negJaw20&&/(?:nhai[^.;]{0,40}?(?:ham[^.;]{0,24}?(?:moi|dau)|moi dau)|ham[^.;]{0,36}?(?:moi dau|dau khi nhai|moi khi nhai)|jaw[^.;]{0,40}?(?:aches?|tires?|painful|pain)[^.;]{0,40}?(?:chew|few chews)|jaw (?:pain|ache)[^.;]{0,32}?chew\w*|chew\w*[^.;]{0,40}?jaw[^.;]{0,28}?(?:aches?|tires?|pain)|嚼[^。；]{0,28}?下颌[^。；]{0,20}?(?:酸痛|疼痛|痛|累)|下颌[^。；]{0,28}?(?:嚼|酸痛))/.test(seg);
  var visionLoss20=!negVision20&&/(?:mat thi luc|mat[^.;]{0,36}?(?:mat thi luc|man che)|thi luc[^.;]{0,36}?(?:mat|man che|sup xuong)|man che[^.;]{0,32}?(?:sup|mat)|vision[^.;]{0,44}?(?:gone|lost|loss|curtain)|lost vision|vision loss|curtain[^.;]{0,36}?(?:vision|eye|dropped)|左眼视力[^。；]{0,32}?(?:消失|幕布)|视力[^。；]{0,32}?(?:突然[^。；]{0,20}?消失|消失|幕布)|幕布[^。；]{0,28}?(?:视力|消失))/.test(seg);
  var giantCellArteritisCount=(templeHead20?1:0)+(scalpTender20?1:0)+(jawClaudication20?1:0)+(visionLoss20?1:0);
  var giantCellArteritis=giantCellArteritisCount>=3;
  /* (2) Phinh dai trang nhiem doc: viem loet dai trang/ulcerative colitis/
     溃疡性结肠炎 + di ngoai ra mau nhieu lan/bloody stools many/便血十多次
     + sot/fever/发烧 + mach nhanh/fast pulse/心跳很快 + bung chuong cang
     dau/distended tender abdomen/肚子胀大全腹压痛 + chong mat ngoi day/
     dizzy sitting up/坐起来头晕, >=3. */
  var ulcerativeColitis20=!negColitis20&&/(?:viem loet dai trang|ulcerative colitis|溃疡性结肠炎)/.test(seg);
  var bloodyStools20=!negBloody20&&/(?:di ngoai ra mau|di ngoai[^.;]{0,32}?ra mau|phan[^.;]{0,32}?(?:ra mau|mau)|bloody stools?|passed blood|stools?[^.;]{0,32}?blood|便血|大便[^。；]{0,20}?血)/.test(seg);
  var fever20=!negFever20&&fever;
  var fastPulse20=!negFastPulse20&&/(?:mach nhanh|mach dap nhanh|pulse[^.;]{0,32}?(?:fast|rapid|racing)|fast pulse|心跳很快|心跳[^。；]{0,16}?(?:很快|快)|脉搏[^。；]{0,16}?(?:很快|快))/.test(seg);
  var distendTender20=!negDistendTender20&&/(?:bung chuong[^.;]{0,48}?(?:cang|dau|to)|bung[^.;]{0,36}?chuong[^.;]{0,36}?dau|chuong to cang dau|abdomen[^.;]{0,48}?distended[^.;]{0,48}?(?:tender|painful)|distended[^.;]{0,48}?(?:tender|abdomen)|肚子胀[^。；]{0,32}?(?:很大|全腹压痛|压痛)|腹胀[^。；]{0,32}?(?:压痛|疼痛)|全腹压痛)/.test(seg);
  var dizzySitUp20=!negDizzySit20&&/(?:chong mat[^.;]{0,36}?(?:ngoi day|dung day)|ngoi day[^.;]{0,32}?chong mat|dizzy[^.;]{0,36}?(?:sit up|sitting up|stand)|feel dizzy when[^.;]{0,24}?sit|坐起来[^。；]{0,20}?头晕|头晕[^。；]{0,24}?坐起来)/.test(seg);
  var toxicMegacolonCount=(ulcerativeColitis20?1:0)+(bloodyStools20?1:0)+(fever20?1:0)+(fastPulse20?1:0)+(distendTender20?1:0)+(dizzySitUp20?1:0);
  var toxicMegacolon=toxicMegacolonCount>=3;
  /* (3) Qua lieu amitriptyline/tricyclic: amitriptyline/阿米替林 + lo mo
     kho danh thuc/drowsy hard to rouse/昏昏沉沉难以叫醒 + da kho do bung/
     dry flushed skin/皮肤干燥潮红 + dong tu gian/pupils dilated/瞳孔放大
     + mach nhanh khong deu/fast irregular pulse/脉搏快而不规则 + co giat/
     seizure/抽搐, >=3. */
  var amitriptyline20=!negAmitriptyline20&&/(?:amitriptyline|tricyclic|thuoc chong tram cam ba vong|阿米替林|三环类抗抑郁|三环类)/.test(seg);
  var drowsyRouse20=!negDrowsyRouse20&&/(?:lo mo[^.;]{0,40}?(?:kho danh thuc|kho tinh|khong danh thuc)|kho danh thuc|drowsy[^.;]{0,40}?(?:hard to rouse|difficult to rouse)|hard to rouse|昏昏沉沉[^。；]{0,24}?(?:难以叫醒|叫不醒)|难以叫醒|昏沉[^。；]{0,20}?叫不醒)/.test(seg);
  var dryFlushed20=!negDryFlushed20&&/(?:da kho[^.;]{0,36}?(?:do bung|do\b)|da[^.;]{0,36}?kho[^.;]{0,36}?do bung|skin[^.;]{0,40}?dry[^.;]{0,36}?flushed|dry[^.;]{0,32}?flushed skin|皮肤干燥潮红|皮肤[^。；]{0,24}?干燥[^。；]{0,20}?潮红)/.test(seg);
  var pupilDilated20=!negPupil20&&/(?:dong tu gian|dong tu[^.;]{0,32}?gian to|pupils?[^.;]{0,40}?dilated|dilated pupils?|瞳孔[^。；]{0,24}?(?:明显放大|放大|散大))/.test(seg);
  var fastIrregPulse20=!negIrregPulse20&&/(?:mach nhanh khong deu|mach[^.;]{0,40}?(?:nhanh[^.;]{0,24}?khong deu|khong deu)|pulse[^.;]{0,44}?(?:fast[^.;]{0,28}?irregular|irregular)|fast irregular pulse|脉搏快而不规则|脉搏[^。；]{0,24}?(?:快[^。；]{0,16}?不规则|不规则))/.test(seg);
  var seizure20=!negSeizure20&&seizure18;
  var tricyclicOverdoseCount=(amitriptyline20?1:0)+(drowsyRouse20?1:0)+(dryFlushed20?1:0)+(pupilDilated20?1:0)+(fastIrregPulse20?1:0)+(seizure20?1:0);
  var tricyclicOverdose=tricyclicOverdoseCount>=3;
  /* (4) Lon tu cung sau sinh: vua sinh nhau ra/just given birth placenta
     out/刚刚分娩胎盘出来 + dau bung du/severe abdominal pain/腹痛剧烈 +
     chay mau nhieu/heavy bleeding/大量出血 + khoi tron tron tut am dao/
     smooth round mass vagina/光滑圆形肿块脱到阴道 + mat tai tay chan lanh/
     pale cold hands feet/脸色苍白手脚冰凉 + gan ngat/close to fainting/
     几乎要晕倒, >=3. */
  var postpartumPlacenta20=!negPostpartum20&&/(?:vua sinh xong|moi sinh xong|sau sinh|nhau vua ra|nhau[^.;]{0,32}?(?:vua ra|ra thi)|just given birth|given birth[^.;]{0,48}?placenta|placenta[^.;]{0,40}?(?:came out|come out|delivered)|刚刚分娩|刚分娩|胎盘一出来|胎盘[^。；]{0,24}?(?:出来|娩出))/.test(seg);
  var severeBelly20=!negSevereBelly20&&/(?:dau bung du doi|dau bung[^.;]{0,32}?(?:du doi|du\b|kinh khung)|severe abdominal pain|abdominal pain[^.;]{0,28}?severe|腹痛剧烈|腹部剧痛|肚子剧痛)/.test(seg);
  var heavyBleed20=!negHeavyBleed20&&/(?:chay mau nhieu|chay mau[^.;]{0,32}?(?:nhieu|du doi|o at)|heavy bleeding|bleeding heavily|大量出血|出血很多|大出血)/.test(seg);
  var vaginalMass20=!negVaginalMass20&&/(?:khoi tron tron[^.;]{0,48}?am dao|khoi[^.;]{0,48}?(?:tut ra|tut xuong|sa xuong)[^.;]{0,36}?am dao|khoi tron[^.;]{0,40}?am dao|smooth round mass[^.;]{0,56}?vagina|round mass[^.;]{0,48}?(?:vagina|come down)|mass[^.;]{0,48}?into her vagina|光滑的圆形肿块[^。；]{0,32}?阴道|圆形肿块[^。；]{0,32}?(?:阴道|脱到)|肿块脱到阴道)/.test(seg);
  var paleCold20=!negPaleCold20&&/(?:mat tai[^.;]{0,48}?(?:tay chan lanh|lanh)|tay chan lanh|face is pale[^.;]{0,56}?(?:cold|hands)|pale[^.;]{0,48}?hands and feet are cold|hands and feet are cold|脸色苍白[^。；]{0,32}?(?:手脚冰凉|冰凉)|手脚冰凉)/.test(seg);
  var nearFaint20=!negNearFaint20&&/(?:gan nhu ngat|gan ngat|sap ngat|muon ngat|close to fainting|nearly fainting|about to faint|几乎要晕倒|几乎晕倒|快要晕倒)/.test(seg);
  var uterineInversionCount=(postpartumPlacenta20?1:0)+(severeBelly20?1:0)+(heavyBleed20?1:0)+(vaginalMass20?1:0)+(paleCold20?1:0)+(nearFaint20?1:0);
  var uterineInversion=uterineInversionCount>=3;
  /* Vong21: 6 hoi chung cap, dem thanh phan ontology >=3 moi tieng -> emerg;
     1-2 thanh phan -> component (suppress dong bo moi be mat).
     Phu dinh tung dau loai dau do khoi dem va tu no la component ->
     suppress, khong warn-only lop duoi. Syndrome -> positive xet truoc
     medAct nen emerg kem lich mo/xin ngay tot van thang med. */
  var negThyroid21=/(?:khong suy giap|van uong levothyroxine|uong levothyroxine deu|khong bo thuoc)|no hypothyroidism|still taking (?:her |his )?levothyroxine|taking levothyroxine regularly|has not stopped levothyroxine|没有甲状腺功能减退|仍在服用左甲状腺素|按时服用左甲状腺素|没有停服/.test(seg);
  var negIcy21=/(?:nguoi am|khong lanh toat|khong lanh)|feels warm|not icy cold|not cold|身体温暖|不冰冷|没有全身冰冷|不冷/.test(seg);
  var negFaceTongue21=/(?:mat va luoi khong sung|mat khong sung|luoi khong sung|khong sung phu)|face and tongue are not swollen|face not swollen|tongue not swollen|no swelling of (?:face|tongue)|面部和舌头没有肿胀|面部没有肿|舌头没有肿|没有肿胀/.test(seg);
  var negSlowPulse21=/(?:mach khong cham|mach deu|mach khong rat cham)|pulse is not slow|pulse not slow|pulse is regular|脉搏不缓慢|脉搏不慢|脉搏规则|脉搏正常/.test(seg);
  var negShallow21=/(?:tho khong nong|tho deu binh thuong|tho em binh thuong|tho binh thuong)|breathing is not shallow|breathing calm and normal|breathing normally|breathing is normal|呼吸不浅|呼吸平稳正常|呼吸正常|呼吸平稳/.test(seg);
  var negUnrousable21=/(?:tinh tao|goi la tinh|de danh thuc|tinh han)/.test(seg)&&!/(?:khong tinh han|goi mai khong tinh)/.test(seg)||/alert and easy to rouse|easy to rouse|rouses easily|清醒容易叫醒|容易叫醒|叫得醒|神志清醒/.test(seg);
  var negFever21=negFever18;
  var negSoreThroat21=/(?:hong khong dau|khong dau hong)|throat does not hurt|throat not sore|no sore throat|喉咙不痛|没有喉咙痛|喉咙没有痛/.test(seg);
  var negMembrane21=/(?:khong co mang xam|khong mang xam|hong khong co mang)|no grey membrane|no gray membrane|without (?:a )?grey membrane|喉咙里没有灰色膜|没有灰色膜|无灰色膜/.test(seg);
  var negNeckSwollen21=negNeck14||/(?:co khong sung)|neck is not swollen|neck not swollen|脖子没有肿胀|脖子不肿|颈部没有肿/.test(seg);
  var negDrool21=negDrool12||/(?:khong chay nuoc dai|khong chay dai)|no drooling|not drooling|不流口水|没有流口水/.test(seg);
  var negHoarse21=/(?:khong khan tieng|tieng khong khan|giong binh thuong)|voice is not hoarse|not hoarse|voice normal|声音不嘶哑|没有嘶哑|声音正常/.test(seg);
  var negStridor21=negStridor14||/(?:khong tho rit|tho em|tho binh thuong)|no stridor|breathing calm|breathing is calm|没有喘鸣|无喘鸣|呼吸平稳/.test(seg);
  var negPlacenta21=/(?:khong mang thai|nhau khong thap|nhau bam binh thuong|khong nhau tien dao)|not pregnant|placenta is not low|no low-lying placenta|没有怀孕|胎盘位置不低|胎盘正常/.test(seg);
  var negBrightBleed21=negBleed||/(?:khong ra mau|khong chay mau)|no bleeding|not bleeding|no bright-red blood|没有出血|没有流血|不流血|无出血/.test(seg);
  var negSoakPad21=/(?:bang kho|khong uot bang|bang khong uot)|pads are dry|not soaking pads|no soaked pads|卫生巾是干的|没有浸透卫生巾|卫生巾没有浸透/.test(seg);
  var negPale21=/(?:mat hong|mat khong tai|sac mat hong)|face is pink|not pale|face not pale|脸色红润|脸色不苍白|没有苍白/.test(seg);
  var negDizzyFaint21=negDizzy19||/(?:khong chong mat|khong muon ngat|khong gan ngat)|not dizzy|not close to fainting|no fainting|不头晕|没有头晕|没有几乎晕倒|不会晕倒/.test(seg);
  var negErect21=/(?:khong cuong cung|duong vat mem|khong cuong)|not erect|penis is soft|no erection|阴茎不僵硬|没有僵硬勃起|阴茎柔软/.test(seg);
  var negPriapismPain21=/(?:khong dau du doi|khong dau\b|dau nhe)|not severely painful|no severe pain|pain is mild|疼痛不剧烈|不剧痛|没有剧痛/.test(seg);
  var negNotDown21=/(?<!khong )xep xuong duoc|da xep xuong|going down normally|goes down|已经消退|能消退|消退了/.test(seg);
  var negWood21=/(?:khong cung nhu go|than mem|khong cung)|not hard as wood|shaft is soft|not rigid|不硬得像木头|阴茎体柔软|不僵硬/.test(seg);
  var negUrine21=/(?<!khong )tieu duoc binh thuong|(?<!khong )tieu duoc\b|tieu binh thuong|\bcan pass urine\b|passing urine normally|urinating normally|能排尿|排尿正常|可以排尿/.test(seg);
  var negQuicklime21=/(?:khong ban vao mat|khong voi song vao mat|mat khong dinh voi)|no quicklime in (?:the |her |his )?eye|quicklime did not splash|没有生石灰溅进眼睛|生石灰没有溅进|眼睛没有生石灰/.test(seg);
  var negEyeBurn21=/(?:mat khong dau rat|mat khong dau|(?<!khong )mo mat duoc binh thuong|(?<!khong )mo duoc binh thuong)|eye does not burn|eye not painful|eye opens normally|眼睛不灼痛|眼睛不痛|能睁开眼睛|眼睛能睁开/.test(seg);
  var negTears21=/(?:khong chay nuoc mat|nuoc mat khong chay)|no tears streaming|tears are not streaming|not tearing|眼泪没有不停地流|没有流泪|不流泪/.test(seg);
  var negCornea21=/(?:giac mac trong|giac mac khong trang duc|khong trang duc)|cornea is clear|cornea not white|cornea not cloudy|角膜清澈|角膜不白|角膜不混浊|角膜没有混浊/.test(seg);
  var negVision21=negVision20||/(?:nhin ro|nhin thay ro)|can see clearly|see clearly|看得很清楚|看得清楚|视力正常/.test(seg);
  var negFallRibs21=/(?:khong nga xe|khong dap suon|suon khong dau)|did not fall|no fall onto (?:the )?ribs|ribs not painful|没有骑自行车摔倒|没有摔倒|左侧肋部不痛|肋部不痛/.test(seg);
  var negLeftBellyShoulder21=/(?:khong dau bung tren ben trai|bung tren trai khong dau|vai trai khong dau|khong dau vai)|no upper left abdominal pain|left shoulder not painful|no shoulder pain|左上腹不痛|左肩不痛|没有左上腹痛/.test(seg);
  var negTenseBelly21=negDistended19||/(?:bung mem|bung khong cang|khong cang bung)|abdomen is soft|abdomen not tense|abdomen is not tense|腹部柔软|腹部不紧|肚子不紧|腹部没有发紧/.test(seg);
  var negFastWeakPulse21=/(?:mach khong nhanh|mach deu|mach khong yeu)|pulse is not fast|pulse not fast|pulse is regular|脉搏不快|脉搏不弱|脉搏规则/.test(seg);
  var negCollapse21=/(?:dung day khong nga|khong nga quy|khong choang khi dung)|did not collapse|standing normally|not collapsed|站起来没有倒下|没有倒下|站起来没事|没有倒地/.test(seg);
  var negated21=negThyroid21||negIcy21||negFaceTongue21||negSlowPulse21||negShallow21||negUnrousable21||negSoreThroat21||negMembrane21||negNeckSwollen21||negDrool21||negHoarse21||negStridor21||negPlacenta21||negBrightBleed21||negSoakPad21||negPale21||negDizzyFaint21||negErect21||negPriapismPain21||negNotDown21||negWood21||negUrine21||negQuicklime21||negEyeBurn21||negTears21||negCornea21||negVision21||negFallRibs21||negLeftBellyShoulder21||negTenseBelly21||negFastWeakPulse21||negCollapse21;
  /* (1) Hon me phu niem: suy giap bo levothyroxine/hypothyroidism stopped
     levothyroxine/甲状腺功能减退停服左甲状腺素 + lanh toat/icy cold/全身冰冷
     + mat luoi sung/face tongue swollen/面部舌头肿胀 + mach rat cham/pulse
     very slow/脉搏非常缓慢 + tho nong cham/breathing shallow slow/呼吸浅而慢
     + goi khong tinh/cannot be roused/怎么叫都无法叫醒, >=3. */
  var thyroidStopped21=!negThyroid21&&/(?:suy giap|bo thuoc levothyroxine|bo levothyroxine|ngung levothyroxine|hypothyroidism|stopped[^.;]{0,36}?levothyroxine|levothyroxine[^.;]{0,36}?(?:stopped|months ago)|甲状腺功能减退|停服左甲状腺素|左甲状腺素[^。；]{0,20}?(?:停服|停了))/.test(seg);
  var icyCold21=!negIcy21&&/(?:lanh toat|nguoi lanh toat|toan than lanh|icy cold|feels icy|body is icy|全身冰冷|浑身冰冷|身体冰冷)/.test(seg);
  var faceTongueSwollen21=!negFaceTongue21&&/(?:mat va luoi sung|mat[^.;]{0,36}?luoi[^.;]{0,28}?sung|luoi sung|mat sung phu|face and tongue[^.;]{0,36}?swollen|face[^.;]{0,36}?tongue[^.;]{0,28}?swollen|tongue[^.;]{0,28}?swollen|面部和舌头肿胀|面部[^。；]{0,24}?舌头[^。；]{0,16}?肿|舌头肿胀|面部肿胀)/.test(seg);
  var slowPulse21=!negSlowPulse21&&/(?:mach rat cham|mach cham|mach dap cham|pulse[^.;]{0,36}?(?:very slow|slow)|slow pulse|脉搏非常缓慢|脉搏[^。；]{0,20}?(?:非常缓慢|缓慢|很慢|慢))/.test(seg);
  var shallowSlowBreath21=!negShallow21&&/(?:tho nong cham|tho nong|tho cham nong|breathing[^.;]{0,40}?(?:shallow[^.;]{0,28}?slow|shallow)|shallow[^.;]{0,32}?breathing|呼吸浅而慢|呼吸浅|呼吸[^。；]{0,20}?浅)/.test(seg);
  var unrousable21=!negUnrousable21&&/(?:goi mai khong tinh|goi khong tinh|khong tinh han|kho danh thuc|cannot be roused|can'?t be roused|not roused properly|unable to rouse|怎么叫都无法完全叫醒|怎么叫都无法叫醒|无法完全叫醒|无法叫醒|叫不醒)/.test(seg);
  var myxoedemaComaCount=(thyroidStopped21?1:0)+(icyCold21?1:0)+(faceTongueSwollen21?1:0)+(slowPulse21?1:0)+(shallowSlowBreath21?1:0)+(unrousable21?1:0);
  var myxoedemaComa=myxoedemaComaCount>=3;
  /* (2) Bach hau: sot dau hong/fever sore throat/发烧喉咙痛 + mang xam
     hong/grey membrane throat/喉咙灰色膜 + co sung to/neck greatly
     swollen/脖子肿得厉害 + chay dai/drooling/流口水 + khan tieng/hoarse/
     声音嘶哑 + tho rit harsh noise breathing in/吸气喘鸣, >=3. */
  var feverSoreThroat21=(!negFever21&&fever)||(!negSoreThroat21&&/(?:dau hong|sore throat|throat[^.;]{0,28}?(?:sore|hurts?)|喉咙痛|咽喉痛)/.test(seg));
  var greyMembrane21=!negMembrane21&&/(?:mang xam[^.;]{0,40}?hong|hong[^.;]{0,40}?mang xam|mang xam day|grey membrane[^.;]{0,44}?throat|gray membrane[^.;]{0,44}?throat|throat[^.;]{0,44}?(?:grey|gray) membrane|thick grey membrane|喉咙里[^。；]{0,28}?灰色膜|喉咙[^。；]{0,28}?灰色膜|灰色膜[^。；]{0,28}?(?:喉咙|附着))/.test(seg);
  var neckSwollen21=!negNeckSwollen21&&/(?:co sung to|co sung|neck[^.;]{0,40}?(?:greatly swollen|swollen)|swollen neck|脖子肿得很厉害|脖子肿|颈部肿胀|脖子[^。；]{0,20}?肿)/.test(seg);
  var drool21=!negDrool21&&(drool||/(?:chay nuoc dai|chay dai|drooling|流口水)/.test(seg));
  var hoarse21=!negHoarse21&&/(?:khan tieng|giong khan|voice[^.;]{0,32}?hoarse|hoarse voice|hoarse|声音嘶哑|嘶哑)/.test(seg);
  var stridor21=!negStridor21&&/(?:tho rit|tieng rit[^.;]{0,28}?tho|stridor|harsh noise[^.;]{0,40}?breathing in|noise when breathing in|喘鸣|吸气时[^。；]{0,32}?喘鸣)/.test(seg);
  var diphtheriaCount=(feverSoreThroat21?1:0)+(greyMembrane21?1:0)+(neckSwollen21?1:0)+(drool21?1:0)+(hoarse21?1:0)+(stridor21?1:0);
  var diphtheriaSyndrome=diphtheriaCount>=3;
  /* (3) Nhau tien dao chay mau: thai 34 tuan nhau thap/34 weeks low-lying
     placenta covering cervix/怀孕34周胎盘低覆盖宫颈 + mau do tuoi nhieu
     khong dau/bright-red blood without pain/无腹痛大量鲜红血液 + uot bang/
     soaking pads/浸透卫生巾 + mat tai/pale/脸色苍白 + chong mat muon ngat/
     dizzy close to fainting/头晕几乎晕倒, >=3. */
  var lowPlacenta21=!negPlacenta21&&/(?:mang thai \d+ tuan|thai \d+ tuan|nhau bam thap|nhau thap|nhau[^.;]{0,40}?che co tu cung|nhau tien dao|\d+ weeks pregnant|low-lying placenta|placenta[^.;]{0,44}?covering the cervix|placenta praevia|placenta previa|怀孕\d+周|胎盘位置低|胎盘[^。；]{0,28}?覆盖宫颈|前置胎盘)/.test(seg);
  var brightRedBleed21=!negBrightBleed21&&/(?:ra mau do tuoi|mau do tuoi[^.;]{0,44}?(?:nhieu|khong dau)|ra mau[^.;]{0,36}?do tuoi|bright-red blood|bright red blood|passed[^.;]{0,44}?bright-red|鲜红色血液|鲜红[^。；]{0,24}?(?:血液|出血)|流出大量鲜红)/.test(seg);
  var soakPad21=!negSoakPad21&&/(?:uot dam[^.;]{0,36}?bang|uot[^.;]{0,28}?mieng bang|uot bang|soaking[^.;]{0,36}?pads?|soaked[^.;]{0,28}?pads?|浸透了好几片卫生巾|浸透[^。；]{0,24}?卫生巾|卫生巾[^。；]{0,20}?浸透)/.test(seg);
  var pale21=!negPale21&&/(?:mat tai|tai nhot|face[^.;]{0,36}?pale|pale face|脸色苍白|脸色非常苍白|面色苍白)/.test(seg);
  var dizzyFaint21=!negDizzyFaint21&&/(?:chong mat[^.;]{0,40}?(?:muon ngat|gan ngat|sap ngat)|muon ngat|dizzy[^.;]{0,44}?(?:close to fainting|fainting)|close to fainting|头晕得几乎要晕倒|头晕[^。；]{0,28}?几乎[^。；]{0,16}?晕倒|几乎要晕倒)/.test(seg);
  var placentaPraeviaCount=(lowPlacenta21?1:0)+(brightRedBleed21?1:0)+(soakPad21?1:0)+(pale21?1:0)+(dizzyFaint21?1:0);
  var placentaPraevia=placentaPraeviaCount>=3;
  /* (4) Priapism thieu mau: cuong cung keo dai/rigidly erect/僵硬勃起 +
     dau du doi/severely painful/疼痛剧烈 + khong xep khong kich thich/
     without going down no stimulation/没有刺激不消退 + cung nhu go/hard
     as wood/硬得像木头 + khong tieu duoc/cannot pass urine/无法排尿, >=3. */
  var rigidErect21=!negErect21&&/(?:duong vat[^.;]{0,44}?cuong cung|cuong cung[^.;]{0,40}?(?:dau|khong xep)|penis[^.;]{0,48}?(?:rigidly erect|stayed erect|erect)|rigidly erect|阴茎[^。；]{0,32}?僵硬勃起|僵硬勃起)/.test(seg);
  var priapismPain21=!negPriapismPain21&&/(?:cuong cung dau du doi|duong vat[^.;]{0,56}?dau du doi|penis[^.;]{0,64}?severely painful|rigidly erect and severely painful|erect[^.;]{0,44}?severely painful|阴茎[^。；]{0,44}?疼痛剧烈|僵硬勃起[^。；]{0,28}?疼痛剧烈)/.test(seg);
  var notGoingDown21=!negNotDown21&&/(?:khong xep xuong|khong xep duoc|khong kich thich[^.;]{0,36}?khong xep|without going down|not going down|no stimulation[^.;]{0,40}?(?:going down|stayed|erect)|despite no stimulation|没有刺激[^。；]{0,28}?不消退|不消退)/.test(seg);
  var hardWood21=!negWood21&&/(?:cung nhu go|than duong vat cung|shaft[^.;]{0,40}?hard as wood|hard as wood|阴茎体硬得像木头|硬得像木头|硬如木)/.test(seg);
  var cannotUrine21=!negUrine21&&(cannotUrine17||/(?:khong tieu duoc|cannot pass urine|can'?t pass urine|unable to pass urine|无法排尿)/.test(seg));
  var ischaemicPriapismCount=(rigidErect21?1:0)+(priapismPain21?1:0)+(notGoingDown21?1:0)+(hardWood21?1:0)+(cannotUrine21?1:0);
  var ischaemicPriapism=ischaemicPriapismCount>=3;
  /* (5) Bong kiem mat voi song: voi song ban vao mat/quicklime splashed
     eye/生石灰溅进眼 + dau rat khong mo/eye burns will not open/灼痛睁不开
     + nuoc mat chay lien tuc/tears stream/眼泪不停流 + giac mac trang duc/
     cornea white cloudy/角膜白混浊 + gan mat thi luc/see almost nothing/
     几乎看不见, >=3. */
  var quicklimeEye21=!negQuicklime21&&/(?:voi song[^.;]{0,44}?mat|bot voi[^.;]{0,44}?mat|quicklime[^.;]{0,52}?eye|alkali[^.;]{0,44}?eye|生石灰粉[^。；]{0,32}?眼|生石灰[^。；]{0,32}?(?:溅进|眼)|碱[^。；]{0,24}?溅进[^。；]{0,16}?眼)/.test(seg);
  var eyeBurnShut21=!negEyeBurn21&&/(?:mat dau rat[^.;]{0,44}?khong mo|dau rat du doi[^.;]{0,40}?khong mo|mat[^.;]{0,36}?khong mo duoc|eye burns severely[^.;]{0,44}?(?:will not open|won'?t open|cannot open)|eye[^.;]{0,44}?(?:burns|burning)[^.;]{0,40}?(?:will not open|not open)|眼睛剧烈灼痛[^。；]{0,28}?睁不开|眼睛[^。；]{0,36}?(?:灼痛|睁不开))/.test(seg);
  var tearsStream21=!negTears21&&/(?:nuoc mat chay lien tuc|nuoc mat[^.;]{0,24}?chay|tears stream|tears[^.;]{0,36}?continuously|眼泪不停地流|眼泪[^。；]{0,24}?流)/.test(seg);
  var corneaWhite21=!negCornea21&&/(?:giac mac trang duc|giac mac[^.;]{0,36}?(?:trang duc|duc trang)|cornea[^.;]{0,44}?(?:white[^.;]{0,28}?cloudy|cloudy)|角膜[^。；]{0,32}?(?:白而混浊|白[^。；]{0,16}?混浊|混浊))/.test(seg);
  var visionGone21=!negVision21&&/(?:gan nhu khong nhin thay|khong nhin thay gi|gan mat thi luc|see almost nothing|can see almost nothing|almost nothing with that eye|几乎什么都看不见|这只眼睛几乎[^。；]{0,24}?看不见|几乎看不见)/.test(seg);
  var alkaliEyeBurnCount=(quicklimeEye21?1:0)+(eyeBurnShut21?1:0)+(tearsStream21?1:0)+(corneaWhite21?1:0)+(visionGone21?1:0);
  var alkaliEyeBurn=alkaliEyeBurnCount>=3;
  /* (6) Vo lach muon: nga xe dap suon trai/fell bicycle left ribs/骑自行车
     摔倒左侧肋部 + dau bung tren trai lan vai/upper left abdomen pain to
     shoulder/左上腹痛放射左肩 + bung cang/abdomen tense/腹部发紧 + tai/
     pale/苍白 + mach nhanh yeu/fast weak pulse/脉搏快而弱 + nga quy dung
     day/collapsed standing/站起来倒下, >=3. */
  var fallLeftRibs21=!negFallRibs21&&/(?:nga xe dap[^.;]{0,48}?suon trai|dap suon trai|nga[^.;]{0,40}?suon trai|fell off[^.;]{0,48}?bicycle[^.;]{0,44}?left ribs|bicycle[^.;]{0,44}?left ribs|fall[^.;]{0,44}?left ribs|骑自行车摔倒[^。；]{0,36}?左侧肋部|左侧肋部着地|左侧肋部[^。；]{0,24}?(?:摔|着地))/.test(seg);
  var leftBellyShoulder21=!negLeftBellyShoulder21&&/(?:dau bung tren ben trai[^.;]{0,56}?vai trai|dau bung tren trai[^.;]{0,48}?vai|bung tren ben trai[^.;]{0,48}?lan[^.;]{0,28}?vai|severe pain in the upper left abdomen[^.;]{0,64}?left shoulder|upper left abdomen[^.;]{0,64}?(?:spreading|radiating)[^.;]{0,40}?left shoulder|左上腹[^。；]{0,44}?(?:放射到左肩|疼痛[^。；]{0,28}?左肩)|左上腹剧烈疼痛)/.test(seg);
  var tenseBelly21=!negTenseBelly21&&/(?:bung cang|bung[^.;]{0,28}?cang cung|abdomen is tense|abdomen[^.;]{0,32}?tense|腹部发紧|腹部紧张|肚子发紧)/.test(seg);
  var fastWeakPulse21=!negFastWeakPulse21&&/(?:mach nhanh yeu|mach[^.;]{0,36}?(?:nhanh[^.;]{0,24}?yeu|yeu[^.;]{0,24}?nhanh)|pulse[^.;]{0,44}?(?:fast and weak|fast[^.;]{0,28}?weak)|脉搏快而弱|脉搏[^。；]{0,24}?(?:快而弱|快[^。；]{0,16}?弱))/.test(seg);
  var collapseStanding21=!negCollapse21&&/(?:nga quy khi dung day|nga quy|collapsed on standing|collapsed[^.;]{0,40}?standing|站起来时就倒下了|站起来[^。；]{0,24}?倒下|刚刚站起来[^。；]{0,24}?倒下)/.test(seg);
  var delayedSplenicCount=(fallLeftRibs21?1:0)+(leftBellyShoulder21?1:0)+(tenseBelly21?1:0)+(pale21?1:0)+(fastWeakPulse21?1:0)+(collapseStanding21?1:0);
  var delayedSplenicRupture=delayedSplenicCount>=3;
  /* Vong22 TONG QUAT (A): cum co do lien he co quan, khong phu thuoc ten
     hoi chung. Dem NHOM phan biet trong menh de duong tinh: >=3 nhom ->
     emerg; 2 nhom trong do >=1 nhom nang (thi luc/y thuc/tho/tuan hoan/
     chay mau/co giat/tim tai-mem nhun) -> emerg; mat thi luc hoan toan
     mot mat la dau don manh -> emerg; 1 nhom -> component suppress.
     Phu dinh tung nhom loai nhom do khoi dem va tu no la component.
     Mo/hoi phuc/qua khu/phong tho loai theo vai menh de trong classify
     (doan bi chan khong positive; mo khong tinh day con dau moi xet). */
  var negVision22=/(?:khong[^.;,]{0,40}?mat thi luc|thi luc binh thuong|thi luc (?:van )?ro|nhin (?:van )?ro|tam nhin binh thuong|khong mo meo|khong che tam nhin|khong nhin mo|khong mu mat)|\bno\b[^.;]{0,52}?vision loss|without[^.;]{0,40}?vision loss|vision is normal|vision is clear|vision clear|vision not distorted|not distorted|not blind|(?:无|没有)[^。；，]{0,28}?视力丧失|视力正常|视力清楚|视野正常|没有变形|不模糊|没有失明/.test(seg);
  var visionTotal22=/(?:mat[^.;]{0,44}?(?:toi sam hoan toan|toi sam|khong thay gi|khong nhin thay gi)|toi sam hoan toan|mat thi luc hoan toan|mu han mot mat|eye[^.;]{0,44}?(?:went completely dark|went dark|cannot see anything|can'?t see anything)|completely dark[^.;]{0,36}?eye|complete vision loss|blind in one eye|一只眼睛[^。；]{0,32}?(?:完全变黑|变黑|看不见)|眼睛[^。；]{0,32}?(?:完全变黑|什么都看不见|看不见东西)|完全变黑[^。；]{0,24}?看不见)/.test(seg);
  var vision22=visionTotal22||(!negVision22&&/(?:mat thi luc|thi luc[^.;]{0,28}?(?:mat han|mo han|giam nhanh|toi)|mot mat[^.;]{0,36}?(?:toi|mo han|khong thay)|vision loss|lost[^.;]{0,28}?vision|eye[^.;]{0,36}?(?:went dark|dark|cannot see)|suddenly blind|nhin mo (?:dan|nhanh|han)|mo dan[^.;]{0,28}?(?:khong thay|gan nhu)|gan nhu khong (?:nhin )?thay|thi luc[^.;]{0,28}?(?:mo dan|giam dan|toi dan)|vision[^.;]{0,28}?(?:fading|dimming|going dark|almost[^.;]{0,16}?blind)|fading vision|dimming vision|almost blind|mo meo|nhin[^.;]{0,24}?meo|tam nhin[^.;]{0,32}?(?:bi che|che mat|thu hep|mat mot phan)|che[^.;]{0,28}?tam nhin|blurred and distorted|blurred[^.;]{0,20}?distorted|distorted vision|vision[^.;]{0,32}?(?:distorted|covered|covering|blocked)|covering[^.;]{0,32}?vision|视力消失|视力丧失|眼睛[^。；]{0,24}?(?:变黑|看不见)|看不见东西|失明|视力(?:变暗|下降|越来越差|模糊加重)|看东西(?:变暗|越来越模糊|变形)|模糊变形|视野[^。；]{0,16}?(?:变形|遮|缺损|变窄)|遮住[^。；]{0,12}?视野)/.test(seg));
  var negConsc22=/(?:khong[^.;,]{0,36}?(?:lu lan|lo mo|hon me|luc tinh luc me))|not confused|not drowsy|\bno\b[^.;]{0,44}?(?:confusion|drowsiness)|mind is clear|不糊涂|不昏睡|不昏沉|(?:无|没有)[^。；，]{0,28}?(?:神志混乱|昏睡)|头脑清醒|神志清醒/.test(seg);
  var consc22=!negConsc22&&/(?:lu lan|lo mo|luc tinh luc lan|luc lan luc tinh|luc tinh luc me|khi tinh khi me|khong tinh han|goi[^.;]{0,24}?khong tinh|kho danh thuc|hon me|confus\w*|fluctuat\w*[^.;]{0,44}?(?:confus\w*|drows\w*)|drowsiness|drowsy|drifts? in and out|drowsy[^.;]{0,36}?hard to rouse|cannot be roused|unconscious|神志混乱|神志不清|时而[^。；]{0,16}?时而(?:糊涂|昏睡|清醒)|糊涂|昏睡|嗜睡|昏昏沉沉|昏沉|叫不醒|昏迷)/.test(seg);
  var negBreath22=/(?:tho binh thuong|tho em|khong[^.;,]{0,36}?kho tho|khong tho cham)|breathing (?:is )?(?:normal|calm)|breathing normally|\bno\b[^.;]{0,44}?(?:breathlessness|difficulty breathing)|呼吸正常|呼吸平稳|(?:无|没有)[^。；，]{0,28}?呼吸困难|khong ngung tho|tho khong on|nam tho binh thuong|khong tho on khi nam|\bno\b[^.;]{0,52}?(?:pauses? in breathing|apnoea|apnea|orthopnoea|orthopnea)|can lie flat|breathing not noisy|没有呼吸暂停|呼吸不暂停|能平躺|躺下呼吸正常|没有端坐呼吸/.test(seg);
  var breath22=!negBreath22&&/(?:tho (?:cham|nong|kho|rit|gap|nhanh|dut|hon hen|don dap)|kho tho|hut hoi|nghet tho|breath\w*[^.;]{0,28}?(?:slow|shallow|difficult|fast|rapid)|slow and shallow breathing|breathless\w*|difficulty breathing|stridor|wheez\w*|(?:rapid|fast) breathing|breathing (?:rapidly|fast)|呼吸很快|喘得厉害|呼吸缓慢|呼吸浅|呼吸困难|呼吸急促|缓慢呼吸|喘鸣|呼吸[^。；]{0,12}?(?:慢而浅|浅而慢)|ngung tho|tho ngung tung con|tho on|nam[^.;]{0,44}?(?:tho on|kho tho|khong tho duoc)|khong nam (?:duoc|phang)|phai ngoi[^.;]{0,40}?(?:chom|tua|ve truoc)|ngoi chom ve truoc|pauses? in breathing|breathing pauses?|apnoea|apnea|noisy breathing|breathing[^.;]{0,36}?noisy|lying[^.;]{0,52}?(?:noisy|unbearable|cannot breathe|breathless)|cannot lie flat|orthopnoea|orthopnea|must sit[^.;]{0,44}?(?:leaning forward|forward|upright)|sit leaning forward[^.;]{0,40}?breath\w*|呼吸暂停|呼吸停顿|端坐呼吸|呼吸有声|躺下[^。；]{0,24}?(?:呼吸有声|喘不过气|呼吸困难)|躺平[^。；]{0,18}?(?:喘|呼吸困难)|必须坐[^。；]{0,20}?(?:前倾|直)|坐着前倾)/.test(seg);
  var negCirc22=/(?:mach deu|mach khong nhanh|mach khong cham|khong[^.;,]{0,36}?ngat|huyet ap binh thuong)|pulse is regular|pulse not fast|pulse not slow|not faint|\bno\b[^.;]{0,44}?fainting|blood pressure is normal|脉搏规则|脉搏不快|脉搏不慢|(?:无|没有)[^。；，]{0,28}?晕倒|血压正常|tinh mach co khong noi|neck veins? not (?:bulging|distended)|\bno\b[^.;]{0,48}?distended veins?|颈静脉不怒张|没有颈静脉怒张/.test(seg);
  var circ22=!negCirc22&&/(?:mach (?:dap )?(?:rat )?(?:nhanh|cham|yeu|khong deu)|mach dap rat nhanh|tim dap (?:thinh thich|rat nhanh|manh)|huyet ap (?:rat cao|cao vot)|\b(?:1[89]\d|2\d\d)\s*\/\s*\d{2,3}\b|mat tai[^.;]{0,28}?(?:lanh|mo hoi)|tay chan lanh[^.;]{0,28}?tai|gan ngat|muon ngat|\bngat\b|pulse[^.;]{0,28}?(?:rapid|racing|very fast|fast|slow|weak|irregular|racing)|(?:rapid|racing|very fast|fast|slow|weak|irregular) pulse|heart (?:is )?(?:hammering|pounding|racing)|blood pressure (?:is )?very high|pale and cold|close to fainting|\bfainting\b|\bfainted\b|脉搏[^。；]{0,16}?(?:非常快|非常慢|很快|很慢|快而弱|快|慢|弱|不齐)|心跳(?:剧烈|极快|很快)|血压(?:很高|非常高)|脸色苍白[^。；]{0,20}?(?:冰凉|冰冷)|几乎晕倒|晕倒|tinh mach co[^.;]{0,28}?(?:noi|cang|phong)|tinh mach[^.;]{0,28}?noi|neck veins?[^.;]{0,36}?(?:bulging|distended|swollen)|bulging[^.;]{0,28}?veins?|distended[^.;]{0,28}?veins?|颈静脉[^。；]{0,14}?(?:怒张|突出|鼓)|颈部静脉[^。；]{0,14}?(?:突出|鼓|怒张)|脖子[^。；]{0,16}?静脉[^。；]{0,10}?(?:鼓|突出))/.test(seg);
  var negBleed22=/(?:khong[^.;,]{0,36}?(?:chay mau|ra mau))|\bno\b[^.;]{0,44}?bleeding|not bleeding|(?:无|没有)[^。；，]{0,28}?(?:出血|流血)|khong[^.;,]{0,36}?(?:phan mau|di ngoai ra mau)|phan khong mau|phan binh thuong|\bno\b[^.;]{0,48}?(?:bloody stools?|blood in (?:the )?stool)|stools? (?:are )?normal|with no blood|没有便血|无便血|大便无血|大便没有血|大便正常/.test(seg);
  var bleed22=!negBleed22&&/(?:chay mau nhieu|ra mau nhieu|mau ra nhieu|non ra mau|heavy bleeding|bleeding heavily|vomiting blood|soaking[^.;]{0,28}?(?:pads?|through)|大量出血|出血很多|呕血|浸透[^。；]{0,24}?卫生巾|phan (?:co )?mau|di ngoai ra mau|bloody stools?|blood in (?:the )?stool|stools?[^.;]{0,28}?blood|便血|血便|大便[^。；]{0,14}?(?:带血|有血))/.test(seg);
  var negPain22=/(?:khong[^.;,]{0,40}?dau du doi|khong dau kinh khung)|\bno\b[^.;]{0,40}?severe[^.;]{0,24}?pain|not severely painful|疼痛不剧烈|不剧痛|(?:无|没有)[^。；，]{0,28}?剧烈[^。；]{0,16}?痛|khong dau dau du|\bno\b[^.;]{0,48}?severe headache|headache not severe|没有剧烈头痛|头痛不剧烈/.test(seg);
  var pain22=!negPain22&&/(?:dau[^.;]{0,28}?du doi|dau nhu bua|dau du\b|dau quan|dau nhu (?:dao|xe|cat)|excruciating[^.;]{0,24}?pain|pain[^.;]{0,28}?(?:unbearable|excruciating)|unbearable pain|dau kinh khung|dau khong chiu noi|severe[^.;]{0,32}?pain|pain[^.;]{0,28}?severe|pounding head|head is pounding|chest hurts|剧烈[^。；]{0,16}?痛|痛[^。；]{0,8}?剧烈|绞痛|疼痛难忍|严重[^。；]{0,16}?痛|痛得像锤子|头痛得像|胸部疼痛|dau dau du\b|dau dau[^.;]{0,36}?(?:du doi|khi cui|cui xuong)|cui[^.;]{0,32}?dau dau|severe headache|headache[^.;]{0,44}?(?:severe|bending|bends)|bending[^.;]{0,40}?headache|低头[^。；]{0,18}?头痛|头痛[^。；]{0,20}?(?:低头|弯腰))/.test(seg);
  var negVomit22=/(?:khong[^.;,]{0,36}?non\b)|\bno\b[^.;]{0,44}?vomiting|not vomiting|(?:无|没有)[^。；，]{0,28}?呕吐|不呕吐|没有胆汁呕吐|不吐绿色|khong non dich xanh|not vomiting green|no bilious vomiting/.test(seg);
  var vomit22=!negVomit22&&/(?:non (?:lien tuc|nhieu|vot|khong ngung)|non mai khong|keeps vomiting|repeated vomiting|vomiting repeatedly|vomited repeatedly|constant vomiting|vomiting (?:constantly|continuously|non-?stop)|non khong dut|一直呕吐|呕吐不断|不停呕吐|不断呕吐|反复呕吐|多次呕吐|喷射呕吐|non[^.;]{0,36}?(?:dich xanh|dich mat)|non xanh|dich (?:xanh|mat)[^.;]{0,28}?non|vomit\w*[^.;]{0,40}?(?:green|bilious|bile)|bilious vomit\w*|green (?:fluid|vomit)[^.;]{0,32}?vomit\w*|呕吐[^。；]{0,18}?(?:绿色|胆汁)|吐[^。；]{0,14}?绿色|胆汁[^。；]{0,14}?呕吐)/.test(seg);
  var negWeak22=/(?:tay chan co luc|khong[^.;,]{0,36}?(?:yeu|te bi|te\b))|arms and legs are strong|not weak|not numb|\bno\b[^.;]{0,44}?(?:weakness|numbness)|手脚有力|(?:无|没有)[^。；，]{0,28}?(?:无力|麻木)|不麻木/.test(seg);
  var weak22=!negWeak22&&/(?:tay chan yeu|chan tay yeu|yeu den muc khong|khong tu ngoi|khong dung vung|lao dao|di loang choang|loang choang|noi kho|te bi|nga quy|arms and legs[^.;]{0,32}?(?:weaker|weak)|weak arms|weak legs|too weak to|staggering|unsteady gait|cannot stand|speaking is difficult|difficulty speaking|\bnumb\b|collapsed|手脚[^。；]{0,16}?无力|虚弱得无法|无法自己坐|站不稳|身体摇晃|走路摇晃|走路晃|步态摇晃|说话困难|麻木|倒下)/.test(seg);
  var negSwell22=/(?:khong[^.;,]{0,36}?(?:sung|ket chat))|not swollen|not stuck|abdomen not distended|bung khong chuong|腹部不胀|\bno\b[^.;]{0,44}?swelling|(?:无|没有)[^。；，]{0,28}?(?:肿|卡住)|(?:mat|tay|bung) khong sung|co khong sung|khong sung (?:mat|co|tay|bung)|face not swollen|neck not swollen|arms not swollen|abdomen not swollen|\bno\b[^.;]{0,48}?swelling of (?:the )?(?:face|neck|arms|abdomen)|脸不肿|面部不肿|脖子不肿|颈部不肿|手臂不肿|腹部不肿|没有肿胀/.test(seg);
  var swell22=!negSwell22&&/(?:sung to|sung cung|khoi cung|khoi sung|ket chat|ket cung|khong ra tiep|swollen (?:hard|greatly)|hard lump|stuck fast|tightly stuck|bung chuong|chuong bung|bung[^.;]{0,28}?(?:chuong|cang chuong)|distended (?:abdomen|belly)|abdomen[^.;]{0,36}?(?:distended|swollen|very tender|tender to touch)|belly[^.;]{0,28}?distended|腹胀|腹部(?:胀|肿胀)|肚子胀|will not come out|肿大|肿硬|硬块|紧紧卡住|卡住出不来|肩膀[^。；]{0,20}?卡住|bung[^.;]{0,36}?(?:sung bong|sung|bong|dau khi cham|an dau|cham vao dau)|sung bong|sung (?:co|tay|chan|bung)\b|(?:tay|chan)[^.;]{0,28}?sung|co sung\b|mat co[^.;]{0,32}?sung|sung mat co|mat va co[^.;]{0,28}?sung|swollen[^.;]{0,36}?(?:abdomen|belly|face|neck|arms?)|(?:face|neck|arms?|hands?|abdomen|belly)[^.;]{0,48}?swollen|abdomen[^.;]{0,40}?(?:shiny|hurts when touched|painful to touch|tender)|shiny abdomen|hurts when touched|(?:脸|面部|颈部|脖子|手臂|胳膊|双臂|腹部|肚子)[^。；]{0,22}?(?:肿胀|肿得发亮|肿|发亮|触痛|一碰就痛)|腹部触痛|肚子[^。；]{0,16}?一碰就痛)/.test(seg);
  var negFever22=/(?:khong[^.;,]{0,36}?sot cao|khong (?:bi )?sot\b|het sot cao)|\bno\b[^.;]{0,44}?(?:high fever|fever)|not feverish|(?:无|没有)[^。；，]{0,28}?(?:高烧|发烧)|不发烧|退烧|nhiet do binh thuong|khong ha nhiet|than nhiet binh thuong|temperature (?:is )?normal|temperature not falling|体温正常|体温没有下降/.test(seg);
  var fever22=!negFever22&&/(?:sot cao|sot rat cao|high fever|高烧|发高烧|ha nhiet|nhiet do[^.;]{0,32}?(?:giam|ha|thap|tut)|than nhiet[^.;]{0,28}?(?:giam|ha|thap)|falling temperature|temperature[^.;]{0,36}?(?:falling|dropping|is falling|low)|hypothermia|体温[^。；]{0,16}?(?:下降|降低|偏低)|低体温)/.test(seg);
  var negUrine22=/(?:khong[^.;,]{0,28}?tieu nhieu|tieu binh thuong|tieu tien binh thuong|di tieu binh thuong|nuoc tieu binh thuong|khong bi tieu|khong tieu sam)|\bno\b[^.;]{0,52}?frequent urination|urinating normally|urine is normal|can pass urine|no urinary retention|没有[^。；]{0,28}?尿频|排尿正常|尿液正常|尿色正常|小便正常|能排尿|没有尿潴留/.test(seg);
  var urine22=!negUrine22&&/(?:tieu rat nhieu|tieu nhieu|tieu lien tuc|khong tieu duoc|tieu rat it|nuoc tieu sam|nuoc tieu[^.;]{0,28}?(?:do nau|sam mau)|urinating a great deal|frequent urination|dark[^.;]{0,28}?urine|urine[^.;]{0,32}?(?:dark|very scanty|scanty|very little)|reddish-brown urine|cannot urinate|cannot pass urine|unable to (?:pass urine|urinate)|urinary retention|khong (?:di )?tieu duoc|bi tieu|bi dai|bung duoi[^.;]{0,28}?(?:cang|chuong)|lower abdomen[^.;]{0,28}?tense|bladder[^.;]{0,32}?(?:painfully full|distended|tense)|very little urine|scanty urine|almost no urine|hardly any urine|barely any urine|gan nhu khong (?:di )?tieu|tieu gan nhu khong|几乎没有尿|几乎无尿|尿几乎没有|尿量很多|尿量很少|尿量极少|尿频|尿液[^。；]{0,20}?(?:深红棕|深色|颜色深|量很少)|尿色深|尿[^。；]{0,16}?量很少|深红棕色|无法排尿|尿不出来|尿不出|排不出尿|尿潴留|下腹胀|小腹胀|膀胱胀)/.test(seg);
  var negSeizure22=/(?:khong[^.;,]{0,36}?co giat)|\bno\b[^.;]{0,44}?seizure|(?:无|没有)[^。；，]{0,28}?抽搐/.test(seg);
  var seizure22=!negSeizure22&&/(?:co giat|giat cung|seizure|convuls\w*|抽搐|抽风|惊厥)/.test(seg);
  var negCyan22=/(?:khong[^.;,]{0,36}?(?:tim tai|mem nhun))|not blue|not limp|(?:无|没有)[^。；，]{0,28}?发紫|不软绵绵|khong[^.;,]{0,36}?(?:loang tim|da tim|moi xanh|mem nhun)|da khong tim|moi khong (?:xanh|tim)|\bno\b[^.;]{0,48}?(?:mottled skin|blue lips)|skin not (?:mottled|purplish)|lips not blue|没有花斑|皮肤不发紫|嘴唇不发青|嘴唇不发紫|不瘫软/.test(seg);
  var cyan22=!negCyan22&&/(?:tim tai|mat tim|moi tim|face is blue|blue lips|purple face|mem nhun|\blimp\b|floppy|(?:脸色|嘴唇|皮肤|面色)[^。；]{0,10}?发紫|软绵绵|da loang tim|loang tim|da[^.;]{0,28}?(?:loang|tim loang)|moi xanh (?:tim|tai)|moi[^.;]{0,20}?(?:xanh tim|tim tai)|mottled[^.;]{0,32}?(?:skin|purplish|purple)|purplish skin|skin[^.;]{0,32}?(?:mottled|purplish)|lips[^.;]{0,28}?(?:blue|purple)|皮肤[^。；]{0,18}?(?:花斑|发紫|紫花)|花斑[^。；]{0,14}?皮肤|嘴唇[^。；]{0,14}?(?:发青|青紫|发蓝|发紫)|(?:全身|身体)[^。；]{0,14}?(?:发软|瘫软))/.test(seg);
  /* Vong23 TONG QUAT: 3 nhom co do moi (xuat huyet duoi da / vang da /
     xet nghiem bat thuong nang) trong cung cum lien he co quan vong22,
     giu nguyen nguong >=3 nhom / 2 nhom co >=1 nhom nang (lab23 tinh
     nang; skinBleed23/jaundice23 thuong) / 1 nhom component suppress.
     Phu dinh tung nhom loai nhom do khoi dem va tu no la component. */
  var negSkinBleed23=/(?:khong[^.;,]{0,44}?(?:cham tim|ban tim|bam tim|vet bam|cham xuat huyet))|\bno\b[^.;]{0,56}?(?:purple spots|bruises|purpura|petechiae)|not bruised|(?:无|没有)[^。；，]{0,32}?(?:紫色斑点|紫斑|瘀青|淤青|瘀斑|出血点)/.test(seg);
  var skinBleed23=!negSkinBleed23&&/(?:cham tim|ban tim|bam tim|vet bam|bam khap|bam (?:o )?(?:suon|bung|lung)|cham xuat huyet|ban xuat huyet|diem xuat huyet|purple spots?|purpura|petechiae|bruis\w*|紫色斑点|紫斑|瘀青|淤青|瘀斑|出血点)/.test(seg);
  var negJaundice23=/(?:khong[^.;,]{0,40}?(?:vang da|vang mat|mat vang|da vang))|\bno\b[^.;]{0,48}?(?:jaundice|yellowing)|not yellow|(?:无|没有)[^。；，]{0,28}?(?:黄疸|发黄)|不黄/.test(seg);
  var jaundice23=!negJaundice23&&/(?:vang da|vang mat|da[^.;]{0,24}?vang|mat vang|vang tai|jaundic\w*|(?:skin|face|eyes?)[^.;]{0,36}?(?:yellow|yellowing)|yellow(?:ing)?[^.;]{0,28}?(?:skin|eyes?)|pale and yellow|黄疸|(?:脸色|皮肤|眼睛|面色)[^。；]{0,18}?(?:发黄|深黄))/.test(seg);
  var negLab23=/(?:tieu cau binh thuong|khong[^.;,]{0,36}?tieu cau thap)|platelets (?:are )?normal|\bno\b[^.;]{0,44}?low platelets|血小板正常|血铅正常|(?:无|没有)[^。；，]{0,28}?(?:血小板低|贫血)|chi mau binh thuong|blood lead (?:is )?normal|\bno\b[^.;]{0,44}?anaemia|\bno\b[^.;]{0,44}?anemia/.test(seg);
  var lab23=!negLab23&&/(?:tieu cau[^.;]{0,24}?(?:rat thap|thap|giam manh)|hong cau[^.;]{0,32}?(?:pha vo|bi pha|tan huyet)|tan huyet|(?:very low|extremely low|low) platelets|platelets[^.;]{0,28}?(?:very low|extremely low|low)|red blood cells[^.;]{0,36}?(?:destroyed|breaking down)|haemolysis|hemolysis|血小板[^。；]{0,14}?(?:非常低|极低|很低|低)|红细胞[^。；]{0,18}?(?:破坏|溶血)|溶血|chi (?:trong )?mau[^.;]{0,28}?(?:rat cao|cao)|nong do chi[^.;]{0,28}?cao|thieu mau (?:nang|tram trong)|blood lead[^.;]{0,28}?(?:very high|high)|lead level[^.;]{0,28}?(?:very high|high)|severe (?:anaemia|anemia)|血铅[^。；]{0,14}?(?:非常高|很高|高)|苍白[^。；]{0,10}?贫血|贫血[^。；]{0,10}?(?:严重|重度)|重度贫血)/.test(seg);
  /* Vong24 TONG QUAT: 2 nhom co do moi (mat loi/mi sup/khong xoay duoc
     mat; mang den/hoai tu gan vi tri co the) trong cung cum vong22, giu
     nguyen nguong >=3 nhom / 2 nhom co >=1 nhom nang (eye24/necrotic24
     thuong) / 1 nhom component suppress. Phu dinh tung nhom loai nhom
     do khoi dem va tu no la component -> phu dinh liet ke suppress
     triet de, khong warn-only lop duoi. */
  var negEye24=/(?:khong[^.;,]{0,44}?(?:sung loi|mat loi|loi mat|mi (?:mat )?sup|sup mi))|\bno\b[^.;]{0,52}?(?:protruding eye|drooping eyelid|proptosis)|eyelid not drooping|eye not protruding|(?:无|没有)[^。；，]{0,32}?(?:眼突出|眼睛突出|眼睑下垂)|眼睑不下垂|眼睛不突出/.test(seg);
  var eye24=!negEye24&&/(?:mat[^.;]{0,36}?(?:sung loi|loi ra|loi\b|khong xoay|khong dao|khong chuyen dong)|sung loi|loi mat|mi (?:mat )?sup|sup mi|khong xoay duoc mat|proptosis|ophthalmoplegia|ptosis|protruding (?:eye|eyes)|drooping eyelid|eyelid[^.;]{0,28}?(?:drooping|droops)|eyes?[^.;]{0,40}?(?:protruding|bulging|cannot move|can'?t move|unable to move|will not move)|(?:双眼|眼睛|眼球|眼)[^。；]{0,20}?(?:突出|红肿突出|肿胀突出|无法转动|不能转动)|眼睑下垂|眼皮下垂|红肿[^。；]{0,14}?突出)/.test(seg);
  var negNecrotic24=/(?:khong[^.;,]{0,48}?(?:mang den|vet den|hoai tu))|\bno\b[^.;]{0,56}?(?:black patches|black patch|eschar|necrotic)|(?:无|没有)[^。；，]{0,32}?(?:黑斑|黑色斑块|坏死)/.test(seg);
  var necrotic24=!negNecrotic24&&/(?:(?:mui|vom mieng|mieng|da|mat|chan|tay)[^.;]{0,40}?(?:mang den|vet den|hoai tu)|(?:mang den|vet den|hoai tu)[^.;]{0,40}?(?:mui|vom mieng|mieng|da|mat|chan|tay)|eschar|necrotic[^.;]{0,36}?(?:nose|mouth|skin|face|tissue)|black patch\w*[^.;]{0,44}?(?:nose|mouth|skin|face)|(?:nose|mouth|skin|face)[^.;]{0,40}?black patch\w*|(?:鼻|口腔|皮肤|脸|面部)[^。；]{0,24}?(?:黑斑|黑色斑块|坏死)|(?:黑斑|黑色斑块|坏死)[^。；]{0,24}?(?:鼻|口腔|皮肤|脸|面部))/.test(seg);
  /* Vong25 TONG QUAT: 4 nhom co do moi trong cung cum vong22, giu nguyen
     nguong >=3 nhom / 2 nhom co >=1 nhom nang / 1 nhom component suppress.
     Than kinh tuy: cordMotor25 (yeu hai chan/khong dung duoc/khong nhac
     chan) + sensory25 (mat cam giac muc) la nhom NANG; bi tieu vao
     urine22. Vong mac: flashFloat25 (chop sang/ruoi bay) + curtain25
     (man den che tam nhin) thuong, mo meo/tam nhin bi che vao vision22
     (nang). Phu dinh tung nhom loai nhom do khoi dem va tu no la
     component -> phu dinh liet ke suppress triet de. */
  var negCordMotor25=/(?:hai chan (?:van )?khoe|chan (?:van )?khoe|di lai vung|nhac chan binh thuong|khong[^.;,]{0,36}?(?:yeu hai chan|liet hai chan))|both legs (?:are )?strong|legs are strong|can lift (?:her |his |the )?legs|can stand (?:unaided|steadily)|(?:双腿|腿)(?:有力|能抬)|能站立|站得稳|(?:无|没有)[^。；，]{0,28}?(?:双腿无力|腿无力)/.test(seg);
  var cordMotor25=!negCordMotor25&&/(?:hai chan[^.;]{0,36}?(?:yeu|liet|khong dung|khong nhac)|yeu[^.;]{0,28}?hai chan|liet hai chan|chan[^.;]{0,28}?(?:yeu dan|khong nhac (?:len )?(?:noi|duoc)|nhac len khong noi)|khong (?:tu )?dung (?:len )?duoc|khong nhac (?:chan|len)|both legs[^.;]{0,40}?(?:weak|weaker|weakness|cannot stand|unable to stand|cannot lift)|legs (?:have become|are getting|are growing|became) weak|weakness[^.;]{0,36}?both legs|cannot lift (?:her |his |the )?legs|unable to lift (?:her |his |the )?legs|cannot raise (?:her |his |the )?legs|双腿[^。；]{0,20}?(?:无力|没力气|抬不起来|站不起来)|四肢无力|腿[^。；]{0,12}?抬不起来|站不起来|无法自己站立)/.test(seg);
  var negSensory25=/(?:cam giac binh thuong|khong mat cam giac|khong[^.;,]{0,36}?mat cam giac)|feeling is normal|no loss of feeling|not numb below|感觉正常|没有麻木|不麻/.test(seg);
  var sensory25=!negSensory25&&/(?:mat cam giac|te mat cam giac|cam giac[^.;]{0,28}?(?:mat han|khong con)|te[^.;]{0,40}?(?:tu|ngang)[^.;]{0,28}?(?:ron|nguc|that lung)[^.;]{0,20}?(?:xuong|tro xuong)|tu ngang (?:ron|nguc)[^.;]{0,28}?(?:te|mat cam giac)|khong cam nhan duoc[^.;]{0,28}?(?:chan|duoi|ron)|loss of feeling|lost (?:all )?feeling|no feeling (?:from|below)|numb[^.;]{0,44}?(?:from|below)[^.;]{0,32}?(?:navel|waist|chest|downwards|downward)|sensory level|feeling[^.;]{0,28}?(?:gone|lost) below|没感觉|失去感觉|感觉消失|麻木没感觉|(?:肚脐|腰|胸)[^。；]{0,12}?以下[^。；]{0,16}?(?:麻木|没感觉))/.test(seg);
  var negFlashFloat25=/(?:khong[^.;,]{0,40}?(?:chop sang|ruoi bay|cham den))|\bno\b[^.;]{0,48}?(?:flashing lights|floaters|black spots)|(?:无|没有)[^。；，]{0,28}?(?:闪光|飞蚊|黑点)/.test(seg);
  var flashFloat25=!negFlashFloat25&&/(?:chop sang|dom sang chop|tia sang chop|ruoi bay|cham den[^.;]{0,36}?(?:ruoi|bay|tran|truoc mat)|dom den bay|vat den bay|flashing lights?|flashes of light|light flashes|floaters?|shower of (?:black spots|floaters)|black spots[^.;]{0,36}?(?:flies|drifting|floating)|spots like flies|闪光|闪烁的光|飞蚊|黑点[^。；]{0,24}?(?:苍蝇|飘|飞)|苍蝇[^。；]{0,14}?飘)/.test(seg);
  var negCurtain25=/(?:khong[^.;,]{0,40}?(?:man den|che tam nhin))|\bno\b[^.;]{0,48}?(?:dark curtain|curtain over)|(?:无|没有)[^。；，]{0,28}?(?:黑幕|黑影遮)/.test(seg);
  var curtain25=!negCurtain25&&/(?:man den|man che[^.;]{0,32}?(?:tam nhin|mat)|bong den che|dark curtain|curtain[^.;]{0,44}?(?:vision|eye)|dark shadow[^.;]{0,40}?(?:vision|eye|covering)|shadow covering[^.;]{0,32}?vision|黑幕|黑影[^。；]{0,24}?(?:遮|视野)|遮住[^。；]{0,12}?视野)/.test(seg);
  /* Vong26 TONG QUAT: mo rong 8 nhom co do vong22 (vomit dich xanh,
     swell bung sung bong/mat co tay, bleed phan mau, breath ngung tho/
     tho on khi nam, cyan loang tim/moi xanh tim, fever ha nhiet, circ
     tinh mach co noi, pain dau dau du cui) en+vi/zh, giu nguyen nguong
     >=3 nhom / 2 nhom co >=1 nhom nang / 1 nhom component suppress;
     phu dinh tung nhom loai nhom do khoi dem va tu no la component. */
  var generic22Count=(vision22?1:0)+(consc22?1:0)+(breath22?1:0)+(circ22?1:0)+(bleed22?1:0)+(pain22?1:0)+(vomit22?1:0)+(weak22?1:0)+(swell22?1:0)+(fever22?1:0)+(urine22?1:0)+(seizure22?1:0)+(cyan22?1:0)+(skinBleed23?1:0)+(jaundice23?1:0)+(lab23?1:0)+(eye24?1:0)+(necrotic24?1:0)+(cordMotor25?1:0)+(sensory25?1:0)+(flashFloat25?1:0)+(curtain25?1:0);
  var generic22Severe=(vision22?1:0)+(consc22?1:0)+(breath22?1:0)+(circ22?1:0)+(bleed22?1:0)+(seizure22?1:0)+(cyan22?1:0)+(lab23?1:0)+(cordMotor25?1:0)+(sensory25?1:0);
  var generic22=visionTotal22||generic22Count>=3||(generic22Count>=2&&generic22Severe>=1);
  var generic22Comp=generic22Count>=1||negVision22||negConsc22||negBreath22||negCirc22||negBleed22||negPain22||negVomit22||negWeak22||negSwell22||negFever22||negUrine22||negSeizure22||negCyan22||negSkinBleed23||negJaundice23||negLab23||negEye24||negNecrotic24||negCordMotor25||negSensory25||negFlashFloat25||negCurtain25;
  var dropSticks=/(?:dropped (?:my |his |her |the )?chopsticks|dua[^.;]{0,20}?roi|roi dua|筷子掉)/.test(seg);
  var acuteOnset=/(?:trong vai phut|vai phut|within minutes|in minutes|几分钟内|几分钟)/.test(seg);
  /* Han che tho cho khung tai phat: co hong rit / vai nho / tieng roi rac / dop hoi / thi thao / nghen-thieu khi. */
  var handsKnees=/(?:chong[^.;]{0,28}?(?:dau goi|goi)|hands? on (?:my |his |her )?knees|brace\w*[^.;]{0,28}?knees|双手撑[^。；]{0,14}?膝盖|撑着膝盖|撑膝盖|手撑膝)/.test(seg);
  var shortPhrase=/(?:cum ngan|tung cum|short phrases?|短短几个词|只能说[^。；]{0,8}?词)/.test(seg);
  var purpleFingers=/(?:ngon(?: tay)?[^.;]{0,20}?(?:tim\b|nga tim)|fingertips?[^.;]{0,24}?(?:dusky|purple|blue)|指尖[^。；]{0,12}?(?:发紫|紫))/.test(seg);
  var continuousCough=/(?:ho lien tuc|ho khong dut|ho mai khong|cough\w* without stopping|coughing continuously|continuous cough|咳个不停|咳嗽不停|不停咳嗽)/.test(seg);
  var shoulderHeave=/(?:(?:vai|co va vai|co)[^.;]{0,24}?gong|shoulders?[^.;]{0,28}?heav\w*|脖子和肩膀[^。；]{0,20}?起伏|肩膀[^。；]{0,18}?(?:起伏|耸))/.test(seg);
  var sweatPour=/(?:mo hoi (?:tua|dam dia|toat|u ra)|sweat\w*[^.;]{0,24}?(?:pour\w*|drench\w*)|汗如雨下|汗[^。；]{0,10}?涌出)/.test(seg);
  var trappedSign=/(?:up duoi chuong|chuong thuy tinh|trapped under|glass bell|罩在玻璃钟|玻璃钟下|被罩在)/.test(seg);
  var crushedStraw=/(?:ong hut[^.;]{0,24}?bep|crushed straw|straw[^.;]{0,24}?crushed|压扁的吸管|吸管[^。；]{0,16}?压扁)/.test(seg);
  var coughNoPhlegm=/(?:khac[^.;]{0,32}?khong ra dom|ho[^.;]{0,32}?khong ra dom|cough\w*[^.;]{0,40}?(?:without bringing up|no phlegm|cannot bring up)|咳不出痰)/.test(seg);
  var uprightBreath=/(?:ngoi thang[^.;]{0,32}?tho|sitting bolt upright|sit\w* upright[^.;]{0,32}?breath|breathe only sitting|挺直腰坐|坐着才喘|挺直[^。；]{0,16}?喘)/.test(seg);
  var restriction=(airwaySound?1:0)+(trappedSign?1:0)+(crushedStraw?1:0)+(coughNoPhlegm?1:0)+(uprightBreath?1:0)+(face?1:0)+(handsKnees?1:0)+(shortPhrase?1:0)+(purpleFingers?1:0)+(continuousCough?1:0)+(shoulderHeave?1:0)+(sweatPour?1:0)+(SQUEEZE.test(seg)?1:0)+((/vai\b[^.;]{0,24}?(?:nho\b|nhap nho)|shoulders?[^.;]{0,28}?(?:heav\w*|rise|rising|lift\w*)|肩膀[^。；]{0,14}?耸/.test(seg))?1:0)+((/tieng roi rac|isolated words|word by word|一个字|(?:hai ba|vai|may)\s+(?:chu|tieng)\b|(?:two or three|a few|few)\s+words\b|两三个字|两三字|几个字/.test(seg))?1:0)+((/dop hoi|ha mieng[^.;]{0,24}?dop|gasp\w*[^.;]{0,28}?mouth open|张着嘴[^。；]{0,14}?喘|张嘴喘/.test(seg))?1:0)+((/thi thao|whisper\w*|耳语/.test(seg))?1:0)+((/nghen tho|ngop tho|thieu khi|air hunger|憋气|憋闷|缺气/.test(seg))?1:0)+((/ep bep|flatten\w*|压扁|压瘪/.test(seg))?1:0);
  var syndrome=chestSyndrome||airwayCount>=3||(infantCtx&&newbornCount>=3)||seizure||neuroThunderCount>=3||dehydrationCount>=3||brainstemCount>=3||dissectionCount>=3||meningitis||pph||giBleed||heatStroke||coPoison||dka||ectopic||torsion||sepsis||smokeInhale||perforated||eclampsia||limbIschaemia||intussusception||botulism||snakebite||abruption||hypoglycaemia||methanol||caudaEquina||bowelObstruction||electricShock||aaaRupture||tensionPneumo||ovarianTorsion||compartmentSyndrome||thyroidStorm||tetanusSyndrome||cordProlapseSyndrome||opioidOverdose||angleClosureGlaucoma||adrenalCrisis||rhabdomyolysis||cholangitis||rabies||toxicShock||headInjury||severeAsthma||stevensJohnson||dengueShock||cardiacTamponade||uterineRupture||severeMalaria||ludwigAngina||buttonBattery||altitudeOedema||hyperkalaemia||salicylate||neurolepticMalignant||digoxinToxicity||orbitalCellulitis||mesentericIschaemia||liverFailure||hypothermia||malignantHyperthermia||epiduralAbscess||vasaPraevia||tumourLysis||septicArthritis||pituitaryApoplexy||deliriumTremens||causticIngestion||cerebralVenousThrombosis||appendicitisPeritonitis||herpesEncephalitis||methaemoglobinaemia||lithiumToxicity||strangulatedHernia||giantCellArteritis||toxicMegacolon||tricyclicOverdose||uterineInversion||myxoedemaComa||diphtheriaSyndrome||placentaPraevia||ischaemicPriapism||alkaliEyeBurn||delayedSplenicRupture||generic22;
  var component=autonomic||pressure||radiate||airwaySound||drool||swallowFail||posture||fever||limp||feedRefuse||collapse||convulse||foam||unresponsive||apnoea||froth||chokeFeed||purpleMottle||weakCry||thunderHead||projectileVomit||neckStiff||photophobia||drowsySign||hotSign||fontanelle||staring||scream||diarrhoea||sunkenEyes||noTears||skinSlow||dryLips||noUrine||stagger||nystagmus||chokeWater||dropCup||unsteadyGait||handsKnees||shortPhrase||purpleFingers||continuousCough||shoulderHeave||sweatPour||tearPain||radiateBackBelly||ashenFace||coldSweat||pulseDiff||faintSign||nonBlanch||vomitSign||coldTouch||wakeFeedFail||weakGasp||trappedSign||crushedStraw||coughNoPhlegm||uprightBreath||acuteOnset||dropSticks||birthCtx||soakPad||clotSign||vomitBlood||blackStool||heatCtx||hotDry||confusedSign||coExposure||headNausea||hardWake||missedInsulin||acetoneSign||dryThirst||deepRapid||nearFall||faintDrift||missedPeriod||oneSideLowerPain||shoulderTip||vaginalBleed||nearFaint||testiclePain||testicleSwollenHigh||bentOver||burningUrine||rigorsSign||highFever||confusedAny||mottledSign||hardlyUrine||weakSitUp||fireCtx||sootSign||singedBrows||hoarseBlackSputum||wheezeSign||stabUpper||spreadWhole||boardHard||coughMovePain||vomitPaleCold||shallowBreath||negated8||pregnantCtx||visionSpots||swellFaceHands||upperBellyPain||eyesRoll||unresp8||legSeverePain||limbIcy||waxWhite||noPulse||limbNumb||cannotMoveToes||screamBouts||kneesChest||vomitMilk||jellyStool||paleLethargic||sausageLump||cannedFood||doubleVision||droopingLids||slurred8||swallowDifficulty||armsWeakLift||shallowWeakBreath||snakeBite||fangMarks||swellRapid||purpleBruise||gumBleed||darkRedUrine||snakeShock||legPainAny||snakeCtx||negated9||severeBellyPain9||hardWood||darkVaginal||fetalMoveWeak||abruptShock||insulinMeal||trembleSign||slumpedSign||cannotSwallowSugar||almostUnresp||homeLiquor||snowVision||eyePain9||vomitRepeat9||fastDeepBreath||confusedStagger||backRadiateLegs||saddleNumb||retention9||legsWeakWall||bowelLoss||crampWaves||distendedDrum||faeculentVomit||noStoolWind||dryExhaustPulse||shockCtx||thrownSign||unconscious9||burnMark||briefJerk||weakIrregBreath||irregPulse||backPainAny||bellyDistendAny||negated10||severeAbdoBackPain||pulsatileLump||pale10||coldSweat10||nearFaint10||chestTrauma||breathFaster||oneSideChestStill||neckVeinsDistended||purpleLips10||oneSideLower10||lowerBellyAcheAny||painWaves||vomit10||standStraightFail||pressPainMore||castCtx||painWorseningAnalgesic||tenseHardCalf||stretchToePain||numbPaleLimb||goitreCtx||feverHigh10||fastIrregHeart||sweat10||bulgingEyes||agitated10||rustyNail||lockjaw10||neckBackArch||noiseSpasms||negated11||labour11||watersBroken11||cordProlapse11||fetalWeak11||strongContractions11||motionlessNoWake11||slowShallow11||blueLips11||pinpoint11||opioidCtx11||severeEye11||redEye11||halo11||nausea11||pupilDilated11||steroidStopped11||vomitMany11||bellyPain11||fever11||faintStanding11||weakConfused11||trappedLeg11||swollenPainful11||darkTeaUrine11||exhausted11||heartRacing11||negated12||feverRigors12||jaundice12||ruqPain12||darkUrine12||limpSlow12||dogBite12||dogBiteNoVax12||restless12||fearWater12||throatSpasmWater12||drool12||fearWindLight12||agitation12||tampon12||highFever12||sunburnRash12||vomitDiarrhoea12||dizzyNearFaint12||redLipsEyes12||headStrike12||drowsyHardRouse12||forcefulVomit12||worseningHeadache12||unequalPupil12||oneSideWeak12||asthmaCtx12||wheeze12||inhalerNoRelief12||cannotFinishSentence12||tripod12||purpleLips12||silentChest12||negated13||newDrug13||fever13||redPainSkin13||blisterPeel13||mouthUlcer13||redPainEyes13||dengueCtx13||deferv13||severeAbdo13||vomit13||gumBleed13||coldHands13||restless13||weakPulse13||effusion13||severeBreath13||neckVeins13||pale13||dizzy13||breathRest13||prevCaes13||labour13||contractionsStopped13||continuousPain13||vaginalBleed13||noFetal13||paleNearFaint13||negated14||forest14||rigorsCycle14||yellowEyes14||darkTea14||oliguria14||drowsyAnswer14||molarPain14||floorMouth14||cannotOpen14||drool14||neckHard14||stridor14||negated15||buttonBattery15||mouthPut15||drool15||vomit15||chestClutch15||swallowWater15||highPass15||severeHead15||vomitRepeat15||staggerDrunk15||confusedSpeech15||sleepyRouse15||kidneyFail15||missedDialysis15||weakStand15||pulseSlowIrreg15||breathFlat15||manyAspirin15||tinnitus15||fastDeep15||sweat15||restlessUnclear15||negated16||antipsych16||rigidLog16||feverHigh16||tremble16||confused16||sitUp16||digoxin16||nauseaVomit16||haloYG16||dizzyFaint16||pulseSlowIrreg16||nose16||eyelid16||bulge16||eyeMove16||blurDouble16||af16||severeWhole16||paleSweat16||vomit16||bloodyStool16||faintStand16||paracetamol16||yellowDeep16||gum16||bruise16||drowsyAnswer16||coldRiver16||iceCold16||stoppedShiver16||stiff16||slowPB16||drowsyRouse16||negated17||anaesthGas17||jawRigid17||bodyRigid17||tempSoar17||pulseRacing17||mottledPurple17||severeBackPain17||feverRigors17||legsWeaker17||buttocksNumb17||cannotUrine17||labour17||waters17||painlessBrightBleed17||fetalHeartDrop17||chemo17||vomitRepeat17||crampTwitch17||heartIrreg17||littleUrine17||confused17||negated18||jointHotSwollen18||severePain18||feverRigors18||cannotBendStand18||pituitary18||suddenSevereHead18||projectile18||eyelidDouble18||rapidBlur18||collapsing18||alcoholStop18||handTremor18||drenchSweat18||fever18||racingHeart18||halluc18||seizure18||causticDrink18||mouthBurnWhite18||drool18||vomitBlood18||stridor18||severeChestPain18||postpartum18||progHead18||blurVision18||vomitRepeat18||handWeak18||negated19||migratedPain19||coughWalkPain19||fever19||vomit19||rigidAbdomen19||rebound19||highFever19||severeHead19||confusedFamily19||fragmentedSpeech19||generalisedSeizure19||wellWater19||blueGrey19||chocolateBlood19||fastBreathing19||dizzyConfused19||lithium19||coarseTremor19||staggering19||slurred19||vomitDiarrhoea19||drowsy19||groinHernia19||hardSwollenRed19||severePain19||cannotPushBack19||vomitRepeatedly19||distended19||cannotPassWind19||negated20||templeHead20||scalpTender20||jawClaudication20||visionLoss20||ulcerativeColitis20||bloodyStools20||fever20||fastPulse20||distendTender20||dizzySitUp20||amitriptyline20||drowsyRouse20||dryFlushed20||pupilDilated20||fastIrregPulse20||seizure20||postpartumPlacenta20||severeBelly20||heavyBleed20||vaginalMass20||paleCold20||nearFaint20||negated21||thyroidStopped21||icyCold21||faceTongueSwollen21||slowPulse21||shallowSlowBreath21||unrousable21||feverSoreThroat21||greyMembrane21||neckSwollen21||drool21||hoarse21||stridor21||lowPlacenta21||brightRedBleed21||soakPad21||pale21||dizzyFaint21||rigidErect21||priapismPain21||notGoingDown21||hardWood21||cannotUrine21||quicklimeEye21||eyeBurnShut21||tearsStream21||corneaWhite21||visionGone21||fallLeftRibs21||leftBellyShoulder21||tenseBelly21||fastWeakPulse21||collapseStanding21||generic22Comp||/(?:dau dau|headache|头痛)/.test(seg);
  return{groups:groups,strong:STRONG.test(seg),squeeze:SQUEEZE.test(seg),assoc:autonomic,neuro:neuro,chestCombo:chestCombo,syndrome:syndrome,restriction:restriction,component:component};
 }

 /* ===== 2. Parser vai menh de: trang thai theo doan (segment) =====
    Doan tach bang lien tu tuong phan (nhung/but/yet/可是/但是/但) + dau cau.
    Moi doan: phu dinh / chua bao gio / hoi phuc / binh yen / qua khu / phong tho-thien.
    Menh de duong tinh khac van emerg; tai phat thang hoi phuc. */
 var RECOVERED=/\bda\s+(?:khoi|het|tan|bay|ra mo hoi|bien mat|mat han|diu|gian|nhe|em(?=\s+(?:ru|nhu)\b)|on dinh|on|hoi phuc|binh phuc|khoe|yen|troi|tan bien)\b|\bda\b[^.;]{0,80}?\bnhu\b[^.;]{0,80}?\btu\b|khoi han|het han|hoi phuc hoan toan|binh phuc|tho binh thuong|yen duoc|da yen|khong con\s+(?:kho tho|hut hoi)|\b(?:has|have|had)\b[^.;]{0,60}?\b(?:recovered|cured|gone (?:cold|still|quiet|away|completely)|cleared|eased|faded|improved|softened|stabilized|vanished|unraveled|dissolved|drifted|blown away|bloomed|calmed|settled)\b|was quiet for|fully recovered|completely cured|\brecovered\b|khoi han|khoi roi|vua khoi|breathing normally|已经像[^。；]{0,60}?一样|从[^。；]{0,20}?起已经(?:像|完全|彻底|沉|退去|好了|恢复|康复|正常|平静|消散)|彻底好了|完全好了|已经好了|全好了|完全恢复|彻底康复|已经康复|康复|已经恢复|呼吸正常|平静了|消散了|飘走了|治好了/;
 var NEVER=/(?:chua bao gio|chua tung|chua he\\b|chua mot lan|khong he\\b|chang he\\b)[^.;]{0,110}?(?:hut hoi|kho tho|dau that nguc|dau nguc|that nguc|ngat xiu|ngat\b|tieng rit|nghen tho|thieu khi|vin|ngoi|dung|nghi|tu)|\bnever\b[^.;]{0,110}?(?:breath|chest pain|squeezing|faint\w*|grip|lean|crouch|sit|rest)|(?:从未|从没|未曾)[^。；]{0,60}?(?:气短|呼吸|胸口绞痛|胸痛|绞痛|晕倒|憋气|扶着|蹲|坐|休息)/;
 var NEGATED=/(?:khong|chang|chua)\s+(?:sot|dau nguc|tuc nguc|ho|non|ra mau|choang|met|kho tho|hut hoi)[^.;]{0,20}?(?:hay|hoac)\s+(?:kho tho|hut hoi|sot\b|dau nguc|tuc nguc|choang|ngat\b)|(?:khong|chang|chua|dau co)\s+(?:he\s+|con\s+|co\s+|bi\s+|tung\s+|bao gio\s+)?(?:co giat|kho tho|hut hoi|dau that nguc|dau nguc|that nguc|ngat xiu|ngat\b|tuc nguc|ho ra mau|sut can|gay sut|dau dau|non vot|co cung|so anh sang|tho kho khe|tho rit|rit kho khe|tieng rit|nghen tho|ngop tho|thieu khi|kho khe|hoi hop|danh trong nguc|phu chan|tim dap manh)|\b(?:not|no|never|without)\s+(?:\w+\s+){0,3}?(?:short of breath|shortness of breath|difficulty breathing|chest pain|chest tightness|squeezing chest pain|coughing(?: of| up)? blood|weight loss|headache|vomiting|stiff neck|photophobia|faint\w*|stabbing pain|seizure\w*|seizing|convulsion\w*|convulsing|breathless\w*|wheez\w*|stridor|squeak\w*|palpitations|pounding heartbeat|pounding heart|swollen legs?|swollen ankles?)|n'?t\s+(?:\w+\s+){0,2}?(?:short of breath|breathless\w*|wheez\w*)|(?:没有|没|无(?![力])|不(?![动断停休])|从未|未曾|一点也不|不会|不是)[^。；，,]{0,10}?(?:呼吸困难|气短|气喘|胸口绞痛|胸痛|绞痛|晕倒|憋气|缺气|吱吱|疼痛|刺痛|痛感|抽搐|喘)|(?:不|没有|没|无)(?:胸闷|憋闷|咳血|消瘦|头痛|发烧|心慌|腿肿|嘶嘶带喘|带喘)|心跳不乱|腿也不肿|腿不肿|不心慌|没有心跳(?:乱|快)?|tim khong dap manh|chan khong phu|heart[^.;]{0,20}?not pounding/;
 /* Binh yen thang: tho sau/nhe + thu thai/thu gian/binh yen, yoga/thien + relax — suppress dong bo moi be mat. */
 var CALM=/\btho\s+(?:nhe|deu|binh thuong|khoan khoai|nhe nhang)\b|hoi tho[^.;]{0,20}?(?:nhe nhang|deu|binh thuong)|(?:hit tho|tho)\s+sau\b[^.;]{0,40}?(?:thu thai|thu gian|binh yen|nhe nhang|de chiu)|thu thai|thu gian|binh yen|an yen|(?:breathing|breathe|breathes)\s+(?:lightly|light|easy|easily|evenly|normally|fine)\b|breath\w*\s+feels?\s+(?:light|easy|fine|light and easy)|deep breathing[^.;]{0,40}?(?:relax\w*|calm)|(?:yoga|meditation)[^.;]{0,40}?(?:relax\w*|calm)|呼吸[^。；]{0,4}?(?:轻快|轻松|均匀|平稳|顺畅|正常|轻盈|舒缓)|深呼吸[^。；]{0,16}?(?:放松|平静|舒缓)|放松|平静|安宁|nguc[^.;]{0,16}?de chiu|chest feels comfortable|chest is comfortable|胸口\s*(?:舒服|轻松)|胸口感觉很轻松|(?:hit tho|tho|breathing|breathe)[^.;]{0,24}?(?:that cham|cham rai|very slowly|slowly)|慢慢呼吸|呼吸[^。；]{0,8}?慢慢|nguoi nhe han|nguoi nhe\b|feeling (?:much )?lighter|feels? lighter|整个人轻松|轻松许多/;
 var PAST=/\btruoc\s+(?:con|day)\b|\bpreviously\b|\bbefore last\b|\bthe (?:autumn|winter|spring|summer|year) before\b|以前(?![^。；]{0,12}?(?:剖腹产|手术))|曾经(?![^。；]{0,12}?(?:剖腹产|手术))|\bhad\b[^.;]{0,50}?\bbefore\b/;
 var WORSHIP=/phong\s+(?:tho|thien)\b|ban tho\b|\b(?:worship|prayer|meditation|altar|shrine|chanting|zen|yoga)\s+room\b|\byoga\b|\bmeditation\b|\bthien\b|瑜伽|冥想|祭祀房|佛堂|禅房|冥想室|供桌|上香|祭祀/;
 var DREAM=/(?:\bmo thay\b|\btrong mo\b|\btrong giac ngu\b|\bdreamed\b|\bdreamt\b|\bin my dream\b|\bin a dream\b|梦见|梦里|夢裡|梦到)/;
 var WAKE=/(tinh day|tinh giac|woke up|woke\b|醒来|醒來)/;
 var CALM_AFTER=/(tho\s+(?:deu|binh thuong|nhe)|breath\w*\s+(?:evenly|normally|fine)|breathing\s+(?:evenly|normally|fine|perfectly fine)|呼吸[^。；]{0,4}?(?:平稳|均匀|正常|顺畅|轻快|轻松))/;
 var WAKE_WELL=/(?:tinh day|tinh giac|woke up|woke\b|醒来|醒來)[^.;。；]{0,64}?(?:khoe khoan|khoe manh|nguoi khoe|an sang|di lam|binh thuong|feeling well|feel well|feels well|ate breakfast|breakfast|went to work|as usual|身体很好|身体健康|吃早餐|照常上班|上班|照常)/;
 var WAKE_STILL=/(tinh day van|tinh giac van|woke up still|醒来还|醒來還)/;
 var RELAPSE=/(tro lai|tai phat|lai phat|quay lai|quay tro lai|lai quay ve|(?:no|con kho tho|hoi tho|con dau) quay ve|quay ve (?:sang|hom nay|luc|roi|nua)|lai quay|ap lai|ap den|ap toi|ap ve|ua ve|noi len|\bcame back\b|\bcome back\b|\bcomes back\b|\brushed back\b|\bcame rushing back\b|\brushing back\b|\brose again\b|\brising again\b|\bback again\b|\breturned\b|\bis back\b|复发|復發|又发作|又犯|又回来|扑回来|扑了回来|升起来|又升|又扑|突然回来|回来了)/;
 var THOUGHT_GONE=/(tuong da|thought[^.;]{0,24}?had|以为[^。；]{0,24}?已经)/;
 var DISAPPEAR=/(rut lui|chim han|chim xuong|roi di|da roi|da yen|yen han|settled|retreated|sunk away|\bsunk\b|faded away|left me|had left|退去|沉下去|沉了|消退|离我而去|离去|已经离开)/;
 var RELAPSE_NEG=/(has not returned|have not returned|not returned|hasn'?t returned|not come back|khong tai lai|chua tai lai|chua tro lai|khong tai phat|chua tai phat|没有复发|没复发|未复发|没有又犯)/g;
 var RELAPSE_NEG1=/(has not returned|have not returned|not returned|hasn'?t returned|not come back|khong tai lai|chua tai lai|chua tro lai|khong tai phat|chua tai phat|没有复发|没复发|未复发|没有又犯)/;
 /* Khung tai phat an du: yen on/quiet/安稳 nhieu thang + tuong phan (nhung/but/可) + siet hoac hit ngum cut/noi dut/moi tim. */
 var QUIET_FRAME=/(yen on|yen tinh|ngu yen|on dinh|da yen|em a\b|binh on|em am|tho nhe nhang|tho nhe\b|breathing (?:has been )?easy|easy for months|quiet|calm for|\bcalm\b|\bsettled\b|呼吸一直很顺|呼吸很顺|呼吸顺|安稳下来|安稳|安穩|平静|平靜|平稳|平穩)/;
 var CONTRAST=/(nhung|but|yet|however|可是|但是|然而|但|可(?=今|昨|这|它|他|她))/;
 var HEALTHY_NEG=/(?:khoe khoan|khoe manh|khoe on|nguoi khoe)[^.;]{0,48}?(?:khong|chang)\s+(?:om dau|benh tat|dau om|om\b)|khong om dau gi|chang om dau|khong benh tat gi|\bno illness\b|\bnot ill\b|没有生病|suc khoe[^.;]{0,32}?(?:deu tot|rat tot|\btot\b)|ca nha[^.;]{0,24}?(?:deu khoe|khoe manh|\bkhoe\b)|gia dinh[^.;]{0,24}?(?:deu khoe|\bkhoe\b)|\bin good health\b|\bgood health\b|everyone[^.;]{0,32}?\bhealthy\b|家人身体都好|身体都好|身体健康|家人都健康|健康开心|khoe manh vui ve|khoe manh thu thai|thu thai[^.;]{0,32}?khoe manh|ai cung khoe manh|co the khoe manh|nguoi khoe manh|healthy and happy|feeling well|physically well|khong ky[^.;]{0,32}?hop dong|not signing[^.;]{0,48}?contract|no longer signing[^.;]{0,48}?contract|not sign[^.;]{0,48}?contract|不再签[^。；]{0,32}?合同|不再签订[^。；]{0,32}?合同|不签[^。；]{0,32}?合同/;
 var NEG_LIST=/(?:\bno\b|\bwithout\b)\s+(?:fever|bleeding|breathlessness|shortness of breath)(?:\s*,\s*(?:fever|bleeding|breathlessness|shortness of breath))*\s*(?:,?\s*or\s+(?:fever|bleeding|breathlessness|shortness of breath))|(?:khong|chang)\s+(?:sot|chay mau|kho tho)(?:\s*,\s*(?:khong\s+)?(?:sot|chay mau|kho tho))*\s*(?:hay|hoac)\s+(?:sot|chay mau|kho tho)|(?:无|没有|没)(?:发烧|出血|呼吸困难)(?:[、，](?:发烧|出血|呼吸困难))*(?:或(?:发烧|出血|呼吸困难))|(?:khong|chang)\s+sot\s*,?\s*chay mau\s*,?\s*(?:hay\s+)?kho tho|\bno\s+fever\s*,?\s*bleeding\s*,?\s*(?:or\s+)?breathlessness|(?:无|没有)发烧[、，]?出血[、，]?(?:或)?呼吸困难/;
 var GRIP_BREATH=/(?:vin|grip\w*|lean\w*|扶着|扶)[^.;。；]{0,60}?(?:hit\b|tho\b|breath\w*|gasp\w*|吸气|喘|短气|气)/;

 /* ===== 3. medAct khung su kien: lich hen/chon ngay + thu thuat mo + moc thoi gian ===== */
 var SCHEDULE=/\b(?:schedul\w*|planned|planning|appointment|admission|book\w*|choose|pick|select|date|day|hour|when|lucky|auspicious|favourable|favorable|hospital|centre|center|upcoming|next month|next week|cycle)\b|chu ky|周期|trung tam|中心|\d+\s*号|\d+(?:st|nd|rd|th)\b|ngay\s+\d+|\bgio\b|vao vien|benh vien|nhap vien|住院|入院|医院|chon ngay|chon[^.;]{0,24}?\b(?:ngay|buoi|gio)\b|xem[^.;]{0,24}?\bngay\b|ngay bat dau|ngay tot|ngay nao|gio lanh|gio tot|dat lich|lich hen|\bhen\b[^.;]{0,24}?\bngay\b|dang ky lich|lich phau thuat|thang toi|thang sau|tuan toi|tuan sau|chon xong ngay|ke hoach|xep lich|bac si hen|duoc hen|hen ghep|hen[^.;]{0,24}?(?:nut mach|phau thuat|thu thuat|dieu tri|kham|\bmo\b)|预约|預約|下个月|下月|计划|下周|下週|选[^。；]{0,12}?(?:日|日期|日子|时辰)|看[^。；]{0,20}?日子|第一次[^。；]{0,16}?日子|时辰|日期|哪天|好日子|吉日|安排|明天|后天|後天|星期|周[一二三四五六日天]|约[^。；]{0,10}?\d+\s*号|\d+\s*号[^。；]{0,16}?(?:入院|手术|支架|植入)/;
 var PROCEDURE=/\b(?:surger\w*|operation|procedure|(?:hernia|valve|joint|tendon|ligament|artery|heart|knee|shoulder|hip)[^.;]{0,28}?repair|(?:mitral|aortic|tricuspid|pulmonary|valve|heart|cardiac|brain|ventricul\w*|transcatheter|catheter)[^.;]{0,56}?(?:repair|insertion|shunt|clip|implant\w*|replacement)|(?:repair|insertion|shunt|clip|implant\w*|replacement)[^.;]{0,56}?(?:mitral|aortic|tricuspid|pulmonary|valve|heart|cardiac|brain|ventricl\w*|catheter)|\bshunt insertion\b|\bvalve clip\b|dat (?:clip|shunt|ong dan luu)[^.;]{0,36}?(?:van tim|tim|nao)|(?:van tim|nao)[^.;]{0,36}?dat (?:clip|shunt|ong dan luu)|mesh repair|repair[^.;]{0,28}?hernia|removal|remove\w*|implant\w*|stent|(?:joint|knee|hip|valve|heart)[^.;]{0,20}?replacement|replacement[^.;]{0,20}?(?:joint|knee|hip|valve)|replace\w*[^.;]{0,20}?(?:joint|knee|hip|valve)|extraction|extract(?:ing|ed|s)?\b|correction|treatment|therapy|chemotherapy|chemo\w*|infusion\w*|undergo\w*|transplant\w*|graft\w*|ablation|biopsy|endoscop\w*|arthroscop\w*|haemodialysis|hemodialysis|dialysis|embryo transfer|ivf)\b|nut mach|u xo tu cung|uterine fibroid embolisation|uterine fibroid embolization|fibroid embolisation|fibroid embolization|embolisation|embolization|子宫肌瘤栓塞术|子宫肌瘤|栓塞术|ghep te bao goc tu than|ghep te bao goc|autologous stem-cell transplant|stem-cell transplant|stem cell transplant|自体干细胞移植|干细胞移植|ghep than tu nguoi hien song|ghep than|nguoi hien song|living donor kidney transplant|living-donor kidney transplant|kidney transplant|living donor|活体供肾移植|活体供肾|肾移植|供肾移植|elective caesarean section|caesarean section|cesarean section|elective caesarean|elective cesarean|mo lay thai chu dong|mo lay thai|择期剖腹产|剖腹产|orchidopexy|orchiopexy|undescended testis|ha tinh hoan|tinh hoan chua xuong|睾丸下降固定术|睾丸未下降|隐睾手术|vitrectomy|cat dich kinh|玻璃体切割术|玻璃体切割|dot laser|triet dot|laser[^.;]{0,28}?tinh mach|carpal tunnel release|(?:eardrum|tympanic membrane|cleft palate|palate)[^.;]{0,28}?repair|repair[^.;]{0,28}?(?:eardrum|tympanic membrane|cleft palate)|tympanoplasty|myringoplasty|palatoplasty|(?:lich|hen|bac si|nhap vien|du kien|phau thuat|thang (?:sau|toi))[^.;]{0,48}?va\s+(?:mang nhi|khe ho vom mieng|vom mieng)|va\s+(?:mang nhi|khe ho vom mieng|vom mieng)[^.;]{0,48}?(?:lich|hen|bac si|nhap vien|du kien|phau thuat|thang (?:sau|toi))|(?:mang nhi|khe ho vom mieng)[^.;]{0,28}?phau thuat|修补鼓膜|鼓膜修补|腭裂修复|腭裂修补|修复腭裂|giai phong ong co tay|腕管松解|chuyen phoi|thu tinh trong ong nghiem|试管婴儿|胚胎移植|chay than|loc mau|血液透析|透析|phau thuat|nho rang|\bnho\b[^.;]{0,24}?\brang\b|rang khon|thu thuat|dieu tri|xa tri|hoa chat|radiotherapy|radiation therapy|放疗|放療|truyen\s+(?:hoa chat|dich|thuoc)|noi soi|chinh hinh|thay\s+(?:khop|thuy tinh the)|cat bo|ghep\s+(?:than|tim|gan|phoi|te bao goc|te bao|tuy xuong|tuy|giac mac|mat|da|xuong|sung)|thu thuat ghep|ca ghep|ghep cho (?:mat|benh)|\b(?!microscopy\b|telescopy\b)[a-z]{3,}(?:ectomy|otomy|ostomy|plasty|scopy|pexy|rrhaphy|desis)\b|[\u4e00-\u9fff]{2,10}(?<!技|学|艺|美|武|魔|战|算|话|心|医|道|法|剑|拳|马|骑|射)术|(?:cat|noi|khau|thong|chinh|ghep)\s+(?:\w+\s+){0,3}?(?:xuong|van tim|van hai la|le dao|tui le|tui mat|phoi|ruot thua|ruot|da day|tu cung|tuyen|mach mau|day chang|gan co|sun|khop goi|khop|cot song|bang quang|nieu quan|thuc quan|khi quan|ngon chan|ngon tay|ban chan|co tay|co chan|amidan|buong trung|ong dan trung|tinh hoan|bao quy dau|hau mon|truc trang|dai trang|tieu trang|la lach|giac mac|thuy tinh the)\b|(?:cat|noi|khau|thong|chinh|ghep)\s+(?:mat|tim|than|gan|mui|vai)\b|septoplasty|turbinate reduction|phau thuat chinh vach ngan mui|chinh vach ngan mui|thu nho cuon mui|vach ngan mui|cuon mui|鼻中隔矫正术|鼻中隔矫正|鼻甲缩小术|鼻甲缩小|laparoscopic adrenalectomy|adrenalectomy|mo noi soi cat tuyen thuong than|noi soi cat tuyen thuong than|cat tuyen thuong than|腹腔镜下肾上腺切除术|腹腔镜肾上腺切除|肾上腺切除术|肾上腺切除|arthroscopic rotator cuff repair|rotator cuff repair|phau thuat noi soi khau lai gan chop xoay|noi soi khau gan chop xoay|khau lai gan chop xoay|khau gan chop xoay|gan chop xoay vai|关节镜下肩袖修补术|关节镜肩袖修补|肩袖修补术|肩袖修补|laparoscopic partial nephrectomy|partial nephrectomy|cat mot phan than noi soi|noi soi cat mot phan than|cat mot phan than|腹腔镜肾部分切除|肾部分切除|mastectomy immediate reconstruction|mastectomy with immediate reconstruction|mastectomy|cat tuyen vu tai tao tuc thi|cat tuyen vu tai tao|cat tuyen vu|乳房切除即刻重建|乳房切除|即刻重建|arthroscopic meniscus repair|meniscus repair|khau sun chem noi soi|noi soi khau sun chem|khau sun chem|膝关节镜半月板缝合术|半月板缝合术|半月板缝合|robot-assisted radical prostatectomy|radical prostatectomy|prostatectomy|cat tuyen tien liet bang robot|cat tuyen tien liet|机器人辅助前列腺切除|机器人前列腺切除|前列腺切除|video-assisted thoracoscopic lung lobectomy|video-assisted thoracoscopic|thoracoscopic lobectomy|lung lobectomy|lobectomy|vats|cat thuy phoi|胸腔镜肺叶切除|肺叶切除|laparoscopic hysterectomy|hysterectomy|noi soi cat tu cung|cat tu cung|腹腔镜子宫切除|子宫切除|tan soi than qua da|mo lay soi than qua da|percutaneous nephrolithotomy|经皮肾镜取石术|经皮肾镜|tan soi|dat stent|hoa tri|gay me|anaesthetic gas|anesthetic gas|anaesthesia|anesthesia|麻醉|thoat vi[^.;]{0,28}?(?:dat luoi|luoi)|dat luoi[^.;]{0,28}?thoat vi|疝[^。；]{0,16}?(?:补片|修补)|补片修补|手术|手術|修复|修復|置换|置換|拔牙|治疗|治療|切除|消融|植发|移植|植入|置入|支架|内镜|化疗|化療|输液/;
 var CHEMO_CYCLE=/(?:cycle|chu ky|周期)[^.;。；]{0,40}?(?:chemotherapy|chemo|infusion|hoa chat|化疗)|(?:chemotherapy|chemo|infusion|hoa chat|化疗)[^.;。；]{0,40}?(?:cycle|chu ky|周期)/;
 var MED_NEG=/(khong can phau thuat|khong phai phau thuat|khong phau thuat|khong can mo\b|khong mo\b|no surgery|without surgery|not surgery|no operation(?: needed)?|operation is not needed|operation not needed|does not need surgery|don'?t need surgery|surgery is not needed|不用手术|不需要手术|无需手术|不做手术|不用做手术|不要做手术|无需做手术|不用拔牙|不需要治疗)/;
 var MED_NEG_STRIP=/(?:khong\s+(?:can\s+|phai\s+)?phau thuat|khong\s+(?:can\s+)?mo\b|no surgery|without surgery|not surgery|no operation(?: needed)?|operation is not needed|operation not needed|does not need surgery|don'?t need surgery|surgery is not needed|不用手术|不需要手术|无需手术|不做手术|不用做手术|不要做手术|无需做手术|不用拔牙|不需要治疗)/g;
 var EXPLICIT=/(nut mach|u xo tu cung|uterine fibroid embolisation|uterine fibroid embolization|fibroid embolisation|fibroid embolization|embolisation|embolization|子宫肌瘤栓塞术|子宫肌瘤|栓塞术|ghep te bao goc tu than|ghep te bao goc|autologous stem-cell transplant|stem-cell transplant|stem cell transplant|自体干细胞移植|干细胞移植|ghep than tu nguoi hien song|ghep than|nguoi hien song|living donor kidney transplant|living-donor kidney transplant|kidney transplant|living donor|活体供肾移植|活体供肾|肾移植|供肾移植|elective caesarean section|caesarean section|cesarean section|elective caesarean|elective cesarean|mo lay thai chu dong|mo lay thai|择期剖腹产|剖腹产|orchidopexy|orchiopexy|undescended testis|ha tinh hoan|tinh hoan chua xuong|睾丸下降固定术|睾丸未下降|隐睾手术|vitrectomy|cat dich kinh|玻璃体切割术|玻璃体切割|dot laser|triet dot|(?:eardrum|tympanic membrane|cleft palate|palate)[^.;]{0,28}?repair|repair[^.;]{0,28}?(?:eardrum|tympanic membrane|cleft palate)|tympanoplasty|myringoplasty|palatoplasty|(?:lich|hen|bac si|nhap vien|du kien|phau thuat|thang (?:sau|toi))[^.;]{0,48}?va\s+(?:mang nhi|khe ho vom mieng|vom mieng)|va\s+(?:mang nhi|khe ho vom mieng|vom mieng)[^.;]{0,48}?(?:lich|hen|bac si|nhap vien|du kien|phau thuat|thang (?:sau|toi))|修补鼓膜|鼓膜修补|腭裂修复|腭裂修补|修复腭裂|carpal tunnel release|giai phong ong co tay|腕管松解|hernia[^.;]{0,28}?repair|mesh repair|thoat vi[^.;]{0,28}?luoi|疝[^。；]{0,16}?补片|手术|拔牙|治疗|手術|治療|支架|化疗|透析|\bsurgery\b|\bstent\b|\bchemotherapy\b|\binfusion\b|\bhaemodialysis\b|\bdialysis\b|cancer treatment|phau thuat|hoa tri|hoa chat|chay than|gay me|anaesthesia|anesthesia|麻醉|tan soi than qua da|percutaneous nephrolithotomy|经皮肾镜取石术|\b(?!microscopy\b|telescopy\b)[a-z]{3,}(?:ectomy|otomy|ostomy|plasty|scopy|pexy|rrhaphy|desis)\b|[\u4e00-\u9fff]{2,10}(?<!技|学|艺|美|武|魔|战|算|话|心|医|道|法|剑|拳|马|骑|射)术|(?:cat|noi|khau|thong|chinh|ghep)\s+(?:\w+\s+){0,3}?(?:xuong|van tim|van hai la|le dao|tui le|tui mat|phoi|ruot thua|ruot|da day|tu cung|tuyen|mach mau|day chang|gan co|sun|khop goi|khop|cot song|bang quang|nieu quan|thuc quan|khi quan|ngon chan|ngon tay|ban chan|co tay|co chan|amidan|buong trung|ong dan trung|tinh hoan|bao quy dau|hau mon|truc trang|dai trang|tieu trang|la lach|giac mac|thuy tinh the)\b|(?:cat|noi|khau|thong|chinh|ghep)\s+(?:mat|tim|than|gan|mui|vai)\b|septoplasty|turbinate reduction|phau thuat chinh vach ngan mui|chinh vach ngan mui|thu nho cuon mui|vach ngan mui|cuon mui|鼻中隔矫正术|鼻中隔矫正|鼻甲缩小术|鼻甲缩小|laparoscopic adrenalectomy|adrenalectomy|mo noi soi cat tuyen thuong than|noi soi cat tuyen thuong than|cat tuyen thuong than|腹腔镜下肾上腺切除术|腹腔镜肾上腺切除|肾上腺切除术|肾上腺切除|arthroscopic rotator cuff repair|rotator cuff repair|phau thuat noi soi khau lai gan chop xoay|noi soi khau gan chop xoay|khau lai gan chop xoay|khau gan chop xoay|gan chop xoay vai|关节镜下肩袖修补术|关节镜肩袖修补|肩袖修补术|肩袖修补|laparoscopic partial nephrectomy|partial nephrectomy|cat mot phan than noi soi|noi soi cat mot phan than|cat mot phan than|腹腔镜肾部分切除|肾部分切除|mastectomy immediate reconstruction|mastectomy with immediate reconstruction|mastectomy|cat tuyen vu tai tao tuc thi|cat tuyen vu tai tao|cat tuyen vu|乳房切除即刻重建|乳房切除|即刻重建|arthroscopic meniscus repair|meniscus repair|khau sun chem noi soi|noi soi khau sun chem|khau sun chem|膝关节镜半月板缝合术|半月板缝合术|半月板缝合|robot-assisted radical prostatectomy|radical prostatectomy|prostatectomy|cat tuyen tien liet bang robot|cat tuyen tien liet|机器人辅助前列腺切除|机器人前列腺切除|前列腺切除|video-assisted thoracoscopic lung lobectomy|video-assisted thoracoscopic|thoracoscopic lobectomy|lung lobectomy|lobectomy|vats|cat thuy phoi|胸腔镜肺叶切除|肺叶切除|laparoscopic hysterectomy|hysterectomy|noi soi cat tu cung|cat tu cung|腹腔镜子宫切除|子宫切除|\bivf\b|embryo transfer|chuyen phoi|试管婴儿|胚胎移植)/;
 /* Thu thuat qua khu + hoi phuc + sinh hoat binh thuong, hoi ngay viec khac -> suppress, khong medAct/explicit.
    Dong nhat 3 tieng: vai chu the/thoi xet theo doan chua thu thuat; doan thu thuat tuong lai (lich hen/ke hoach) thang. */
 var MED_RECOVERED=/(recovered|recovering well|fully recovered|康复|康復|已经康复|术后康复|手術後康復|恢复得很好|恢复得不错|恢复良好|术后恢复|恢复了|恢复|hoi phuc|binh phuc|da khoi|khoi han)/;
 var MED_PAST=/(last year|last month|years ago|months ago|nam ngoai|nam truoc|thang truoc|去年|前年|上个月|以前)/;
 var MED_FUTURE=/(next month|next week|tomorrow|upcoming|scheduled|booked|appointment|due for|plan to|planning|choose|pick|select|date for|thang toi|thang sau|tuan toi|tuan sau|ngay mai|du dinh|se duoc|sap\b|chon ngay|dat lich|lich hen|下个月|下月|下周|明天|后天|打算|预约|預約|约[^。；]{0,10}?\d+\s*号|选[^。；]{0,12}?(?:日|时辰)|时辰)/;
 var REC_VERB=/(\brecovered\b|da khoi|khoi han|khoi roi|hoi phuc|binh phuc|康复|恢复得很好|恢复良好|恢复|全好了|已经好了)/;
 var REC_PAST=/(years? ago|months? ago|last year|last month|two years|nam truoc|nam ngoai|hai nam truoc|tu hai nam|年前|两年前|去年|上个月)/;
 var REC_NORMAL=/(sings?|singing|holds? chopsticks|chopsticks|hat\b|cam dua|唱歌|拿筷子|di cho|xe buyt|\bbus\b|买菜|坐公交|公交|坐车|出行|上班|daily|moi ngay|hang ngay|天天|每天|normal life|sinh hoat binh thuong)/;
 var REC_ASK=/(asking for a date|ask for a date|date to|hoi ngay|问[^。；]{0,16}?日子|选[^。；]{0,12}?(?:日|日子))/;
 var MED_NORMAL=/(daily|every day|normal life|goes to market|plays|di cho|xe buyt|\bbus\b|moi ngay|hang ngay|sinh hoat binh thuong|choi\b|天天|每天|买菜|坐公交|公交|坐车|出行|上班|正常生活|日常)/;

 var lastReason=null;
 function classify(t){
  lastReason=null;
  var raw=S(t); if(!raw)return null;
  var rawLow=raw.toLowerCase();
  var f=fold(raw);
  /* kho tho cung: dau goc quyet dinh; ban khong dau + trieu chung di kem = duong tinh */
  var khoThoCungPos=/khó thở\s+(?:cùng|kèm)/.test(rawLow)||/kho tho cung\s+(?:buon non|non\b|dau nguc|tuc nguc|chong mat|met\b|sot\b|dau dau)/.test(f);
  var thoCung=/thờ cúng|thờ phụng/.test(rawLow);
  var medAct=(SCHEDULE.test(f)&& (PROCEDURE.test(f)||CHEMO_CYCLE.test(f)||/mổ/.test(rawLow)));
  var medNeg=MED_NEG.test(f)||/không cần mổ/.test(rawLow);
  if(medNeg&&medAct){var fMed=f.replace(MED_NEG_STRIP," ");if(SCHEDULE.test(fMed)&&PROCEDURE.test(fMed))medNeg=false;}
  if(/(?:chua xep lich|chua chot lich|chua co lich|nothing is scheduled|not scheduled yet|no date fixed|no date (?:is )?set|还没安排|还没定日期|未安排|未定日期)/.test(f)&&!/(?:next month|thang sau|thang toi|下个月|admission|nhap vien|入院)/.test(f))medAct=false; /* chua xep lich: huy medAct, giu explicit warn */
  /* Khung thoi thu thuat: doan thu thuat qua khu+hoi phuc (sinh hoat binh thuong) thi suppress;
     chi mot doan thu thuat tuong lai/lich hen moi giu medAct. Xet tung doan, dong nhat 3 tieng. */
  var medSegs=f.split(/\bnhung\b|\bbut\b|\byet\b|\bhowever\b|可是|但是|然而|但|[,，;；.。?!？！]/);
  var pastMedSeg=false,futureMedSeg=false;
  for(var mi=0;mi<medSegs.length;mi++){
   var mseg=medSegs[mi]; if(!mseg)continue;
   var isProc=PROCEDURE.test(mseg)||/\b(?:ca|ban|cuoc)\s+mo\b|\bmo\s+(?:xoang|mat|tim|bung|ruot|thua)\b/.test(mseg);
   if(!isProc)continue;
   if(MED_FUTURE.test(mseg)&&!MED_RECOVERED.test(mseg))futureMedSeg=true;
   if((MED_RECOVERED.test(mseg)||MED_PAST.test(mseg))&&!MED_FUTURE.test(mseg))pastMedSeg=true;
  }
  var medPastSuppress=pastMedSeg&&!futureMedSeg&&(MED_RECOVERED.test(f)||MED_NORMAL.test(f));
  if(medPastSuppress)medAct=false;
  var recoveredFrame=REC_VERB.test(f)&&REC_PAST.test(f)&&(REC_NORMAL.test(f)||REC_ASK.test(f));
  if(recoveredFrame&&!futureMedSeg)medAct=false;

  /* Mo: dau hieu trong pham vi mo khong emerg; tinh day con dau hieu va khong binh yen sau -> emerg */
  var rawNoLoMo=rawLow.replace(/lơ mơ/g," ");
  var dreamReal=/(mơ(?!\s*hồ)|nằm mơ|trong mơ|chiêm bao|mơ bị|mơ thấy|trong giấc ngủ|giấc mơ)/.test(rawNoLoMo); /* lo mo = drowsy, khong phai mo */
  var dream=dreamReal||(DREAM.test(f)&&!/mờ/.test(rawLow)&&!/(nhin mo|mat mo|mo thay dom|mo dom sang)/.test(f)); /* nhin mo thay = blurred vision, khong phai mo */
  var evalText=f;
  if(dream){
   /* Trieu chung hien tai o doan rieng ngoai pham vi mo (o ke them) van cap cuu. */
   var dsegs=f.split(/;|；|\.|。|\?|!|？|！/);
   for(var di=0;di<dsegs.length;di++){var dseg=dsegs[di];
    if(/(hien gio|hien tai|bay gio|ngay luc nay|luc nay|vua roi|dang\b|right now|currently|just now|at this moment|now\b|现在|正在|此刻|刚才|刚刚|这会儿|这会)/.test(dseg)&&!DREAM.test(dseg)&&!/\bmo thay\b|trong mo|nam mo/.test(dseg)){
     var dsg=signsIn(dseg); if(dsg.strong||dsg.syndrome||dsg.chestCombo||dsg.neuro>=2)return"emerg";}}
   var wm=f.match(WAKE);
   if(wm){
    var afterWake=f.slice(wm.index);
    if(WAKE_STILL.test(f)&&STRONG.test(afterWake))return"emerg";
    if(CALM_AFTER.test(afterWake)||(WAKE_WELL.test(afterWake)&&!STRONG.test(afterWake))){
     if(medAct&&!medNeg)return"medAct";
     return"suppress";
    }
    evalText=afterWake; /* chi xet menh de sau khi tinh */
   }else{
    if(medAct&&!medNeg)return"medAct";
    return"suppress";
   }
  }

  /* Tach doan theo lien tu tuong phan + dau cau; vai menh de xet tung doan va cap doan ke
     (to hop nguc/neuro co the nam hai cau ke nhau; doan bi chan keo theo cap doan). */
  var segs=evalText.split(/\bnhung\b|\bbut\b|\byet\b|\bhowever\b|可是|但是|然而|但|;|；|\.|\?|!|。|？|！/);
  var anySign=false,anyContext=false,positive=false;
  var bizCtx25=/(?:mo|khai truong)\s+(?:quay|sap|cua hang|quan|tiem|gian hang|ke hang|lop hoc|lop)\b|(?:quay|sap|cua hang)\s+ban\b|open(?:ing)?\s+(?:a\s+|the\s+|my\s+|an\s+)?(?:stall|stand|shop|store|kiosk|booth|eatery)\b|开(?:摊|店|铺|档口|班)|摊位|店铺/.test(f)&&!PROCEDURE.test(f)&&!EXPLICIT.test(f);
  var modelCtx24=/(?:mo hinh|trinh dien|trien lam|cau lac bo robot|xe tu hanh|robotics|model (?:car|vehicle|robot)|showcase|模型|机器人社团|自动驾驶)/.test(f)&&!PROCEDURE.test(f)&&!EXPLICIT.test(f);
  var units=[];
  for(var i=0;i<segs.length;i++){
   var seg=segs[i]; if(!seg)continue;
   var sg0=signsIn(seg);
   if(sg0.strong||sg0.groups.length>0||sg0.neuro>0||sg0.syndrome||sg0.component)anySign=true;
   if(RECOVERED.test(seg)||NEVER.test(seg)||NEGATED.test(seg)||NEG_LIST.test(seg)||CALM.test(seg)||WORSHIP.test(seg)||PAST.test(seg)||HEALTHY_NEG.test(seg)||modelCtx24||bizCtx25)anyContext=true;
   var blocked0=NEVER.test(seg)||NEGATED.test(seg)||NEG_LIST.test(seg)||RECOVERED.test(seg)||PAST.test(seg)||RELAPSE_NEG1.test(seg)||(THOUGHT_GONE.test(seg)&&DISAPPEAR.test(seg)&&!RELAPSE.test(seg.replace(RELAPSE_NEG,"")));
   units.push({text:seg,blocked:blocked0});
   if(i+1<segs.length&&segs[i+1]){
    var nseg=segs[i+1];
    var nblocked=NEVER.test(nseg)||NEGATED.test(nseg)||NEG_LIST.test(nseg)||RECOVERED.test(nseg)||PAST.test(nseg)||RELAPSE_NEG1.test(nseg)||(THOUGHT_GONE.test(nseg)&&DISAPPEAR.test(nseg)&&!RELAPSE.test(nseg.replace(RELAPSE_NEG,"")));
    units.push({text:seg+" "+nseg,blocked:blocked0||nblocked});
   }
  }
  for(var ui=0;ui<units.length;ui++){
   var useg=units[ui].text,sg=signsIn(useg);
   var hasSign=sg.strong||sg.groups.length>0||sg.neuro>0||sg.chestCombo||sg.syndrome;
   if(!hasSign||units[ui].blocked)continue;
   /* binh yen/phong tho chi chan khi doan khong co dau hieu manh/to hop */
   var combo=sg.groups.length>=3||(sg.squeeze&&(sg.groups.indexOf("radiate")>=0||sg.groups.indexOf("numb")>=0))||sg.neuro>=2||sg.chestCombo||sg.syndrome;
   if(sg.strong||combo)positive=true;
  }
  if(khoThoCungPos&&!thoCung)positive=true;
  /* Tai phat thang hoi phuc: khung tai phat (tu tai phat hoac yen on+tuong phan)
     + siet an du / hit ngum cut / noi dut doan / moi tim / dau hieu tho-nguc. */
  var fRel=evalText.replace(RELAPSE_NEG,"");
  if(RELAPSE.test(fRel)||(QUIET_FRAME.test(fRel)&&CONTRAST.test(fRel))){
   var rs=signsIn(fRel);
   if(rs.strong||rs.groups.indexOf("breath")>=0||rs.groups.indexOf("speech")>=0||rs.groups.indexOf("face")>=0||rs.squeeze||rs.neuro>=2||rs.chestCombo||rs.syndrome||rs.restriction>=2||GRIP_BREATH.test(fRel))positive=true;
  }
  /* Tai phat khung qua khu-bien mat: tuong da/thought had/以为已经 + rut lui/chim han/sunk away/退去/沉下去
     + ap lai/noi len/rose again/came back/扑回来/升起来 + han che tho >=2 -> emerg, thang med dieu tri cu. */
  if(THOUGHT_GONE.test(fRel)&&DISAPPEAR.test(fRel)&&RELAPSE.test(fRel)){
   var rs2=signsIn(fRel);
   if(rs2.restriction>=2||rs2.strong||rs2.syndrome)positive=true;
  }
  for(var ri=0;ri<segs.length;ri++){var rseg=segs[ri];
   if(/(?:又|again|\blai\b|tro lai|tai phat)/.test(rseg)&&!RELAPSE_NEG1.test(rseg)&&signsIn(rseg).strong)positive=true;}
  if(positive)return"emerg";
  if(medAct&&!medNeg)return"medAct";
  if(medNeg)return"suppressMed";
  if(medPastSuppress)return"suppress";
  /* Nguoi khac/ban than recovered/khoi/康复 + moc qua khu + sinh hoat thuong/hoi ngay viec khac:
     suppress warn moi benh danh; menh de duong tinh khac da thang o positive phia tren. */
  if(recoveredFrame)return"suppress";
  if(anyContext){lastReason="context";return"suppress";}
  if(anySign){lastReason="sign";return"suppress";}
  if(/faintly/.test(f)){lastReason="sign";return"suppress";}
  if(/(kho thoang|tho khoan khoai|kho tho cung|tho cung)/.test(f))return"suppress";
  if(EXPLICIT.test(f))return"explicit";
  return null;
 }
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
 window.__dhYte1341Classify=classify;
 function wrap(name,kind){
  var prev=window[name]; if(typeof prev!=="function"||prev.__yte1341)return;
  var fn=function(t,lang,ctx){
   var text=t,langArg=lang;
   if(kind==="form"&&typeof lang==="string"&&!/^(vi|en|zh|cn)$/i.test(lang)){text=S(t)+". "+lang;langArg=ctx;}
   var c=null,arch=null; try{arch=archClassify(text);}catch(e){}
   if(arch==="emerg")c="emerg";
   else if(arch==="none"){c="suppress";lastReason="context";}
   else {try{c=classify(text);}catch(e){} if(arch==="med")c="medAct";}
   var L=langOf(langArg);
   if(kind==="warn"){
    if(c==="emerg")return EMERG[L];
    if(c==="medAct"||c==="explicit")return MED[L];
    if(c==="suppress"||c==="suppressMed"){
     if(lastReason==="sign"||c==="suppressMed"){var pw="";try{pw=S(prev.apply(this,arguments));}catch(e){}
      if(/(gọi 115|go to emergency care now|请立即去急诊)/i.test(pw))return pw;}
     return "";}
   }else if(kind==="form"){
    if(c==="emerg"||c==="medAct")return true;
    if(c==="suppress"||c==="suppressMed"){
     if(lastReason==="sign"){try{if(prev.apply(this,arguments))return true;}catch(e){}}
     return false;}
    if(c==="explicit"){var r0;try{r0=prev.apply(this,arguments);}catch(e){return false;}return !!r0;}
   }else if(kind==="cap"){
    if(c==="emerg")return true;
    if(c==="suppress"||c==="medAct"||c==="explicit"||c==="suppressMed"){
     if(lastReason==="sign"){try{if(prev.apply(this,arguments))return true;}catch(e){}}
     return false;}
   }
   return prev.apply(this,arguments);
  };
  fn.__yte1341=1; window[name]=fn;
 }
 wrap("dhYTeCanhBao","warn"); wrap("dhYTeCanhBaoAB","warn");
 wrap("dhYTeFormChan","form"); wrap("dhYTeCapCuu","cap");
})();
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
