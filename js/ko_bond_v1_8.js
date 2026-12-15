(function() {
  "use strict";
  var KD = window.KDeepUI, E = window.KDeepEngine, Core = window.KSajuCore;
  if (!KD || !E || !E.C || !Core || KD.__bond) return;
  var C = E.C;
  var MAX = 4;
  var GAN_KO = { "甲": "갑", "乙": "을", "丙": "병", "丁": "정", "戊": "무", "己": "기", "庚": "경", "辛": "신", "壬": "임", "癸": "계" };
  var ZHI_KO = { "子": "자", "丑": "축", "寅": "인", "卯": "묘", "辰": "진", "巳": "사", "午": "오", "未": "미", "申": "신", "酉": "유", "戌": "술", "亥": "해" };
  var EL_KO = { wood: "나무", fire: "불", earth: "흙", metal: "쇠", water: "물" };
  var EL_COLOR = { wood: "#6fb88f", fire: "#e0776b", earth: "#d1ab63", metal: "#d7d4c9", water: "#7fa0e6" };
  var EL_ORDER = ["wood", "fire", "earth", "metal", "water"];
  var EL_I = { wood: "가", fire: "이", earth: "이", metal: "가", water: "이" };
  var EL_EUL = { wood: "를", fire: "을", earth: "을", metal: "를", water: "을" };
  var SOLAR_KO = { mean: "기본", "true": "참고용", off: "끄기" };
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function pname(gz) {
    var k = (GAN_KO[gz[0]] || "") + (ZHI_KO[gz[1]] || ""); return k || gz;
  }
  function opt(sel, v, t) {
    var o = document.createElement("option");
    o.value = v;
    o.textContent = t;
    sel.appendChild(o);
  }
  function daysIn(y, m) {
    return new Date(y, m, 0).getDate();
  }
  function labelOf(i) {
    return i === 0 ? "나" : "사람 " + i;
  }
  function pairInfo(a, b, ia, ib) {
    var A = labelOf(ia), B = labelOf(ib), ea = a.dayEl, eb = b.dayEl;
    var r = C.relationOf(ea, eb), kind, from, to, ef, et, yy = null;
    if (r === "bigyeop") {
      kind = "same";
      yy = C.GAN_YANG[a.dayGan] === C.GAN_YANG[b.dayGan];
    } else if (r === "siksang") {
      kind = "gen";
      from = A;
      to = B;
      ef = ea;
      et = eb;
    } else if (r === "inseong") {
      kind = "gen";
      from = B;
      to = A;
      ef = eb;
      et = ea;
    } else if (r === "jaeseong") {
      kind = "ctl";
      from = A;
      to = B;
      ef = ea;
      et = eb;
    } else {
      kind = "ctl";
      from = B;
      to = A;
      ef = eb;
      et = ea;
    }
    var ganhe = !!C.isGanHe(a.dayGan, b.dayGan);
    var za = a.pillars.day[1], zb = b.pillars.day[1];
    var br = C.isHe(za, zb) ? "he" : C.isChong(za, zb) ? "chong" : "none";
    return { a: ia, b: ib, A, B, kind, from, to, ef, et, ea, eb, yy, ganhe, branch: br, za, zb };
  }
  function analyze(people, hashKey) {
    var pairs = [], i, j, counts = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 }, he = 0, ch = 0, gh = 0, same = 0, gen = 0, ctl = 0;
    for (i = 0; i < people.length; i++) counts[people[i].dayEl]++;
    for (i = 0; i < people.length; i++) for (j = i + 1; j < people.length; j++) {
      var p = pairInfo(people[i], people[j], i, j);
      pairs.push(p);
      if (p.branch === "he") he++;
      if (p.branch === "chong") ch++;
      if (p.ganhe) gh++;
      if (p.kind === "same") same++;
      else if (p.kind === "gen") gen++;
      else ctl++;
    }
    var present = EL_ORDER.filter(function(e) {
      return counts[e] > 0;
    });
    var feat = { n: people.length, distinct: present.length, el: present.length === 1 ? present[0] : null, same, gen, ctl, he, chong: ch, ganhe: gh };
    var group = [
      "이 묶음 " + people.length + "명의 중심 글자 기운은 " + present.map(function(e) {
        return EL_KO[e] + " " + counts[e] + "명";
      }).join(", ") + "이에요.",
      present.length === 1 ? "모두 같은 기운이에요." : present.length === people.length ? "모두 다른 기운이에요." : "같은 기운과 다른 기운이 섞여 있어요.",
      "기운 관계는 같은 기운 " + same + "쌍, 낳는 방향 " + gen + "쌍, 맞닿는 방향 " + ctl + "쌍이에요.",
      "아래 글자끼리 짝인 쌍은 " + he + "쌍, 맞섬인 쌍은 " + ch + "쌍, 위 글자 묶임으로 묶이는 쌍은 " + gh + "쌍이에요. 많고 적음이 좋고 나쁨을 뜻하지는 않아요."
    ];
    var t0 = E.sha32(hashKey + "|BD|talk") % TALK.length, t1 = (t0 + 1 + E.sha32(hashKey + "|BD|talk2") % (TALK.length - 1)) % TALK.length;
    return {
      pairs,
      counts,
      he,
      chong: ch,
      ganhe: gh,
      same,
      gen,
      ctl,
      feat,
      group,
      talk: [TALK[t0], TALK[t1]],
      n: people.length,
      card: cardFor(feat, hashKey)
    };
  }
  var TALK = [
    "함께 있는 자리에서 각자 가장 편안하게 느끼는 순간을 한 사람씩 이야기해 보세요.",
    "각자 다르게 보내고 싶은 시간이 있다면 그것도 말해 보세요.",
    "다음에 함께 해 보고 싶은 일을 한 사람씩 하나 정해 보세요.",
    "이번 주에 고마웠던 일을 한 사람씩 하나 말해 보세요."
  ];
  var BANK = {
    l1: {
      same: {
        wood: "{G}을 한 숲에 빗대어 풀어 봤어요. 같은 결의 나무들이 나란히 서서 함께 자라는 모습이 닮았어요.",
        fire: "{G}을 한 모닥불에 빗대어 풀어 봤어요. 장작마다 같은 불꽃이 옮겨 붙어 주변을 함께 밝히는 모습이 닮았어요.",
        earth: "{G}을 넓은 들판에 빗대어 풀어 봤어요. 같은 땅 위로 길이 넓게 이어지는 모습이 닮았어요.",
        metal: "{G}을 한 벌의 종에 빗대어 풀어 봤어요. 같은 쇠로 만든 종들이 한 소리로 맑게 울리는 모습이 닮았어요.",
        water: "{G}을 한 줄기 강에 빗대어 풀어 봤어요. 여러 갈래가 같은 물로 모여 함께 흐르는 모습이 닮았어요."
      },
      give: "{G}을 한 해의 계절에 빗대어 풀어 봤어요. 앞 계절이 건넨 기운이 다음 계절로 이어지는 모습이 닮았어요.",
      pressMany: "{G}을 여럿이 맞잡은 손에 빗대어 풀어 봤어요. 힘을 주는 쪽이 다른 손들이 함께 맞잡으면 무거운 것도 들 수 있듯, 결이 다른 것이 만나 힘을 만드는 모습이 닮았어요.",
      press: "{G}을 맞잡은 두 손에 빗대어 풀어 봤어요. 힘을 주는 쪽이 다른 두 손이 맞잡으면 무거운 것도 함께 들 수 있듯, 결이 다른 것이 만나 힘을 만드는 모습이 닮았어요.",
      mix: "{G}을 장터 골목에 빗대어 풀어 봤어요. 가게마다 내놓는 것이 달라도 한 골목에서 어우러져 하루를 이루는 모습이 닮았어요."
    },
    l2: {
      he: "이 모임 안에는 호흡이 편안한 자리도 보여요.",
      chong: "이 모임 안에는 같은 일을 다른 쪽에서 바라보는 자리도 보여요.",
      both: "이 모임에는 호흡이 편안한 자리도 있고 바라보는 쪽이 다른 자리도 있어서, 그만큼 이야기가 넓어질 수 있어요.",
      none: "이번에 견줘 본 글자에서는 한쪽으로 두드러지는 모습이 없었어요."
    },
    l2two: {
      he: "곁에서 지낼 때 호흡이 편안한 사이예요.",
      chong: "같은 일도 각자 다른 쪽에서 바라보는 사이예요.",
      none: "이번에 견줘 본 글자에서는 한쪽으로 두드러지는 모습이 없었어요."
    },
    l3: {
      same: "{G}은 말을 길게 풀지 않아도 마음이 닿는 순간이 있을 수 있어요.",
      give: "마음이 건너가며 이어지기도 하는 사이예요.",
      press: "보는 쪽이 달라서, 한 가지 일을 여러 방향에서 살펴볼 수 있는 사이예요.",
      mix: "여러 모습이 모여 있어서 필요한 자리마다 다른 힘이 나올 수 있어요."
    },
    l3g: " 마음이 쉽게 닿는 자리도 보여요.",
    l3g2: " 마음이 쉽게 닿는 사이예요.",
    l4: {
      same: "같은 때에 같이 지칠 수도 있어요. 쉬는 틈을 미리 나눠 두면 마음이 더 편해지기도 해요.",
      give: "받은 고마움을 한마디씩 돌려주면 좋아요.",
      press: "바라는 것이 다를 때는 누가 옳은지 가리기보다, 각자 바라는 것을 한 문장씩 먼저 말해 보면 좋아요.",
      mix: "결이 여럿이라 같은 말도 다르게 들리기도 해요. 말을 마친 뒤 한 번 되물어 주면 좋아요."
    },
    l4c: " 바라보는 쪽이 다르다고 느껴질 땐, 바로 풀려 하지 않고 하루 지나 이야기해 봐도 괜찮아요.",
    l4c2: " 바라보는 쪽이 다르다고 느껴질 땐, 바로 풀려 하지 않고 하루 지나 이야기해 봐도 괜찮아요.",
    l5: {
      same: ["이번 주에 각자 편안했던 순간을 하나씩 돌아가며 말해 보세요.", "이번 주에 차 한 잔 마시는 십 분을, 되는 사람과 먼저 가져 보세요."],
      give: ["이번 주에 고마웠던 일 하나를 떠올려 그 사람에게 한 줄로 전해 보세요.", "이번 주에 받은 도움 하나를 떠올려 그 사람에게 짧게 인사를 전해 보세요."],
      press: ["이번 주에 내가 바라는 것을 한 줄만 적어 보세요.", "같이 해 본 적 없는 간단한 일 하나를 정해 십 분만 해 보세요."],
      mix: ["모두 모이는 날이 있다면 각자 좋아하는 간식을 하나씩 가져와 보세요.", "이번 주에 떠오르는 한 사람에게 안부 한 줄을 남겨 보세요."]
    },
    l6: {
      same: "닮은 결이 모인 자리는 작은 쉼터가 될 수 있어요. 오늘의 작은 일 하나가 그 쉼터의 첫 의자가 될 수 있어요.",
      give: "건네는 마음 하나가 {G}의 온도를 조금 올려 줄 수 있어요.",
      press: "결이 다른 것이 만나면 새로운 모양이 나오기도 해요. 오늘 적은 한 줄이 그 모양의 시작이 될 수 있어요.",
      mix: "결이 여럿이면 풀 방법도 여럿일 수 있어요. 오늘 안부 한 줄이 그중 하나가 되기도 해요."
    }
  };
  var ACT_TAIL = "어렵다면 나 혼자 마음속으로만 해도 괜찮아요.";
  var CARD_TITLE = "우리 사이에 하는 말";
  var CARD_LABEL = { flow: "우리 사이의 결", help: "힘이 되는 것", watch: "살펴 두면 좋은 것", act: "함께 해 볼 작은 일 하나" };
  var CARD_FOOT = "전통에서 읽는 성향과 흐름을 풀어 쓴 것이고, 정해진 미래가 아닙니다.";
  function fillG(s, n) {
    return s.replace(/\{G\}/g, n === 2 ? "두 사람" : "이 모임");
  }
  function kindKey(f) {
    return f.distinct === 1 ? "same" : f.ctl === 0 ? "give" : f.gen === 0 ? "press" : "mix";
  }
  function branchKey(f) {
    return f.he && f.chong ? "both" : f.he ? "he" : f.chong ? "chong" : "none";
  }
  function cardFor(f, hashKey, variant) {
    var n = f.n, k = kindKey(f), b = branchKey(f), two = n === 2;
    var v = variant != null ? variant : E.sha32((hashKey || "") + "|BD|act") % 2;
    var l1 = k === "same" ? BANK.l1.same[f.el] : k === "press" && !two ? BANK.l1.pressMany : BANK.l1[k];
    var l2 = two ? BANK.l2two[b] : BANK.l2[b];
    var l3 = BANK.l3[k] + (f.ganhe ? two ? BANK.l3g2 : BANK.l3g : "");
    var l4 = BANK.l4[k] + (f.chong ? two ? BANK.l4c2 : BANK.l4c : "");
    return {
      kind: k,
      branch: b,
      variant: v,
      ganhe: !!f.ganhe,
      n,
      l1: fillG(l1, n),
      l2: fillG(l2, n),
      l3: fillG(l3, n),
      l4: fillG(l4, n),
      l5: fillG(BANK.l5[k][v], n) + " " + ACT_TAIL,
      l6: fillG(BANK.l6[k], n)
    };
  }
  function cardSlots() {
    var out = [];
    [2, 3].forEach(function(n) {
      var add = function(slot, key, t) {
        out.push({ n, slot, key, text: fillG(t, n) });
      };
      EL_ORDER.forEach(function(e) {
        add("l1", "same:" + e, BANK.l1.same[e]);
      });
      ["give", "press", "mix"].forEach(function(k) {
        add("l1", k, k === "press" && n > 2 ? BANK.l1.pressMany : BANK.l1[k]);
      });
      var bk = n === 2 ? ["he", "chong", "none"] : ["he", "chong", "both", "none"];
      bk.forEach(function(b) {
        add("l2", b, n === 2 ? BANK.l2two[b] : BANK.l2[b]);
      });
      ["same", "give", "press", "mix"].forEach(function(k) {
        add("l3", k, BANK.l3[k]);
        add("l4", k, BANK.l4[k]);
        add("l6", k, BANK.l6[k]);
        BANK.l5[k].forEach(function(t, i) {
          add("l5", k + ":" + i, t);
        });
      });
      add("l3", "위 글자 묶임 덧붙임", n === 2 ? BANK.l3g2 : BANK.l3g);
      add("l4", "맞섬 덧붙임", n === 2 ? BANK.l4c2 : BANK.l4c);
    });
    return out;
  }
  var NOTE_TOP = "여러 사람의 사주를 한 장에 놓고 읽어 보는 칸이에요. 숫자로 매기거나 어울리는지 가리는 결과가 아니에요. 대화를 여는 참고로 봐 주세요.";
  var NO_DECIDE_ADULT = "결혼·이별·동업·투자·진로 같은 결정의 근거로 쓰지 마세요.";
  var NO_DECIDE_MANY = "결혼·이별·동업·투자·진로·채용·평가 같은 결정의 근거로 쓰지 마세요.";
  var NO_DECIDE_YOUNG = "이별·진로 같은 중요한 결정의 근거로 쓰지 마세요.";
  var CAPTURE = "이 결과를 캡처해 올릴 때는 함께 넣은 사람의 이름·사진을 같이 올리지 마세요.";
  var COUNSEL = "관계 고민이 오래가면 믿을 만한 사람이나 상담 전문가와 이야기해 보세요.";
  var SAFE_HEAD = "사주는 참고로 보는 읽을거리예요.";
  var SAFE_BODY_TWO = "두 사람 사이의 일을 정하는 근거가 될 수 없어요. 상대가 때리거나 위협하거나 행동을 통제해서 두렵다면, 이 결과와 상관없이 도움을 청하세요.";
  var SAFE_BODY_MANY = "사람들 사이의 일을 정하는 근거가 될 수 없어요. 함께 넣은 사람 가운데 누군가가 때리거나 위협하거나 행동을 통제해서 두렵다면, 이 결과와 상관없이 도움을 청하세요.";
  var SAFE_LIST = [
    ["112", "경찰·폭력 위험"],
    ["119", "응급·다침"],
    ["109", "마음이 힘들 때(24시간)"],
    ["1577-0199", "정신건강 상담(24시간)"],
    ["1366", "여성폭력 상담"],
    ["1388", "청소년전화"]
  ];
  var SAFE_SRC = "번호 출처: 112는 국가법령정보센터 「112신고의 운영 및 처리에 관한 법률」, 1366은 여성긴급전화 1366 누리집(women1366.kr)과 성평등가족부 누리집(mogef.go.kr), 1388은 성평등가족부 누리집. 2026-10-20 확인. 109는 보건복지부 보건복지상담센터 129 사이트의 자살예방상담전화 안내(129.go.kr/109), 2026-10-03 확인. 1577-0199는 같은 쪽의 정신건강 상담전화 안내(24시간 정신건강 상담), 2026-12-07 확인.";
  var CONSENT_LABEL = "함께 넣는 모든 사람에게 이 칸에서 생일로 사주를 견주어 본다고 알렸고, 모두 괜찮다고 했어요";
  var CONSENT_NOTE = "함께 넣는 사람 중 한 명이라도 모르거나 원하지 않는다면 넣지 마세요. 이름·연락처·사진과 함께 올리거나 퍼뜨리지 마세요.";
  var PRIVACY_NOTE = "입력한 생일·태어난 시는 어디에도 보내거나 저장하지 않고, 이 기기 안에서만 써요. 쿠키와 주소창에도 남기지 않아요.";
  var OPEN_SUB = "이름은 받지 않아요 · 숫자로 매기지 않아요 · 입력한 생일은 이 기기 안에서만 써요";
  var AGE_MSG = "이 칸은 안내 기준에 따라 모든 사람이 만 14세 이상일 때만 결과를 보여 드려요.";
  var AGREE_MSG = "함께 넣는 모든 사람이 괜찮다고 했는지 확인해 주세요. 알리지 않거나 원하지 않는 사람의 생일은 넣지 않는 것이 이 칸의 약속이에요.";
  function svgHtml(res, people) {
    var n = res.n, W = 320, H = 300, cx = 160, cy = 138, R = 92, pos = [], k;
    for (k = 0; k < n; k++) {
      var ang = -Math.PI / 2 + 2 * Math.PI * k / n;
      pos.push({ x: Math.round(cx + R * Math.cos(ang)), y: Math.round(cy + R * Math.sin(ang)) });
    }
    var s = '<svg class="kb-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc("관계도: " + n + "명. 아래 글자끼리 짝 " + res.he + "쌍은 실선, 맞섬 " + res.chong + "쌍은 점선으로 이었어요. 아래 표에도 같은 내용이 글로 있어요.") + '">';
    res.pairs.forEach(function(p) {
      if (p.branch === "none") return;
      var a = pos[p.a], b = pos[p.b];
      s += '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + (p.branch === "he" ? "#E6C27A" : "#f0e3c4") + '" stroke-width="3"' + (p.branch === "chong" ? ' stroke-dasharray="7 6"' : "") + ' stroke-linecap="round"/>';
    });
    people.forEach(function(pp, i) {
      var q = pos[i];
      s += '<circle cx="' + q.x + '" cy="' + q.y + '" r="25" fill="#14130f" stroke="' + EL_COLOR[pp.dayEl] + '" stroke-width="4"/><text x="' + q.x + '" y="' + (q.y + 6) + '" text-anchor="middle" font-size="17" font-weight="700" fill="#f3f1ec">' + (i === 0 ? "나" : i) + '</text><text x="' + q.x + '" y="' + (q.y + 45) + '" text-anchor="middle" font-size="17" fill="#d9d5cb">' + esc(EL_KO[pp.dayEl]) + "</text>";
    });
    return s + "</svg>";
  }
  function para(t) {
    return '<p class="dr-t kb-p">' + esc(t) + "</p>";
  }
  function safeHtml(n) {
    return '<div class="kb-foot"><p class="dr-t kb-foot-t">사주는 참고로 보는 글이에요.</p><details class="kb-help2"><summary>도움이 필요하면</summary><div class="kb-safe" role="note" id="kb-safe"><p class="dr-t kb-p">' + esc(n === 2 ? SAFE_BODY_TWO : SAFE_BODY_MANY) + '</p><ul class="kb-safe-ul">' + SAFE_LIST.map(function(s) {
      return '<li><a href="tel:' + s[0] + '"><b>' + s[0] + "</b><span>" + esc(s[1]) + "</span></a></li>";
    }).join("") + '</ul><p class="dr-t kb-p kb-src" id="kb-src">' + esc(SAFE_SRC) + "</p></div></details></div>";
  }
  function cardHtml(res) {
    var c = res.card, sec = function(cls, h, t) {
      return '<div class="kb-sec ' + cls + '"><h3 class="kb-lab">' + esc(h) + '</h3><p class="kb-cp">' + esc(t) + "</p></div>";
    };
    var why = '<ul class="kb-why-list"><li>' + res.n + "명의 태어난 날 글자 두 개씩만 견줬어요.</li><li>중심 글자의 기운 관계: 같은 기운 " + res.same + "쌍, 낳는 방향 " + res.gen + "쌍, 맞닿는 방향 " + res.ctl + "쌍 / 위 글자 묶임 " + res.ganhe + "쌍</li><li>아래 글자끼리: 짝 " + res.he + "쌍, 맞섬 " + res.chong + '쌍</li><li>이 숫자로 위 카드의 말을 골랐어요. 쌍 수가 많고 적음은 좋고 나쁨이 아니에요.</li></ul><p class="kb-why-note">위 말은 이 근거를 바탕으로 이 사이트가 풀어 쓴 것이고, 옛 책의 규칙을 그대로 옮긴 것은 아니에요. 같은 입력이면 같은 말이 나와요. 점수와 순위는 매기지 않았고, 시기가 좋다 나쁘다를 가르는 말도 하지 않았어요. 태어난 해·달·시 글자와 10년 흐름은 보지 않았어요.</p>';
    return '<section id="kb-card" class="kb-card" aria-labelledby="kb-card-h"><h2 id="kb-card-h" class="kb-card-h">' + esc(CARD_TITLE) + '</h2><div class="kb-sec kb-flow"><h3 class="kb-lab">' + esc(CARD_LABEL.flow) + '</h3><p class="kb-cp kb-cp1">' + esc(c.l1) + '</p><p class="kb-cp kb-cp2">' + esc(c.l2) + "</p></div>" + sec("kb-help", CARD_LABEL.help, c.l3) + sec("kb-watch", CARD_LABEL.watch, c.l4) + sec("kb-act", CARD_LABEL.act, c.l5) + '<p class="kb-hope">' + esc(c.l6) + '</p><details class="kb-why"><summary>이 말의 근거</summary>' + why + '</details><p class="kb-cardfoot">' + esc(CARD_FOOT) + "</p></section>";
  }
  var REL_NAME = {
    deun: { k: "deun", n: "든든", m: "나를 돕는 사람", t: "이 사람의 기운이 내 기운을 낳는 사이로 풀어 읽어요." },
    heu: { k: "heu", n: "다정", m: "내가 돕는 사람", t: "내 기운이 이 사람의 기운을 낳는 사이로 풀어 읽어요." },
    pyeon: { k: "pyeon", n: "편안", m: "나와 닮은 사람", t: "중심 글자의 기운이 같아 결이 닮은 사이로 풀어 읽어요." },
    sin: { k: "sin", n: "척척", m: "나와 손발이 잘 맞는 사람", t: "내 기운이 이 사람의 기운에 닿아 일이 맞물려 돌아가는 사이로 풀어 읽어요." },
    beon: { k: "beon", n: "반듯", m: "나에게 자극이 되는 사람", t: "이 사람의 기운이 내 기운에 닿아 나를 다잡게 하는 사이로 풀어 읽어요." },
    jji: { k: "jji", n: "투닥", m: "나와 부딪히기 쉬운 사람", t: "맞닿는 결에 아래 글자 충까지 겹쳐 방식 차이가 도드라지기 쉬워요. 누구 탓도 아니에요." }
  };
  function relName(p) {
    if (p.kind === "same") return REL_NAME.pyeon;
    if (p.kind === "gen") return p.from === p.A ? REL_NAME.heu : REL_NAME.deun;
    if (p.branch === "chong") return REL_NAME.jji;
    return p.from === p.A ? REL_NAME.sin : REL_NAME.beon;
  }
  var CARD_BASE = "img/bond_card_";
  var CARD_URL = "https://stjandljh1-creator.github.io/saju-geodeul/bond.html?from=card";
  function cardOpen(k) {
    var nm = REL_NAME[k];
    if (!nm) return;
    var src = CARD_BASE + k + ".jpg";
    var box = document.getElementById("kb-cardbox");
    if (!box) {
      box = document.createElement("div");
      box.id = "kb-cardbox";
      box.className = "kb-cardbox";
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-modal", "true");
      box.setAttribute("aria-label", "관계 카드");
      document.body.appendChild(box);
      box.addEventListener("click", function(e) { if (e.target === box) cardClose(); });
      document.addEventListener("keydown", function(e) { if (e.key === "Escape") cardClose(); });
    }
    box.innerHTML = '<div class="kb-cardin"><img class="kb-cardimg" alt="' + esc(nm.n + " · " + nm.m) + '" src="' + src + '"><div class="kb-cardrow"><button type="button" class="kb-cardsend">카톡·문자로 보내기</button><a class="kb-cardsave" href="' + src + '" download="saju-geodeul-' + k + '.jpg" target="_blank" rel="noopener">그림 저장</a></div><button type="button" class="kb-cardx" aria-label="닫기">닫기</button></div>';
    box.hidden = false;
    box.querySelector(".kb-cardx").addEventListener("click", cardClose);
    var send = box.querySelector(".kb-cardsend");
    if (!navigator.share) { send.hidden = true; }
    send.addEventListener("click", function() {
      var text = "나와 너는 " + nm.n + " 사이래요. (" + nm.m + ")";
      fetch(src).then(function(r) { return r.blob(); }).then(function(b) {
        var f = new File([b], "saju-geodeul-" + k + ".jpg", { type: "image/jpeg" });
        if (navigator.canShare && navigator.canShare({ files: [f] })) return navigator.share({ files: [f], text: text + " " + CARD_URL });
        return navigator.share({ text: text, url: CARD_URL });
      }).catch(function(e) { if (e && e.name === "AbortError") return; return navigator.share({ text: text, url: CARD_URL }).catch(function() {}); });
    });
    box.querySelector(".kb-cardx").focus();
  }
  function cardClose() {
    var box = document.getElementById("kb-cardbox");
    if (box) box.hidden = true;
  }
  document.addEventListener("click", function(e) {
    var b = e.target && e.target.closest ? e.target.closest(".kb-cardbtn") : null;
    if (b) cardOpen(b.getAttribute("data-k"));
  });
  function topic(x) {
    var d = x.charAt(x.length - 1);
    return x + ("013678".indexOf(d) >= 0 ? "은" : "는");
  }
  function pairRows(res) {
    return res.pairs.map(function(p) {
      var elc, sub;
      if (p.kind === "same") {
        elc = "같은 ‘" + EL_KO[p.ea] + "’";
        sub = "같은 기운 · 부드럽고 힘찬 성질은 " + (p.yy ? "같음" : "다름");
      } else if (p.kind === "gen") {
        elc = p.from + "의 ‘" + EL_KO[p.ef] + "’" + EL_I[p.ef] + " " + p.to + "의 ‘" + EL_KO[p.et] + "’" + EL_EUL[p.et] + " 낳음";
        sub = "낳는 방향";
      } else {
        elc = p.from + "의 ‘" + EL_KO[p.ef] + "’" + EL_I[p.ef] + " " + p.to + "의 ‘" + EL_KO[p.et] + "’에 맞닿는 방향";
        sub = "맞닿는 방향";
      }
      if (p.ganhe) sub += " · 위 글자 묶임";
      var jj = p.branch === "he" ? "짝" : p.branch === "chong" ? "맞섬" : "해당 없음";
      var nm = relName(p);
      return '<tr><th scope="row">' + esc(p.A + " · " + p.B) + (p.A === "나" ? '<span class="kb-name">' + esc(topic(p.B)) + " <b>" + esc(nm.n) + '</b></span><span class="kb-name-m">' + esc(nm.m) + '</span><span class="kb-name-t">' + esc(nm.t) + '</span><button type="button" class="kb-cardbtn" data-k="' + nm.k + '">이 사이 카드 보기</button>' : "") + '</th><td data-l="중심 글자">' + esc(elc) + '<span class="kb-sub">' + esc(sub) + '</span></td><td data-l="아래 글자">' + esc(ZHI_KO[p.za] + "·" + ZHI_KO[p.zb] + " " + jj) + "</td></tr>";
    }).join("");
  }
  function guideLines(res) {
    var g = [];
    if (res.same) g.push("같은 기운: 두 사람의 중심 글자(태어난 날의 위 글자)가 같은 기운이에요. 닮은 결에 빗대어 풀어요. 부드럽고 힘찬 성질까지 같은지는 두 사람씩 읽기 표에 적었어요.");
    if (res.gen) g.push("낳는 방향: 한 사람의 기운이 다른 사람의 기운을 낳는 방향이에요. 전통에서는 기운을 건네는 방향으로 풀어 읽어요.");
    if (res.ctl) g.push("맞닿는 방향: 한 사람의 기운이 다른 사람의 기운에 맞닿는 방향이에요. 전통에서는 맞닿아 다듬는 힘으로 풀어 읽어요. 좋고 나쁨을 가르는 말이 아니에요.");
    if (res.ganhe) g.push("위 글자 묶임: 두 중심 글자가 전통에서 묶이는 한 쌍으로 보는 조합이에요. 관계가 정해졌다는 뜻은 아니에요.");
    if (res.he) g.push("아래 글자 짝: 태어난 날의 아래 글자 둘이 여섯 쌍 가운데 하나에 드는 경우예요. 전통에서는 가까운 사이에서 호흡이 맞는 것으로 풀어 읽어요. 관계가 정해졌다는 뜻은 아니에요.");
    if (res.chong) g.push("아래 글자 맞섬: 아래 글자 둘이 마주 보는 글자 쌍이에요. 전통에서는 방식 차이가 도드라지는 것으로 풀어 읽어요. 이야기해 볼 계기로만 봐 주세요.");
    return g;
  }
  function resultHtml(res, people, teen, notes, set) {
    var tm = notes.map(function(x) {
      return x;
    }).join(" ");
    var anyUnknown = people.some(function(p) {
      return !p.pillars.hour;
    });
    var why = "이 칸에서 실제로 본 것: 두 사람씩 묶어 ① 중심 글자(태어난 날의 위 글자)의 기운 관계와 위 글자 묶임, ② 태어난 날의 아래 글자끼리의 짝·맞섬만 봤어요. 겉으로 보이는 태어난 날 글자만 기준이에요. 태어난 해·달·시 글자, 세 글자 모임·형·위 글자 맞섬, 10년 흐름은 보지 않았어요. 기운 분포는 사람마다 중심 글자 한 글자씩만 센 것이라 사주 전체의 분포가 아니에요. 같은 기운일 때만 부드럽고 힘찬 성질을 견줬어요. " + (anyUnknown ? "태어난 시를 모른다고 한 사람은 낮 12시로 두고 태어난 날 글자만 썼고, 태어난 시 글자는 쓰지 않았어요. " : "") + (tm ? tm + " " : "") + "다른 사람들의 출생지는 묻지 않고 서울로 두었어요. 태어난 곳 시각 맞춤(" + (SOLAR_KO[set.solarTimeMode] || "기본") + ")과 밤 11시대 처리(" + (set.lateZi === "birth" ? "태어난 날로 두기" : "다음 날로 보기") + ")는 내가 입력한 설정과 같게 맞췄어요. 점수와 순위는 매기지 않았고, 둘씩 늘어놓은 순서는 입력 순서일 뿐이에요. 부드럽고 힘찬 성질과 글자 자리에 뜻을 붙이는 풀이 틀은 이 사이트가 정한 읽기예요. 같은 입력이면 같은 문장이 나와요.";
    var rows = people.map(function(pp, i) {
      return '<tr><th scope="row">' + esc(labelOf(i)) + "</th><td>" + esc(pname(pp.pillars.day)) + "</td><td>" + esc(EL_KO[pp.dayEl]) + (C.GAN_YANG[pp.dayGan] ? ", 양" : ", 음") + "</td></tr>";
    }).join("");
    var detail = '<h3 class="kb-ph">' + res.n + '명의 관계도<em>점수·순위 없음 · 입력한 순서대로</em></h3><p class="dr-t kb-p kb-note">' + esc(NOTE_TOP) + "</p>" + svgHtml(res, people) + '<p class="dr-t kb-p kb-legend">실선은 아래 글자끼리 짝, 점선은 맞섬이에요. 선이 없는 쌍은 짝·맞섬이 둘 다 아니에요. 동그라미 아래 글자는 중심 글자의 기운이에요.</p><div class="kb-tw"><table class="kb-t"><thead><tr><th></th><th scope="col">태어난 날 글자</th><th scope="col">중심 글자 기운</th></tr></thead><tbody>' + rows + '</tbody></table></div><h4 class="kb-bh">묶음 전체</h4>' + res.group.map(para).join("") + '<h4 class="kb-bh">두 사람씩 읽기</h4><div class="kb-tw"><table class="kb-t kb-t3"><thead><tr><th scope="col">두 사람</th><th scope="col">중심 글자</th><th scope="col">아래 글자</th></tr></thead><tbody>' + pairRows(res) + '</tbody></table></div><h4 class="kb-bh">읽는 법</h4>' + guideLines(res).map(para).join("") + '<h4 class="kb-bh">이야기 나눠 볼 거리</h4>' + res.talk.map(para).join("") + '<details class="dr-why kb-basis"><summary>이렇게 읽은 근거</summary><p class="dr-t">' + esc(why) + "</p></details>";
    return '<div class="kb-res" id="kb-res" tabindex="-1">' + cardHtml(res) + '<p class="dr-t kb-p kb-note kb-nodecide">' + esc((teen ? NO_DECIDE_YOUNG : res.n === 2 ? NO_DECIDE_ADULT : NO_DECIDE_MANY) + " " + CAPTURE) + '</p><p class="dr-t kb-p kb-note kb-counsel">' + esc(COUNSEL) + '</p><details class="kb-fold" id="kb-detail"><summary class="kb-fold-sum"><span>자세히 보기</span><span class="kb-fold-sub">그림 · 표 · 두 사람씩 읽기 · 풀이 근거</span></summary><div class="kb-fold-body">' + detail + "</div></details>" + safeHtml(res.n) + "</div>";
  }
  var css = document.createElement("style");
  css.textContent = [
    ".saju-calc-widget .kb{margin:28px 0 8px;padding-top:20px;border-top:1px solid var(--scw-gold,#c9a96a)}",
    ".saju-calc-widget .kb-h{margin:0 0 8px;font-size:var(--t-h3,18px);font-weight:700;color:var(--scw-fg,#1e1e1e)}",
    ".saju-calc-widget .kb-lead{margin:0 0 14px;font-size:var(--t-help,15px)}",
    ".saju-calc-widget .kb-open{width:100%;min-height:72px;padding:10px 14px;text-align:left;background:#fbf7ef;border:1px solid var(--scw-border,#dccfb6);border-radius:2px;color:var(--scw-fg,#1e1e1e);font:inherit;cursor:pointer;box-sizing:border-box}",
    ".saju-calc-widget .kb-open b{display:block;font-size:var(--t-body,16px)}.saju-calc-widget .kb-open span{display:block;font-size:15px;color:var(--scw-muted,#5e574d)}",
    '.saju-calc-widget .kb-open[aria-expanded="true"]{border-color:var(--scw-gold,#c9a96a);background:#fbf7ef}',
    ".saju-calc-widget .kb-form{display:flow-root;margin-top:12px;padding:14px;border:1px solid #dccfb6;background:#fbf7ef;border-radius:2px}",
    ".saju-calc-widget .kb-form[hidden]{display:none}",
    ".saju-calc-widget .kb-row{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}",
    ".saju-calc-widget .kb-form select{min-height:44px;font:inherit;font-size:16px;color:var(--scw-fg,#1e1e1e);background:#fbf7ef;border:1px solid var(--scw-ui-border,#dccfb6);border-radius:2px;padding:0 8px;box-sizing:border-box;max-width:100%}",
    ".saju-calc-widget .kb-person{border:1px solid var(--scw-border,#dccfb6);margin:0 0 12px;padding:10px;min-width:0}",
    ".saju-calc-widget .kb-person legend{font-size:15px;color:var(--scw-gold-text,#8a5a1e);padding:0 6px}",
    ".saju-calc-widget .kb-chk{display:flex;align-items:center;gap:10px;min-height:44px;margin:0 0 10px;font-size:var(--t-help,15px);line-height:1.5;color:var(--scw-fg,#1e1e1e);cursor:pointer}",
    ".saju-calc-widget .kb-chk input{width:24px;height:24px;flex:none;accent-color:#1e1e1e}",
    ".saju-calc-widget .kb-btn{min-height:44px;padding:0 14px;background:transparent;border:1px solid var(--scw-gold,#c9a96a);color:var(--scw-gold-text,#8a5a1e);font:inherit;font-size:var(--t-help,15px);border-radius:2px;cursor:pointer}",
    ".saju-calc-widget .kb-go{width:100%;min-height:56px;font-size:var(--t-body,16px)}",
    ".saju-calc-widget .kb-err{margin:10px 0 0;color:var(--scw-error,#b23a28);font-size:var(--t-help,15px)}.saju-calc-widget .kb-err:empty{display:none}",
    ".saju-calc-widget .kb-note{color:var(--scw-muted,#5e574d)}",
    ".saju-calc-widget .kb-res{display:flow-root;margin-top:14px}",
    /* 카드: v7.3 ks7-card와 같은 모양 */
    ".saju-calc-widget .kb-card{margin:0 0 16px;padding:22px 18px 18px;border:1px solid var(--scw-gold,#c9a96a);border-radius:2px;background:#fbf7ef;box-sizing:border-box}",
    '.saju-calc-widget .kb-card-h{margin:0 0 16px;padding:0;border:0;background:none;box-shadow:none;font-family:"Noto Serif KR","Spectral",Georgia,serif;font-size:20px;line-height:1.4;font-weight:700;color:var(--scw-gold-text,#8a5a1e);letter-spacing:.02em}',
    ".saju-calc-widget .kb-helplink{display:inline-flex;align-items:center;min-height:44px;margin:-8px 0 8px;padding:0;background:none;border:0;font:inherit;font-size:15px;color:var(--scw-gold-text,#8a5a1e);text-decoration:underline;cursor:pointer}",
    ".saju-calc-widget .kb-sec{margin:0 0 18px}",
    ".saju-calc-widget .kb-lab{margin:0 0 6px;padding:0;border:0;background:none;box-shadow:none;font-size:15px;line-height:1.4;font-weight:700;color:var(--scw-gold-text,#8a5a1e);letter-spacing:.02em}",
    ".saju-calc-widget .kb-cp{margin:0;font-size:17px;line-height:1.75;color:var(--scw-fg,#1e1e1e);word-break:keep-all;overflow-wrap:anywhere}",
    ".saju-calc-widget .kb-flow .kb-cp{font-size:18px}.saju-calc-widget .kb-cp2{margin-top:10px}",
    ".saju-calc-widget .kb-hope{margin:4px 0 14px;padding:14px 0 0;border-top:1px solid var(--scw-border,#dccfb6);font-size:18px;line-height:1.7;font-weight:700;color:var(--scw-focus,#8a5a1e);word-break:keep-all;overflow-wrap:anywhere}",
    ".saju-calc-widget .kb-why{margin:0;padding-top:8px;border-top:1px dashed var(--scw-border,#dccfb6)}",
    ".saju-calc-widget .kb-why>summary{display:flex;align-items:center;justify-content:space-between;min-height:48px;padding:0;cursor:pointer;list-style:none;font-size:15px;line-height:1.4;color:var(--scw-muted,#5e574d)}",
    ".saju-calc-widget .kb-why>summary::-webkit-details-marker,.saju-calc-widget .kb-fold-sum::-webkit-details-marker{display:none}",
    '.saju-calc-widget .kb-why>summary::after{content:"▾";margin-left:8px;font-size:16px}.saju-calc-widget .kb-why[open]>summary::after{content:"▴"}',
    ".saju-calc-widget .kb-why-list{margin:2px 0 8px;padding:0 0 0 20px;font-size:15px;line-height:1.7;color:var(--scw-muted,#5e574d)}",
    ".saju-calc-widget .kb-why-note{margin:0 0 6px;font-size:15px;line-height:1.7;color:var(--scw-muted,#5e574d)}",
    ".saju-calc-widget .kb-cardfoot{margin:6px 0 0;padding:0;font-size:15px;line-height:1.6;font-weight:400;color:var(--scw-muted,#5e574d)}",
    /* 안전 상자 */
    ".saju-calc-widget .kb-safe-ul{display:block !important;grid-template-columns:none !important;margin:8px 0 0 !important;padding:0 !important;list-style:none !important}",
    ".saju-calc-widget .kb-safe-ul li{display:block !important;margin:0 0 6px !important;padding:0 !important;list-style:none !important}",
    ".saju-calc-widget .kb-safe-ul li a{display:flex !important;flex-direction:row !important;align-items:center;gap:10px;width:100% !important;box-sizing:border-box;min-height:48px !important;height:auto !important;padding:8px 12px !important;white-space:normal !important}",
    ".saju-calc-widget .kb-safe-ul li a b,.saju-calc-widget .kb-safe-ul li a span{display:inline !important;writing-mode:horizontal-tb !important}",
    ".saju-calc-widget .kb-help2>summary{padding:12px 0 !important;min-height:44px !important}",
    ".saju-calc-widget .kb-foot{margin:18px 0 0;padding-top:10px;border-top:1px solid var(--scw-border,#dccfb6)}",
    ".saju-calc-widget .kb-foot-t{margin:0;font-size:15px;color:var(--scw-muted,#5e574d)}",
    ".saju-calc-widget .kb-help2>summary{display:inline-flex;align-items:center;min-height:44px;font-size:15px;color:var(--scw-gold-text,#8a5a1e);text-decoration:underline;cursor:pointer;list-style:none}",
    ".saju-calc-widget .kb-help2>summary::-webkit-details-marker{display:none}",
    ".saju-calc-widget .kb-safe{margin:8px 0 0;padding:12px 14px;border-left:4px solid var(--scw-gold,#c9a96a);background:#fbf7ef}",
    ".saju-calc-widget .kb-safe-ul{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:8px 0 0;padding:0;list-style:none}.saju-calc-widget .kb-safe-ul li{margin:0;display:block}",
    ".saju-calc-widget .kb-safe a{display:flex;flex-direction:column;justify-content:center;min-height:56px;height:100%;box-sizing:border-box;padding:6px 8px;border:1px solid var(--scw-gold,#c9a96a);text-decoration:none;color:var(--scw-gold-text,#8a5a1e)}.saju-calc-widget .kb-safe a b{font-size:17px;line-height:1.3}.saju-calc-widget .kb-safe a span{font-size:15px;line-height:1.35;font-weight:400;color:var(--scw-fg,#1e1e1e)}",
    ".saju-calc-widget .kb-src{font-size:15px;color:var(--scw-muted,#5e574d)}",
    /* 자세히 보기 접기 */
    ".saju-calc-widget .kb-fold{margin:16px 0 8px;border:1px solid var(--scw-gold,#c9a96a);border-radius:2px}",
    ".saju-calc-widget .kb-fold-sum{position:relative;display:flex;flex-direction:column;justify-content:center;gap:2px;min-height:56px;padding:10px 44px 10px 14px;cursor:pointer;list-style:none;font-size:17px;font-weight:700;color:var(--scw-gold-text,#8a5a1e)}",
    '.saju-calc-widget .kb-fold-sum::after{content:"▾";position:absolute;right:16px;top:50%;transform:translateY(-50%);font-size:18px}',
    '.saju-calc-widget .kb-fold[open]>.kb-fold-sum::after{content:"▴"}',
    ".saju-calc-widget .kb-fold-sub{font-size:15px;font-weight:400;line-height:1.4;color:var(--scw-muted,#5e574d)}",
    ".saju-calc-widget .kb-fold-body{padding:8px 12px 12px;border-top:1px solid var(--scw-border,#dccfb6)}",
    ".saju-calc-widget .kb-ph{margin:6px 0 10px;padding:0 0 4px;font-size:var(--t-h3,18px);font-weight:700;color:var(--scw-fg,#1e1e1e)}",
    ".saju-calc-widget .kb-ph em{display:block;margin-top:2px;font-style:normal;font-weight:400;font-size:var(--t-help,15px);color:var(--scw-muted,#5e574d)}",
    ".saju-calc-widget .kb-bh{margin:14px 0 6px;font-size:15px;letter-spacing:.04em;color:var(--scw-gold-text,#8a5a1e)}",
    ".saju-calc-widget .kb-p{margin:0 0 8px}",
    ".saju-calc-widget .kb-svg{display:block;width:100%;max-width:360px;height:auto;margin:6px auto 4px}",
    ".saju-calc-widget .kb-legend{color:var(--scw-muted,#5e574d)}",
    ".saju-calc-widget .kb-tw{margin:6px 0 10px}",
    ".saju-calc-widget .kb-t{width:100%;border-collapse:collapse;font-size:var(--t-help,15px)}",
    ".saju-calc-widget .kb-t th,.saju-calc-widget .kb-t td{border:1px solid var(--scw-border,#dccfb6);padding:6px 8px;text-align:left;vertical-align:top;color:var(--scw-fg,#1e1e1e);font-weight:400;word-break:keep-all;overflow-wrap:anywhere}",
    ".saju-calc-widget .kb-t thead th,.saju-calc-widget .kb-t tbody th{color:var(--scw-muted,#5e574d)}",
    ".saju-calc-widget .kb-sub{display:block;color:var(--scw-muted,#5e574d)}",
    ".saju-calc-widget .kb-name{display:block;margin-top:6px;font-weight:400;font-size:15px;line-height:1.4}",
    ".saju-calc-widget .kb-name b{color:#8a5a1e;font-size:20px;font-weight:700;letter-spacing:.02em}",
    ".saju-calc-widget .kb-name-m{display:block;font-weight:600;font-size:14px;line-height:1.4;color:#8a5a1e;opacity:.85}",
    ".saju-calc-widget .kb-name-t{display:block;margin-top:2px;font-weight:400;font-size:14px;line-height:1.5;color:var(--scw-muted,#5e574d)}",
    ".saju-calc-widget .kb-cardbtn{display:inline-block;margin-top:8px;min-height:44px;padding:0 14px;border:1px solid #c9a96a;border-radius:22px;background:transparent;color:#8a5a1e;font-size:15px;font-weight:600;cursor:pointer}",
    ".saju-calc-widget .kb-cardbtn:focus-visible{outline:2px solid #c9a96a;outline-offset:2px}",
    ".kb-cardbox{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.88);padding:16px}",
    ".kb-cardbox[hidden]{display:none}",
    ".kb-cardin{max-width:420px;width:100%;text-align:center;background:#fbf7ef;border:1px solid #dccfb6;border-radius:16px;padding:14px 14px 8px}",
    ".kb-cardimg{display:block;width:100%;height:auto;border-radius:12px}",
    ".kb-cardrow{display:flex;gap:10px;justify-content:center;margin-top:12px;flex-wrap:wrap}",
    ".kb-cardsend,.kb-cardsave{min-height:44px;padding:0 18px;border-radius:22px;font-size:15px;font-weight:700;display:inline-flex;align-items:center;cursor:pointer;text-decoration:none}",
    ".kb-cardsend{background:#b23a28;color:#ffffff;border:0}",
    ".kb-cardsend[hidden]{display:none}",
    ".kb-cardsave{border:1px solid #c9a96a;color:#8a5a1e;background:transparent}",
    ".kb-cardx{margin-top:10px;min-height:44px;padding:0 16px;background:transparent;border:0;color:#1e1e1e;font-size:15px;cursor:pointer}",
    '@media (max-width:560px){.saju-calc-widget .kb-t3 thead{display:none}.saju-calc-widget .kb-t3,.saju-calc-widget .kb-t3 tbody,.saju-calc-widget .kb-t3 tr,.saju-calc-widget .kb-t3 th,.saju-calc-widget .kb-t3 td{display:block;width:auto}.saju-calc-widget .kb-t3 tr{margin:0 0 8px;border:1px solid var(--scw-border,#dccfb6)}.saju-calc-widget .kb-t3 th,.saju-calc-widget .kb-t3 td{border:0;padding:4px 8px}.saju-calc-widget .kb-t3 td::before{content:attr(data-l) ": ";color:var(--scw-muted,#5e574d)}}',
    ".saju-calc-widget .kb-basis{margin:12px 0 0}",
    ".saju-calc-widget .kb-basis>summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-size:15px;color:var(--scw-muted,#5e574d)}",
    ".saju-calc-widget .kb :focus-visible{outline:2px solid var(--scw-focus,#c9a96a);outline-offset:2px}"
  ].join("\n");
  document.head.appendChild(css);
  var LAB = { "kb-cal": "달력", "kb-y": "태어난 해", "kb-m": "태어난 달", "kb-d": "태어난 날", "kb-hr": "태어난 시", "kb-mn": "태어난 분" };
  function setLabels(fs, k) {
    fs.setAttribute("data-k", k);
    fs.querySelector("legend").textContent = labelOf(k);
    Object.keys(LAB).forEach(function(c) {
      var s = fs.querySelector("." + c);
      if (s) s.setAttribute("aria-label", labelOf(k) + "의 " + LAB[c]);
    });
    var b = fs.querySelector(".kb-del");
    if (b) b.textContent = labelOf(k) + " 빼기";
  }
  function personHtml(k) {
    return '<fieldset class="kb-person" data-k="' + k + '"><legend>' + esc(labelOf(k)) + '</legend><div class="kb-row"><select class="kb-cal"><option value="solar">양력</option><option value="lunar">음력</option></select><select class="kb-y"></select><select class="kb-m"></select><select class="kb-d"></select></div><label class="kb-chk kb-leapw" hidden><input type="checkbox" class="kb-leap"> 윤달</label><div class="kb-row"><select class="kb-hr"></select><select class="kb-mn"></select></div><label class="kb-chk"><input type="checkbox" class="kb-tu" checked> 태어난 시간을 몰라요</label>' + (k > 1 ? '<button type="button" class="kb-btn kb-del"></button>' : "") + "</fieldset>";
  }
  function fillPerson(fs, cy, k) {
    var $ = function(c) {
      return fs.querySelector("." + c);
    };
    for (var y = cy - 14; y >= 1930; y--) opt($("kb-y"), y, y + "년");
    for (var m = 1; m <= 12; m++) opt($("kb-m"), m, m + "월");
    for (var d = 1; d <= 31; d++) opt($("kb-d"), d, d + "일");
    for (var h = 0; h < 24; h++) opt($("kb-hr"), h, (h < 12 ? "오전 " : "오후 ") + (h % 12 === 0 ? 12 : h % 12) + "시");
    for (var mi = 0; mi < 60; mi += 10) opt($("kb-mn"), mi, mi + "분");
    $("kb-y").value = Math.min(cy - 14, 1995);
    $("kb-hr").value = 12;
    $("kb-cal").addEventListener("change", function() {
      fs.querySelector(".kb-leapw").hidden = this.value !== "lunar";
      if (this.value !== "lunar") $("kb-leap").checked = false;
    });
    function sync() {
      $("kb-hr").disabled = $("kb-mn").disabled = $("kb-tu").checked;
    }
    $("kb-tu").addEventListener("change", sync);
    sync();
    setLabels(fs, k);
  }
  var lastInput = null;
  function build(R) {
    var box = document.getElementById("dr-deep");
    if (!box) return;
    var old = document.getElementById("ks-bond");
    if (old) old.remove();
    var chA = R.chart;
    if (chA.minor) return;
    var set = {
      solarTimeMode: lastInput && lastInput.solarTimeMode ? lastInput.solarTimeMode : "mean",
      lateZi: lastInput && lastInput.lateZi === "birth" ? "birth" : "next",
      luckDirection: lastInput && lastInput.luckDirection ? lastInput.luckDirection : "both"
    };
    var sec = document.createElement("section");
    sec.id = "ks-bond";
    sec.className = "kb";
    sec.setAttribute("aria-labelledby", "kb-title");
    var now = /* @__PURE__ */ new Date(), cy = now.getFullYear(), count = 0;
    sec.innerHTML = '<h3 id="kb-title" class="kb-h">여러 사람과 함께 보기</h3><p class="dr-t kb-lead">나와 다른 사람 최대 ' + MAX + '명의 사주를 한 장의 그림으로 놓고 풀어 볼 수 있어요.</p><button type="button" class="kb-open" aria-expanded="false" aria-controls="kb-form"><b>사람을 추가해 관계도 그리기</b><span>' + esc(OPEN_SUB) + '</span></button><form class="kb-form" id="kb-form" hidden autocomplete="off" onsubmit="return false" novalidate><p class="dr-t kb-p kb-note"><b>' + esc(CONSENT_NOTE) + "</b> 만 14세 이상만 볼 수 있어요. " + esc(PRIVACY_NOTE) + ' 이름 대신 ‘사람 1·2·3·4’로만 불러요.</p><div id="kb-people"></div><button type="button" class="kb-btn" id="kb-add">사람 추가하기</button><label class="kb-chk" style="margin-top:12px"><input type="checkbox" id="kb-agree"> ' + esc(CONSENT_LABEL) + '</label><button type="button" class="kb-btn kb-go" id="kb-go">관계도 그리기</button><p class="kb-err" id="kb-err" role="alert"></p><div id="kb-out" aria-live="polite"></div></form>';
    var host = document.getElementById("ks-compat") || box;
    host.appendChild(sec);
    var $ = function(id) {
      return sec.querySelector("#" + id);
    };
    function addPerson() {
      if (count >= MAX) return;
      count++;
      var wrap = document.createElement("div");
      wrap.innerHTML = personHtml(count);
      var fs = wrap.firstChild;
      $("kb-people").appendChild(fs);
      fillPerson(fs, cy, count);
      var del = fs.querySelector(".kb-del");
      if (del) del.addEventListener("click", function() {
        fs.remove();
        renumber();
        var a = $("kb-add");
        if (a && !a.hidden) a.focus();
      });
      $("kb-add").hidden = count >= MAX;
    }
    function renumber() {
      var list = sec.querySelectorAll(".kb-person");
      count = list.length;
      Array.prototype.forEach.call(list, function(fs, i) {
        setLabels(fs, i + 1);
      });
      $("kb-add").hidden = count >= MAX;
    }
    addPerson();
    $("kb-add").addEventListener("click", function() {
      addPerson();
    });
    var open = sec.querySelector(".kb-open"), form = $("kb-form");
    open.addEventListener("click", function() {
      var on = open.getAttribute("aria-expanded") === "true";
      open.setAttribute("aria-expanded", on ? "false" : "true");
      form.hidden = on;
    });
    $("kb-go").addEventListener("click", function() {
      var err = $("kb-err"), out = $("kb-out");
      err.textContent = "";
      out.innerHTML = "";
      if (!$("kb-agree").checked) {
        err.textContent = AGREE_MSG;
        return;
      }
      var asOf = R.input && R.input.asOf ? R.input.asOf : cy + "-" + ("0" + (now.getMonth() + 1)).slice(-2) + "-" + ("0" + now.getDate()).slice(-2);
      var people = [chA], notes = [], fsList = sec.querySelectorAll(".kb-person"), keyParts = [E.inputKey(R.input || {})], i;
      for (i = 0; i < fsList.length; i++) {
        var fs = fsList[i], g = function(c) {
          return fs.querySelector("." + c);
        }, tu = g("kb-tu").checked, y = +g("kb-y").value, m = +g("kb-m").value, d = +g("kb-d").value, chB, X;
        if (g("kb-cal").value === "solar" && d > daysIn(y, m)) {
          err.textContent = labelOf(i + 1) + "의 날짜를 다시 확인해 주세요(없는 날짜예요).";
          return;
        }
        try {
          X = Core.calculate({
            year: y,
            month: m,
            day: d,
            hour: tu ? 12 : +g("kb-hr").value,
            minute: tu ? 0 : +g("kb-mn").value,
            timeUnknown: tu,
            calendar: g("kb-cal").value,
            isLeapMonth: g("kb-leap").checked,
            city: "seoul",
            timeZone: "Asia/Seoul",
            solarTimeMode: set.solarTimeMode,
            luckDirection: set.luckDirection,
            lateZi: set.lateZi
          });
          var sd = X.input.solarDate.split("-").map(Number);
          chB = C.computeChart({ y: sd[0], m: sd[1], d: sd[2], h: tu ? 12 : +g("kb-hr").value, mi: tu ? 0 : +g("kb-mn").value, timeUnknown: tu, dir: set.luckDirection === "both" ? "notsure" : set.luckDirection, asOf }, X);
        } catch (e) {
          err.textContent = labelOf(i + 1) + "의 날짜를 다시 확인해 주세요(없는 날짜이거나 윤달이 아닌 달일 수 있어요).";
          return;
        }
        if (chB.age < 14) {
          err.textContent = AGE_MSG;
          return;
        }
        chB.__unk = tu;
        if (!tu) notes.push(labelOf(i + 1) + "이 적은 시계 시각 " + X.input.clockTime + "은 태어난 곳 시각 맞춤(" + (SOLAR_KO[set.solarTimeMode] || "기본") + ", " + (X.time.solarCorrection ? X.time.solarCorrection.appliedMinutes : 0) + "분)을 거친 " + X.time.effectiveLocal.slice(-5) + "로 봤어요.");
        people.push(chB);
        keyParts.push(sd.join("-") + (tu ? "U" : g("kb-hr").value + ":" + g("kb-mn").value));
      }
      var teen = people.some(function(p) {
        return p.age < 19;
      });
      var res = analyze(people, keyParts.join("#"));
      out.innerHTML = resultHtml(res, people, teen, notes, set);
      var hl = out.querySelector("#kb-helplink"), sf = out.querySelector("#kb-safe");
      if (hl && sf) hl.addEventListener("click", function() {
        sf.setAttribute("tabindex", "-1");
        if (sf.scrollIntoView) sf.scrollIntoView({ block: "start" });
        sf.focus({ preventScroll: true });
      });
      var r = out.querySelector("#kb-res");
      if (r && r.focus) r.focus({ preventScroll: true });
      var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (r && r.scrollIntoView) r.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
    });
  }
  var orig = KD.render;
  KD.render = function(input) {
    lastInput = input || null;
    var r = orig.apply(this, arguments);
    try {
      var R = window.__lastDeepReading;
      if (R && R.chart) build(R);
    } catch (e) {
      if (window.console) console.error(e);
    }
    return r;
  };
  var oh = KD.hide;
  KD.hide = function() {
    var o = document.getElementById("ks-bond");
    if (o) o.remove();
    return oh.apply(this, arguments);
  };
  KD.__bond = true;
  var STATIC = [NOTE_TOP, NO_DECIDE_MANY, ACT_TAIL, NO_DECIDE_ADULT, NO_DECIDE_YOUNG, CAPTURE, COUNSEL, SAFE_HEAD, SAFE_BODY_TWO, SAFE_BODY_MANY, SAFE_SRC, CONSENT_LABEL, CONSENT_NOTE, PRIVACY_NOTE, OPEN_SUB, AGE_MSG, AGREE_MSG, CARD_TITLE, CARD_FOOT];
  window.KSajuBond = { analyze, pairInfo, cardFor, cardSlots, guideLines, kindKey, branchKey, staticTexts: STATIC, talk: TALK, labels: CARD_LABEL, version: "3단계 v1.3" };
})();
