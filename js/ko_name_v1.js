/* 사주는 거들 뿐 · 무료 이름 짓기 엔진 v1 (사주팀 2026-12-11)
 * 손님 화면에 나오는 글자엔 전문 낱말 0 — 아래 안쪽 셈 이름은 화면에 안 씀.
 * 거르는 순서(설계 2-6): 0 인명용 한자만 → 1 부족한 기운 채우는 글자 점수 → 2 획 수 네 갈래 흉한 수 빼기 → 3 소리 이어짐 점수 → 4 뜻·느낌 점수
 * 필요한 것: window.GeodeulCore(사주 셈), window.GeodeulNameData(자료 파일 ko_name_data_v1.js)
 */
(function (root) {
  "use strict";
  var STEMS = "甲乙丙丁戊己庚辛壬癸";
  var BRANCHES = "子丑寅卯辰巳午未申酉戌亥";
  var STEM_EL = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4];         // 0 나무 1 불 2 흙 3 쇠 4 물
  var BR_EL = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];
  var GEN = [1, 2, 3, 4, 0];   // a가 GEN[a]를 살림
  var KE = [2, 3, 4, 0, 1];    // a가 KE[a]를 누름

  // ---- 사주에서 기운 세기 ----
  function countEl(p) {
    var c = [0, 0, 0, 0, 0];
    ["year", "month", "day", "time"].forEach(function (k) {
      var gz = p[k]; if (!gz) return;
      var s = STEMS.indexOf(gz.charAt(0)), b = BRANCHES.indexOf(gz.charAt(1));
      if (s >= 0) c[STEM_EL[s]]++;
      if (b >= 0) c[BR_EL[b]]++;
    });
    return c;
  }
  // 채울 기운: 태어난 날 중심 글자(일간)의 세기로 고름 — 세면 누르고 덜어 주는 쪽, 약하면 살리고 보태는 쪽
  function needOf(p, c) {
    var e = STEM_EL[STEMS.indexOf(p.day.charAt(0))];
    var mother = GEN.indexOf(e);                // e를 살리는 기운
    var ruler = KE.indexOf(e);                  // e를 누르는 기운
    var total = c.reduce(function (x, y) { return x + y; }, 0);
    var support = c[e] + c[mother];
    var strong = support * 2 > total;
    var need = strong ? [ruler, KE[e]] : [mother, e];
    var most = 0; for (var i = 1; i < 5; i++) if (c[i] > c[most]) most = i;
    return { dm: e, strong: strong, need: need, most: most };
  }

  // ---- 소리: 첫소리 갈래(업계 관행, 해례본 쪽 · 설계 [미확인] 표시) ----
  var CHO = ["ㄱ","ㄲ","ㄴ","ㄷ","ㄸ","ㄹ","ㅁ","ㅂ","ㅃ","ㅅ","ㅆ","ㅇ","ㅈ","ㅉ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"];
  var CHO_EL = { "ㄱ":0,"ㄲ":0,"ㅋ":0, "ㄴ":1,"ㄷ":1,"ㄸ":1,"ㄹ":1,"ㅌ":1, "ㅇ":2,"ㅎ":2, "ㅅ":3,"ㅆ":3,"ㅈ":3,"ㅉ":3,"ㅊ":3, "ㅁ":4,"ㅂ":4,"ㅃ":4,"ㅍ":4 };
  var JONG_CHO = { 1: "ㄱ", 4: "ㄴ", 7: "ㄷ", 8: "ㄹ", 16: "ㅁ", 17: "ㅂ", 19: "ㅅ", 21: "ㅇ", 22: "ㅈ", 23: "ㅊ", 24: "ㅋ", 25: "ㅌ", 26: "ㅍ", 27: "ㅎ" };
  function syl(ch) { var k = ch.charCodeAt(0) - 0xAC00; if (k < 0 || k > 11171) return null; return { cho: Math.floor(k / 588), jung: Math.floor((k % 588) / 28), jong: k % 28 }; }
  function soundEl(ch) { var s = syl(ch); return s ? CHO_EL[CHO[s.cho]] : -1; }
  function pairScore(a, b) { if (a < 0 || b < 0) return 0; if (a === b) return 1; if (GEN[a] === b || GEN[b] === a) return 2; if (KE[a] === b || KE[b] === a) return -3; return 0; }
  function soundScore(full) {
    var sc = 0, i;
    for (i = 0; i + 1 < full.length; i++) sc += pairScore(soundEl(full[i]), soundEl(full[i + 1]));
    // 받침이 다음 첫소리와 같은 소리로 겹치거나, 같은 글자 되풀이 → 부르기 불편
    for (i = 0; i + 1 < full.length; i++) {
      var x = syl(full[i]), y = syl(full[i + 1]);
      if (!x || !y) continue;
      if (full[i] === full[i + 1]) sc -= 4;
      if (x.jong && JONG_CHO[x.jong] === CHO[y.cho]) sc -= 1;
    }
    return sc;
  }

  // ---- 획 수 네 갈래 ----
  function n81(n) { while (n > 81) n -= 80; return n; }
  function fourSums(surW, a, b) {
    var s = surW.reduce(function (x, y) { return x + y; }, 0);
    return [n81(a + b), n81(s + a), n81(s + b), n81(s + a + b)];
  }
  function strokesOk(D, surW, a, b) {
    var f = fourSums(surW, a, b);
    for (var i = 0; i < 4; i++) if (D.su81[f[i]] !== "g") return false;   // 모르는 수·다른 수는 흉으로(조심 쪽)
    return true;
  }

  // ---- 메인 ----
  function make(Core, input, opt) {
    var D = root.GeodeulNameData; if (!D) throw new Error("자료 없음");
    opt = opt || {};
    var r = Core.calculate(input);
    var cnt = countEl(r.pillars), nd = needOf(r.pillars, cnt), lack = nd.need;
    var sur = D.sur[input.surname]; if (!sur) throw new Error("성 없음");
    var surH = (input.surnameHanja && sur.filter(function (x) { return x.h === input.surnameHanja; })[0]) || sur[0];
    var surW = surH.w;                                   // 성 글자마다 획(두 글자 성은 둘)
    var feel = opt.feel || [];
    var pool = D.chars;                                  // [한자, 음, 원획, 기운, 뜻, 느낌표시, 성별(0공통 1남 2여)]
    var gender = input.gender || 0;
    function usable(c) { return !gender || !c[6] || c[6] === gender; }
    function elScore(c) { return c[3] === lack[0] ? 3 : c[3] === lack[1] ? 2 : (GEN[c[3]] === lack[0] ? 1 : 0); }
    function feelScore(c) { var s = 0; feel.forEach(function (f) { if ((c[5] || "").indexOf(f) >= 0) s += 2; }); return s; }
    var first = pool.filter(usable), out = [];
    for (var i = 0; i < first.length; i++) {
      var A = first[i];
      for (var j = 0; j < first.length; j++) {
        var B = first[j];
        if (A[1] === B[1]) continue;                        // 같은 소리 되풀이 0
        if (B[1] === "가") continue;                         // '가'는 끝 글자로 안 씀(김리가·김민가 꼴, 12/17)
        if (input.surname.indexOf(A[1]) >= 0 || input.surname.indexOf(B[1]) >= 0) continue;   // 성과 같은 소리 0(현담현 꼴)
        if (!strokesOk(D, surW, A[2], B[2])) continue;      // 2 흉한 수 빼기
        var full = input.surname + A[1] + B[1];
        var sc = elScore(A) + elScore(B) + soundScore(full) + feelScore(A) + feelScore(B);
        out.push({ sc: sc, a: A, b: B });
      }
    }
    out.sort(function (x, y) { return y.sc - x.sc || (x.a[1] + x.b[1] < y.a[1] + y.b[1] ? -1 : 1); });
    // 같은 한글 이름은 가장 높은 한자 짝 하나만, 같은 첫 글자는 최대 2번
    var seen = {}, firstCnt = {}, list = [];
    for (var k = 0; k < out.length; k++) {
      var o = out[k], hg = o.a[1] + o.b[1];
      if (seen[hg]) continue;
      if ((firstCnt[o.a[1]] || 0) >= 1) continue;   // 같은 첫 글자 한 번(시기 풀이 겹침 줄이기)
      if (list.length < 10 && (firstCnt["끝" + o.b[0]] || 0) >= 1) continue;   // 앞 두 쪽은 같은 끝 한자도 한 번(도강·동강 꼴)
      seen[hg] = 1; firstCnt[o.a[1]] = (firstCnt[o.a[1]] || 0) + 1; firstCnt["끝" + o.b[0]] = 1;
      var full2 = input.surname + hg;
      list.push({
        hangul: hg, full: full2, hanja: surH.h + o.a[0] + o.b[0],
        chars: [{ h: o.a[0], eum: o.a[1], hun: o.a[4], w: o.a[2], el: o.a[3], q: o.a[7] }, { h: o.b[0], eum: o.b[1], hun: o.b[4], w: o.b[2], el: o.b[3], q: o.b[7] }],
        surW: surW, four: fourSums(surW, o.a[2], o.b[2]),
        fills: elScore(o.a) >= 2 || elScore(o.b) >= 2,
        sound: soundScore(full2) > 0
      });
      if (list.length >= 200) break;
    }
    return { lack: lack, need: nd, count: cnt, pillars: r.pillars, surname: surH, list: list };
  }

  root.GeodeulName = { make: make, _countEl: countEl, _fourSums: fourSums, _soundScore: soundScore };
})(typeof window !== "undefined" ? window : this);
