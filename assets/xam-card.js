/* The xin xam Quan Am lll.vn - thi diem staging 30/12/2026.
   SVG tat dinh tu du kien that cua que (so/ten/hang/tho), sinh tren trinh
   duyet khach, khong gui may chu, khong chua ten/ngay sinh/cau hoi cua khach.
   Chi doc 4 truong trang: so, ten, hang, tho. Truong khac bi bo qua.
   Khong tranh generic: mau theo hang, hoa van + so que theo dung que da rut. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.DhXamCard = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var LABELS = {
    vi: { title: "Xăm Quan Âm", stick: "Xăm số", grade: "Hạng",
      hang: { thuong: "Thượng", trung: "Trung", ha: "Hạ" },
      download: "Tải thẻ quẻ (ảnh)", downloadSvg: "Tải thẻ quẻ (SVG)",
      share: "Chia sẻ thẻ quẻ", shared: "Đã mở phần chia sẻ thẻ quẻ.",
      saved: "Đã tải thẻ quẻ về máy của con.",
      shareFail: "Máy chưa chia sẻ trực tiếp được, thầy tải thẻ về máy giúp con nhé.",
      note: "Thẻ chỉ có số, tên và thơ của quẻ — không có tên, ngày sinh hay câu hỏi của con.",
      alt: function (s, h, t) { return "Thẻ xăm Quan Âm số " + s + ", hạng " + h + ": " + t; } },
    en: { title: "Guanyin Fortune Stick", stick: "Stick No.", grade: "Grade",
      hang: { thuong: "Upper", trung: "Middle", ha: "Lower" },
      download: "Download card (image)", downloadSvg: "Download card (SVG)",
      share: "Share card", shared: "Card sharing opened.",
      saved: "Card saved to your device.",
      shareFail: "Direct sharing is unavailable; the card was downloaded instead.",
      note: "The card shows only the stick number, name and verse — never your name, birth date or question.",
      alt: function (s, h, t) { return "Guanyin fortune stick No. " + s + ", " + h + " grade: " + t; } },
    cn: { title: "观音灵签", stick: "第", grade: "签等",
      hang: { thuong: "上签", trung: "中签", ha: "下签" },
      download: "下载签卡（图片）", downloadSvg: "下载签卡（SVG）",
      share: "分享签卡", shared: "已打开签卡分享。",
      saved: "签卡已保存到您的设备。",
      shareFail: "此设备无法直接分享，已改为下载签卡。",
      note: "签卡只显示签号、签名与签诗，不含您的姓名、生日或问题。",
      alt: function (s, h, t) { return "观音灵签第" + s + "签，" + h + "：" + t; } }
  };
  /* Mau theo hang: ha dung nau am, khong do gay so. */
  var PALETTE = {
    thuong: { bg: "#fdf6e3", ink: "#3d2c14", accent: "#a8741a", soft: "#f3e3ba" },
    trung: { bg: "#f7f3ea", ink: "#33302a", accent: "#5f6f5a", soft: "#e3e6da" },
    ha: { bg: "#faf1e8", ink: "#402e22", accent: "#9a5b3c", soft: "#efddcd" }
  };
  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function clean(stick) {
    if (!stick || typeof stick !== "object") return null;
    var so = Number(stick.so);
    var ten = String(stick.ten || "").trim().normalize("NFC");
    var hang = String(stick.hang || "").trim().toLowerCase();
    if (!hang) { /* suy hang tu hangTen tieng Viet neu may chu chi tra hangTen */
      var ht = String(stick.hangTen || "").trim().normalize("NFC").toLowerCase();
      hang = ht === "thượng" ? "thuong" : ht === "trung" ? "trung" : ht === "hạ" ? "ha" : "";
    }
    var tho = Array.isArray(stick.tho)
      ? stick.tho.map(function (x) { return String(x || "").trim().normalize("NFC"); }).filter(Boolean) : [];
    if (!Number.isInteger(so) || so < 1 || so > 100 || !ten || !PALETTE[hang] || tho.length !== 4) return null;
    return { so: so, ten: ten, hang: hang, tho: tho }; /* trang: bo moi truong khac */
  }
  function fit(text, maxWidth, base, ratio) {
    var fs = Math.floor(maxWidth / Math.max(1, text.length * (ratio || 0.52)));
    return Math.max(17, Math.min(base, fs));
  }
  function buildSvg(stick, lang) {
    var st = clean(stick); if (!st) return "";
    var L = LABELS[lang] || LABELS.vi, P = PALETTE[st.hang];
    var hangTen = L.hang[st.hang];
    var stickLabel = lang === "cn" ? L.stick + st.so + "签" : L.stick + " " + st.so;
    var nameFs = fit(st.ten, 600, 40, 0.54);
    var thoFs = Math.min.apply(null, st.tho.map(function (l) { return fit(l, 600, 30, 0.5); }));
    /* Hoa van tat dinh theo so que: so canh sen + cham tron tren vong.
       Cung mot que luon ra cung mot the; que khac nhau the khac nhau. */
    var petals = 6 + (st.so % 7), dots = 12 + (st.so % 13), deco = "", i, a;
    for (i = 0; i < petals; i++) {
      a = (360 / petals) * i + (st.so % 30);
      deco += '<ellipse cx="360" cy="150" rx="17" ry="46" fill="' + P.soft +
        '" stroke="' + P.accent + '" stroke-width="1.4" opacity="0.85" transform="rotate(' +
        a.toFixed(1) + ' 360 196)"/>';
    }
    for (i = 0; i < dots; i++) {
      a = (2 * Math.PI * i) / dots;
      deco += '<circle cx="' + (360 + 118 * Math.cos(a)).toFixed(1) + '" cy="' +
        (196 + 118 * Math.sin(a)).toFixed(1) + '" r="3.2" fill="' + P.accent + '" opacity="0.55"/>';
    }
    var thoSvg = st.tho.map(function (line, j) {
      return '<text x="360" y="' + (560 + j * 52) + '" text-anchor="middle" font-size="' +
        thoFs + '" font-weight="600" fill="' + P.ink + '">' + esc(line) + "</text>";
    }).join("");
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 900" width="720" height="900" ' +
      'role="img" aria-label="' + esc(L.alt(st.so, hangTen, st.ten)) + '">' +
      "<title>" + esc(L.alt(st.so, hangTen, st.ten)) + "</title>" +
      '<rect width="720" height="900" fill="' + P.bg + '"/>' +
      '<rect x="26" y="26" width="668" height="848" rx="26" fill="none" stroke="' + P.accent + '" stroke-width="3"/>' +
      '<rect x="40" y="40" width="640" height="820" rx="20" fill="none" stroke="' + P.accent + '" stroke-width="1" opacity="0.5"/>' +
      '<g font-family="Lora,\'Be Vietnam Pro\',\'Noto Serif\',\'Times New Roman\',serif">' + deco +
      '<circle cx="360" cy="196" r="74" fill="' + P.bg + '" stroke="' + P.accent + '" stroke-width="2.5"/>' +
      '<text x="360" y="222" text-anchor="middle" font-size="72" font-weight="700" fill="' + P.accent + '">' + st.so + "</text>" +
      '<text x="360" y="356" text-anchor="middle" font-size="27" font-weight="600" letter-spacing="3" fill="' + P.accent + '">' + esc(L.title.toUpperCase()) + "</text>" +
      '<text x="360" y="408" text-anchor="middle" font-size="' + nameFs + '" font-weight="700" fill="' + P.ink + '">' + esc(st.ten) + "</text>" +
      '<text x="360" y="452" text-anchor="middle" font-size="25" font-weight="600" fill="' + P.ink + '">' +
        esc(stickLabel) + " · " + esc(L.grade) + " " + esc(hangTen) + "</text>" +
      '<line x1="210" y1="488" x2="510" y2="488" stroke="' + P.accent + '" stroke-width="1.6" opacity="0.7"/>' +
      thoSvg +
      '<line x1="210" y1="788" x2="510" y2="788" stroke="' + P.accent + '" stroke-width="1.6" opacity="0.7"/>' +
      '<text x="360" y="832" text-anchor="middle" font-size="26" font-weight="700" letter-spacing="2" fill="' + P.accent + '">lll.vn</text>' +
      "</g></svg>";
  }
  function fileName(stick, ext) {
    var st = clean(stick); return st ? "lll-xam-" + st.so + "." + ext : "";
  }
  function altText(stick, lang) {
    var st = clean(stick); if (!st) return "";
    var L = LABELS[lang] || LABELS.vi;
    return L.alt(st.so, L.hang[st.hang], st.ten).slice(0, 125);
  }
  /* HTML khoi the: dat SAU tom tat/ket qua chinh, TRUOC chuong luan.
     Khong chen giua o nhap va ket qua, khong canh canh bao y te. */
  function cardHtml(stick, lang) {
    var st = clean(stick); if (!st) return "";
    var L = LABELS[lang] || LABELS.vi;
    var btn = "min-height:50px;padding:10px 16px;font:inherit;font-size:16px;font-weight:700;" +
      "border-radius:10px;cursor:pointer;border:1.5px solid #a8741a;background:#fffaf0;color:#3d2c14";
    return '<figure class="dhXamCard" style="margin:14px auto;max-width:420px;text-align:center">' +
      '<div style="aspect-ratio:4/5;width:100%">' +
      buildSvg(st, lang).replace("<svg ", '<svg style="display:block;width:100%;height:100%" ') +
      "</div>" +
      '<figcaption style="font-size:14.5px;line-height:1.5;margin-top:8px">' + esc(L.note) + "</figcaption>" +
      '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:10px">' +
      '<button type="button" data-dh-xam-card="png" style="' + btn + '">' + esc(L.download) + "</button>" +
      '<button type="button" data-dh-xam-card="share" style="' + btn + '">' + esc(L.share) + "</button>" +
      '<button type="button" data-dh-xam-card="svg" style="' + btn + '">' + esc(L.downloadSvg) + "</button>" +
      '</div><p data-dh-xam-card-status aria-live="polite" style="font-size:14.5px;min-height:1.4em;margin:8px 0 0"></p></figure>';
  }
  function downloadBlob(blob, name) {
    var url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }
  function svgBlob(stick, lang) {
    return new Blob([buildSvg(stick, lang)], { type: "image/svg+xml;charset=utf-8" });
  }
  function pngBlob(stick, lang) { /* ve tren may khach: SVG -> canvas 1080x1350 */
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(svgBlob(stick, lang)), img = new Image();
      img.onload = function () {
        try {
          var c = document.createElement("canvas"); c.width = 1080; c.height = 1350;
          c.getContext("2d").drawImage(img, 0, 0, 1080, 1350);
          URL.revokeObjectURL(url);
          c.toBlob(function (b) { b ? resolve(b) : reject(new Error("png")); }, "image/png");
        } catch (e) { URL.revokeObjectURL(url); reject(e); }
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error("svg-img")); };
      img.src = url;
    });
  }
  /* Gan nut trong pham vi rootEl (the vua chen). Khong fetch, khong gui server. */
  function bind(rootEl, stick, lang) {
    var st = clean(stick); if (!rootEl || !st) return false;
    var L = LABELS[lang] || LABELS.vi;
    var status = rootEl.querySelector("[data-dh-xam-card-status]");
    function say(t) { if (status) status.textContent = t; }
    rootEl.querySelectorAll("[data-dh-xam-card]").forEach(function (b) {
      b.addEventListener("click", function () {
        var kind = b.getAttribute("data-dh-xam-card");
        if (kind === "svg") { downloadBlob(svgBlob(st, lang), fileName(st, "svg")); say(L.saved); return; }
        pngBlob(st, lang).then(function (blob) {
          if (kind === "share" && navigator.share) {
            var file = new File([blob], fileName(st, "png"), { type: "image/png" });
            if (!navigator.canShare || navigator.canShare({ files: [file] })) {
              return navigator.share({ files: [file], title: altText(st, lang) })
                .then(function () { say(L.shared); })
                .catch(function (e) {
                  if (e && e.name === "AbortError") return; /* khach tu huy */
                  downloadBlob(blob, fileName(st, "png")); say(L.shareFail);
                });
            }
          }
          downloadBlob(blob, fileName(st, "png"));
          say(kind === "share" ? L.shareFail : L.saved);
        }).catch(function () { /* canvas hong: van con duong SVG */
          downloadBlob(svgBlob(st, lang), fileName(st, "svg")); say(L.saved);
        });
      });
    });
    return true;
  }
  return { buildSvg: buildSvg, cardHtml: cardHtml, bind: bind, clean: clean,
           fileName: fileName, altText: altText, pngBlob: pngBlob, LABELS: LABELS };
});
