/* 오늘의 운세 — 태어난 해 단추 (11/27). 원본 화면은 손대지 않고 옆에 붙는 조각.
   띠를 누르면 그 띠의 태어난 해 단추가 나오고, 해를 누르면 그해 태어난 사람 몫 한 줄(+ 조심 한 줄)이 결과 맨 위에 붙음.
   같은 띠라도 태어난 해마다 다른 문장: 태어난 해 하늘 글자와 오늘 하늘 글자 사이(5가지) + 나이대 한 줄. */
(function () {
  "use strict";
  var TTI = ["쥐", "소", "호랑이", "토끼", "용", "뱀", "말", "양", "원숭이", "닭", "개", "돼지"];
  var Y0 = 1940, Y1 = 2014;
  // 기준: 2026-11-08 = 하늘 글자 3번째(丙). 날마다 하나씩 돎.
  var BASE = Date.UTC(2026, 10, 8), BASE_STEM = 2;
  function el(s) { return Math.floor(((s % 10) + 10) % 10 / 2); }        // 0나무 1불 2흙 3쇠 4물(속 계산만, 화면 글자 0)
  function rel(me, day) {                                                // 오늘이 나에게 어떤 날인가
    if (me === day) return "같음";
    if ((day + 1) % 5 === me) return "받음";
    if ((me + 1) % 5 === day) return "줌";
    if ((me + 2) % 5 === day) return "이끎";
    return "눌림";
  }
  var LINE = {
    "같음": ["오늘은 당신과 결이 같은 날이에요. 혼자 밀고 가기보다 비슷한 사람과 손을 맞추면 일이 빨라져요.",
             "오늘은 내 방식이 그대로 통하는 날이에요. 익숙한 길로 가면 마음이 편하고 실수도 적어요."],
    "받음": ["오늘은 바깥에서 힘을 보태 주는 날이에요. 도움을 청하면 생각보다 쉽게 받아요. 미뤄 둔 부탁 하나를 꺼내 보세요.",
             "오늘은 누군가 내 편이 되어 주기 쉬운 날이에요. 혼자 끙끙대던 일을 한 사람에게만 털어놓아 보세요."],
    "줌":   ["오늘은 내가 베푸는 쪽이 되는 날이에요. 마음 쓴 만큼 돌아오니 아끼지 말되, 저녁엔 일찍 쉬세요.",
             "오늘은 내 손이 남을 거드는 날이에요. 작은 도움이 오래 기억에 남아요."],
    "이끎": ["오늘은 내가 이끌기 좋은 날이에요. 정해 두고 미룬 일을 오늘 끝내면 손에 쥐는 게 있어요.",
             "오늘은 마음먹은 대로 일이 굴러가기 쉬운 날이에요. 순서 하나만 정하고 바로 시작해 보세요."],
    "눌림": ["오늘은 바깥 요구가 많아 조금 빡빡하게 느껴지는 날이에요. 다 받기보다 하나는 정중히 미뤄도 괜찮아요.",
             "오늘은 해야 할 일이 먼저 나를 찾아오는 날이에요. 큰 일 하나만 끝내도 충분해요."]
  };
  var CARE = { "같음": "고집이 부딪히기 쉬워요. 한 번은 먼저 양보해 보세요.",
               "받음": "받은 도움엔 그날 안에 고맙다는 말을 건네세요.",
               "줌": "무리한 약속을 더 잡지 마세요.",
               "이끎": "서두르면 말이 날카로워지기 쉬우니 한 박자 쉬어 가세요.",
               "눌림": "지친 날 큰 결정은 내일로 미루세요." };
  function stage(age) {
    if (age < 20) return "학교·친구 사이 일은 오늘 한 번 더 말로 확인해 보세요.";
    if (age < 35) return "일과 약속이 겹치기 쉬우니 시간을 넉넉히 잡아 두면 편해요.";
    if (age < 50) return "집과 일 사이에서 오늘은 나를 위한 30분을 꼭 남겨 두세요.";
    if (age < 65) return "몸이 보내는 작은 신호를 오늘은 그냥 넘기지 마세요.";
    return "반가운 사람에게 먼저 안부 한 통 건네 보세요.";
  }
  function todayKey() {
    var t = window.__sgtDate ? new Date(window.__sgtDate + "T00:00:00") : new Date();
    return [t.getFullYear(), t.getMonth(), t.getDate()];
  }
  function dayStem() { var k = todayKey(); return BASE_STEM + Math.round((Date.UTC(k[0], k[1], k[2]) - BASE) / 864e5); }
  function years(ti) { var a = []; for (var y = Y1; y >= Y0; y--) if (((y - 4) % 12 + 12) % 12 === ti) a.push(y); return a; }
  var css = document.createElement("style");
  css.textContent = "#gd-years{margin:12px 0 0}#gd-years p{margin:0 0 8px!important;font-weight:700;color:#8a5a1e}" +
    "#gd-years .gd-yg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}" +
    "#gd-years button{min-height:52px;border-radius:12px;border:1px solid rgba(230,194,122,.35);background:#fbf7ef;color:#1e1e1e;font:inherit;font-weight:700;cursor:pointer;line-height:1.2;padding:6px 4px}" +
    "#gd-years button small{display:block;font-weight:500;font-size:13px;color:#5e574d;margin-top:2px}" +
    "#gd-years button[aria-pressed=true]{border-color:#c9a96a;box-shadow:0 0 0 2px #c9a96a inset;color:#8a5a1e}" +
    "#gd-yline{margin:0 0 14px;padding:14px;border-radius:12px;border:1px solid #c9a96a;background:#fbf7ef}" +
    "#gd-yline b{display:block;color:#8a5a1e;margin-bottom:4px}#gd-yline p{margin:0 0 6px!important}#gd-yline .c{color:#a8432f}";
  document.head.appendChild(css);
  var pickTti = null, pickY = null;
  function thisYear() { return todayKey()[0]; }
  function drawLine() {
    var card = document.getElementById("sgt-card"), box = document.getElementById("gd-yline");
    if (!pickY || !card) { if (box) box.remove(); return; }
    if (!box) { box = document.createElement("div"); box.id = "gd-yline"; card.insertBefore(box, card.firstChild); }
    var ds = dayStem(), r = rel(el(pickY - 4), el(ds)), v = LINE[r][((ds % 2) + 2) % 2];
    var age = thisYear() - pickY;
    box.innerHTML = "<b>" + pickY + "년생 " + pickTti + "띠 · 만 " + (age - 1) + "~" + age + "세</b><p>" + v + " " + stage(age) +
      "</p><p class=\"c\">오늘 조심할 것: " + CARE[r] + "</p>";
  }
  function drawYears() {
    var grid = document.getElementById("sgt-grid"), w = document.getElementById("gd-years");
    if (!grid) return;
    if (!pickTti) { if (w) w.remove(); drawLine(); return; }
    if (!w) { w = document.createElement("div"); w.id = "gd-years"; grid.parentNode.insertBefore(w, grid.nextSibling); }
    var ys = years(TTI.indexOf(pickTti)), ty = thisYear();
    w.innerHTML = "<p>" + pickTti + "띠, 태어난 해를 골라 보세요</p><div class=\"gd-yg\"></div>";
    var g = w.querySelector(".gd-yg");
    ys.forEach(function (y) {
      var b = document.createElement("button"); b.type = "button";
      b.setAttribute("aria-pressed", String(y === pickY));
      b.innerHTML = y + "년<small>만 " + (ty - y - 1) + "~" + (ty - y) + "세</small>";
      b.addEventListener("click", function () { pickY = y; drawYears(); drawLine(); var c = document.getElementById("gd-yline"); if (c) c.scrollIntoView({ behavior: "smooth", block: "nearest" }); });
      g.appendChild(b);
    });
    drawLine();
  }
  function sync() {
    var on = document.querySelector("#sgt-grid .sgt-pick[aria-pressed=true]");
    var tab = document.getElementById("sgt-tab-tti");
    var t = on && tab && tab.getAttribute("aria-selected") === "true" ? on.textContent.replace(/띠$/, "") : null;
    if (t !== pickTti) { pickTti = t; pickY = null; drawYears(); }
    else if (pickY) drawLine();
  }
  function start() {
    var grid = document.getElementById("sgt-grid");
    if (!grid) return;
    new MutationObserver(sync).observe(grid, { childList: true, subtree: true, attributes: true });
    var card = document.getElementById("sgt-card");
    if (card) new MutationObserver(function () { if (pickY && !document.getElementById("gd-yline")) drawLine(); }).observe(card, { childList: true });
    sync();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
