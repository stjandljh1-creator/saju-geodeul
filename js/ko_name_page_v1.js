/* 사주는 거들 뿐 · 이름 짓기 화면 v1 (사주팀 2026-12-11) — 화면 글자는 쉬운 말만 */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var D = window.GeodeulNameData;
  var y = $("y"), m = $("m"), d = $("d"), t = $("t"), tu = $("tu"), sn = $("sn"), snh = $("snh");
  function opt(sel, from, to, unit, pick) {
    sel.innerHTML = "";
    for (var i = from; i <= to; i++) {
      var o = document.createElement("option");
      o.value = i; o.textContent = i + unit;
      if (i === pick) o.selected = true;
      sel.appendChild(o);
    }
  }
  var now = new Date();
  opt(y, 1930, now.getFullYear() + 1, "년", now.getFullYear());
  opt(m, 1, 12, "월", now.getMonth() + 1);
  opt(d, 1, 31, "일", now.getDate());
  function cal() { return document.querySelector("input[name=cal]:checked").value; }
  document.querySelectorAll("input[name=cal]").forEach(function (r) {
    r.addEventListener("change", function () { $("leapWrap").hidden = cal() !== "lunar"; if (cal() !== "lunar") $("leap").checked = false; });
  });
  t.addEventListener("input", function () { if (t.value) tu.checked = false; });
  tu.addEventListener("change", function () { if (tu.checked) t.value = ""; });

  // 성 → 성 한자 고르기
  sn.addEventListener("input", function () {
    var list = D.sur[sn.value.trim()] || [];
    snh.innerHTML = "";
    list.forEach(function (x) { var o = document.createElement("option"); o.value = x.h; o.textContent = x.h + (x.note ? " (" + x.note + ")" : ""); snh.appendChild(o); });
    snh.hidden = list.length < 2;
  });

  // 느낌 두 개까지
  var feels = document.querySelectorAll("#feel input");
  feels.forEach(function (c) {
    c.addEventListener("change", function () {
      var on = document.querySelectorAll("#feel input:checked");
      if (on.length > 2) c.checked = false;
    });
  });

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var GIL = document.documentElement.className.indexOf("gil") >= 0;
  // 사주길마중 쪽 틀 안이면 높이를 바깥에 알림(바깥 쪽이 틀 높이를 맞춤)
  function tellHeight() { if (window.parent !== window) window.parent.postMessage({ geodeulNameHeight: document.documentElement.scrollHeight }, "*"); }
  window.addEventListener("load", tellHeight);
  if (window.ResizeObserver) new ResizeObserver(tellHeight).observe(document.body);
  var cur = null, shown = 0, PAGE = 5;
  var TX = window.GeodeulNameText;
  function josa(w, a, b) { var k = w.charCodeAt(w.length - 1) - 0xAC00; return w + (k >= 0 && k % 28 ? a : b); }
  function jj(w, a, b) { var k = w.charCodeAt(w.length - 1) - 0xAC00; return k >= 0 && k % 28 ? a : b; }
  function elw(i, a, b) { var e = TX.EL[i]; return e[1] + "(" + e[0] + ")" + jj(e[0], a, b); }
  function hsh(w) { var h = 0; for (var i = 0; i < w.length; i++) h = (h * 31 + w.charCodeAt(i)) % 9973; return h; }
  function lastJong(w) { var k = w.charCodeAt(w.length - 1) - 0xAC00; return k >= 0 ? k % 28 : 0; }
  // 이 사주 한 줄
  function summary(c) {
    var N = c.need, dm = TX.EL[N.dm][1], nd = TX.EL[N.need[0]][1];
    return N.strong
      ? "이 사주는 " + jj(dm, "이", "가").replace(/^/, dm) + " 넉넉해요. 여기에 " + nd + "을 보태 줄 이름을 골랐어요."
      : "이 사주는 " + dm + "을 중심에 두고 있어요. 이 중심을 받쳐 줄 " + nd + "을 담은 이름을 골랐어요.";
  }
  // 이름마다: 맨 앞 '이 이름만의 한 줄' + 채움 + 소리
  function lines(n, need) {
    var out = [], A = n.chars[0], B = n.chars[1], g = TX.G[n.four[3]];
    out.push(josa(A.q, "과", "와") + " " + josa(B.q, "을", "를") + " 지닌 사람으로 불리기 좋은 이름이에요.");
    var el = TX.EL[need[0]], tail = pickTail(need[0]);
    var fillers = n.chars.filter(function (c) { return c.el === need[0]; });
    var mean = function (c) { return c.h + "(" + c.eum + ")의 '" + c.hun + "'"; };
    var who = fillers.length === 2 ? mean(A) + jj(A.hun, "과", "와") + " " + mean(B) : fillers.length === 1 ? mean(fillers[0]) : "";
    var nm = el[0] + " 기운";
    var FORM = [
      function () { return who + " 뜻이 이 사주에 필요한 " + nm + "을 보태요. "; },
      function () { return "이 사주에 필요한 " + nm + "은 " + who + " 뜻이 맡았어요. "; },
      function () { return who + " 뜻에 " + nm + "이 담겨 있어요. "; }
    ];
    if (who) out.push(FORM[(PG.card) % 3]() + tail);
    else {
      var sec = n.chars.filter(function (c) { return c.el === need[1]; })[0];
      out.push(sec ? sec.h + "(" + sec.eum + ")가 " + TX.EL[need[1]][1] + "을 보태 줘요." : "기운보다 뜻과 소리를 앞세워 고른 이름이에요.");
    }
    var j = lastJong(n.hangul), k = n.hangul.charCodeAt(1) - 0xAC00, v = Math.floor((k % 588) / 28);
    var tone = [0, 1, 2, 3, 8, 9, 10, 11, 12].indexOf(v) >= 0 ? "밝게" : [20, 18].indexOf(v) >= 0 ? "맑게" : "차분하게";
    out.push("'" + n.full + "'" + jj(n.full, "은", "는") + " " + tone + " 끝나는 소리라 " + (j ? "또렷하게 들려요." : "부드럽게 불려요."));
    return out;
  }
  var PG = { card: 0, tails: {}, said: {}, fall: 0, sums: {} };
  function pickTail(e) {
    var arr = TX.EL[e][2], u = PG.tails[e] || 0; PG.tails[e] = u + 1; return arr[u % arr.length];
  }
  function rawW(n) { var a = n.chars[0].w, b = n.chars[1].w, t = [].concat(n.surW).reduce(function (x, y) { return x + y; }, 0); return [a + b, t + a, t + b, t + a + b]; }
  function periods(n) {
    return n.four.map(function (k, i) {
      var txt = i === 0 ? (TX.KID[k] || "") : (TX.G[k] ? TX.G[k][1] : "");
      if (PG.said[txt]) txt = i > 0 ? (TX.ALT[k] || txt) : josa(n.chars[1].q, "을", "를") + " 키워 가기 좋아요.";
      for (var f = 0; PG.said[txt] && f < TX.FALL.length; f++) txt = TX.FALL[(PG.fall++) % TX.FALL.length];
      PG.said[txt] = 1;
      return { when: TX.PERIOD[i], text: txt, src: ["이름 두 글자", "성과 첫 글자", "성과 끝 글자", "세 글자 모두"][i] + " " + rawW(n)[i] + "획" };   // 81 넘어 줄인 수 말고 실제 획 (검증 21:32 덧)   // (12/15판) 갈래마다 어느 글자 몇 획에서 나온 말인지
    });
  }
  // 한 줄 총평: 이름마다 다른 수(젊을 때·한창때·나이 들어)의 '이런 사람'으로 — 같은 쪽에서 겹치면 다음 갈래
  function sumLine(n) {
    var p = function (i) { return TX.G[n.four[i]] ? TX.G[n.four[i]][0] : ""; };
    var PAIRS = [[1, 3], [2, 3], [1, 2]], s = "", WHEN = ["어려서는", "젊어서는", "한창때는", "나이 들어서는"];
    for (var k = 0; k < PAIRS.length && !s; k++) {
      var a = p(PAIRS[k][0]), b = p(PAIRS[k][1]);
      if (a && b && a !== b && !PG.sums[a + b]) { PG.sums[a + b] = 1; s = WHEN[PAIRS[k][0]] + " " + a + ", " + WHEN[PAIRS[k][1]] + " " + josa(b, "으로", "로") + " 자라기 좋은 이름이에요."; }
    }
    if (!s) {
      var q = n.chars[1].q, last = p(3) || p(1);
      s = last ? josa(q, "을", "를") + " 품고 " + josa(last, "으로", "로") + " 자라기 좋은 이름이에요." : "획 수 네 갈래가 모두 좋은 수로 맞는 이름이에요.";
    }
    return s;
  }
  function periodsOld(n) {
    return n.four.map(function (k, i) { var g = TX.G[k]; return { when: TX.PERIOD[i], text: g ? g[1] : "" }; });
  }
  function charLine(c) { return c.h + "(" + c.eum + ") · " + c.hun + " · " + c.w + "획"; }
  function card(n, idx) {
    var L = lines(n, cur.need.need), P = periods(n); n._L = L; n._P = P; n._S = sumLine(n); PG.card++;
    var h = '<div class="nm"><p class="big">' + esc(n.full) + ' <span class="hj">' + esc(n.hanja) + "</span></p>";
    h += '<p class="chars">' + n.chars.map(function (c) { return esc(charLine(c)); }).join("<br>") + "</p>";
    h += '<p class="own">' + esc(L[0]) + '</p><ul class="why3">' + L.slice(1).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    h += '<details class="life"><summary>앞으로 이런 사람 · 풀이 더 보기</summary>';
    h += P.map(function (p) { return '<p><b>' + esc(p.when) + "</b> " + esc(p.text) + (p.src ? '<br><span class="hs">' + esc(p.src) + "</span>" : "") + "</p>"; }).join("");
    h += '<p class="sum">한 줄로: ' + esc(n._S) + '</p>';
    h += '<p class="src">획 수는 옛 작명에서 세는 방식(글자를 이루는 본래 모양대로 세는 방식)으로 셌어요. 그래서 흔히 쓰는 획 수와 다를 수 있어요. 시기 풀이는 옛 이름 풀이를 쉬운 말로 옮긴 참고용이에요.</p>';
    h += '<button type="button" class="btn2 line save" data-i="' + idx + '">이 이름 풀이서 그림으로 저장</button></details></div>';
    return h;
  }
  // 풀이서 그림(우리 겉모습)
  function saveImg(n) {
    // 우리 도장(형님 12/13 12:45 고름: 거들 뿐 A·사주길마중 A) — 먼저 불러온 뒤 그림(못 불러오면 도장 없이)
    var sl = new Image();
    sl.onload = function () { SEAL = sl; go(); };
    sl.onerror = function () { SEAL = null; go(); };
    sl.src = GIL ? "img/seal_gilmajung_A.png" : "img/seal_geodeul_A.png";
    function go() {
      if (GIL) { drawSheet(n, null); return; }
      var bg = new Image();
      bg.onload = function () { drawSheet(n, bg); };
      bg.onerror = function () { drawSheet(n, null); };
      bg.src = "img/name_paper.jpg";
    }
  }
  var SEAL = null;
  // 풀이서 한 장(우리 겉모습: 한지 바탕·먼 산·붉은 해 — 바탕은 디자인팀 그림, 글자는 여기서)
  function drawSheet(n, bg, tight) {
    var T = tight ? 1 : 0;   // 글이 길면 칸 사이만 줄여 바닥 두 줄은 늘 같은 자리
    var W = 1080, H = 1500, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    var x = cv.getContext("2d"), dark = GIL;
    var ink = dark ? "#F3F1EC" : "#1E1B16", sub = dark ? "#E6C27A" : "#7E2A1C", mute = dark ? "#BDB6A8" : "#5B5246", line = dark ? "rgba(230,194,122,.45)" : "#C9BBA0";
    if (bg) x.drawImage(bg, 0, 0, W, H);
    else {
      var gr = x.createRadialGradient(W * .3, H * .2, 0, W * .3, H * .2, H);
      gr.addColorStop(0, dark ? "#1E1C17" : "#FBF7EF"); gr.addColorStop(1, dark ? "#0F0E0B" : "#EADFCB");
      x.fillStyle = gr; x.fillRect(0, 0, W, H);
      x.strokeStyle = line; x.lineWidth = 2; x.strokeRect(29, 29, W - 58, H - 58);
      if (dark) { x.fillStyle = "#E6C27A"; x.globalAlpha = .9; x.beginPath(); x.arc(W - 140, 112, 27, 0, 7); x.fill(); x.globalAlpha = 1; x.fillStyle = "#1A1813"; x.beginPath(); x.arc(W - 128, 104, 25, 0, 7); x.fill(); }
    }
    var SERIF = '"Noto Serif KR", serif', SANS = '"Noto Sans KR", sans-serif';
    function txt(s, X, Y, size, col, font, bold, align) { x.font = (bold ? "700 " : "400 ") + size + "px " + font; x.fillStyle = col; x.textAlign = align || "left"; x.fillText(s, X, Y); }
    function wrap(s, X, Y, maxW, size, col, lh) {
      x.font = "400 " + size + "px " + SANS; x.fillStyle = col; x.textAlign = "left";
      var words = s.split(" "), ln = "", yy = Y;
      for (var i = 0; i < words.length; i++) { var t2 = ln ? ln + " " + words[i] : words[i]; if (x.measureText(t2).width > maxW && ln) { x.fillText(ln, X, yy); ln = words[i]; yy += size * (lh || 1.5); } else ln = t2; }
      x.fillText(ln, X, yy); return yy + size * (lh || 1.5);
    }
    var L0 = 90, L1 = 150, R = W - 90, CW = R - L1;
    function sec(no, title, Y) { txt(no, L0, Y + 4, 34, sub, SERIF, true); txt(title, L1, Y, 26, mute, SANS, true); return Y + (T ? 38 : 42); }
    // 머리
    txt((GIL ? "사주길마중" : "사주는 거들 뿐") + " · 이름 풀이", L0, 112, 25, sub, SERIF, true);
    txt(n.full + " 이름 풀이서", L0, 192, 60, ink, SERIF, true);
    txt((cur.birth || "") + " · 성별과 생일로 본 참고 풀이", L0, 242, 25, mute, SANS);
    var y0 = T ? 284 : 298;
    // 一 사주 한 줄
    y0 = sec("一", "이 사주는", y0);
    y0 = wrap(summary(cur), L1, y0, CW, 31, ink, T ? 1.35 : 1.45) + (T ? 4 : 10);
    // 二 글자마다 뜻·소리·획수 (성 포함)
    y0 = sec("二", "이름 — 뜻 · 소리 · 획수", y0);
    var cols = [];
    cur.surname.h.split("").forEach(function (h, k) { cols.push({ h: h, a: "성 " + n.full.charAt(k), w: cur.surname.w[k] }); });
    n.chars.forEach(function (c) { cols.push({ h: c.h, a: c.hun + " " + c.eum, w: c.w }); });
    var gap = 22, cw = (CW - gap * (cols.length - 1)) / cols.length;
    cols.forEach(function (c, k) {
      var cx = L1 + k * (cw + gap);
      x.fillStyle = sub; x.fillRect(cx, y0, cw, 4);
      txt(c.h, cx + cw / 2, y0 + 116, 100, ink, SERIF, true, "center");
      var a = c.a; x.font = "400 30px " + SANS; while (x.measureText(a).width > cw - 6 && a.length > 3) a = a.slice(0, -1);
      txt(a, cx + cw / 2, y0 + 160, 29, ink, SANS, false, "center");
      txt(c.w + "획", cx + cw / 2, y0 + 196, 25, mute, SANS, false, "center");
    });
    y0 += 232;
    // 三 이 이름이 채운 것
    y0 = sec("三", "이 이름이 채운 것", y0);
    (n._L || lines(n, cur.need.need)).forEach(function (l) { y0 = wrap(l, L1, y0, CW, 28, ink, T ? 1.32 : 1.42); });
    y0 += T ? 6 : 12;
    // 四 앞으로 이런 사람
    y0 = sec("四", "앞으로 이런 사람", y0);
    (n._P || periods(n)).forEach(function (p) {
      txt(p.when, L1, y0, 27, sub, SERIF, true);
      var ny = wrap(p.text, L1 + 160, y0, CW - 160, 27, ink, 1.4);
      x.strokeStyle = line; x.setLineDash([3, 5]); x.lineWidth = 1.5; x.beginPath(); x.moveTo(L1, ny - 22); x.lineTo(R, ny - 22); x.stroke(); x.setLineDash([]);
      y0 = ny + (T ? 4 : 10);
    });
    var yEnd = wrap("“" + (n._S || sumLine(n)) + "”", L1, y0 + 8, CW, 30, ink, T ? 1.3 : 1.4);
    if (yEnd > 1237 && !T) return drawSheet(n, bg, true);
    var fy = 1238;   // 바닥 고정(먼 산 능선 위, 디자인 12/13)
    // 바닥(오른쪽 아래 96px은 도장 자리로 비움)
    var d = new Date();
    txt("전통 풀이를 쉬운 말로 옮긴 참고용이에요. 이름은 가족이 정해요.", L0, fy, 22, mute, SANS);
    txt(d.getFullYear() + "년 " + (d.getMonth() + 1) + "월 " + d.getDate() + "일 풀어 드림", L0, fy + 42, 24, mute, SANS);
    txt(GIL ? "사주길마중" : "사주는 거들 뿐", L0, fy + 84, 34, ink, SERIF, true);
    if (SEAL) { x.save(); x.globalAlpha = 0.92; x.drawImage(SEAL, R - 104, fy - 10, 104, 104); x.restore(); }   // 도장 = 오른쪽 아래 비운 자리(바닥 세 줄 옆, 능선 위)
    var a = document.createElement("a"); a.download = "이름풀이서_" + n.full + ".png"; a.href = cv.toDataURL("image/png"); document.body.appendChild(a); a.click(); a.remove();
  }
  function render() {
    var part = cur.list.slice(shown, shown + PAGE);
    PG = { card: 0, tails: {}, said: {}, fall: 0, sums: {} };
    var h = "";
    h += '<div class="head">' + esc(sn.value.trim()) + " 씨에게 어울리는 이름 " + part.length + "개예요.<br><small>" + esc(summary(cur)) + "</small></div>";
    h += '<div class="names">' + part.map(function (n, i) { return card(n, shown + i); }).join("") + "</div>";
    h += '<div class="end">';
    if (shown + PAGE < cur.list.length) h += '<div class="btns"><button type="button" class="btn2 fill" id="next" style="grid-column:1/-1">다른 이름 더 보기</button></div>';
    h += "<p style=\"margin-top:16px\">" + (GIL ? "개명 신청 전에" : "출생신고나 개명 신청 전에") + " 대법원 전자가족관계등록시스템(efamily.scourt.go.kr)에서 이름에 쓸 수 있는 한자인지 한 번 더 확인해 주세요.</p>";
    h += GIL ? '<p class="motto">이름은 가족이 정하는 거예요.</p>' : '<p class="motto">이름은 가족이 정하는 거예요.<br>사주는 거들 뿐.</p>';
    h += '<div class="btns"><button type="button" class="btn2 line" id="again">다른 조건으로 보기</button>';
    h += GIL ? '<a class="btn2 fill" href="https://saju-gilmajung.tistory.com/" target="_top">사주길마중 처음으로</a></div></div>'
             : '<a class="btn2 fill" href="https://blog.naver.com/saju-geodeul">블로그에서 더 보기</a></div></div>';
    var res = $("result");
    res.innerHTML = h; res.hidden = false;
    res.classList.remove("show"); void res.offsetWidth; res.classList.add("show");
    if (!GIL) res.scrollIntoView({ behavior: "smooth", block: "start" });
    tellHeight();
    Array.prototype.forEach.call(res.querySelectorAll(".save"), function (b) { b.addEventListener("click", function () { saveImg(cur.list[+b.getAttribute("data-i")]); }); });
    var nx = $("next");
    if (nx) nx.addEventListener("click", function () { shown += PAGE; render(); });
    $("again").addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); sn.focus(); });
  }

  $("f").addEventListener("submit", function (e) {
    e.preventDefault();
    $("err").textContent = "";
    var S = sn.value.trim();
    if (!D.sur[S]) { $("err").textContent = "성을 한글로 넣어 주세요. 목록에 없는 성이면 아직 볼 수 없어요."; return; }
    var Y = +y.value, M = +m.value, Dd = +d.value;
    if (cal() === "solar") {
      var chk = new Date(Y, M - 1, Dd);
      if (chk.getMonth() !== M - 1) { $("err").textContent = M + "월엔 " + Dd + "일이 없어요. 날짜를 다시 골라 주세요."; return; }
    }
    var unknown = tu.checked || !t.value;
    var hh = 0, mm = 0;
    if (!unknown) { var p = t.value.split(":"); hh = +p[0]; mm = +p[1]; }
    var feel = []; document.querySelectorAll("#feel input:checked").forEach(function (c) { feel.push(c.value); });
    try {
      var birthTxt = Y + "년 " + M + "월 " + Dd + "일" + (cal() === "lunar" ? "(음력)" : "") + " 생";
      cur = window.GeodeulName.make(window.GeodeulCore, {
        year: Y, month: M, day: Dd, calendar: cal(), isLeapMonth: $("leap").checked,
        timeUnknown: unknown, hour: hh, minute: mm, city: "seoul",
        surname: S, surnameHanja: snh.hidden ? null : snh.value,
        gender: +document.querySelector("input[name=g]:checked").value
      }, { feel: feel });
    } catch (err) {
      $("err").textContent = "이 날짜로는 볼 수 없어요. 음력이면 그 달에 그날이 있는지, 윤달인지 한 번 더 봐 주세요.";
      return;
    }
    if (!cur.list.length) { $("err").textContent = "이 조건으로는 이름을 못 찾았어요. 느낌을 빼고 다시 봐 주세요."; return; }
    cur.birth = birthTxt; shown = 0; render();
  });
})();
