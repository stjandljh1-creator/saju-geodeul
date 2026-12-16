// (12/15 사주팀) 질문 먼저 — 거들 뿐 '내 사주' 미리 보기 판. 지시_2240 끝줄 '질문먼저 세 블로그 적용 준비(미리 보기까지)'. 공개 0.
// 글은 js/ask_v1.js(질문답_v1.js d4ccf73ba6de) 답 그대로(문장 손 0), 화면 틀은 디자인 시안(디자인시안\20261214_질문먼저_폰시안\틀.css) 옮김.
(function () {
  "use strict";
  var ORDER = [["love", "연애·결혼"], ["exam", "시험·합격"], ["money", "돈·사업"], ["work", "이직·일"], ["home", "집·이사"], ["body", "건강"], ["people", "사람 관계"], ["all", "전체 운세"]];
  var LEGAL = "사주는 전통적으로 전해 오는 성향·흐름 해석 방식이며, 과학적으로 검증된 예측이 아닙니다. 결과는 스스로를 돌아보는 참고용이고, 건강·법률·투자·진로 같은 중요한 결정은 해당 분야 전문가와 상의해 주세요.";
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function mon(x) { var m = /^(\d+)월/.exec(x); return m ? +m[1] : 99; }
  function byMon(a) { return a.slice().sort(function (p, q) { return mon(p) - mon(q); }); }
  var QF = { q: null, out: null, inp: null };
  function label(k, y) { for (var i = 0; i < ORDER.length; i++) if (ORDER[i][0] === k) return k === "all" ? y + "년 전체 운세" : ORDER[i][1]; return k; }
  QF.picker = function (box) {
    var y = new Date().getMonth() === 11 ? new Date().getFullYear() + 1 : new Date().getFullYear();
    var h = '<legend>무엇이 궁금하세요? <small>(골라도 되고 안 골라도 돼요)</small></legend><div class="qf-btns">';
    ORDER.forEach(function (o) { h += '<button type="button" data-q="' + o[0] + '" aria-pressed="false">' + esc(o[0] === "all" ? y + "년 전체 운세" : o[1]) + "</button>"; });
    box.innerHTML = h + "</div>";
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-q]"); if (!b) return;
      var on = b.getAttribute("aria-pressed") !== "true";
      box.querySelectorAll("button[data-q]").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      if (on) b.setAttribute("aria-pressed", "true");
      QF.q = on ? b.getAttribute("data-q") : null;
    });
  };
  function ans(q) {
    var R = window.GeodeulReading, C = window.GeodeulCore, S = window.Solar;
    var o = R.build(C, S, QF.inp), on = R.build(C, S, QF.inp, new Date(o.year, 0, 15 + 365));
    return window.GeodeulAsk.answer(o.raw, q, o.year, on.raw);
  }
  function bar(a) {
    var g = a.when.good.map(mon), c = a.when.care.map(mon), h = '<div class="qf-bar" role="img" aria-label="' + a.year + '년 달 흐름: 좋은 때 ' + g.join("·") + "월, 쉬어 갈 때 " + c.join("·") + '월">';
    for (var m = 1; m <= 12; m++) h += '<div class="qf-m ' + (g.indexOf(m) >= 0 ? "g" : c.indexOf(m) >= 0 ? "c" : "") + '"><i></i><span>' + m + "</span></div>";
    return h + '</div><div class="qf-key"><b class="kg"></b>좋은 때 <b class="kc"></b>쉬어 갈 때 <em>각 달 초부터 한 달</em></div>';
  }
  function care(a) {
    if (a.when.careCommon) return '<div class="qf-common"><b class="tc">올해 쉬어 갈 달</b><span>' + byMon(a.when.care).map(function (x) { return mon(x) + "월"; }).join("·") + " <em>어떤 질문이든 같아요</em></span></div>";
    return '<div class="qf-wl"><b class="tc">쉬어 갈 때</b><ul>' + byMon(a.when.care).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>";
  }
  QF.answerHtml = function (q) {
    var a = ans(q);
    var h = '<div class="qf-chip">내 질문 · ' + esc(label(q, a.year)) + "</div>";
    h += '<section class="qf-ans"><p class="qf-lbl">' + a.year + "년, 한 줄로</p><h2>" + esc(a.head) + "</h2>" + bar(a) + "</section>";
    h += '<p class="qf-legal">' + esc(LEGAL) + "</p>";
    h += '<section class="qf-sec"><h3>왜 그렇게 봤나요</h3><ul class="qf-why">' + a.why.map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("") + "</ul></section>";
    h += '<section class="qf-sec"><h3>언제</h3><div class="qf-wl"><b class="tg">좋은 때</b><ul>' + byMon(a.when.good).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" + care(a) + "</section>";
    h += '<section class="qf-sec"><h3>그때까지 해 볼 것</h3><ol class="qf-try">' + a.try.map(function (t, i) { return "<li><b>" + (i + 1) + "</b>" + esc(t) + "</li>"; }).join("") + "</ol>" + (a.note ? '<p class="qf-note">' + esc(a.note) + "</p>" : "") + "</section>";
    h += '<section class="qf-again"><h3>다른 것도 궁금하세요?</h3><div class="qf-btns sm">' + ORDER.map(function (o) { return '<button type="button" data-qa="' + o[0] + '"' + (o[0] === q ? ' class="now" aria-current="true"' : "") + ">" + esc(label(o[0], a.year)) + (o[0] === q ? " · 지금 본 것" : "") + "</button>"; }).join("") + "</div></section>";
    return h;
  };
  // index.html 제출 뒤: 고른 질문이 있으면 답을 맨 위에, 원래 전체 풀이는 접어서 아래에
  QF.wrap = function (full, inp) {
    QF.inp = inp;
    if (!QF.q || QF.q === "all") return full;   // 전체 운세 = 원래 전체 풀이 그대로(질문답 all = 답 없음)
    return '<div id="qf-box">' + QF.answerHtml(QF.q) + '</div><details class="qf-more"><summary>내 사주 전체 풀이 펼쳐 보기</summary>' + full + "</details>";
  };
  QF.bind = function (res) {
    var box = res.querySelector("#qf-box"); if (!box) return;
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-qa]"); if (!b || b.classList.contains("now")) return;
      if (b.getAttribute("data-qa") === "all") { var d = res.querySelector(".qf-more"); if (d) { d.open = true; d.scrollIntoView({ behavior: "smooth", block: "start" }); } return; }
      box.innerHTML = QF.answerHtml(b.getAttribute("data-qa")); box.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };
  window.GeodeulQF = QF;
})();
