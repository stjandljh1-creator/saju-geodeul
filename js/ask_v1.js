// (12/14 사주팀) 지시_1235 A — '궁금한 것부터 묻는 사주' 답 고르기 시안 v1(16:09 평가단 불통과 78·78 반영판). 공개 0.
// 새 점수 지어내기 0: reading.js가 이미 계산하는 값(raw)만 씀 — 그해 하늘·땅 글자가 나에게 어떤 기운인지(gS·gB),
// 태어난 달·날·해 글자와 그해 글자의 맞음/부딪침, 좋은 달·조심 달(각 최대 2, 그 달 기운), 달마다의 기운(allM), 힘 판정(신강·중화·신약).
// 기운 번호(reading.js rel): 0 나와 같은 기운(사람·동료) 1 내가 내보내는 기운(말·재주) 2 내가 다루는 기운(돈·일 결과) 3 나를 다잡는 기운(자리·평가·책임) 4 나를 돕는 기운(서류·배움·도움)
// 평가단 12/14 16:09 반영: ①신약이면 돈·자리 기운 해를 한 칸 낮춤 ②'다음 해 좋아짐'은 다음 해 점수가 더 클 때만 ③연애 이유 '인연이 움직이는 쪽 기운'으로 통일
// ④장담 말 바꿈 ⑤건강 말 순화·쏠림 맞춤 ⑥부딪침 = '바뀔 일이 생기는 해'·돈은 일지 충 대신 '나와 같은 기운(나눠 쓰는 사람)' 해 ⑦질문과 무관한 좋은 달엔 '작은 기회' 안 붙임·조심 달이 공통이면 표시 ⑧짝 자리 → 가까운 사람과의 자리
(function (root) {
  // 단추 순서 = 손님이 많이 찾는 순(12/14 홍보 네이버 월 검색: 연애운 1만·시험운·재물운·이직운…), 전체 단추 화면 이름은 'YYYY년 전체 운세'
  var Q = {
    love:  { ko: "연애·결혼", gods: [2, 3], he: true, aMin: 3, shake: "yClashDay", whyGods: { 2: "인연이 움직이는 쪽 기운", 3: "인연이 움직이는 쪽 기운" } },
    exam:  { ko: "시험·합격", gods: [3, 4] },
    money: { ko: "돈·사업",   gods: [2],    rob: true },
    work:  { ko: "이직·일",   gods: [2, 3], move: "yClashMonth" },
    home:  { ko: "집·이사",   gods: [4, 2], move: "yClashMonth", fam: "yClashYear" },
    body:  { ko: "건강",      gods: [] },
    people:{ ko: "사람 관계", gods: [0],    shake: "yClashDay" },
    all:   { ko: "전체 운세", gods: [] }
  };
  // 결론 한 줄 — 질문 × 판정(A 움직여도 좋음 · B 바뀔 일이 생기니 확인하며 · C 때를 골라 · D 지키는 해 · E 준비하는 해)
  // D·E는 두 꼴: Dn/En = 다음 해 점수가 더 클 때만(그때만 {n}), D/E = 다음 해 말 없음
  var HEAD = {
    work:  { A: "움직여도 좋은 해예요. {g}에 이야기를 꺼내 보세요.", B: "옮길 일이 생기는 해예요. 정할 땐 조건을 한 번 더 확인하세요. {g}에 하는 게 좋아요.", C: "때를 골라 움직이면 좋아요. {g}에 하는 게 가장 좋아요.",
             D: "자리에 바뀔 일이 생기기 쉬우니, 미리 준비해 두는 해예요.", Dn: "자리에 바뀔 일이 생기기 쉬우니, 미리 준비해 두는 해예요. 옮기는 건 {n}에 다시 보세요.",
             E: "올해는 옮기기보다 실력을 다지는 해예요.", En: "올해는 옮기기보다 실력을 다지는 해예요. 다져 둔 것이 {n}에 쓰이기 쉬워요." },
    home:  { A: "집 일을 진행해도 좋은 해예요. 계약·서류는 {g}에 하세요.", B: "집을 옮길 일이 생기는 해예요. 정할 땐 한 번 더 확인하세요. {g}에 하는 게 좋아요.", C: "때를 골라 진행하면 좋아요. 계약은 {g}에 하는 게 가장 좋아요.",
             D: "집 쪽에 바뀔 일이 생기기 쉬우니, 미리 알아 두는 해예요.", Dn: "집 쪽에 바뀔 일이 생기기 쉬우니, 미리 알아 두는 해예요. 큰 결정은 {n}에 다시 보세요.",
             E: "올해는 알아보고 모으는 해예요.", En: "올해는 알아보고 모으는 해예요. 실제 결정은 {n}에 하는 쪽이 좋아요." },
    love:  { A: "마음 가는 사람이 생기기 쉬운 해예요. {g}에 먼저 다가가 보세요.", B: "인연은 와요. 다만 가까운 사이에 바뀔 일이 생기기 쉬워, {g}엔 천천히 알아가면 더 좋아요.", C: "때를 골라 마음을 전하면 좋아요. {g}에 하는 게 가장 좋아요.", C2: "인연 기운이 들어오는 해예요. {g}에 새 자리에 한 번 나가 보세요.",
             D: "가까운 사이에 바뀔 일이 생기기 쉬우니, 지금 있는 관계를 살피는 해예요.", Dn: "가까운 사이에 바뀔 일이 생기기 쉬우니, 지금 있는 관계를 살피는 해예요. 새 인연은 {n}에 다시 보세요.",
             E: "인연을 서두르기보다 마음을 가다듬기 좋은 해예요.", En: "인연을 서두르기보다 마음을 가다듬기 좋은 해예요. 만날 자리를 넓혀 두면 {n}에 이어지기 쉬워요." },
    money: { A: "돈 쪽 기운이 들어오는 해예요. 큰 결정은 {g}에 하세요.", B: "들어올 돈은 있어요. 다만 나눠 쓸 사람도 생기는 해라, 빌려주기·동업은 한 번 더 확인하세요. {g}에 하는 게 좋아요.", C: "때를 골라 움직이면 좋아요. {g}에 하는 게 가장 좋아요.",
             D: "돈을 나눠 쓸 일이 생기기 쉬우니, 지킬 몫을 먼저 정해 두는 해예요.", Dn: "돈을 나눠 쓸 일이 생기기 쉬우니, 지킬 몫을 먼저 정해 두는 해예요. 투자는 {n}에 다시 보세요.",
             E: "올해는 씨앗을 모으는 해예요.", En: "올해는 씨앗을 모으는 해예요. 모은 돈은 {n}에 쓰는 쪽이 좋아요." },
    exam:  { A: "시험 쪽 기운이 받쳐 주는 해예요. 원서·면접은 {g}에 넣으세요.", B: "기회는 와요. 다만 마음이 흔들리기 쉬운 해라, {g}까지 준비를 한 번 더 다지세요.", C: "때를 골라 도전하면 좋아요. {g}에 하는 게 가장 좋아요.",
             D: "올해 시험은 실력을 쌓으며 보는 해예요.", Dn: "올해 시험은 실력을 쌓으며 보고, {n}에는 더 힘이 실리기 쉬워요.",
             E: "올해는 기초를 다지는 해예요.", En: "올해는 기초를 다지는 해예요. 그 힘이 {n}에 결과로 나오기 쉬워요." },
    people:{ A: "곁에 좋은 사람이 늘어나는 해예요. {g}에 먼저 연락해 보세요.", B: "사람은 늘어요. 다만 가까운 사이에 바뀔 일이 생기기 쉬워, {g}엔 약속을 글로 남기세요.", C: "때를 골라 사람을 만나면 좋아요. {g}에 하는 게 가장 좋아요.",
             D: "가까운 사이에 바뀔 일이 생기기 쉬우니, 가까운 몇 명을 먼저 챙기는 해예요.", Dn: "가까운 사이에 바뀔 일이 생기기 쉬우니, 가까운 몇 명을 먼저 챙기는 해예요. 넓히는 건 {n}에 해 보세요.",
             E: "올해는 새 사람보다 지금 곁의 사람을 챙기기 좋은 해예요.", En: "올해는 새 사람보다 지금 곁의 사람을 챙기기 좋은 해예요. 넓히는 건 {n}이 더 나아요." },
    body:  { ok: "무리만 안 하면 비교적 편안하게 지나가기 쉬운 해예요. {c}엔 쉬어 가세요.", care: "쉬엄쉬엄 가면 좋은 해예요. {c}엔 일정을 하나 줄여 보세요." },
    all:   {}
  };
  var WHY = {
    gods: ["나와 닮은 사람·동료 쪽 기운", "말·재주를 내보이는 쪽 기운", "돈과 일의 결과 쪽 기운", "자리·평가·책임 쪽 기운", "서류·배움·도움 쪽 기운"],
    move: "태어난 달과 그해가 부딪쳐 생활 자리에 바뀔 일이 생기기 쉬워요.",
    fam: "태어난 해와 그해가 부딪쳐 집안 일이 다시 나오기 쉬워요.",
    heDay: "그해 기운이 당신의 가까운 사람 자리와 손을 잡아 인연이 다가오기 쉬워요.",
    shake: "그해 기운이 당신의 가까운 사람 자리와 부딪쳐 가까운 사이에 바뀔 일이 생기기 쉬워요.",
    rob: "그해에 나와 같은 기운이 들어와 돈을 함께 나눠 쓸 사람이 생기기 쉬워요.",
    weak: { work: "다만 당신은 기운을 아껴 쓰는 게 좋은 편이라, 버틸 만큼만 맡는 게 좋아요.", home: "다만 당신은 기운을 아껴 쓰는 게 좋은 편이라, 집 일도 무리하지 않는 게 좋아요.", love: "다만 당신은 기운을 아껴 쓰는 게 좋은 편이라, 마음도 버틸 만큼만 쓰는 게 좋아요.", money: "다만 당신은 기운을 아껴 쓰는 게 좋은 편이라, 버틸 만큼만 벌이는 게 좋아요.", exam: "다만 당신은 기운을 아껴 쓰는 게 좋은 편이라, 버틸 만큼만 욕심내는 게 좋아요." },
    str: { "신강": "버티는 힘이 넉넉한 해라, 바빠도 리듬만 지키면 돼요.", "중화": "리듬만 지키면 잘 흘러가는 해예요.", "신약": "기운을 아껴 쓰는 게 좋은 편이라, 쉬는 날을 먼저 정해 두면 좋아요." },
    none: { work: "그해엔 일과 바로 닿는 기운이 약하게 들어와요. 그래서 크게 벌이기보다 다지는 쪽이 맞아요.", home: "그해엔 집 일과 바로 닿는 기운이 약하게 들어와요. 그래서 알아보는 쪽이 맞아요.",
            love: "그해엔 인연 쪽 기운이 약하게 들어와요. 그래서 서두르기보다 가다듬는 쪽이 맞아요.", money: "그해엔 돈과 바로 닿는 기운이 약하게 들어와요. 그래서 크게 벌이기보다 모으는 쪽이 맞아요.",
            exam: "그해엔 시험과 바로 닿는 기운이 약하게 들어와요. 그래서 기초를 다지는 쪽이 맞아요.", people: "그해엔 새 사람 쪽 기운이 약하게 들어와요. 그래서 지금 곁의 사람을 챙기는 쪽이 맞아요." }
  };
  var TRY = {
    work: ["지금 하는 일에서 내가 해낸 것을 세 줄로 적어 두세요.", "옮길 곳을 정하기 전에 한 사람에게 직접 물어보세요."],
    home: ["원하는 동네 시세를 한 달에 한 번 적어 두세요.", "계약서는 한 번 더 읽고, 날짜·금액은 글로 남기세요."],
    love: ["한 달에 한 번은 새 모임이나 자리에 나가 보세요.", "마음은 짧게라도 말로 전해 보세요."],
    money: ["생활비와 모을 돈 통장을 나눠 두세요.", "빌려주기·보증은 한 번 더 생각하고 정하세요."],
    exam: ["하루 공부량을 작게 정해 매일 지켜 보세요.", "시험 한 달 전엔 약속을 줄이세요."],
    people: ["오래 연락 못 한 사람 한 명에게 안부를 보내 보세요.", "중요한 약속은 문자로 한 번 더 남기세요."],
    body: ["자는 시간 하나만 지켜 보세요.", "바쁜 달엔 약속을 하나 줄이세요."]
  };
  function has(gods, g) { return gods.indexOf(g) >= 0; }
  function score(raw, q) {
    var d = Q[q], s = 0, why = [];
    [["gS", "하늘"], ["gB", "땅"]].forEach(function (p) { if (has(d.gods, raw[p[0]])) { s++; why.push(p[0]); } });
    var gm = raw.goodM.filter(function (x) { return has(d.gods, x.god); });
    if (d.he) { if (raw.yHeDay) { s++; why.push("heDay"); } gm = raw.goodM.filter(function (x) { return x.kind === "he" || has(d.gods, x.god); }); }
    if (gm.length) s++;
    // ① 신약이면 돈·자리 기운(2·3)이 든 해를 한 칸 낮춤 — 전통에서 힘이 약하면 재성·관성이 짐이 됨(평가단 16:09 인문 1)
    if (raw.strength === "신약" && ((has([2, 3], raw.gS) && has(d.gods, raw.gS)) || (has([2, 3], raw.gB) && has(d.gods, raw.gB)))) { s = Math.max(0, s - 1); why.push("weak"); }
    var c = false;
    ["move", "fam", "shake"].forEach(function (k) { if (d[k] && raw[d[k]]) { c = true; why.push(k); } });
    if (d.rob && raw.strength !== "신약" && (raw.gS === 0 || raw.gB === 0)) { c = true; why.push("rob"); }   // 신약엔 같은 기운이 오히려 힘이 됨(평가단 2차 인문 1)
    var bm = raw.badM.filter(function (x) { return has(d.gods, x.god); });   // 조심 달은 '언제'에만, 판정엔 안 넣음
    return { s: s, c: c, gm: gm, bm: bm, why: why };
  }
  function verdict(x, q) { var aMin = (q && Q[q].aMin) || 2; return x.s >= aMin && !x.c ? "A" : x.s >= 1 && x.c ? "B" : x.s >= 1 ? "C" : x.c ? "D" : "E"; }
  function answer(raw, q, Y, rawNext) {
    if (q === "all") return null;
    var x = score(raw, q), out = { q: q, ko: Q[q].ko, year: Y };
    // 질문마다 '언제' — ① 그 일 쪽 좋은 달 ② 그 일 쪽 기운이 드는데 부딪침 없는 달 ③ 없으면 전체 좋은 달(이땐 '작은 기회' 말 안 붙임). 최대 2, 힘 순.
    var pick = x.gm.slice(), related = true;
    if (pick.length < 2 && raw.allM && Q[q].gods.length) raw.allM.forEach(function (m) {
      if (pick.length >= 2 || m.clash || !has(Q[q].gods, m.god)) return;
      if (pick.some(function (p) { return p.m === m.m; }) || raw.badM.some(function (b) { return b.m === m.m; })) return;
      pick.push(m);
    });
    if (!pick.length) { pick = raw.goodM.slice(); related = false; }
    var good = pick.map(function (m) { return m.when + " 사이"; });
    var careOwn = x.bm.length > 0;
    var careM = (careOwn ? x.bm : raw.badM).map(function (m) { return m.when + " 사이"; });
    var nx = rawNext ? score(rawNext, q) : null, nextBetter = !!(nx && nx.s > x.s && !nx.c);   // 다음 해에 부딪침이 있으면 '나아짐' 말 안 함
    var nText = (Y + 1) + "년";
    if (q === "body") {
      // 조심 쪽은 신약에 '자리·책임 달' 또는 생활 자리 부딪침이 겹칠 때 등(12/14 62% 쏠림 → 19% 너무 적어 다시 맞춤)
      var care = (raw.strength === "신약" && (raw.badM.some(function (m) { return m.god === 3; }) || raw.yClashMonth || raw.yClashDay)) || (raw.strength !== "신강" && raw.yClashMonth && raw.yClashDay) || (raw.strength === "신약" && raw.gS === 3);
      out.v = care ? "care" : "ok";
      out.head = HEAD.body[out.v].replace("{c}", careM[0] || "바쁜 달");
      out.why = [WHY.str[raw.strength] || WHY.str["중화"]];
      out.note = "몸이 아프면 병원 진료가 먼저예요. 여기 풀이는 생활 리듬 참고예요.";   // 화면: 답 바로 밑, 같은 글자 크기
    } else {
      out.v = verdict(x, q);
      if (q === "love" && out.v === "C" && (x.why.indexOf("gS") >= 0 || x.why.indexOf("gB") >= 0)) out.v = "C2";
      var key = (out.v === "D" || out.v === "E") && nextBetter ? out.v + "n" : out.v;
      // 질문과 무관한 좋은 달(③)은 결론 한 줄에 달 이름을 넣지 않음(평가단 2차 인문 4)
      // (21:36 검증 덧) 좋은 달이 둘이면 힘 센 달이 앞 — 결론에 그 달만 쓰면 '더 이른 달은?' 물음이 생겨 '특히'를 붙임(문장에 '가장'이 이미 있거나 '{g}까지' 꼴이면 안 붙임 — 12/15 검증 덧)
      var gTxt = (related && good[0]) ? ((good.length > 1 && HEAD[q][key].indexOf("가장") < 0 && HEAD[q][key].indexOf("{g}까지") < 0 ? "특히 " : "") + good[0]) : "마음이 차분해진 때";
      out.head = HEAD[q][key].replace("{g}", gTxt).replace("{n}", nText);
      if ((out.v === "D" || out.v === "E") && good[0] && related) out.head += " 그래도 " + good[0] + "엔 작은 기회가 와요.";
      out.why = [];
      x.why.forEach(function (k) {
        if (k === "gS" || k === "gB") out.why.push(Y + "년엔 " + ((Q[q].whyGods || {})[raw[k]] || WHY.gods[raw[k]]) + "이 당신에게 들어와요.");
        else if (k === "weak") out.why.push(WHY.weak[q] || WHY.weak.work);
        else out.why.push(WHY[k]);
      });
      if (nextBetter && (out.v === "D" || out.v === "E")) out.why.push((Y + 1) + "년은 이 일에 " + Y + "년보다 나은 흐름이에요.");
      if (!out.why.length) out.why.push(WHY.none[q]);
      out.why = out.why.filter(function (v, i, a) { return a.indexOf(v) === i; }).slice(0, 4);   // 연애는 이유가 4개까지(평가단 2차 인문 2)
    }
    out.when = { good: good, care: careM, careCommon: !careOwn };   // careCommon = 모든 질문에 같은 조심 달 → 화면은 한 번만 따로
    out.try = TRY[q];
    return out;
  }
  root.GeodeulAsk = { Q: Q, answer: answer, score: score, verdict: verdict };
})(typeof window !== "undefined" ? window : this);
