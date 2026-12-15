(function () {
  var box = document.getElementById("ksaju-ko-calc");
  if (!box) return;
  var tool = box.getAttribute("data-tool");
  if (tool !== "compat" && tool !== "bond") return;
  var tries = 0;
  function run() {
    var form = box.querySelector(".scw-form");
    var city = document.getElementById("scw-city");
    var luck = document.querySelector('input[name="scw-luckdir"]');
    var solar = document.getElementById("scw-solar");
    if (!form || !city || !luck || !solar) {
      if (++tries < 80) setTimeout(run, 100);
      return;
    }
    if (form.querySelector(".ks-fold-more")) return;
    var cityRow = city.closest(".scw-row");
    var luckRow = luck.closest(".scw-row");
    var solarFold = solar.closest("details") || solar.closest(".scw-row");
    var submitRow = document.getElementById("scw-submit").closest(".scw-row");
    var d = document.createElement("details");
    d.className = "scw-fold ks-fold-more";
    var s = document.createElement("summary");
    var t = document.createElement("span");
    t.className = "ks-fold-t";
    t.textContent = "자세히 설정";
    var v = document.createElement("span");
    v.className = "ks-fold-v";
    s.appendChild(t);
    s.appendChild(v);
    d.appendChild(s);
    var inner = document.createElement("div");
    inner.className = "ks-fold-in";
    var note = document.createElement("p");
    note.className = "scw-help";
    note.textContent = "바꾸지 않아도 기본값으로 봐 드려요.";
    inner.appendChild(note);
    [cityRow, solarFold, luckRow].forEach(function (el) { if (el) inner.appendChild(el); });
    d.appendChild(inner);
    form.insertBefore(d, submitRow);
    function label() {
      var c = city.options[city.selectedIndex] ? city.options[city.selectedIndex].text : "";
      var l = document.querySelector('input[name="scw-luckdir"]:checked');
      var lv = l ? (l.value === "both" ? "10년 흐름 둘 다 보기" : l.value === "male" ? "10년 흐름 전통 남성식" : "10년 흐름 전통 여성식") : "";
      v.textContent = c + " · " + lv;
    }
    label();
    form.addEventListener("change", label);
    var st = document.createElement("style");
    st.textContent = "#ksaju-ko-calc .ks-fold-more>summary{display:flex;flex-wrap:nowrap;align-items:center;gap:10px;min-height:48px}" +
      "#ksaju-ko-calc .ks-fold-more .ks-fold-t{font-weight:700}" +
      "#ksaju-ko-calc .ks-fold-more .ks-fold-v{flex:1;min-width:0;font-size:14px;opacity:.8;word-break:keep-all}" +
      "#ksaju-ko-calc .ks-fold-more .ks-fold-in{padding:4px 0 8px}";
    document.head.appendChild(st);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
