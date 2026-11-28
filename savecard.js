(function (root) {
  var W = 1080, H = 1350;
  var C = {
    paper: "#efe3c7", ink: "#1E1E1E", gold: "#9A7631", seal: "#B23A28",
    good: "#2F5D50", goodBg: "#E3EEE8", care: "#8A4B2A", careBg: "#F6E7DC",
    cream: "#F7F1E4", top: "#E9DCC0", topSub: "#cfc3a8", label: "#c9a45c"
  };
  var SER = '"Noto Serif KR", serif', SAN = '"Noto Sans KR", sans-serif';

  function font(w, s, fam) { return w + " " + s + "px " + fam; }

  function wrap(g, text, maxW) {
    var words = String(text).split(" "), out = [], cur = "";
    words.forEach(function (w) {
      var n = cur ? cur + " " + w : w;
      if (g.measureText(n).width <= maxW || !cur) cur = n; else { out.push(cur); cur = w; }
    });
    if (cur) out.push(cur);
    return out;
  }

  function rr(g, x, y, w, h, r) {
    g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }

  function pick(out) {
    var head = String(out.head || "").replace(/^한마디로,\s*/, "");
    var rows = [];
    if (out.good && out.good[0]) rows.push({ k: "좋은 때", when: out.good[0].when, txt: out.good[0].txt, col: C.good, bg: C.goodBg });
    else rows.push({ k: "한 해 흐름", when: "", txt: out.yearLine, col: C.good, bg: C.goodBg });
    if (out.bad && out.bad[0]) rows.push({ k: "조심할 때", when: out.bad[0].when, txt: out.bad[0].txt, col: C.care, bg: C.careBg });
    return { head: head, year: out.year, rows: rows };
  }

  function layout(g, p, sc) {
    var hs = Math.round(64 * sc), bs = Math.round(38 * sc), ls = Math.round(34 * sc);
    g.font = font(700, hs, SER);
    var hl = wrap(g, p.head, 860);
    var headH = 104 + hl.length * Math.round(hs * 1.38) + 30;
    var rows = p.rows.map(function (r) {
      g.font = font(400, bs, SAN);
      var tl = wrap(g, r.txt, 880);
      return { r: r, tl: tl, h: 26 + ls + 20 + tl.length * Math.round(bs * 1.45) + 24 };
    });
    var y = 186 + headH + 50 + 64;
    rows.forEach(function (x) { y += x.h + 22; });
    y += 20 + 60;
    return { hs: hs, bs: bs, ls: ls, hl: hl, headH: headH, rows: rows, end: y };
  }

  function draw(canvas, out) {
    canvas.width = W; canvas.height = H;
    var g = canvas.getContext("2d"), p = pick(out), L, sc = 1;
    for (; sc >= 0.7; sc -= 0.05) { L = layout(g, p, sc); if (L.end <= H - 130) break; }
    if (L.end > H - 130) throw new Error("card overflow");
    g.textBaseline = "top";
    g.fillStyle = C.paper; g.fillRect(0, 0, W, H);
    g.fillStyle = C.ink; g.fillRect(0, 0, W, 120); g.fillStyle = C.gold; g.fillRect(0, 120, W, 6);
    g.fillStyle = C.top; g.font = font(700, 48, SER); g.fillText("사주는 거들 뿐", 70, 30);
    g.font = font(700, 30, SAN); g.fillStyle = C.topSub; g.textAlign = "right"; g.fillText("내 사주 한마디", W - 70, 42); g.textAlign = "left";

    var y = 186;
    rr(g, 60, y, W - 120, L.headH, 30); g.fillStyle = C.ink; g.fill(); g.lineWidth = 4; g.strokeStyle = C.gold; g.stroke();
    g.fillStyle = C.seal; g.fillRect(110, y, W - 220, 8);
    g.fillStyle = C.label; g.font = font(700, 32, SAN); g.fillText("한마디로", 110, y + 38);
    g.fillStyle = C.cream; g.font = font(700, L.hs, SER);
    var yy = y + 96;
    L.hl.forEach(function (ln) { g.fillText(ln, 110, yy); yy += Math.round(L.hs * 1.38); });
    y += L.headH + 50;

    g.fillStyle = C.ink; g.font = font(700, 46, SER); g.fillText(p.year + "년엔", 70, y); y += 64;
    L.rows.forEach(function (x) {
      rr(g, 60, y, W - 120, x.h, 22); g.fillStyle = x.r.bg; g.fill();
      g.fillStyle = x.r.col; g.fillRect(60, y + 4, 12, x.h - 8);
      g.font = font(700, L.ls, SAN); g.fillText(x.r.when ? x.r.k + " · " + x.r.when : x.r.k, 100, y + 26);
      g.fillStyle = C.ink; g.font = font(400, L.bs, SAN);
      var ty = y + 26 + L.ls + 20;
      x.tl.forEach(function (ln) { g.fillText(ln, 100, ty); ty += Math.round(L.bs * 1.45); });
      y += x.h + 22;
    });

    var m = "사주는 거들 뿐, 결정은 내가.";
    g.fillStyle = C.ink; g.font = font(700, 50, SER); g.textAlign = "center";
    g.fillText(m, W / 2, Math.min(y + 20, H - 200));
    g.fillStyle = C.ink; g.fillRect(0, H - 110, W, 110);
    g.fillStyle = C.top; g.font = font(700, 32, SAN);
    g.fillText("생일만 넣으면 무료로 봐 드려요 · 네이버 '사주는 거들 뿐'", W / 2, H - 74);
    g.textAlign = "left";
    return { scale: Math.round(sc * 100) / 100, end: L.end };
  }

  function fontsReady(doc, out) {
    if (!doc || !doc.fonts || !doc.fonts.load) return Promise.resolve();
    var p = pick(out), all = p.head + p.rows.map(function (r) { return r.k + r.when + r.txt; }).join("") +
      "사주는 거들 뿐결정은내가.년엔한마디로내 사주 한마디생일만 넣으면 무료로 봐 드려요·네이버'0123456789~";
    return Promise.all([
      doc.fonts.load(font(700, 48, SER), all), doc.fonts.load(font(700, 32, SAN), all), doc.fonts.load(font(400, 38, SAN), all)
    ]).catch(function () {});
  }

  function save(out) {
    var doc = root.document, cv = doc.createElement("canvas");
    return fontsReady(doc, out).then(function () {
      draw(cv, out);
      return new Promise(function (res) { cv.toBlob(res, "image/png"); });
    }).then(function (blob) {
      var name = "내사주_한마디.png";
      var file = root.File ? new root.File([blob], name, { type: "image/png" }) : null;
      var nav = root.navigator;
      if (file && nav && nav.canShare && nav.canShare({ files: [file] }) && /Android|iPhone|iPad/i.test(nav.userAgent)) {
        return nav.share({ files: [file] }).catch(function () {});
      }
      var a = doc.createElement("a"), u = URL.createObjectURL(blob);
      a.href = u; a.download = name; doc.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
    });
  }

  root.GeodeulSaveCard = { draw: draw, save: save, pick: pick, fontsReady: fontsReady };
})(typeof window !== "undefined" ? window : this);
