/* 입력 칸을 '내 사주' 꼴로 맞춤 (2026-11-28). 겉 칸만 바꿈 — 원래 select·input 값과 이벤트는 그대로 씀, 계산 코드 손 0.
   빼려면 이 파일 부르는 줄 하나만 지우면 됨. */
(function () {
  "use strict";
  var CSS = [
    /* 공통: 칸·글자 크기 = 내 사주 select 꼴 */
    ".gdi-row{display:flex;gap:8px;margin-top:10px}",
    ".gdi-row>select,.gdi-row>label{flex:1;min-width:0}",
    ".gdi-sel{font:inherit;font-size:17px;color:#1E1E1E;background:#fff url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%233B3B3B' stroke-width='1.6' fill='none'/%3E%3C/svg%3E\") no-repeat right 11px center;border:1px solid #C9BBA0;border-radius:12px;padding:11px 30px 11px 10px;min-height:48px;width:100%;appearance:none;-webkit-appearance:none}",
    /* 양력/음력 두 칸 단추 = 내 사주 .seg */
    ".gdi-seg{display:flex;border:1px solid #C9BBA0;border-radius:12px;overflow:hidden;background:#fff;margin-top:4px}",
    ".gdi-seg button,.gdi-seg label{flex:1;text-align:center;padding:11px 0;min-height:48px;font:inherit;font-size:17px;font-weight:500;color:#1E1E1E;background:#fff;border:0;cursor:pointer;margin:0}",
    ".gdi-seg button[aria-pressed=true],.gdi-seg label:has(input:checked){background:#1E1E1E;color:#fff}",
    ".gdi-seg label input{position:absolute;opacity:0;pointer-events:none}",
    ".gdi-legend{font-weight:700;font-size:16px;margin-bottom:8px;color:#1E1E1E}",
    ".gdi-check{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:16px;cursor:pointer}",
    ".gdi-check input{width:22px;height:22px;accent-color:#2B3A55 !important}",
    /* 사주 보기(scw) 첫 사람 칸 */
    "#scw-row-cal.gdi-done{display:block}",
    "#scw-row-cal.gdi-done .gdi-seg label.scw-choice{display:block;flex:1;text-align:center;padding:11px 0;min-height:48px;margin:0;font-size:17px;font-weight:500;color:#1E1E1E;background:#fff;border:0;border-radius:0;cursor:pointer;line-height:26px}",
    "#scw-row-cal.gdi-done .gdi-seg label.scw-choice:has(input:checked){background:#1E1E1E;color:#fff}",
    "#scw-row-cal.gdi-done .gdi-seg label.scw-choice input{position:absolute;opacity:0;pointer-events:none;width:1px;height:1px}",
    ".scw-row .gdi-row,.scw-row .gdi-check{flex-basis:100%;width:100%}",
    ".gdi-row+.gdi-check{margin-top:10px}",
    ".gdi-hide{display:none !important}",
    "label.scw-sel.gdi-sl{display:block;flex:1;min-width:0;margin:0}",
    "label.scw-sel.gdi-sl>span{display:none !important}",
    "label.scw-sel.gdi-sl>select{width:100% !important}",
    /* 택일: 생일 세 칸 */
    "#ksaju-taekil.gdi-wrapped{background:transparent !important;padding:0 !important;border:0 !important;box-shadow:none !important}",
    ".gdi-card{background:#FBF7EF;border:1px solid #DCCFB6;border-radius:18px;padding:20px 18px;margin:14px 0 18px}",
    ".gdi-card .f{border:0 !important;background:transparent !important;box-shadow:none !important;padding:0 !important;margin:0 0 16px !important;border-radius:0 !important}",
    ".gdi-card .f>span:first-child{font-weight:700;font-size:16px;color:#1E1E1E}",
    ".gdi-card input[type=month]{font:inherit !important;font-size:17px !important;color:#1E1E1E !important;background:#fff !important;border:1px solid #C9BBA0 !important;border-radius:12px !important;padding:11px 10px !important;min-height:48px !important;width:100% !important;margin-top:8px !important;text-align:left !important;flex:none !important}",
    ".gdi-card label.f:has(input[type=month]){display:flex;flex-wrap:wrap}",
    ".gdi-card label.f:has(input[type=month])>span{flex-basis:100%}",
    ".gdi-tk{display:flex;gap:8px;margin-top:8px;flex-basis:100%;width:100%}",
    ".gdi-tk select{flex:1;min-width:0;padding-left:8px !important;padding-right:24px !important;background-position:right 8px center !important;font-size:16px !important}",
    "label:has(>.gdi-tk){flex-wrap:wrap !important}",
    "label:has(>.gdi-tk)>span{flex-basis:100%;font-weight:700;font-size:16px;color:#1E1E1E}",
    ".gdi-seg.seg{padding:0;gap:0}",
    ".gdi-seg.seg{flex-basis:100%;width:100%;display:flex !important;margin-top:8px}",
    ".gdi-seg.seg button{flex:1;border-radius:0 !important;box-shadow:none !important;border:0 !important;background:#fff !important;color:#1E1E1E !important;min-height:48px;font-size:17px !important}",
    ".gdi-seg.seg button[aria-pressed=true]{background:#1E1E1E !important;color:#fff !important}",
    "div:has(>.gdi-seg.seg){flex-wrap:wrap !important}",
    "div:has(>.gdi-seg.seg)>span:first-child{flex-basis:100%;font-weight:700;font-size:16px;color:#1E1E1E}",
    ".scw-row .gdi-legend{display:block;flex-basis:100%;margin-top:18px}",
    "#scw-row-cal .gdi-legend{margin-top:0}"
  ].join("\n");
  function addCss() {
    var old = document.getElementById("gdi-css"); if (old) old.remove();
    var st = document.createElement("style"); st.id = "gdi-css"; st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }
  function fire(el, type) { el.dispatchEvent(new Event(type, { bubbles: true })); }
  function sel(el) { el.classList.add("gdi-sel"); return el; }
  function suffix(s, suf) { // 옵션 글자에 년·월·일 붙임(값 손 0)
    if (!s) return;
    [].forEach.call(s.options, function (o) { var t = o.text.trim(); if (/^\d+$/.test(t)) o.text = t + suf; });
  }
  // 1) 사주 보기(scw) — 궁합·관계도 첫 사람
  function doScw() {
    var cal = document.getElementById("scw-row-cal");
    if (!cal || cal.classList.contains("gdi-done")) return;
    var y = document.getElementById("scw-year"); if (!y || !y.options.length) return;
    cal.classList.add("gdi-done");
    var lg = cal.querySelector("legend"); if (lg) { lg.textContent = "태어난 날"; lg.classList.add("gdi-legend"); }
    var choices = [].slice.call(cal.querySelectorAll("label.scw-choice"));
    var seg = document.createElement("div"); seg.className = "gdi-seg"; seg.setAttribute("role", "radiogroup"); seg.setAttribute("aria-label", "양력 음력");
    choices.forEach(function (l) { seg.appendChild(l); });
    if (lg) lg.after(seg); else cal.prepend(seg);
    var help = cal.querySelector(".scw-help"); if (help) help.classList.add("gdi-hide");
    // 날짜 줄: 아래 줄 이름표('태어난 날') 숨기고 세 칸 한 줄
    var m = document.getElementById("scw-month"), d = document.getElementById("scw-day");
    suffix(y, "년"); suffix(m, "월"); suffix(d, "일");
    var row = y.closest(".scw-row");
    if (row) {
      var lab = row.querySelector(".scw-field-label"); if (lab) lab.classList.add("gdi-hide");
      var h2 = row.querySelector(".scw-help"); if (h2) h2.classList.add("gdi-hide");
      var line = document.createElement("div"); line.className = "gdi-row";
      [y, m, d].forEach(function (s) { var l = s.closest("label"); l.classList.add("gdi-sl"); sel(s); line.appendChild(l); });
      seg.after(line);               // 양력/음력 단추 바로 아래 한 줄
      row.classList.add("gdi-hide"); // 원래 줄(이름표·예시만 남음)은 숨김
    }
    // 시간 줄: 이름표를 legend 꼴, 시·분 한 줄, '몰라요'
    var hr = document.getElementById("scw-hour"), mi = document.getElementById("scw-minute"), tu = document.getElementById("scw-hour-unknown");
    if (hr && mi) {
      var trow = hr.closest(".scw-row");
      var tl = trow && trow.querySelector(".scw-field-label"); if (tl) tl.classList.add("gdi-legend");
      var tline = document.createElement("div"); tline.className = "gdi-row";
      [hr, mi].forEach(function (s) { var l = s.closest("label"); l.classList.add("gdi-sl"); sel(s); tline.appendChild(l); });
      if (tl) tl.after(tline);
      if (tu) { var cl = tu.closest("label"); cl.className = "gdi-check"; cl.lastChild.nodeValue = " 몰라요"; tline.after(cl); }
    }
  }
  // 2) 궁합 상대(kc-*)·관계도 사람(kb-*): 달력 select → 두 칸 단추
  function segFor(selEl, key) {
    if (!selEl || selEl.getAttribute("data-gdi")) return;
    selEl.setAttribute("data-gdi", "1"); selEl.classList.add("gdi-hide");
    var seg = document.createElement("div"); seg.className = "gdi-seg"; seg.setAttribute("role", "group"); seg.setAttribute("aria-label", "양력 음력");
    [["solar", "양력"], ["lunar", "음력"]].forEach(function (p) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = p[1]; b.setAttribute("data-v", p[0]);
      b.setAttribute("aria-pressed", selEl.value === p[0] ? "true" : "false");
      b.addEventListener("click", function () {
        if (selEl.value !== p[0]) { selEl.value = p[0]; fire(selEl, "change"); }
        [].forEach.call(seg.children, function (x) { x.setAttribute("aria-pressed", x.getAttribute("data-v") === selEl.value ? "true" : "false"); });
      });
      seg.appendChild(b);
    });
    var row = selEl.closest(".kc-row,.kb-row") || selEl.parentNode;
    row.parentNode.insertBefore(seg, row);
    [].forEach.call(row.querySelectorAll("select"), function (s) { if (s !== selEl) sel(s); });
    row.classList.add("gdi-row");
  }
  function doKcKb() {
    segFor(document.getElementById("kc-cal"));
    var kch = document.getElementById("kc-h"); if (kch && !kch.getAttribute("data-gdi")) {
      kch.setAttribute("data-gdi", "1"); var r = kch.closest(".kc-row"); if (r) { r.classList.add("gdi-row"); [].forEach.call(r.querySelectorAll("select"), sel); }
      var t = document.getElementById("kc-tu"); if (t) { var l = t.closest("label"); l.classList.add("gdi-check"); l.lastChild.nodeValue = " 시간 몰라요"; }
    }
    [].forEach.call(document.querySelectorAll(".kb-person"), function (fs) {
      segFor(fs.querySelector(".kb-cal"));
      var hr = fs.querySelector(".kb-hr");
      if (hr && !hr.getAttribute("data-gdi")) {
        hr.setAttribute("data-gdi", "1"); var r = hr.closest(".kb-row"); if (r) { r.classList.add("gdi-row"); [].forEach.call(r.querySelectorAll("select"), sel); }
        var t = fs.querySelector(".kb-tu"); if (t) { var l = t.closest("label"); l.classList.add("gdi-check"); l.lastChild.nodeValue = " 시간 몰라요"; }
      }
    });
  }
  // 3) 택일: 글자 칸(1990-05-15) → 년·월·일 세 칸(글자 칸 값을 채움)
  function doTaekil() {
    [].forEach.call(document.querySelectorAll('input[type=text][inputmode=numeric][maxlength="10"]'), function (inp) {
      if (inp.getAttribute("data-gdi")) return;
      inp.setAttribute("data-gdi", "1");
      var now = new Date().getFullYear(), box = document.createElement("div"); box.className = "gdi-tk";
      var Y = document.createElement("select"), M = document.createElement("select"), D = document.createElement("select");
      Y.setAttribute("aria-label", "태어난 해"); M.setAttribute("aria-label", "태어난 달"); D.setAttribute("aria-label", "태어난 날");
      var o = function (s, v, t) { var e = document.createElement("option"); e.value = v; e.text = t; s.appendChild(e); };
      o(Y, "", "년"); o(M, "", "월"); o(D, "", "일");
      for (var y = now; y >= 1930; y--) o(Y, y, y + "년");
      for (var m = 1; m <= 12; m++) o(M, m, m + "월");
      for (var d = 1; d <= 31; d++) o(D, d, d + "일");
      [Y, M, D].forEach(function (s) { sel(s); box.appendChild(s); });
      var put = function () {
        if (!Y.value || !M.value || !D.value) { inp.value = ""; fire(inp, "input"); return; }
        inp.value = Y.value + "-" + ("0" + M.value).slice(-2) + "-" + ("0" + D.value).slice(-2);
        fire(inp, "input"); fire(inp, "change");
      };
      [Y, M, D].forEach(function (s) { s.addEventListener("change", put); });
      var mm = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(inp.value || ""); if (mm) { Y.value = +mm[1]; M.value = +mm[2]; D.value = +mm[3]; }
      inp.classList.add("gdi-hide"); inp.after(box);
      // 같은 사람 칸의 양력/음력 단추를 내 사주 꼴로
      var seg = document.querySelector('.seg[data-seg="' + inp.id.split("-").pop() + '"]');
      if (seg) seg.classList.add("gdi-seg");
    });
  }
  function wrapTaekil() {
    var r = document.getElementById("ksaju-taekil");
    if (!r || r.classList.contains("gdi-wrapped")) return;
    var tabs = r.querySelector(":scope > .tabs"), out = document.getElementById("ksaju-taekil-out");
    if (!tabs || !out) return;
    var card = document.createElement("div"); card.className = "gdi-card";
    r.insertBefore(card, tabs);
    var n = tabs;
    while (n && n !== out) { var next = n.nextSibling; card.appendChild(n); n = next; }
    r.classList.add("gdi-wrapped");
  }
  // 궁합·관계도 첫 단추: '내 사주 보기' → '먼저 내 생일 넣기'(그 칸에 맞는 말, 글자만 — 11/28)
  function btnText() {
    var b = document.getElementById("scw-submit");
    if (b && b.textContent.trim() === "내 사주 보기") b.textContent = "먼저 내 생일 넣기";
  }
  function run() { try { doScw(); } catch (e) {} try { doKcKb(); } catch (e) {} try { doTaekil(); } catch (e) {} try { wrapTaekil(); } catch (e) {} try { btnText(); } catch (e) {} }
  function start() {
    addCss(); run(); setTimeout(function () { addCss(); run(); }, 1500);
    new MutationObserver(function () { run(); }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
