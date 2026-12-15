(function() {
  "use strict";
  var KD = window.KDeepUI, E = window.KDeepEngine, Core = window.KSajuCore;
  if (!KD || !E || !E.C || !Core || KD.__compat) return;
  var C = E.C;
  var GAN_KO = { "甲": "갑", "乙": "을", "丙": "병", "丁": "정", "戊": "무", "己": "기", "庚": "경", "辛": "신", "壬": "임", "癸": "계" };
  var ZHI_KO = { "子": "자", "丑": "축", "寅": "인", "卯": "묘", "辰": "진", "巳": "사", "午": "오", "未": "미", "申": "신", "酉": "유", "戌": "술", "亥": "해" };
  var EL_KO = { wood: "나무", fire: "불", earth: "흙", metal: "쇠", water: "물" };
  var EL_ORDER = ["wood", "fire", "earth", "metal", "water"];
  var PK = { year: "태어난 해", month: "태어난 달", day: "태어난 날", hour: "태어난 시" };
  var PK_AREA = { year: "바깥 세상을 대하는 모습", month: "일과 사회생활", day: "가장 가까운 사이", hour: "속마음과 앞으로의 바람" };
  var PK_ROW = { year: "태어난 해", month: "태어난 달", day: "태어난 날", hour: "태어난 시" };
  var REL_TYPES = [
    { key: "lover", ko: "연인·배우자", young: "연인" },
    { key: "family", ko: "가족" },
    { key: "friend", ko: "친구" },
    { key: "work", ko: "일 동료" }
  ];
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
  var LEAD = { A: "내가 보기에 상대는, ", B: "상대가 보기에 나는, " };
  var GOD_SENT = {
    lover: {
      bigyeon: "결이 닮아 말이 잘 통하는 사람으로 읽혀요.",
      geopjae: "닮았지만 결이 조금 다른 사람으로 읽혀요.",
      siksin: "편하게 챙기고 즐겁게 해 주고 싶은 마음이 드는 사람으로 읽혀요.",
      sanggwan: "솔직하게 말하게 되고, 말이 직선적으로 나올 수 있는 사람으로 읽혀요.",
      pyeonjae: "마음이 가고 먼저 움직이게 되는 사람으로 읽혀요.",
      jeongjae: "꾸준히 마음을 쏟고 챙기게 되는 사람으로 읽혀요.",
      pyeongwan: "긴장과 자극을 함께 느끼게 되는 사람으로 읽혀요. 좋고 나쁨이 아니라 마음이 움직이는 방향을 말하는 거예요.",
      jeonggwan: "예의와 거리를 먼저 생각하게 되는 사람으로 읽혀요.",
      pyeonin: "색다른 시각으로 이해해 주는 사람으로 읽혀요.",
      jeongin: "곁에서 힘이 되어 주고 배울 점을 보여 주는 사람으로 읽혀요."
    },
    family: {
      bigyeon: "결이 닮아 말이 통하는 사람으로 읽혀요.",
      geopjae: "닮았지만 같은 일을 다르게 하는 모습이 눈에 띄는 사람으로 읽혀요.",
      siksin: "편하게 챙기고 싶고, 함께 있으면 마음이 풀리는 사람으로 읽혀요.",
      sanggwan: "생각을 솔직하게 말하게 되고, 말이 직선적이어서 서운함이 생길 수도 있는 사람으로 읽혀요.",
      pyeonjae: "마음이 가고 먼저 움직이게 되는 사람으로 읽혀요.",
      jeongjae: "꾸준히 마음을 쏟고 챙기게 되는 사람으로 읽혀요.",
      pyeongwan: "긴장과 자극을 함께 느끼게 되는 사람으로 읽혀요. 좋고 나쁨이 아니라 마음이 움직이는 방향을 말하는 거예요.",
      jeonggwan: "예의와 거리를 먼저 생각하게 되는 사람으로 읽혀요. 어느 쪽이 위라는 뜻은 아니에요.",
      pyeonin: "색다른 시각으로 이해해 주는 사람으로 읽혀요.",
      jeongin: "곁에서 힘이 되어 주고 배울 점을 보여 주는 사람으로 읽혀요. 어느 쪽이 위라는 뜻은 아니에요."
    },
    friend: {
      bigyeon: "대등하게 어울리며 말이 통하는 사람으로 읽혀요.",
      geopjae: "닮았지만 비슷한 관심사를 다른 방식으로 즐기는 사람으로 읽혀요.",
      siksin: "함께 있으면 편하고 즐겁게 해 주고 싶은 사람으로 읽혀요.",
      sanggwan: "생각을 솔직하게 말하게 되고, 농담과 직설이 섞여 나올 수 있는 사람으로 읽혀요.",
      pyeonjae: "마음이 가고 먼저 움직이게 되는 사람으로 읽혀요.",
      jeongjae: "꾸준히 마음을 쏟고 챙기게 되는 사람으로 읽혀요.",
      pyeongwan: "긴장과 자극을 함께 느끼게 되는 사람으로 읽혀요. 좋고 나쁨이 아니라 마음이 움직이는 방향을 말하는 거예요.",
      jeonggwan: "예의와 거리를 먼저 생각하게 되는 사람으로 읽혀요.",
      pyeonin: "색다른 시각으로 이해해 주는 사람으로 읽혀요.",
      jeongin: "곁에서 힘이 되어 주고 배울 점을 보여 주는 사람으로 읽혀요."
    },
    work: {
      bigyeon: "비슷한 방식으로 일해서 호흡을 맞추기 쉬운 사람으로 읽혀요.",
      geopjae: "닮았지만 일하는 결이 조금 다른 사람으로 읽혀요.",
      siksin: "편하게 챙기고 도와주고 싶은 마음이 드는 사람으로 읽혀요.",
      sanggwan: "생각을 솔직하게 말하게 되고, 의견이 직선적으로 나올 수 있는 사람으로 읽혀요.",
      pyeonjae: "먼저 움직여 일을 거들게 되는 사람으로 읽혀요.",
      jeongjae: "꾸준히 마음을 쏟고 챙기게 되는 사람으로 읽혀요.",
      pyeongwan: "긴장과 자극을 함께 느끼게 되는 사람으로 읽혀요. 좋고 나쁨이 아니라 마음이 움직이는 방향을 말하는 거예요.",
      jeonggwan: "예의와 거리를 먼저 생각하게 되는 사람으로 읽혀요. 어느 쪽이 위라는 뜻은 아니에요.",
      pyeonin: "색다른 시각으로 이해해 주는 사람으로 읽혀요.",
      jeongin: "곁에서 힘이 되어 주고 배울 점을 보여 주는 사람으로 읽혀요. 어느 쪽이 위라는 뜻은 아니에요."
    }
  };
  var GOD_NAME = { bigyeon: "나와 닮은 힘", geopjae: "곁에서 겨루는 힘", siksin: "풀어내는 힘", sanggwan: "튀어나오는 힘", pyeonjae: "뻗어 나가는 힘", jeongjae: "꾸준히 쌓는 힘", pyeongwan: "몰아붙이는 힘", jeonggwan: "바르게 이끄는 힘", pyeonin: "색다르게 보살피는 힘", jeongin: "든든히 감싸는 힘" };
  var READ_NOTE = "두 사람의 태어난 날 글자를 서로 견주는 읽기는 이 사이트가 정한 방식이에요. 이 사이트에서는 ‘보는 사람에게 상대가 어떤 힘으로 읽히나’로 풀어 써요.";
  var READ_DIFF = "두 방향이 달라 보이는 건 같은 사이를 서로 다른 쪽에서 보기 때문이에요.";
  var READ_SAME = "두 방향이 같은 사이예요.";
  var PROMPTS = {
    lover: ["서로에게 가장 편안한 순간이 언제인지 하나씩 이야기해 보세요.", "다르게 느껴지는 일 하나를, 누가 옳은지 가리지 말고 설명해 보세요.", "함께 하고 싶은 일을 한 가지씩 적어 서로 보여 주세요.", "요즘 고마웠던 일 하나를 말로 전해 보세요."],
    family: ["가족 안에서 각자 편하게 느끼는 자리가 어디인지 이야기해 보세요.", "서로에게 고마웠던 일 한 가지를 말해 보세요.", "각자 편안하게 느끼는 거리감이 어느 정도인지 나눠 보세요.", "요즘 서로에게 바라는 작은 것 하나를 이야기해 보세요."],
    friend: ["함께 있을 때 가장 편했던 순간을 하나씩 떠올려 보세요.", "서로 다르게 보내고 싶은 시간이 있다면 그것도 말해 보세요.", "요즘 서로에게 묻고 싶었던 것 하나를 물어보세요.", "다음에 같이 해 보고 싶은 일을 하나씩 정해 보세요."],
    work: ["일하는 속도와 방식에서 각자 편한 쪽을 이야기해 보세요.", "일을 나눌 때 각자 맡고 싶은 일과 맡기고 싶은 일을 말해 보세요.", "서로의 일하는 방식에서 배울 점 하나를 말해 보세요.", "의견이 다를 때 어떻게 이야기하면 편한지 정해 보세요."]
  };
  var TALK3 = {
    same: "비슷하다고 느끼는 점 한 가지와 의외로 다른 점 한 가지를 서로 찾아보세요.",
    give: "서로 받고 있다고 느끼는 것이 무엇인지 말로 나눠 보세요.",
    ctl: "서로에게 자극이 되는 순간이 언제인지 이야기해 보세요."
  };
  var ELREL = {
    same: "두 사람의 태어난 날 글자가 같은 기운이에요. 비슷한 결이라 말이 통하기 쉽고, 비슷해서 부딪치는 날도 있을 수 있어요.",
    giveAB: "기운으로는 내 기운이 상대 기운을 낳는 방향에 놓여요. 전통에서는 낳는 쪽을 기운을 건네고 쓰는 쪽으로 읽기도 해요. 어느 쪽이 위라는 뜻은 아니에요.",
    giveBA: "기운으로는 상대 기운이 내 기운을 낳는 방향에 놓여요. 전통에서는 낳는 쪽을 기운을 건네고 쓰는 쪽으로 읽기도 해요. 어느 쪽이 위라는 뜻은 아니에요.",
    ctlAB: "기운으로는 내 기운이 상대 기운을 누르는 방향에 놓여요. 전통에서는 한쪽이 다른 쪽을 누르는 관계를 서로 견제하고 자극하는 힘으로 읽어요. 이 사이트에서는 ‘서로에게 자극이 되는 방향’으로만 풀어 읽어요. 누가 누구를 이끈다는 뜻이 아니고, 좋고 나쁨도 아니에요.",
    ctlBA: "기운으로는 상대 기운이 내 기운을 누르는 방향에 놓여요. 전통에서는 한쪽이 다른 쪽을 누르는 관계를 서로 견제하고 자극하는 힘으로 읽어요. 이 사이트에서는 ‘서로에게 자극이 되는 방향’으로만 풀어 읽어요. 누가 누구를 이끈다는 뜻이 아니고, 좋고 나쁨도 아니에요."
  };
  var YY_SAME = "같은 기운 안에서도 결까지 같아서 더 닮은 쪽으로 읽을 수 있어요.";
  var YY_DIFF = "같은 기운이지만 결이 달라서, 닮은 가운데 표현 방식은 다를 수 있어요.";
  var GANHE_LOVER = "두 사람의 태어난 날 글자는 전통에서 서로 이끌려 묶이는 짝으로 읽는 조합이에요. 가까워지는 데 이끌림이 있다고 읽기도 하지만, 관계가 정해졌다는 뜻은 아니에요.";
  var GANHE = "두 사람의 태어난 날 글자는 전통에서 서로 이끌려 묶이는 짝으로 읽는 조합이에요. 마음이 쉽게 닿는 쪽으로 읽기도 하지만, 관계가 정해졌다는 뜻은 아니에요.";
  var NOT_USED = "세 글자 모임·형·위 글자 맞섬·10년 흐름·두 사람 사이의 힘 읽기 같은 것은 보지 않았어요.";
  var HIDE_NOTE = "겉으로 보이는 글자만 센 표예요(숨은 글자 제외).";
  var TRIM_ONE = "한 사람은 태어난 시를 몰라서, 두 사람 모두 태어난 시 글자를 빼고 여섯 글자씩 견줬어요(기운 글자 수만 태어난 시 글자를 뺐고, 아래 짝·맞섬은 아는 자리를 모두 봤어요).";
  var TRIM_BOTH = "두 사람 모두 태어난 시를 몰라서 여섯 글자씩 견줬어요(기운 글자 수만 태어난 시 글자를 뺐고, 아래 짝·맞섬은 아는 자리를 모두 봤어요).";
  var FULL8 = "두 사람 모두 태어난 시 글자까지 있어서 여덟 글자씩 견줬어요.";
  function balOnlyB(e, n) {
    return "겉으로 보이는 글자 기준으로, 나에게는 ‘" + EL_KO[e] + "’ 글자가 보이지 않는데 상대에게는 " + n + "개 있어요. 서로 다른 결이 눈에 띄는 지점일 수 있어요.";
  }
  function balOnlyA(e, n) {
    return "겉으로 보이는 글자 기준으로, 상대에게는 ‘" + EL_KO[e] + "’ 글자가 보이지 않는데 나에게는 " + n + "개 있어요. 서로 다른 결이 눈에 띄는 지점일 수 있어요.";
  }
  function balZero(e) {
    return "겉으로 보이는 글자 기준으로, 두 사람 모두 ‘" + EL_KO[e] + "’ 글자가 보이지 않아요. 의미를 크게 두지 않아도 돼요.";
  }
  function balMany(e, n) {
    return "겉으로 보이는 글자를 합치면 두 사람에게 ‘" + EL_KO[e] + "’ 글자가 " + n + "개로 많이 모여요.";
  }
  var BAL_SIM = "다섯 기운의 분포가 닮은 편이에요.";
  var BAL_DIF = "다섯 기운의 분포가 꽤 달라요. 다른 만큼 서로에게 낯선 점이 있을 수 있어요.";
  var BAL_MIX = "다섯 기운의 분포는 닮은 점과 다른 점이 섞여 있어요.";
  var DD_HE = "두 사람의 태어난 날의 아래 글자가 서로 짝(여섯 쌍 가운데 하나로 짝을 이룸)이에요. 전통에서는 가까운 사이에서 호흡이 맞는 쪽으로 읽기도 해요.";
  var DD_CHONG = "두 사람의 태어난 날의 아래 글자가 서로 맞섬이에요. 맞섬은 글자 두 개가 마주 보는 짝이라는 뜻이에요. 전통에서는 가까운 사이에서 방식 차이가 도드라질 수 있다고 읽기도 해요.";
  var END_HE = "관계가 정해졌다는 뜻은 아니에요.";
  var END_CHONG = "이야기해 볼 계기로만 봐 주세요.";
  function areaOf(pos, young) {
    return pos === "month" && young ? "학교와 또래 생활" : PK_AREA[pos];
  }
  function relOther(who, pos, type, young) {
    var head = who === "A" ? "나의 아래 글자가 상대의 " : "상대의 아래 글자가 나의 ";
    var tail = type === "he" ? "이 자리에서 맞는 지점이 있을 수 있다고 읽어요." : "이 자리에서 방식이 다르게 느껴질 수 있다고 읽어요.";
    return head + PK[pos] + " 아래 글자와 " + (type === "he" ? "짝(여섯 쌍 가운데 하나로 짝을 이룸)" : "맞섬(글자 두 개가 마주 보는 짝)") + "이에요. 이 사이트의 뜻풀이로는 " + PK[pos] + " 자리를 ‘" + areaOf(pos, young) + "’을 보는 자리로 읽어요. " + tail;
  }
  var REL_NONE = "내 아래 글자와 상대의 아는 아래 글자, 상대 아래 글자와 내 아는 아래 글자를 봤는데 걸리는 짝·맞섬이 없어요. 세 글자 모임·형·위 글자 맞섬은 보지 않았어요.";
  function dayBranchRels(ca, cb) {
    var out = [], pa = Object.keys(ca.pillars), pb = Object.keys(cb.pillars);
    pb.forEach(function(k) {
      var a = ca.pillars.day[1], b = cb.pillars[k][1];
      if (C.isHe(a, b)) out.push({ type: "he", who: "A", pos: k });
      if (C.isChong(a, b)) out.push({ type: "chong", who: "A", pos: k });
    });
    pa.forEach(function(k) {
      if (k === "day") return;
      var a = cb.pillars.day[1], b = ca.pillars[k][1];
      if (C.isHe(a, b)) out.push({ type: "he", who: "B", pos: k });
      if (C.isChong(a, b)) out.push({ type: "chong", who: "B", pos: k });
    });
    out.sort(function(x, y) {
      return (y.pos === "day" && y.who === "A" ? 1 : 0) - (x.pos === "day" && x.who === "A" ? 1 : 0);
    });
    return out;
  }
  function visCounts(ch, withHour) {
    var c = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
    ["year", "month", "day"].concat(withHour ? ["hour"] : []).forEach(function(k) {
      var p = ch.pillars[k];
      if (!p) return;
      c[C.GAN_EL[p[0]]]++;
      c[C.ZHI_EL[p[1]]]++;
    });
    return c;
  }
  function compare(ca, cb, relKey, hashKey, young) {
    var dgA = ca.dayGan, dgB = cb.dayGan, ea = ca.dayEl, eb = cb.dayEl, used = [];
    var res = { dayEl: [], read: [], bal: [], rel: [], talk: [], used, notUsed: NOT_USED };
    res.dayEl.push("나는 ‘" + EL_KO[ea] + "’, 상대는 ‘" + EL_KO[eb] + "’ 쪽의 태어난 날 글자예요.");
    var r = C.relationOf(ea, eb), kind;
    if (r === "bigyeop") kind = "same";
    else if (r === "siksang") kind = "giveAB";
    else if (r === "inseong") kind = "giveBA";
    else if (r === "jaeseong") kind = "ctlAB";
    else kind = "ctlBA";
    res.dayEl.push(ELREL[kind]);
    if (kind === "same") res.dayEl.push(C.GAN_YANG[dgA] === C.GAN_YANG[dgB] ? YY_SAME : YY_DIFF);
    var ganhe = C.isGanHe(dgA, dgB);
    if (ganhe) res.dayEl.push(relKey === "lover" ? GANHE_LOVER : GANHE);
    used.push("두 사람의 태어난 날 글자의 기운 관계(" + { same: "같은 기운", giveAB: "내가 상대를 낳음", giveBA: "상대가 나를 낳음", ctlAB: "내가 상대를 누름", ctlBA: "상대가 나를 누름" }[kind] + ")", "위 글자 묶임(" + (ganhe ? "해당" : "해당 없음") + ")");
    var gAB = C.tenGod(dgA, dgB), gBA = C.tenGod(dgB, dgA);
    // (12/15판 사주팀) 읽는 법 설명(READ_NOTE)은 답 앞에서 빼고 근거(why)에만 — 지시_1236 답 먼저
    res.gAB = gAB; res.gBA = gBA;
    res.read.push(LEAD.A + GOD_SENT[relKey][gAB]);
    res.read.push(LEAD.B + GOD_SENT[relKey][gBA]);
    res.read.push(gAB !== gBA ? READ_DIFF : READ_SAME);
    used.push("서로가 상대의 태어난 날 글자를 어떤 힘으로 읽는지(내 태어난 날 글자 기준 상대는 " + GOD_NAME[gAB] + " / 상대 태어난 날 글자 기준 나는 " + GOD_NAME[gBA] + ")");
    var hourA = !!ca.pillars.hour, hourB = !!cb.pillars.hour, withHour = hourA && hourB;
    var n = withHour ? 8 : 6, a = visCounts(ca, withHour), b = visCounts(cb, withHour), diff = 0, cand = [];
    EL_ORDER.forEach(function(e) {
      diff += Math.abs(a[e] - b[e]);
      if (a[e] === 0 && b[e] >= 2) cand.push({ p: 3, t: balOnlyB(e, b[e]) });
      if (b[e] === 0 && a[e] >= 2) cand.push({ p: 3, t: balOnlyA(e, a[e]) });
      if (a[e] === 0 && b[e] === 0) cand.push({ p: 2, t: balZero(e) });
      if ((a[e] + b[e]) / (2 * n) >= 0.375) cand.push({ p: 2, t: balMany(e, a[e] + b[e]) });
    });
    cand.sort(function(x, y) {
      return y.p - x.p;
    });
    var ratio = diff / (2 * n);
    res.bal.push(withHour ? FULL8 : hourA || hourB ? TRIM_ONE : TRIM_BOTH);
    cand.slice(0, 3).forEach(function(c) {
      res.bal.push(c.t);
    });
    res.bal.push(ratio <= 0.19 ? BAL_SIM : ratio >= 0.5 ? BAL_DIF : BAL_MIX);
    res.counts = { a, b, n, withHour, hourA, hourB };
    used.push("기운 글자 수(겉으로 보이는 글자만, 숨은 글자 제외, " + (withHour ? "여덟 글자씩" : "태어난 시 글자를 뺀 여섯 글자씩") + ")");
    var rels = dayBranchRels(ca, cb);
    rels.forEach(function(x) {
      if (x.who === "A" && x.pos === "day") res.rel.push(x.type === "he" ? DD_HE : DD_CHONG);
      else res.rel.push(relOther(x.who, x.pos, x.type, !!young));
    });
    ["he", "chong"].forEach(function(tp) {
      var last = -1;
      rels.forEach(function(x, i) {
        if (x.type === tp) last = i;
      });
      if (last >= 0) res.rel[last] += " " + (tp === "he" ? END_HE : END_CHONG);
    });
    if (!rels.length) res.rel.push(REL_NONE);
    used.push("아래 글자와 상대 아래 글자 사이의 짝·맞섬(" + (rels.length ? rels.length + "건, 전부 위에 보여 드렸어요" : "걸리는 짝 없음") + ")");
    var pr = PROMPTS[relKey].slice(), i0 = E.sha32(hashKey + "|CP|talk") % pr.length;
    res.talk.push(pr[i0]);
    res.talk.push(pr[(i0 + 1 + E.sha32(hashKey + "|CP|talk2") % (pr.length - 1)) % pr.length]);
    res.talk.push(kind === "same" ? TALK3.same : kind.indexOf("give") === 0 ? TALK3.give : TALK3.ctl);
    res.kind = kind;
    res.rels = rels.length;
    res.gods = { AB: gAB, BA: gBA };
    return res;
  }
  function allSentences() {
    var out = [], push = function(t) {
      out.push(t);
    };
    EL_ORDER.forEach(function(x) {
      EL_ORDER.forEach(function(y) {
        push("나는 ‘" + EL_KO[x] + "’, 상대는 ‘" + EL_KO[y] + "’ 쪽의 태어난 날 글자예요.");
      });
    });
    Object.keys(ELREL).forEach(function(k) {
      push(ELREL[k]);
    });
    push(YY_SAME);
    push(YY_DIFF);
    push(GANHE);
    push(GANHE_LOVER);
    push(READ_NOTE);
    push(READ_DIFF);
    push(READ_SAME);
    REL_TYPES.forEach(function(rt) {
      Object.keys(GOD_NAME).forEach(function(g) {
        push(LEAD.A + GOD_SENT[rt.key][g]);
        push(LEAD.B + GOD_SENT[rt.key][g]);
      });
    });
    push(FULL8);
    push(TRIM_ONE);
    push(TRIM_BOTH);
    EL_ORDER.forEach(function(e) {
      for (var n = 2; n <= 8; n++) {
        push(balOnlyA(e, n));
        push(balOnlyB(e, n));
      }
      push(balZero(e));
      for (var m = 5; m <= 16; m++) push(balMany(e, m));
    });
    push(BAL_SIM);
    push(BAL_DIF);
    push(BAL_MIX);
    push(DD_HE);
    push(DD_CHONG);
    push(DD_HE + " " + END_HE);
    push(DD_CHONG + " " + END_CHONG);
    ["A", "B"].forEach(function(w) {
      ["year", "month", "day", "hour"].forEach(function(p) {
        if (w === "B" && p === "day") return;
        if (w === "A" && p === "day") return;
        ["he", "chong"].forEach(function(t) {
          var e = t === "he" ? END_HE : END_CHONG;
          push(relOther(w, p, t, false));
          push(relOther(w, p, t, true));
          push(relOther(w, p, t, false) + " " + e);
          push(relOther(w, p, t, true) + " " + e);
        });
      });
    });
    push(REL_NONE);
    Object.keys(PROMPTS).forEach(function(k) {
      PROMPTS[k].forEach(push);
    });
    push(TALK3.same);
    push(TALK3.give);
    push(TALK3.ctl);
    return out;
  }
  function para(t) {
    return '<p class="dr-t kc-p">' + esc(t) + "</p>";
  }
  function block(h, arr) {
    return arr && arr.length ? '<div class="kc-blk"><h4 class="kc-bh">' + h + "</h4>" + arr.map(para).join("") + "</div>" : "";
  }
  function pillarTable(ca, cb) {
    var rows = ["year", "month", "day", "hour"].map(function(k) {
      var a = ca.pillars[k], b = cb.pillars[k];
      return '<tr><th scope="row">' + PK_ROW[k] + "</th><td>" + (a ? esc(pname(a)) : "모름") + "</td><td>" + (b ? esc(pname(b)) : "모름") + "</td></tr>";
    }).join("");
    return '<div class="kc-tw"><table class="kc-t"><thead><tr><th></th><th scope="col">나</th><th scope="col">상대</th></tr></thead><tbody>' + rows + "</tbody></table></div>";
  }
  function countTable(c) {
    var rows = EL_ORDER.map(function(e) {
      return '<tr><th scope="row">' + EL_KO[e] + "</th><td>" + c.a[e] + "</td><td>" + c.b[e] + "</td><td>" + (c.a[e] + c.b[e]) + "</td></tr>";
    }).join("");
    return '<p class="dr-t kc-p kc-note">' + esc(HIDE_NOTE + (c.withHour ? "" : " 태어난 시 글자는 뺐어요.")) + '</p><div class="kc-tw"><table class="kc-t"><thead><tr><th></th><th scope="col">나</th><th scope="col">상대</th><th scope="col">합</th></tr></thead><tbody>' + rows + "</tbody></table></div>";
  }
  var NOTE_TOP = "두 사람의 사주를 나란히 놓고 읽어 보는 칸이에요. 숫자로 매기거나 어울리는지 가리는 결과가 아니에요. 대화를 여는 참고로 봐 주세요.";
  var NO_DECIDE_ADULT = "결혼·이별·동업·투자·진로 같은 결정의 근거로 쓰지 마세요.";
  var NO_DECIDE_YOUNG = "이별·진로 같은 중요한 결정의 근거로 쓰지 마세요.";
  var CAPTURE = "이 결과를 캡처해 올릴 때는 상대의 이름·사진을 함께 올리지 마세요.";
  var COUNSEL = "관계 고민이 오래가면 믿을 만한 사람이나 상담 전문가와 이야기해 보세요.";
  var SAFE_HEAD = "사주는 참고로 보는 읽을거리예요.";
  var SAFE_BODY = "두 사람 사이의 일을 정하는 근거가 될 수 없어요. 상대가 때리거나 위협하거나 행동을 통제해서 두렵다면, 이 결과와 상관없이 도움을 청하세요.";
  var SAFE_LIST = [
    '지금 폭력을 당하거나 위험하다면 경찰 <a href="tel:112"><b>112</b></a>',
    '다쳤거나 몸이 위급하면 <a href="tel:119"><b>119</b></a>',
    '마음이 너무 힘들 때는 자살예방상담전화 <a href="tel:109"><b>109</b></a>(24시간)',
    '정신건강 상담은 정신건강 상담전화 <a href="tel:15770199"><b>1577-0199</b></a>(24시간)',
    '여성폭력(가정폭력·성폭력 등) 상담은 여성긴급전화 <a href="tel:1366">1366</a>',
    '청소년이라면 청소년전화 <a href="tel:1388">1388</a>'
  ];
  var SAFE_SRC = "번호 출처: 112는 국가법령정보센터 「112신고의 운영 및 처리에 관한 법률」, 1366은 여성긴급전화 1366 누리집(women1366.kr)과 성평등가족부 누리집(mogef.go.kr), 1388은 성평등가족부 누리집. 2026-10-20 확인. 109는 보건복지부 보건복지상담센터 129 사이트의 자살예방상담전화 안내(129.go.kr/109), 2026-10-03 확인. 1577-0199는 같은 쪽의 정신건강 상담전화 안내(24시간 정신건강 상담), 2026-12-07 확인.";
  var LOVER_BLOCK_MSG = "연인은 두 사람 모두 만 19세 이상이거나 둘 다 만 19세 미만일 때만 고를 수 있어요. 불편한 만남이라면 믿을 만한 어른이나 청소년상담 전문가와 이야기해 보세요. 청소년전화 1388도 있어요.";
  var WORK_BLOCK_MSG = "만 19세 미만이 있으면 ‘일 동료’ 대신 ‘친구’를 골라 주세요.";
  var CONSENT_LABEL = "상대에게 이 칸에서 생일로 사주를 견주어 본다고 알렸고, 상대가 괜찮다고 했어요";
  var CONSENT_NOTE = "상대가 모르거나 원하지 않는다면 넣지 마세요. 이름·연락처·사진과 함께 올리거나 퍼뜨리지 마세요.";
  var PRIVACY_NOTE = "입력한 생일·태어난 시는 어디에도 보내거나 저장하지 않고, 이 기기 안에서만 써요. 쿠키와 주소창에도 남기지 않아요.";
  var OPEN_SUB = "숫자로 매기지 않아요 · 입력한 생일·태어난 시는 이 기기 안에서만 써요";
  var FOOT_LINE = "사주는 참고로 보는 글이에요.";
  function safeHtml() {
    return '<details class="kc-help"><summary>도움이 필요하면</summary><div class="kc-safe" role="note" id="kc-safe"><p class="dr-t kc-p">' + esc(SAFE_BODY) + '</p><ul class="kc-safe-ul">' + SAFE_LIST.map(function(s) {
      return "<li>" + s + "</li>";
    }).join("") + '</ul><p class="dr-t kc-p kc-src">' + esc(SAFE_SRC) + "</p></div></details>";
  }
  function footHtml(relKey) {
    return '<div class="kc-foot"><p class="dr-t kc-foot-t">' + esc(FOOT_LINE) + "</p>" + (relKey === "lover" || relKey === "family" ? safeHtml() : "") + "</div>";
  }
  function settingNote(set) {
    return "상대의 출생지는 묻지 않고 서울로 두었어요. 태어난 곳 시각 맞춤(" + (SOLAR_KO[set.solarTimeMode] || "기본") + ")과 밤 11시대 처리(" + (set.lateZi === "birth" ? "태어난 날로 두기" : "다음 날로 보기") + ")는 내가 입력한 설정과 같게 맞췄어요.";
  }
  // (12/15판 사주팀) 궁합 맨 위 결론 한 줄 — 실장_보고함\궁합결론_틀_20261214.md v2(.ok 인문 88·심리 88). 날 글자 한 쌍의 거울이라 실제 칸 5개뿐.
  var CG = { bigyeon: "same", geopjae: "same", siksin: "give", sanggwan: "give", pyeonjae: "pull", jeongjae: "pull", pyeongwan: "tense", jeonggwan: "tense", pyeonin: "lean", jeongin: "lean" };
  var CONCL = {
    same:  { t: "말이 잘 통하는 사이예요.", good: "설명 없이도 생각이 통해요.", care: "둘 다 마음이 서면 한 박자 쉬어 가면 좋아요." },
    same_g:{ t: "말이 잘 통하는 사이예요.", good: "설명 없이도 생각이 통해요.", care: "비슷해서 서로 겨루게 될 때가 있어요. 역할을 나눠 맡아 보세요." },
    lean:  { t: "상대가 나에게 힘이 되어 주는, 정이 깊은 사이예요.", good: "곁에 있으면 기대고 배울 점이 있어요.", care: "서로 고르게 기대면 더 편해져요. 서로 고마움을 말로 전해 보세요." },
    lean_p:{ t: "상대가 나에게 힘이 되어 주는, 서로 배울 점이 많은 사이예요.", good: "나를 색다른 눈으로 이해해 줘요.", care: "생각이 달라 오해가 생길 수 있어요. 짐작하기보다 한 번 물어보세요." },
    give:  { t: "내가 상대에게 힘이 되어 주는, 정이 깊은 사이예요.", good: "같이 있으면 말이 많아지고 즐거워요.", care: "말이 빨라지면 마음이 늦게 따라올 수 있어요. 서로 표현하면 정이 더 깊어져요." },
    pull:  { t: "내 마음이 먼저 가고, 상대는 천천히 다가오는 사이예요.", good: "먼저 다가가고 싶어져요.", care: "상대가 속마음을 늦게 꺼낼 수 있어요. 천천히 기다려 주면 편해져요." },
    pull_o:{ t: "내가 먼저 마음을 쓰고, 상대는 예의를 지키며 다가오는 사이예요.", good: "내가 먼저 챙기면 일이 잘 굴러가요.", care: "상대가 거리를 두는 건 어려워서일 수 있어요. 편한 말부터 건네 보세요." },
    tense: { t: "상대 마음이 먼저 오고, 나는 천천히 다가가는 사이예요.", good: "곁에 있으면 나를 다잡게 돼요.", care: "편하게 말하기 어려워 속마음이 늦게 나올 수 있어요. 작은 것부터 말해 보세요." },
    tense_o:{ t: "상대가 먼저 마음을 쓰고, 나는 예의를 지키며 다가가는 사이예요.", good: "함께 있으면 나를 다잡게 돼요.", care: "짧은 인사부터 건네 보세요." }
  };
  function conclKey(gAB, relKey) {
    var g = CG[gAB], other = relKey !== "lover";
    if (g === "same") return gAB === "geopjae" ? "same_g" : "same";
    if (g === "lean") return gAB === "pyeonin" ? "lean_p" : "lean";
    if (g === "pull") return other ? "pull_o" : "pull";
    if (g === "tense") return other ? "tense_o" : "tense";
    return g;
  }
  function conclHtml(res, relKey) {
    var c = CONCL[conclKey(res.gAB, relKey)];
    if (!c) return "";
    return '<div class="kc-concl"><p class="kc-concl-t">두 사람은, ' + esc(c.t) + '</p><p class="kc-concl-r"><b>잘 맞는 점</b> ' + esc(c.good) + '</p><p class="kc-concl-r"><b>살펴 둘 점</b> ' + esc(c.care) + "</p></div>";
  }
  function resultHtml(ca, cb, res, relLabel, relKey, young, set, binfo) {
    var why = "이 칸에서 실제로 본 것: " + res.used.join(" / ") + ". " + res.notUsed + " 두 사람의 태어난 날 글자를 서로 견주는 읽기는 이 사이트가 정한 방식이에요. 글자 자리(태어난 해·달·날·시)에 뜻을 붙이는 것도 이 사이트가 정한 읽기 틀이에요. " + settingNote(set) + (binfo ? " " + binfo : "") + " 기운 글자 수에서는 합쳐서 전체 글자의 3/8(37.5%) 이상이면 ‘많이 모여요’로 읽어요(여섯 글자씩이면 5개부터). 같은 입력이면 같은 문장이 나와요.";
    return '<div class="kc-res" tabindex="-1" id="kc-res"><h3 class="kc-ph">두 사람의 사주<em>관계 유형: ' + esc(relLabel) + '</em></h3>' + conclHtml(res, relKey) + '<h4 class="kc-bh">두 사람의 태어난 해·달·날·시 글자</h4>' + pillarTable(ca, cb) + block("두 사람의 태어난 날 글자", res.dayEl) + block("서로가 서로에게 읽히는 모습", res.read) + block("기운 글자 수", res.bal) + countTable(res.counts) + block("두 사람의 아래 글자와 상대 사주 아래 글자의 짝·맞섬", res.rel) + block("이야기 나눠 볼 거리", res.talk) + '<details class="dr-why kc-why"><summary>이렇게 읽은 근거</summary><p class="dr-t">' + esc(why) + "</p></details>" + (relKey === "work" ? "" : '<p class="dr-t kc-p kc-note kc-last">' + esc(COUNSEL) + "</p>") + '<p class="dr-t kc-p kc-note">' + esc(NOTE_TOP + " " + (young ? NO_DECIDE_YOUNG : NO_DECIDE_ADULT) + " " + CAPTURE) + "</p>" + footHtml(relKey) + "</div>";
  }
  var css = document.createElement("style");
  css.textContent = [
    ".saju-calc-widget .kc{margin:28px 0 8px;padding-top:20px;border-top:1px solid var(--scw-gold,#c9a96a)}",
    ".saju-calc-widget .kc-h{margin:0 0 8px;font-size:var(--t-h3,18px);font-weight:700;color:var(--scw-fg,#1e1e1e)}",
    ".saju-calc-widget .kc-lead{margin:0 0 14px;font-size:var(--t-help,15px)}",
    ".saju-calc-widget .kc-open{width:100%;min-height:72px;padding:10px 14px;text-align:left;background:#fbf7ef;border:1px solid var(--scw-border,#dccfb6);border-radius:2px;color:var(--scw-fg,#1e1e1e);font:inherit;cursor:pointer;box-sizing:border-box}",
    ".saju-calc-widget .kc-open b{display:block;font-size:var(--t-body,16px)}.saju-calc-widget .kc-open span{display:block;font-size:15px;color:var(--scw-muted,#5e574d)}",
    '.saju-calc-widget .kc-open[aria-expanded="true"]{border-color:var(--scw-gold,#c9a96a);background:#fbf7ef}',
    ".saju-calc-widget .kc-form{display:flow-root;margin-top:12px;padding:14px;border:1px solid #dccfb6;background:#fbf7ef;border-radius:2px}",
    ".saju-calc-widget .kc-form[hidden]{display:none}",
    ".saju-calc-widget .kc-row{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}",
    ".saju-calc-widget .kc-form select{min-height:44px;font:inherit;font-size:16px;color:var(--scw-fg,#1e1e1e);background:#fbf7ef;border:1px solid var(--scw-ui-border,#dccfb6);border-radius:2px;padding:0 8px;box-sizing:border-box;max-width:100%}",
    ".saju-calc-widget .kc-form legend,.saju-calc-widget .kc-lab{font-size:15px;color:var(--scw-gold-text,#8a5a1e);margin:0 0 6px;padding:0;display:block}",
    ".saju-calc-widget .kc-form fieldset{border:0;margin:0;padding:0;min-width:0}",
    ".saju-calc-widget .kc-chk{display:flex;align-items:flex-start;gap:10px;min-height:44px;margin:0 0 10px;font-size:var(--t-help,15px);color:var(--scw-fg,#1e1e1e);cursor:pointer;line-height:1.5}",
    ".saju-calc-widget .kc-chk input{width:24px;height:24px;flex:none;accent-color:#1e1e1e;margin-top:2px}",
    ".saju-calc-widget .kc-go{width:100%;min-height:56px;padding:0 14px;background:transparent;border:1px solid var(--scw-gold,#c9a96a);color:var(--scw-gold-text,#8a5a1e);font:inherit;font-size:var(--t-body,16px);border-radius:2px;cursor:pointer}",
    ".saju-calc-widget .kc-err{margin:10px 0 0;color:var(--scw-error,#b23a28);font-size:var(--t-help,15px)}",
    ".saju-calc-widget .kc-err:empty{display:none}",
    ".saju-calc-widget .kc-note{color:var(--scw-muted,#5e574d)}",
    ".saju-calc-widget .kc-res{display:flow-root;margin-top:14px;padding:14px;border:1px solid #dccfb6;background:#fbf7ef;border-radius:2px}",
    ".saju-calc-widget .kc-ph{margin:0 0 10px;padding:0;font-size:var(--t-h3,18px);font-weight:700;color:var(--scw-fg,#1e1e1e)}",
    ".saju-calc-widget .kc-concl{margin:0 0 16px;padding:14px;border:1px solid var(--scw-gold,#c9a96a);border-radius:2px;background:#fbf7ef}.saju-calc-widget .kc-concl-t{margin:0 0 8px;font-size:var(--t-h3,18px);font-weight:700;line-height:1.5}.saju-calc-widget .kc-concl-r{margin:4px 0 0;font-size:var(--t-body,16px);line-height:1.6}.saju-calc-widget .kc-concl-r b{display:inline-block;margin-right:6px;color:var(--scw-gold-text,#8a5a1e);font-size:15px}",
    ".saju-calc-widget .kc-ph em{display:block;margin-top:2px;font-style:normal;font-weight:400;font-size:var(--t-help,15px);color:var(--scw-muted,#5e574d)}",
    ".saju-calc-widget .kc-bh{margin:14px 0 6px;font-size:15px;letter-spacing:.04em;color:var(--scw-gold-text,#8a5a1e)}",
    ".saju-calc-widget .kc-p{margin:0 0 8px}",
    ".saju-calc-widget .kc-safe{margin:8px 0 0;padding:12px 14px;border-left:4px solid var(--scw-gold,#c9a96a);background:#fbf7ef}",
    ".saju-calc-widget .kc-foot{margin:18px 0 0;padding-top:10px;border-top:1px solid var(--scw-border,#dccfb6)}",
    ".saju-calc-widget .kc-foot-t{margin:0;font-size:15px;color:var(--scw-muted,#5e574d)}",
    ".saju-calc-widget .kc-help>summary{display:inline-flex;align-items:center;min-height:44px;padding:12px 0;font-size:15px;color:var(--scw-gold-text,#8a5a1e);text-decoration:underline;cursor:pointer;list-style:none}",
    ".saju-calc-widget .kc-help>summary::-webkit-details-marker{display:none}",
    ".saju-calc-widget .kc-safe-ul{margin:0 0 8px;padding-left:20px}",
    ".saju-calc-widget .kc-safe-ul li{margin:0;display:list-item}",
    ".saju-calc-widget .kc-safe a{display:inline-block;min-height:24px;color:var(--scw-gold-text,#8a5a1e);font-weight:700;padding:10px 6px}",
    ".saju-calc-widget .kc-src{font-size:15px;color:var(--scw-muted,#5e574d)}",
    ".saju-calc-widget .kc-tw{overflow-x:auto;margin:6px 0 10px}",
    ".saju-calc-widget .kc-t{width:100%;border-collapse:collapse;font-size:var(--t-help,15px)}",
    ".saju-calc-widget .kc-t th,.saju-calc-widget .kc-t td{border:1px solid var(--scw-border,#dccfb6);padding:6px 8px;text-align:left;color:var(--scw-fg,#1e1e1e);font-weight:400}",
    ".saju-calc-widget .kc-t thead th,.saju-calc-widget .kc-t tbody th{color:var(--scw-muted,#5e574d)}",
    ".saju-calc-widget .kc :focus-visible{outline:2px solid var(--scw-focus,#c9a96a);outline-offset:2px}"
  ].join("\n");
  document.head.appendChild(css);
  var lastInput = null;
  function build(R) {
    var box = document.getElementById("dr-deep");
    if (!box) return;
    var old = document.getElementById("ks-compat");
    if (old) old.remove();
    var chA = R.chart;
    if (chA.minor) return;
    var set = {
      solarTimeMode: lastInput && lastInput.solarTimeMode ? lastInput.solarTimeMode : "mean",
      lateZi: lastInput && lastInput.lateZi === "birth" ? "birth" : "next",
      luckDirection: lastInput && lastInput.luckDirection ? lastInput.luckDirection : "both"
    };
    var sec = document.createElement("section");
    sec.id = "ks-compat";
    sec.className = "kc";
    sec.setAttribute("aria-labelledby", "kc-title");
    var now = /* @__PURE__ */ new Date(), cy = now.getFullYear();
    sec.innerHTML = '<h3 id="kc-title" class="kc-h">다른 사람과 견주어 보기</h3><p class="dr-t kc-lead">내 사주 옆에 다른 사람의 사주를 나란히 놓고 읽어 볼 수 있어요.</p><button type="button" class="kc-open" aria-expanded="false" aria-controls="kc-form"><b>상대 생일 넣고 견주어 보기</b><span>' + esc(OPEN_SUB) + '</span></button><form class="kc-form" id="kc-form" hidden autocomplete="off" onsubmit="return false" novalidate><p class="dr-t kc-p kc-note"><b>' + esc(CONSENT_NOTE) + "</b> 만 14세 이상만 볼 수 있어요. " + esc(PRIVACY_NOTE) + '</p><fieldset><legend>상대의 생일</legend><div class="kc-row"><select id="kc-cal" aria-label="상대의 달력"><option value="solar">양력</option><option value="lunar">음력</option></select><select id="kc-y" aria-label="상대의 태어난 해"></select><select id="kc-m" aria-label="상대의 태어난 달"></select><select id="kc-d" aria-label="상대의 태어난 날"></select></div><label class="kc-chk" id="kc-leapw" hidden><input type="checkbox" id="kc-leap"> 윤달</label><div class="kc-row"><select id="kc-h" aria-label="상대의 태어난 시"></select><select id="kc-mi" aria-label="상대의 태어난 분"></select></div><label class="kc-chk"><input type="checkbox" id="kc-tu" checked> 상대가 태어난 시간을 몰라요</label></fieldset><fieldset><legend>두 사람의 관계</legend><div class="kc-row"><select id="kc-rel" aria-label="두 사람의 관계"></select></div></fieldset><label class="kc-chk"><input type="checkbox" id="kc-agree"> ' + esc(CONSENT_LABEL) + '</label><button type="button" class="kc-go" id="kc-go">나란히 놓고 보기</button><p class="kc-err" id="kc-err" role="alert"></p><div id="kc-out" aria-live="polite"></div></form>';
    box.appendChild(sec);
    var $ = function(id) {
      return sec.querySelector("#" + id);
    };
    for (var y = cy - 14; y >= 1930; y--) opt($("kc-y"), y, y + "년");
    for (var m = 1; m <= 12; m++) opt($("kc-m"), m, m + "월");
    for (var d = 1; d <= 31; d++) opt($("kc-d"), d, d + "일");
    for (var h = 0; h < 24; h++) opt($("kc-h"), h, (h < 12 ? "오전 " : "오후 ") + (h % 12 === 0 ? 12 : h % 12) + "시");
    for (var mi = 0; mi < 60; mi += 10) opt($("kc-mi"), mi, mi + "분");
    $("kc-y").value = Math.min(cy - 14, 1995);
    $("kc-h").value = 12;
    REL_TYPES.forEach(function(r) {
      opt($("kc-rel"), r.key, r.ko);
    });
    $("kc-cal").addEventListener("change", function() {
      $("kc-leapw").hidden = this.value !== "lunar";
      if (this.value !== "lunar") $("kc-leap").checked = false;
    });
    function syncTime() {
      $("kc-h").disabled = $("kc-mi").disabled = $("kc-tu").checked;
    }
    $("kc-tu").addEventListener("change", syncTime);
    syncTime();
    var open = sec.querySelector(".kc-open"), form = $("kc-form");
    open.addEventListener("click", function() {
      var on = open.getAttribute("aria-expanded") === "true";
      open.setAttribute("aria-expanded", on ? "false" : "true");
      form.hidden = on;
    });
    $("kc-go").addEventListener("click", function() {
      var err = $("kc-err"), out = $("kc-out");
      err.textContent = "";
      out.innerHTML = "";
      if (!$("kc-agree").checked) {
        err.textContent = "상대가 괜찮다고 했는지 확인해 주세요. 상대가 모르거나 원하지 않는다면 넣지 않는 것이 이 칸의 약속이에요.";
        return;
      }
      var tu = $("kc-tu").checked, XB, chB;
      if ($("kc-cal").value === "solar" && +$("kc-d").value > daysIn(+$("kc-y").value, +$("kc-m").value)) {
        err.textContent = "날짜를 다시 확인해 주세요(없는 날짜예요).";
        return;
      }
      var asOf = R.input && R.input.asOf ? R.input.asOf : cy + "-" + ("0" + (now.getMonth() + 1)).slice(-2) + "-" + ("0" + now.getDate()).slice(-2);
      try {
        XB = Core.calculate({
          year: +$("kc-y").value,
          month: +$("kc-m").value,
          day: +$("kc-d").value,
          hour: tu ? 12 : +$("kc-h").value,
          minute: tu ? 0 : +$("kc-mi").value,
          timeUnknown: tu,
          calendar: $("kc-cal").value,
          isLeapMonth: $("kc-leap").checked,
          city: "seoul",
          timeZone: "Asia/Seoul",
          solarTimeMode: set.solarTimeMode,
          luckDirection: set.luckDirection,
          lateZi: set.lateZi
        });
        var sd = XB.input.solarDate.split("-").map(Number);
        chB = C.computeChart({ y: sd[0], m: sd[1], d: sd[2], h: tu ? 12 : +$("kc-h").value, mi: tu ? 0 : +$("kc-mi").value, timeUnknown: tu, dir: set.luckDirection === "both" ? "notsure" : set.luckDirection, asOf }, XB);
      } catch (e) {
        err.textContent = "날짜를 다시 확인해 주세요(없는 날짜이거나 윤달이 아닌 달일 수 있어요).";
        return;
      }
      if (chB.age < 14) {
        err.textContent = "이 칸은 안내 기준에 따라 두 사람 모두 만 14세 이상일 때만 결과를 보여 드려요.";
        return;
      }
      var relKey = $("kc-rel").value, rt = REL_TYPES.filter(function(r2) {
        return r2.key === relKey;
      })[0];
      var youngA = chA.age < 19, youngB = chB.age < 19, young = youngA || youngB;
      if (young && relKey === "work") {
        err.textContent = WORK_BLOCK_MSG;
        return;
      }
      if (relKey === "lover" && youngA !== youngB) {
        err.textContent = LOVER_BLOCK_MSG;
        return;
      }
      var relLabel = young && relKey === "lover" ? rt.young : rt.ko;
      var hk = E.inputKey(R.input || {}) + "#" + sd.join("-") + (tu ? "U" : $("kc-h").value + ":" + $("kc-mi").value);
      var res = compare(chA, chB, relKey, hk, young);
      var binfo = tu ? "" : "상대가 적은 시계 시각 " + XB.input.clockTime + "은 태어난 곳 시각 맞춤(" + (SOLAR_KO[set.solarTimeMode] || "기본") + ", " + (XB.time.solarCorrection ? XB.time.solarCorrection.appliedMinutes : 0) + "분)을 거친 " + XB.time.effectiveLocal.slice(-5) + "로 봤어요.";
      out.innerHTML = resultHtml(chA, chB, res, relLabel, relKey, young, set, binfo);
      var r = out.querySelector("#kc-res");
      if (r && r.focus) r.focus({ preventScroll: true });
      if (r && r.scrollIntoView) r.scrollIntoView({ block: "start", behavior: "smooth" });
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
    var o = document.getElementById("ks-compat");
    if (o) o.remove();
    return oh.apply(this, arguments);
  };
  KD.__compat = true;
  var STATIC = [END_HE, CONCL.same.t, CONCL.same_g.care, CONCL.lean.t, CONCL.lean_p.t, CONCL.give.t, CONCL.pull.t, CONCL.pull_o.t, CONCL.tense.t, CONCL.tense_o.t, END_CHONG, READ_NOTE, NOTE_TOP, NO_DECIDE_ADULT, NO_DECIDE_YOUNG, CAPTURE, COUNSEL, SAFE_HEAD, SAFE_BODY, SAFE_SRC, LOVER_BLOCK_MSG, WORK_BLOCK_MSG, CONSENT_LABEL, CONSENT_NOTE, PRIVACY_NOTE, OPEN_SUB, HIDE_NOTE];
  window.KSajuCompat = { compare, dayBranchRels, allSentences, staticTexts: STATIC, version: "2단계 v3" };
})();
