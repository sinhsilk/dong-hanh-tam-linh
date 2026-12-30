/*hinhKinhDich0908: hinh du kien SVG Kinh Dich tat dinh tren may khach.
Chi nhan 6 lan gieo (6/7/8/9, tu duoi len); khong gui may chu, khong ten/ngay sinh/cau hoi trong hinh, alt hay ten file.
Que ho = hao 2,3,4 lam noi quai + hao 3,4,5 lam ngoai quai; que bien = lat hao dong (6/9).*/
(function(g){
"use strict";
var TRI=[[1,1,1],[1,1,0],[1,0,1],[1,0,0],[0,1,1],[0,1,0],[0,0,1],[0,0,0]];
var NAMES={"vi":[["Thuần Càn","Thiên Trạch Lý","Thiên Hỏa Đồng Nhân","Thiên Lôi Vô Vọng","Thiên Phong Cấu","Thiên Thủy Tụng","Thiên Sơn Độn","Thiên Địa Bĩ"],["Trạch Thiên Quải","Thuần Đoài","Trạch Hỏa Cách","Trạch Lôi Tùy","Trạch Phong Đại Quá","Trạch Thủy Khốn","Trạch Sơn Hàm","Trạch Địa Tụy"],["Hỏa Thiên Đại Hữu","Hỏa Trạch Khuê","Thuần Ly","Hỏa Lôi Phệ Hạp","Hỏa Phong Đỉnh","Hỏa Thủy Vị Tế","Hỏa Sơn Lữ","Hỏa Địa Tấn"],["Lôi Thiên Đại Tráng","Lôi Trạch Quy Muội","Lôi Hỏa Phong","Thuần Chấn","Lôi Phong Hằng","Lôi Thủy Giải","Lôi Sơn Tiểu Quá","Lôi Địa Dự"],["Phong Thiên Tiểu Súc","Phong Trạch Trung Phu","Phong Hỏa Gia Nhân","Phong Lôi Ích","Thuần Tốn","Phong Thủy Hoán","Phong Sơn Tiệm","Phong Địa Quan"],["Thủy Thiên Nhu","Thủy Trạch Tiết","Thủy Hỏa Ký Tế","Thủy Lôi Truân","Thủy Phong Tỉnh","Thuần Khảm","Thủy Sơn Kiển","Thủy Địa Tỷ"],["Sơn Thiên Đại Súc","Sơn Trạch Tổn","Sơn Hỏa Bí","Sơn Lôi Di","Sơn Phong Cổ","Sơn Thủy Mông","Thuần Cấn","Sơn Địa Bác"],["Địa Thiên Thái","Địa Trạch Lâm","Địa Hỏa Minh Di","Địa Lôi Phục","Địa Phong Thăng","Địa Thủy Sư","Địa Sơn Khiêm","Thuần Khôn"]],"en":[["Qian, the Creative","Lu, Treading","Tong Ren, Fellowship","Wu Wang, Innocence","Gou, Coming to Meet","Song, Conflict","Dun, Retreat","Pi, Standstill"],["Guai, Breakthrough","Dui, the Joyous","Ge, Revolution","Sui, Following","Da Guo, Great Exceeding","Kun, Oppression","Xian, Influence","Cui, Gathering"],["Da You, Great Possession","Kui, Opposition","Li, the Clinging","Shi He, Biting Through","Ding, the Cauldron","Wei Ji, Before Completion","Lu, the Wanderer","Jin, Progress"],["Da Zhuang, Great Power","Gui Mei, the Marrying Maiden","Feng, Abundance","Zhen, the Arousing","Heng, Duration","Jie, Deliverance","Xiao Guo, Small Exceeding","Yu, Enthusiasm"],["Xiao Chu, Small Taming","Zhong Fu, Inner Truth","Jia Ren, the Family","Yi, Increase","Xun, the Gentle","Huan, Dispersion","Jian, Development","Guan, Contemplation"],["Xu, Waiting","Jie, Limitation","Ji Ji, After Completion","Zhun, Difficulty at the Beginning","Jing, the Well","Kan, the Abysmal","Jian, Obstruction","Bi, Holding Together"],["Da Chu, Great Taming","Sun, Decrease","Bi, Grace","Yi, the Corners of the Mouth","Gu, Work on the Decayed","Meng, Youthful Folly","Gen, Keeping Still","Bo, Splitting Apart"],["Tai, Peace","Lin, Approach","Ming Yi, Darkening of the Light","Fu, Return","Sheng, Pushing Upward","Shi, the Army","Qian, Modesty","Kun, the Receptive"]],"cn":[["乾为天","天泽履","天火同人","天雷无妄","天风姤","天水讼","天山遁","天地否"],["泽天夬","兑为泽","泽火革","泽雷随","泽风大过","泽水困","泽山咸","泽地萃"],["火天大有","火泽睽","离为火","火雷噬嗑","火风鼎","火水未济","火山旅","火地晋"],["雷天大壮","雷泽归妹","雷火丰","震为雷","雷风恒","雷水解","雷山小过","雷地豫"],["风天小畜","风泽中孚","风火家人","风雷益","巽为风","风水涣","风山渐","风地观"],["水天需","水泽节","水火既济","水雷屯","水风井","坎为水","水山蹇","水地比"],["山天大畜","山泽损","山火贲","山雷颐","山风蛊","山水蒙","艮为山","山地剥"],["地天泰","地泽临","地火明夷","地雷复","地风升","地水师","地山谦","坤为地"]]};
var T={
 vi:{cols:["Quẻ chính","Quẻ hỗ","Quẻ biến"],moving:function(a){return "hào "+a.join(", ")+" động";},none:"không có hào động",
     cap:function(a,b,c,m){return "Quẻ chính: "+a+" · Quẻ hỗ: "+b+" · Quẻ biến: "+c+". "+(m?"Chấm đỏ là "+m+".":"Không có hào động, quẻ biến trùng quẻ chính.");},
     aria:function(a,b,c,m){return "Sơ đồ quẻ chính "+a+", quẻ hỗ "+b+", quẻ biến "+c+"; "+m;}},
 en:{cols:["Main","Mutual","Changed"],moving:function(a){return "line"+(a.length>1?"s ":" ")+a.join(", ")+" moving";},none:"no moving line",
     cap:function(a,b,c,m){return "Main: "+a+" · Mutual: "+b+" · Changed: "+c+". "+(m?"The red dot marks "+m+".":"No moving line, so the changed hexagram matches the main one.");},
     aria:function(a,b,c,m){return "Diagram: main "+a+", mutual "+b+", changed "+c+"; "+m;}},
 cn:{cols:["本卦","互卦","变卦"],moving:function(a){return "第"+a.join("、")+"爻动";},none:"无动爻",
     cap:function(a,b,c,m){return "本卦："+a+" · 互卦："+b+" · 变卦："+c+"。"+(m?"红点是"+m+"。":"无动爻，变卦与本卦相同。");},
     aria:function(a,b,c,m){return "卦象图：本卦"+a+"，互卦"+b+"，变卦"+c+"；"+m;}}
};
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function triOf(l){for(var i=0;i<8;i++)if(TRI[i].join("")===l.join(""))return i;return -1;}
function derive(cast){
 if(!Array.isArray(cast)||cast.length!==6||!cast.every(function(v){return v===6||v===7||v===8||v===9;}))return null;
 var lines=cast.map(function(v){return (v===7||v===9)?1:0;});
 var movings=cast.map(function(v,i){return (v===6||v===9)?i+1:0;}).filter(Boolean);
 var bien=lines.slice();movings.forEach(function(p){bien[p-1]=bien[p-1]?0:1;});
 var ho=[lines[1],lines[2],lines[3],lines[2],lines[3],lines[4]];
 return {cast:cast.slice(),lines:lines,movings:movings,
  chu:{lines:lines},ho:{lines:ho},bien:{lines:bien}};
}
function nameOf(lines,lang){var t=NAMES[lang]||NAMES.vi;return t[triOf(lines.slice(3))][triOf(lines.slice(0,3))];}
function shortName(n,lang){return lang==="en"?n.split(",")[0]:n;}
function svg(cast,lang){
 lang=T[lang]?lang:"vi";var d=derive(cast);if(!d)return "";
 var t=T[lang],cols=[d.chu,d.ho,d.bien];
 var names=cols.map(function(c){return nameOf(c.lines,lang);});
 var mvTxt=d.movings.length?t.moving(d.movings):t.none;
 var aria=t.aria(shortName(names[0],lang),shortName(names[1],lang),shortName(names[2],lang),mvTxt);
 var out='<svg viewBox="0 0 360 196" width="360" height="196" role="img" aria-label="'+esc(aria)+'" '
  +'style="display:block;width:100%;height:auto;aspect-ratio:360/196" xmlns="http://www.w3.org/2000/svg">'
  +'<title>'+esc(aria)+'</title>';
 cols.forEach(function(c,ci){
  var cx=60+ci*120;
  out+='<text x="'+cx+'" y="20" text-anchor="middle" font-size="14" font-weight="700" fill="#173831">'+esc(t.cols[ci])+'</text>'
      +'<text x="'+cx+'" y="40" text-anchor="middle" font-size="'+(shortName(names[ci],lang).length>18?10.5:shortName(names[ci],lang).length>14?11.5:12.5)+'" font-weight="700" fill="#7b2d8b">'+esc(shortName(names[ci],lang))+'</text>';
  for(var r=0;r<6;r++){
   var pos=6-r,v=c.lines[pos-1],y=54+r*20;
   var mv=ci===0&&d.movings.indexOf(pos)>=0;
   var fill=mv?"#b3261e":"#2b4a8a";
   if(v)out+='<rect x="'+(cx-36)+'" y="'+y+'" width="72" height="8" rx="3" fill="'+fill+'"/>';
   else out+='<rect x="'+(cx-36)+'" y="'+y+'" width="32" height="8" rx="3" fill="'+fill+'"/>'
            +'<rect x="'+(cx+4)+'" y="'+y+'" width="32" height="8" rx="3" fill="'+fill+'"/>';
   if(mv)out+='<circle cx="'+(cx+46)+'" cy="'+(y+4)+'" r="4.5" fill="#b3261e"/>';
  }
  if(ci<2)out+='<path d="M'+(cx+52)+' 108 h14 m-5 -5 l5 5 l-5 5" fill="none" stroke="#6b5a44" stroke-width="2" stroke-linecap="round"/>';
 });
 return out+"</svg>";
}
function html(cast,lang){
 lang=T[lang]?lang:"vi";var d=derive(cast);if(!d)return "";
 var t=T[lang],names=[d.chu,d.ho,d.bien].map(function(c){return nameOf(c.lines,lang);});
 var mvTxt=d.movings.length?t.moving(d.movings):"";
 return '<figure data-dh-kd-svg="1" style="margin:16px auto;max-width:560px;padding:14px 16px;background:#FFFBF3;border:1px solid #e5d9b8;border-radius:14px;box-sizing:border-box">'
  +'<div style="aspect-ratio:360/196">'+svg(cast,lang)+'</div>'
  +'<figcaption style="margin-top:10px;font-size:14px;line-height:1.6;color:#2b2118;text-align:center">'
  +esc(t.cap(names[0],names[1],names[2],mvTxt))+'</figcaption></figure>';
}
/*Ket qua cu da luu tren may (truoc ban nay) chua co hinh: chen sau bang an que, khong chen giua o nhap va ket qua.*/
function restore(box,cast,lang){
 try{
  if(!box||box.querySelector("[data-dh-kd-svg]"))return false;
  var h=html(cast,lang);if(!h)return false;
  var can=box.querySelector("[data-can-cu0610]");if(!can)return false;
  var anchor=(can.nextElementSibling&&can.nextElementSibling.tagName==="SECTION")?can.nextElementSibling:can;
  var tmp=document.createElement("div");tmp.innerHTML=h;
  anchor.parentNode.insertBefore(tmp.firstChild,anchor.nextSibling);
  return true;
 }catch(e){return false;}
}
var api={derive:derive,nameOf:nameOf,svg:svg,html:html,restore:restore};
g.dhKinhDichSvg=api;
g.dhKinhDichSvgHtml=function(cast,lang){try{return html(cast,lang);}catch(e){return "";}};
g.dhKinhDichSvgRestore=function(box,cast,lang){return restore(box,cast,lang);};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof window!=="undefined"?window:globalThis);
