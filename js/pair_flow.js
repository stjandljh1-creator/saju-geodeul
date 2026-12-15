/* 궁합·관계도: 처음부터 '나'와 '상대(사람들)' 칸을 같이 보여 주고 단추 하나로 결과까지 (2026-11-28).
   원래 도구의 단추·입력 칸을 순서대로 대신 눌러 값만 옮김 — 계산 코드 손 0. 빼려면 이 파일 부르는 줄 하나만 지우면 됨. */
(function () {
  "use strict";
  var MAXP = 4;
  function $(s, r) { return (r || document).querySelector(s); }
  function fire(el, t) { el.dispatchEvent(new Event(t, { bubbles: true })); }
  function setv(el, v) { if (!el) return; el.value = String(v); fire(el, "change"); fire(el, "input"); }
  function setc(el, on) { if (!el) return; if (el.checked !== on) { el.checked = on; fire(el, "change"); fire(el, "click"); } }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  async function waitFor(fn, ms) { for (var t = 0; t < (ms || 9000); t += 150) { var v = fn(); if (v) return v; await sleep(150); } return null; }
  var CSS = ".pf-card{background:var(--scw-panel,#FBF7EF);color:var(--scw-fg,#1E1E1E);border:1px solid var(--scw-border,#DCCFB6);border-radius:18px;padding:20px 18px;margin:10px 0 14px}" +
    ".pf-card h3{font-size:18px;font-weight:700;margin:0 0 10px !important;padding:0 !important;border:0 !important;color:var(--scw-gold-text,#1E1E1E)}" +
    ".pf-go{display:block;width:100%;margin:16px 0 6px}" +
    ".pf-add{display:block;width:100%;min-height:48px;margin:6px 0 0;border:1px dashed var(--scw-ui-border,#C9BBA0);border-radius:12px;background:transparent;color:var(--scw-fg,#1E1E1E);font:inherit;font-size:17px;cursor:pointer}" +
    ".pf-del{margin-top:10px;border:0;background:none;color:var(--scw-muted,#8a5a44);text-decoration:underline;font:inherit;font-size:15px;cursor:pointer}" +
    ".pf-err{color:var(--scw-error,#B23A28);font-size:15px;margin:6px 0 0;min-height:1em}" +
    ".pf-note{font-size:14px;color:var(--scw-muted,#6b6457);margin:8px 0 0;line-height:1.6}" +
    ".pf-hide{display:none !important}" +
    ".pf-more{margin:14px 0;border:1px solid var(--scw-border,#DCCFB6);border-radius:12px;padding:10px 14px}.pf-more>summary{cursor:pointer;font-weight:700;min-height:28px}" +
    "#kc-form.pf-used>:not(#kc-out):not(#kc-err),#kb-form.pf-used>:not(#kb-out):not(#kb-err){display:none !important}" +
    "#kc-form.pf-used,#kb-form.pf-used{padding:0 !important;border:0 !important;background:transparent !important;box-shadow:none !important}";
  // 입력 칸 꼴(input_fit) 없는 곳(사주길마중)용 — 같은 이름, 색은 도구 색 이름으로
  var FALLBACK = ".gdi-row{display:flex;gap:8px;margin-top:10px}.gdi-row>select{flex:1;min-width:0}" +
    ".gdi-sel{font:inherit;font-size:17px;color:var(--scw-fg);background:var(--scw-bg);border:1px solid var(--scw-ui-border,var(--scw-border));border-radius:12px;padding:11px 10px;min-height:48px;width:100%}" +
    ".gdi-seg{display:flex;border:1px solid var(--scw-ui-border,var(--scw-border));border-radius:12px;overflow:hidden;margin-top:4px}" +
    ".gdi-seg button{flex:1;min-height:48px;font:inherit;font-size:17px;border:0;margin:0;background:var(--scw-bg);color:var(--scw-fg);cursor:pointer}" +
    ".gdi-seg button[aria-pressed=true]{background:var(--scw-gold);color:var(--scw-bg);font-weight:700}" +
    ".gdi-legend{font-weight:700;font-size:16px;margin-bottom:8px}" +
    ".gdi-check{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:16px;cursor:pointer}.gdi-check input{width:22px;height:22px;accent-color:var(--scw-gold)}";
  function addCss() { if ($("#pf-css")) return; var s = document.createElement("style"); s.id = "pf-css"; s.textContent = CSS + ($("#gdi-css") ? "" : FALLBACK); document.head.appendChild(s); }
  function opt(sel, v, t) { var o = document.createElement("option"); o.value = v; o.text = t; sel.appendChild(o); }
  function personCard(title, idx, removable) {
    var c = document.createElement("div"); c.className = "pf-card pf-person"; c.setAttribute("data-i", idx);
    var now = new Date().getFullYear();
    c.innerHTML = '<h3>' + title + '</h3>' +
      '<div class="gdi-seg pf-cal" role="group" aria-label="양력 음력"><button type="button" data-v="solar" aria-pressed="true">양력</button><button type="button" data-v="lunar" aria-pressed="false">음력</button></div>' +
      '<div class="gdi-row"><select class="gdi-sel pf-y" aria-label="' + title + '의 태어난 해"></select><select class="gdi-sel pf-m" aria-label="' + title + '의 태어난 달"></select><select class="gdi-sel pf-d" aria-label="' + title + '의 태어난 날"></select></div>' +
      '<label class="gdi-check pf-leapw pf-hide"><input type="checkbox" class="pf-leap"> 윤달이에요</label>' +
      '<div class="gdi-legend" style="margin-top:16px">태어난 시간</div>' +
      '<div class="gdi-row pf-time"><select class="gdi-sel pf-h" aria-label="' + title + '의 태어난 시"></select><select class="gdi-sel pf-mi" aria-label="' + title + '의 태어난 분"></select></div>' +
      '<label class="gdi-check"><input type="checkbox" class="pf-tu" checked> 몰라요</label>' +
      (removable ? '<button type="button" class="pf-del">이 사람 빼기</button>' : "");
    var Y = $(".pf-y", c), M = $(".pf-m", c), D = $(".pf-d", c), Hh = $(".pf-h", c), Mi = $(".pf-mi", c);
    opt(Y, "", "년"); for (var y = now - 14; y >= 1930; y--) opt(Y, y, y + "년");
    opt(M, "", "월"); for (var m = 1; m <= 12; m++) opt(M, m, m + "월");
    opt(D, "", "일"); for (var d = 1; d <= 31; d++) opt(D, d, d + "일");
    for (var h = 0; h < 24; h++) opt(Hh, h, h + "시");
    for (var mi = 0; mi < 60; mi++) opt(Mi, mi, (mi < 10 ? "0" : "") + mi + "분");
    [].forEach.call(c.querySelectorAll(".pf-cal button"), function (b) {
      b.addEventListener("click", function () {
        [].forEach.call(c.querySelectorAll(".pf-cal button"), function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        $(".pf-leapw", c).classList.toggle("pf-hide", b.getAttribute("data-v") !== "lunar");
      });
    });
    var tu = $(".pf-tu", c), tm = $(".pf-time", c);
    var sync = function () { tm.style.opacity = tu.checked ? ".45" : "1"; }; tu.addEventListener("change", sync); sync();
    return c;
  }
  function readCard(c) {
    var cal = $(".pf-cal button[aria-pressed=true]", c).getAttribute("data-v");
    return { cal: cal, y: $(".pf-y", c).value, m: $(".pf-m", c).value, d: $(".pf-d", c).value, leap: $(".pf-leap", c).checked,
      tu: $(".pf-tu", c).checked, h: $(".pf-h", c).value, mi: $(".pf-mi", c).value };
  }
  function filled(v) { return v.y && v.m && v.d; }
  function goButton(text) { var b = document.createElement("button"); b.type = "button"; b.className = "scw-submit pf-go"; b.textContent = text; return b; }
  function consentBox(label) {
    var l = document.createElement("label"); l.className = "gdi-check"; l.style.marginTop = "14px";
    l.innerHTML = '<input type="checkbox" class="pf-agree"> ' + label; return l;
  }
  // 원래 '나' 칸 이름표를 '나'로
  function markMe() {
    var lg = $("#scw-row-cal legend"); if (lg && lg.textContent !== "나 · 태어난 날") lg.textContent = "나 · 태어난 날";
  }
  async function runMe() {
    var sub = $("#scw-submit"); if (!sub) return false;
    sub.click(); return true;
  }
  // ---------- 궁합 ----------
  function setupCompat(root) {
    var form = $(".scw-form", root); if (!form || $("#pf-compat")) return;
    addCss(); markMe();
    var wrap = document.createElement("div"); wrap.id = "pf-compat";
    var card = personCard("상대", 1, false); wrap.appendChild(card);
    var agree = consentBox("상대에게 생일로 궁합을 본다고 알렸고, 상대가 괜찮다고 했어요"); wrap.appendChild(agree);
    var note = document.createElement("p"); note.className = "pf-note"; note.textContent = "상대가 모르거나 원하지 않는다면 넣지 마세요. 넣은 생일은 이 화면 안에서만 쓰여요."; wrap.appendChild(note);
    var err = document.createElement("p"); err.className = "pf-err"; err.setAttribute("role", "alert");
    var go = goButton("궁합 보기"); wrap.appendChild(go); wrap.appendChild(err);
    var sub = $("#scw-submit"); if (sub) sub.classList.add("pf-hide"); form.after(wrap);
    go.addEventListener("click", async function () {
      err.textContent = "";
      var v = readCard(card);
      if (!filled(v)) { err.textContent = "상대의 태어난 해·달·날을 골라 주세요."; return; }
      if (!$(".pf-agree", agree).checked) { err.textContent = "상대가 괜찮다고 했는지 체크해 주세요."; return; }
      go.disabled = true; go.textContent = "보는 중…";
      try {
        await runMe();
        var open = await waitFor(function () { return $(".kc-open") || $("#kc-form"); });
        if (!open) { err.textContent = "내 생일을 먼저 확인해 주세요."; return; }
        var kf = $("#kc-form"); if (kf && kf.hidden && $(".kc-open")) $(".kc-open").click();
        await waitFor(function () { var f = $("#kc-form"); return f && !f.hidden && $("#kc-y") && $("#kc-y").options.length; });
        setv($("#kc-cal"), v.cal);
        setc($("#kc-leap"), v.cal === "lunar" && v.leap);
        setv($("#kc-y"), v.y); setv($("#kc-m"), v.m); setv($("#kc-d"), v.d);
        setc($("#kc-tu"), v.tu);
        if (!v.tu) { setv($("#kc-h"), v.h); setv($("#kc-mi"), v.mi); }
        setc($("#kc-agree"), true);
        await sleep(200);
        $("#kc-go").click();
        var out = await waitFor(function () { var o = $("#kc-out") || $("#kc-form").nextElementSibling; return o && o.textContent.trim().length > 20 ? o : null; }, 6000);
        $("#kc-form").classList.add("pf-used"); var ko = $(".kc-open"); if (ko) ko.classList.add("pf-hide");
        await sleep(400);
        var tgt = $("#kc-out") || out || $("#kc-form"); if (tgt) tgt.scrollIntoView({ block: "start" });
        var ke = $("#kc-err"); if (ke && ke.textContent.trim()) err.textContent = ke.textContent.trim();
      } finally { go.disabled = false; go.textContent = "궁합 보기"; }
    });
  }
  // ---------- 관계도 ----------
  function setupBond(root) {
    var form = $(".scw-form", root); if (!form || $("#pf-bond")) return;
    addCss(); markMe();
    var wrap = document.createElement("div"); wrap.id = "pf-bond";
    var list = document.createElement("div"); wrap.appendChild(list);
    var add = document.createElement("button"); add.type = "button"; add.className = "pf-add"; add.textContent = "+ 사람 더하기";
    function renum() {
      var cs = list.querySelectorAll(".pf-person");
      [].forEach.call(cs, function (c, i) { $("h3", c).textContent = "사람 " + (i + 1); });
      add.classList.toggle("pf-hide", cs.length >= MAXP);
    }
    function addP() {
      var n = list.querySelectorAll(".pf-person").length; if (n >= MAXP) return;
      var c = personCard("사람 " + (n + 1), n + 1, n > 0); list.appendChild(c);
      var del = $(".pf-del", c); if (del) del.addEventListener("click", function () { c.remove(); renum(); });
      renum();
    }
    addP(); wrap.appendChild(add); add.addEventListener("click", addP);
    var agree = consentBox("이 사람들에게 생일로 관계도를 본다고 알렸고, 괜찮다고 했어요"); wrap.appendChild(agree);
    var note = document.createElement("p"); note.className = "pf-note"; note.textContent = "이름은 받지 않아요. 넣은 생일은 이 화면 안에서만 쓰여요. 사람은 4명까지 더할 수 있어요."; wrap.appendChild(note);
    var err = document.createElement("p"); err.className = "pf-err"; err.setAttribute("role", "alert");
    var go = goButton("관계도 그리기"); wrap.appendChild(go); wrap.appendChild(err);
    var sub = $("#scw-submit"); if (sub) sub.classList.add("pf-hide"); form.after(wrap);
    go.addEventListener("click", async function () {
      err.textContent = "";
      var ps = [].map.call(list.querySelectorAll(".pf-person"), readCard);
      if (!ps.length || ps.some(function (v) { return !filled(v); })) { err.textContent = "사람마다 태어난 해·달·날을 골라 주세요."; return; }
      if (!$(".pf-agree", agree).checked) { err.textContent = "괜찮다고 했는지 체크해 주세요."; return; }
      go.disabled = true; go.textContent = "그리는 중…";
      try {
        await runMe();
        var ok = await waitFor(function () { return $("#kb-people") && $("#kb-add"); });
        if (!ok) { err.textContent = "내 생일을 먼저 확인해 주세요."; return; }
        await waitFor(function () { return $("#kb-people .kb-person"); }, 3000);
        while ($("#kb-people").querySelectorAll(".kb-person").length < ps.length) { $("#kb-add").click(); await sleep(150); }
        var fs = $("#kb-people").querySelectorAll(".kb-person");
        for (var i = 0; i < ps.length; i++) {
          var f = fs[i], v = ps[i];
          await waitFor(function () { return $(".kb-y", f) && $(".kb-y", f).options.length; }, 3000);
          setv($(".kb-cal", f), v.cal); setc($(".kb-leap", f), v.cal === "lunar" && v.leap);
          setv($(".kb-y", f), v.y); setv($(".kb-m", f), v.m); setv($(".kb-d", f), v.d);
          setc($(".kb-tu", f), v.tu); if (!v.tu) { setv($(".kb-hr", f), v.h); setv($(".kb-mn", f), v.mi); }
        }
        setc($("#kb-agree"), true);
        await sleep(200);
        $("#kb-go").click();
        var out = await waitFor(function () { var o = $("#kb-out"); return o && o.textContent.trim().length > 20 ? o : null; }, 8000);
        $("#kb-form").classList.add("pf-used"); var bo = document.querySelector('[aria-controls="kb-form"]'); if (bo) bo.classList.add("pf-hide");
        await sleep(400);
        ($("#kb-out") || out || $("#kb-people")).scrollIntoView({ block: "start" });
        var ke = $("#kb-err"); if (ke && ke.textContent.trim()) err.textContent = ke.textContent.trim();
      } finally { go.disabled = false; go.textContent = "관계도 그리기"; }
    });
  }
  // 옛 흐름 안내 → 새 흐름 말 (쪽 글자만)
  function fixLead(tool) {
    var NEW = tool === "compat" ? "두 사람 생일을 넣고 ‘궁합 보기’를 누르세요." : "나와 사람들의 생일을 넣고 ‘관계도 그리기’를 누르세요.";
    [].forEach.call(document.querySelectorAll("p"), function (el) {
      if (el.getAttribute("data-pf-lead")) return;
      var t = el.textContent;
      var m = /먼저 내 생일을 넣고 계산하면[^.。]*[.。]/.exec(t);
      if (!m) return;
      // 글자 마디 안에서만 바꿈(링크 등 꾸밈 유지)
      var tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n;
      while ((n = tw.nextNode())) { if (n.nodeValue.indexOf("먼저 내 생일을 넣고 계산하면") >= 0) { n.nodeValue = n.nodeValue.replace(/먼저 내 생일을 넣고 계산하면[^.。]*[.。]/, NEW); break; } }
      el.setAttribute("data-pf-lead", "1");
    });
  }
  // 결과 위 옛 머리(제목·안내·여는 단추) 숨김 — 결과 칸은 그대로
  function hideOldHead(formId, openSel) {
    var f = document.getElementById(formId); if (!f) return;
    var sec = f.parentNode; if (!sec) return;
    [].forEach.call(sec.children, function (c) {
      if (c === f) return;
      if (/^H[2-4]$/.test(c.tagName) || c.matches("p.dr-t") || c.matches(openSel)) c.classList.add("pf-hide");
    });
  }
  // 궁합 결과: 사주 글자 표·풀이 칸 접기
  var FOLD = /네 기둥|중심 글자|태어난 해·달·날·시 글자|태어난 날 글자|글자 수|육합|육충|짝·맞섬|아래 글자/;   // (12/15판) 제목 쉬운 말로 바꾼 뒤에도 접히게
  function foldCompat() {
    var out = document.getElementById("kc-out"); if (!out || out.getAttribute("data-pf-fold")) return;
    var hs = [].filter.call(out.querySelectorAll("h4.kc-bh"), function (h) { return FOLD.test(h.textContent); });
    if (!hs.length) return;
    var isUnitStart = function (n) { return n && (n.matches("div.kc-blk") || n.matches("h4.kc-bh")); };
    var units = [];
    hs.forEach(function (h) {
      var start = h.closest("div.kc-blk") || h, list = [start], n = start.nextElementSibling;
      while (n && !isUnitStart(n) && !n.querySelector("h4.kc-bh")) { list.push(n); n = n.nextElementSibling; }
      units.push(list);
    });
    var det = document.createElement("details"); det.className = "pf-more";
    det.innerHTML = "<summary>자세히 보기 · 사주 글자 표와 풀이</summary>";
    units[0][0].parentNode.insertBefore(det, units[0][0]);
    units.forEach(function (list) { list.forEach(function (x) { det.appendChild(x); }); });
    out.setAttribute("data-pf-fold", "1");
  }
  // 계산 방식 설명 한 문장만 숨김(그 문단의 나머지 결과 글은 그대로)
  function hideMethodLine() {
    var out = document.getElementById("kc-out"); if (!out) return;
    var tw = document.createTreeWalker(out, NodeFilter.SHOW_TEXT), n, RE = /[^.。]*이름과 계산은 전통 그대로 쓰고[^.。]*[.。]\s*/;
    while ((n = tw.nextNode())) { if (RE.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(RE, ""); }
  }
  function run() {
    var root = $("#ksaju-ko-calc"); if (!root || !$("#scw-submit")) return;
    var tool = root.getAttribute("data-tool");
    if (tool === "compat") setupCompat(root); else if (tool === "bond") setupBond(root);
    try { fixLead(tool); } catch (e) {}
    try { if (tool === "compat") { hideOldHead("kc-form", ".kc-open"); foldCompat(); hideMethodLine(); } else if (tool === "bond") hideOldHead("kb-form", ".kb-open,[aria-controls=kb-form]"); } catch (e) {}
  }
  function start() { run(); new MutationObserver(run).observe(document.body, { childList: true, subtree: true }); }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
