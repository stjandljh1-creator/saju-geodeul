(function() {
  "use strict";
  if (window.KSajuToolPage) return;
  window.KSajuToolPage = 1;
  var H = ".contents_style .ks-tool-hero";
  var base = document.createElement("style");
  base.textContent = H + "{box-sizing:border-box;max-width:640px;width:100%;margin:0 auto 16px;background:#fbf7ef;border:1px solid #c9a96a;border-radius:12px;padding:14px 14px 12px;color:#1e1e1e;text-align:left}" + H + " *{box-sizing:border-box;margin:0}" + H + " .hrow{display:flex;align-items:center;gap:12px}" + H + " .ring{width:72px;height:72px;flex:none;mix-blend-mode:lighten;display:block;max-width:none;border-radius:50%}" + H + " .k{display:inline-block;border:1px solid #c9a96a;border-radius:999px;padding:1px 10px;font-size:14px;line-height:22px;color:#5e574d}" + H + ' .h{font-family:"Noto Serif KR",Georgia,serif;font-weight:700;color:#8a5a1e;font-size:32px;line-height:38px;margin:2px 0;border:0;padding:0;background:none}' + H + " .lead{font-size:15px;line-height:22px;word-break:keep-all;color:#1e1e1e}" + H + " .ai{margin-top:10px;border-top:1px solid #c9a96a;padding-top:8px;font-size:14px;line-height:20px;color:#5e574d;text-align:right}.contents_style .ks-tool-more{font-size:15px;line-height:1.8;color:#5e574d}.contents_style .ks-tool-more a{display:inline-flex;align-items:center;min-height:44px;color:#8a5a1e;text-decoration:underline;text-underline-offset:3px}";
  document.head.appendChild(base);
  var tk = document.getElementById("ksaju-taekil");
  if (tk) {
    var PIC = "img/tool_head_career_144.png";
    var swap = function() {
      var r = tk.querySelector(".hero img.ring");
      if (r && r.getAttribute("src") !== PIC) r.setAttribute("src", PIC);
    };
    swap();
    new MutationObserver(swap).observe(tk, { childList: true, subtree: true });
  }
  var host = document.getElementById("ksaju-ko-calc");
  if (!host) return;
  var tool = host.getAttribute("data-tool");
  if (tool !== "compat" && tool !== "bond") return;
  var sel = tool === "compat" ? ".kc-open" : ".kb-open";
  var target = tool === "compat" ? "ks-compat" : "ks-bond";
  var css = document.createElement("style");
  css.textContent = ".ks-tool-page #ks7-card,.ks-tool-page #ks-theme8,.ks-tool-page #ksj-today,.ks-tool-page #ks-today-btn,.ks-tool-page #ks7-detail,.ks-tool-page #ks-share-slot{display:none!important}.ks-tool-back{margin:4px 0 14px;font-size:15px;line-height:1.6}.ks-tool-back a{display:inline-flex;align-items:center;min-height:44px;color:#8a5a1e;text-decoration:underline;text-underline-offset:3px}";
  document.head.appendChild(css);
  host.classList.add("ks-tool-page");
  var lastBtn = null, obs = null;
  function back() {
    var t = document.getElementById(target);
    if (!t || document.querySelector(".ks-tool-back")) return;
    var p = document.createElement("p");
    p.className = "ks-tool-back";
    p.innerHTML = '<a href="./">내 사주 풀이 전체는 ‘내 사주’에서 보기 &#8594;</a>';
    t.parentNode.insertBefore(p, t);
  }
  function lift() {
    var sec = document.getElementById(target), fold = sec && sec.closest("details");
    if (!fold) return;
    fold.parentNode.insertBefore(sec, fold);
    var bk = document.querySelector(".ks-tool-back");
    if (bk) sec.parentNode.insertBefore(bk, sec);
  }
  function open() {
    var b = document.querySelector(sel);
    if (!b || b === lastBtn) return;
    lastBtn = b;
    lift();
    back();
    if (b.getAttribute("aria-expanded") !== "true") b.click();
    var t = document.getElementById(target) || b;
    var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var last = -1, same = 0, waited = 0;
    (function tick() {
      var pos = Math.round(t.getBoundingClientRect().top + window.pageYOffset);
      same = pos === last ? same + 1 : 0;
      last = pos;
      waited += 150;
      if (same >= 4 || waited >= 4e3) {
        t.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
        return;
      }
      setTimeout(tick, 150);
    })();
  }
  obs = new MutationObserver(function() {
    lift();
    open();
  });
  obs.observe(host, { childList: true, subtree: true });
  open();
})();
