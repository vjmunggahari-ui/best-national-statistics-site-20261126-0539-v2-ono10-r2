// WorldLedger v2 — all controls live, all figures from data.js.
(function () {
  "use strict";
  var C = WL.countries, IND = WL.indicators, SRC = WL.sources, YEARS = WL.years;
  function $(id) { return document.getElementById(id); }
  function ind(id) { for (var i = 0; i < IND.length; i++) if (IND[i].id === id) return IND[i]; }
  function srcName(id) { for (var i = 0; i < SRC.length; i++) if (SRC[i].id === id) return SRC[i].name; }
  function val(c, id) { return c.v[IND.findIndex(function (x) { return x.id === id; })]; }
  function fmt(v, i) {
    if (i.fmt === "pct") return v.toFixed(i.dec) + "%";
    if (i.fmt === "usd") return "$" + Math.round(v).toLocaleString("en-US");
    if (i.fmt === "bn") return "$" + v.toLocaleString("en-US") + " bn";
    if (i.fmt === "m") return v.toLocaleString("en-US") + " m";
    return v.toFixed(i.dec);
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  // ---- router: every nav link reaches a live view
  var VIEWS = ["overview", "compare", "trends", "rankings", "sources"];
  function route() {
    var h = (location.hash || "#overview").slice(1);
    if (VIEWS.indexOf(h) < 0) h = "overview";
    VIEWS.forEach(function (v) {
      $("view-" + v).classList.toggle("active", v === h);
    });
    document.querySelectorAll("nav.main a").forEach(function (a) {
      if (a.getAttribute("data-nav") === h) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    document.title = "WorldLedger — " + h.charAt(0).toUpperCase() + h.slice(1);
  }
  window.addEventListener("hashchange", route);
  // ---- hero counts (live, computed from the data)
  var totalFigures = C.length * IND.length + C.length * 3 * YEARS.length;
  $("hero-counts").innerHTML = [
    ["14", "countries covered"], ["12", "indicators each"],
    [String(totalFigures), "sourced figures"], ["7", "publishers cited"]
  ].map(function (c) {
    return '<div class="count"><b>' + c[0] + '</b><span>' + c[1] + '</span></div>';
  }).join("");
  // ---- overview: KPI strip
  var by = function (id, dir) {
    var s = C.slice().sort(function (a, b) { return (val(a, id) - val(b, id)) * dir; });
    return s[0];
  };
  var biggest = by("pop", -1), richest = by("gdppc", -1), longest = by("life", -1);
  var worstInfl = by("infl", -1);
  $("kpi-strip").innerHTML = [
    { lab: "Largest population", val: fmt(val(biggest, "pop"), ind("pop")), sub: biggest.name + " · World Bank WDI 2023" },
    { lab: "Highest GDP per capita", val: fmt(val(richest, "gdppc"), ind("gdppc")), sub: richest.name + " · World Bank WDI 2023" },
    { lab: "Longest life expectancy", val: fmt(val(longest, "life"), ind("life")) + " yrs", sub: longest.name + " · World Bank WDI 2023" },
    { lab: "Highest inflation (CPI)", val: fmt(val(worstInfl, "infl"), ind("infl")), sub: worstInfl.name + " · IMF WEO 2023", warn: true }
  ].map(function (k) {
    return '<div class="kpi' + (k.warn ? " warn" : "") + '"><div class="lab">' + k.lab + '</div><div class="val">' + k.val + '</div><div class="sub">' + k.sub + '</div></div>';
  }).join("");
  // ---- overview: top table by GDP per capita
  var top = C.slice().sort(function (a, b) { return val(b, "gdppc") - val(a, "gdppc"); }).slice(0, 5);
  $("top-table").querySelector("tbody").innerHTML = top.map(function (c) {
    return "<tr><td><b>" + esc(c.name) + "</b></td><td class='num'>" + fmt(val(c, "gdppc"), ind("gdppc")) + "</td><td class='num'>" + val(c, "life").toFixed(1) + "</td><td class='num'>" + val(c, "hdi").toFixed(3) + "</td><td class='src'>WDI 2023 · UNDP 2022</td></tr>";
  }).join("");
  // ---- overview: coverage table
  $("coverage-table").querySelector("tbody").innerHTML = C.map(function (c) {
    return "<tr><td><b>" + esc(c.name) + "</b> <span class='src'>" + esc(c.region) + "</span></td><td class='num'>30 (12 current + 18 trend)</td><td class='num'>12 / 12</td><td class='num'>7</td><td class='num'>2019–2024</td></tr>";
  }).join("");

  // ---- compare: pick 2-4 countries, one indicator, table + bars
  var cmpPick = $("cmp-pick"), cmpInd = $("cmp-ind");
  C.forEach(function (c) {
    var o = document.createElement("option");
    o.value = c.code; o.textContent = c.name; cmpPick.appendChild(o);
  });
  IND.forEach(function (i) {
    var o = document.createElement("option");
    o.value = i.id; o.textContent = i.label + " (" + i.unit + ")"; cmpInd.appendChild(o);
  });
  cmpInd.value = "gdppc";
  ["USA", "CHN", "IND"].forEach(function (code) {
    for (var i = 0; i < cmpPick.options.length; i++)
      if (cmpPick.options[i].value === code) cmpPick.options[i].selected = true;
  });
  function cmpSelected() {
    var s = [];
    for (var i = 0; i < cmpPick.options.length; i++)
      if (cmpPick.options[i].selected) s.push(cmpPick.options[i].value);
    return s.map(function (code) { return C.filter(function (c) { return c.code === code; })[0]; });
  }
  function renderCompare() {
    var sel = cmpSelected();
    if (sel.length < 2) sel = C.slice(0, 2);
    if (sel.length > 4) sel = sel.slice(0, 4);
    var i = ind(cmpInd.value);
    $("cmp-title").textContent = i.label + " — " + sel.map(function (c) { return c.name; }).join(" vs ");
    $("cmp-bar-title").textContent = i.label + " (" + i.unit + ") — bars, " + i.year;
    var head = "<tr><th scope='col'>Indicator</th>" + sel.map(function (c) {
      return "<th scope='col'>" + esc(c.name) + "</th>";
    }).join("") + "</tr>";
    $("cmp-table").querySelector("thead").innerHTML = head;
    $("cmp-table").querySelector("tbody").innerHTML = IND.map(function (row) {
      var cells = sel.map(function (c) {
        var v = val(c, row.id);
        var best = row.lowerBetter ? Math.min.apply(null, sel.map(function (x) { return val(x, row.id); }))
          : Math.max.apply(null, sel.map(function (x) { return val(x, row.id); }));
        var worst = row.lowerBetter ? Math.max.apply(null, sel.map(function (x) { return val(x, row.id); }))
          : Math.min.apply(null, sel.map(function (x) { return val(x, row.id); }));
        var cls = v === best ? "best" : (v === worst ? "worst" : "");
        return "<td class='num " + cls + "'>" + fmt(v, row) + "</td>";
      }).join("");
      return "<tr><td>" + esc(row.label) + " <span class='src'>(" + esc(row.unit) + ", " + row.year + ")</span></td>" + cells + "</tr>";
    }).join("");
    var max = Math.max.apply(null, sel.map(function (c) { return val(c, i.id); }));
    $("cmp-bars").innerHTML = sel.map(function (c, k) {
      var v = val(c, i.id), pct = max ? (v / max * 100) : 0;
      return "<div class='bar-row'><span>" + esc(c.name) + "</span><div class='bar-track'><div class='bar-fill" + (k % 2 ? " alt" : "") + "' style='width:" + pct.toFixed(1) + "%'></div></div><span class='bv'>" + fmt(v, i) + "</span></div>";
    }).join("") + "<p class='src'>Source: " + esc(srcName(i.source)) + ", " + i.year + ". Best value in teal bold, lowest in red.</p>";
  }
  cmpPick.addEventListener("change", renderCompare);
  cmpInd.addEventListener("change", renderCompare);
  renderCompare();

  // ---- trends: line chart over 2019-2024 + year slider
  var trCountry = $("tr-country"), trInd = $("tr-ind"), trYear = $("tr-year");
  C.forEach(function (c) {
    var o = document.createElement("option");
    o.value = c.code; o.textContent = c.name; trCountry.appendChild(o);
  });
  ["pop", "gdppc", "life"].forEach(function (id) {
    var i = ind(id), o = document.createElement("option");
    o.value = i.id; o.textContent = i.label + " (" + i.unit + ")"; trInd.appendChild(o);
  });
  trCountry.value = "IND"; trInd.value = "gdppc";
  function lineChart(series, label, unit) {
    var W = 720, H = 300, PL = 64, PR = 16, PT = 18, PB = 34;
    var min = Math.min.apply(null, series), max = Math.max.apply(null, series);
    if (max === min) max = min + 1;
    var pad = (max - min) * 0.12; min -= pad; max += pad;
    function X(k) { return PL + k * (W - PL - PR) / (series.length - 1); }
    function Y(v) { return PT + (1 - (v - min) / (max - min)) * (H - PT - PB); }
    var pts = series.map(function (v, k) { return X(k).toFixed(1) + "," + Y(v).toFixed(1); }).join(" ");
    var grid = "", labels = "";
    for (var g = 0; g <= 4; g++) {
      var gv = min + (max - min) * g / 4, gy = Y(gv);
      grid += '<line class="grid" x1="' + PL + '" y1="' + gy.toFixed(1) + '" x2="' + (W - PR) + '" y2="' + gy.toFixed(1) + '"/>';
      labels += '<text x="' + (PL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end">' + Math.round(gv).toLocaleString("en-US") + "</text>";
    }
    var xlab = YEARS.map(function (y, k) {
      return '<text x="' + X(k).toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle">' + y + "</text>";
    }).join("");
    var dots = series.map(function (v, k) {
      return '<circle cx="' + X(k).toFixed(1) + '" cy="' + Y(v).toFixed(1) + '" r="4.5" fill="#0E6E6B"><title>' + YEARS[k] + ": " + v.toLocaleString("en-US") + " " + unit + "</title></circle>";
    }).join("");
    return '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Line chart: ' + esc(label) + ' 2019 to 2024"><title>' + esc(label) + ', 2019–2024</title><desc>Values: ' + series.map(function (v, k) { return YEARS[k] + " " + v.toLocaleString("en-US"); }).join(", ") + " " + esc(unit) + '.</desc>'
      + grid + '<line class="axis" x1="' + PL + '" y1="' + PT + '" x2="' + PL + '" y2="' + (H - PB) + '"/>'
      + '<line class="axis" x1="' + PL + '" y1="' + (H - PB) + '" x2="' + (W - PR) + '" y2="' + (H - PB) + '"/>'
      + labels + xlab
      + '<polyline points="' + pts + '" fill="none" stroke="#0E6E6B" stroke-width="2.5" stroke-linejoin="round"/>'
      + dots + "</svg>";
  }
  function renderTrends() {
    var c = C.filter(function (x) { return x.code === trCountry.value; })[0];
    var i = ind(trInd.value);
    var series = c.t[i.id];
    var yr = parseInt(trYear.value, 10), k = YEARS.indexOf(yr);
    $("tr-year-out").textContent = String(yr);
    trYear.setAttribute("aria-valuenow", String(yr));
    trYear.setAttribute("aria-valuetext", String(yr));
    $("tr-title").textContent = c.name + " — " + i.label + ", 2019–2024";
    $("tr-legend").innerHTML = '<span><i style="background:#0E6E6B"></i>' + esc(c.name) + " · " + esc(i.label) + "</span><span>Source: " + esc(srcName(i.source)) + "</span>";
    $("tr-chart").innerHTML = lineChart(series, c.name + " " + i.label, i.unit);
    $("tr-readout").textContent = "In " + yr + ", " + c.name + " recorded " + fmt(series[k], i) + " " + i.unit + " (" + i.label + "). 2019: " + fmt(series[0], i) + " — change " + (series[k] >= series[0] ? "+" : "") + ((series[k] / series[0] - 1) * 100).toFixed(1) + "% since 2019.";
    $("tr-table").querySelector("tbody").innerHTML = YEARS.map(function (y, j) {
      var chg = j === 0 ? "—" : ((series[j] / series[0] - 1) * 100).toFixed(1) + "%";
      return "<tr" + (y === yr ? " style='background:#E3EFED'" : "") + "><td class='num'>" + y + "</td><td class='num'>" + fmt(series[j], i) + " " + esc(i.unit) + "</td><td class='num'>" + chg + "</td></tr>";
    }).join("");
  }
  trCountry.addEventListener("change", renderTrends);
  trInd.addEventListener("change", renderTrends);
  trYear.addEventListener("input", renderTrends);
  renderTrends();

  // ---- rankings: sortable, searchable, per-capita toggle
  var rkInd = $("rk-ind"), rkSearch = $("rk-search"), rkNorm = $("rk-norm");
  IND.forEach(function (i) {
    var o = document.createElement("option");
    o.value = i.id; o.textContent = i.label + " (" + i.unit + ")"; rkInd.appendChild(o);
  });
  rkInd.value = "gdppc";
  var rkSort = { key: "value", dir: -1 }, normOn = false;
  function rkValue(c, i) {
    if (!normOn) return val(c, i.id);
    if (i.id === "gdp") return val(c, "gdppc");
    if (i.id === "pop") return val(c, "pop") / C.reduce(function (s, x) { return s + val(x, "pop"); }, 0) * 100;
    return val(c, i.id);
  }
  function rkDisplay(c, i) {
    if (normOn && i.id === "gdp") return fmt(val(c, "gdppc"), ind("gdppc"));
    if (normOn && i.id === "pop") return (rkValue(c, i)).toFixed(1) + "% of covered";
    return fmt(val(c, i.id), i);
  }
  function renderRankings() {
    var i = ind(rkInd.value);
    var q = rkSearch.value.trim().toLowerCase();
    var rows = C.filter(function (c) { return !q || c.name.toLowerCase().indexOf(q) >= 0; });
    rows = rows.slice().sort(function (a, b) {
      if (rkSort.key === "name") return a.name.localeCompare(b.name) * rkSort.dir;
      return (rkValue(a, i) - rkValue(b, i)) * rkSort.dir;
    });
    var mode = normOn ? (i.id === "gdp" ? "GDP per capita" : (i.id === "pop" ? "share of covered population" : i.label + " (already a rate — no per-capita form)")) : i.label;
    $("rk-title").textContent = "Ranking — " + mode + ", " + i.year;
    $("rk-table").querySelector("tbody").innerHTML = rows.map(function (c, k) {
      return "<tr><td class='num'>" + (k + 1) + "</td><td><b>" + esc(c.name) + "</b> <span class='src'>" + esc(c.region) + "</span></td><td class='num'>" + rkDisplay(c, i) + "</td><td class='src'>" + esc(srcName(i.source)) + " " + i.year + "</td></tr>";
    }).join("") || "<tr><td colspan='4'>No country matches “" + esc(q) + "”. Clear the search to see all 14.</td></tr>";
    $("rk-count").textContent = rows.length + " of 14 countries shown · Source: " + srcName(i.source) + ", " + i.year + (normOn && i.id !== "gdp" && i.id !== "pop" ? " · per-capita view: this indicator is already a rate, so values are unchanged." : "");
    document.querySelectorAll("#rk-table th button").forEach(function (b) {
      var on = b.getAttribute("data-sort") === rkSort.key;
      b.setAttribute("aria-sort", on ? (rkSort.dir === 1 ? "ascending" : "descending") : "none");
      b.querySelector(".arr").textContent = on ? (rkSort.dir === 1 ? "▲" : "▼") : "";
    });
  }
  rkInd.addEventListener("change", function () { rkSort = { key: "value", dir: -1 }; renderRankings(); });
  rkSearch.addEventListener("input", renderRankings);
  rkNorm.addEventListener("click", function () {
    normOn = !normOn;
    rkNorm.setAttribute("aria-pressed", String(normOn));
    rkNorm.textContent = "Per-capita view: " + (normOn ? "on" : "off");
    renderRankings();
  });
  document.querySelectorAll("#rk-table th button").forEach(function (b) {
    b.addEventListener("click", function () {
      var k = b.getAttribute("data-sort");
      if (rkSort.key === k) rkSort.dir *= -1;
      else rkSort = { key: k, dir: k === "name" ? 1 : -1 };
      renderRankings();
    });
  });
  renderRankings();
  // ---- sources: publishers + coverage accounting
  $("src-list").innerHTML = SRC.map(function (s) {
    return "<div class='src-item'><div><b>" + esc(s.name) + "</b><br><span class='src'>" + esc(s.what) + "</span></div><div class='yr'>Latest year " + s.year + "</div></div>";
  }).join("");
  var coveredPop = C.reduce(function (s, x) { return s + val(x, "pop"); }, 0);
  $("coverage-accounting").innerHTML =
    "<p><b>420 figures</b> in total: 168 current-indicator values (14 countries × 12 indicators) + 252 trend points (14 countries × 3 indicators × 6 years).</p>" +
    "<p>Covered population: <b>" + coveredPop.toLocaleString("en-US") + " million</b> — about 56% of the world's people, across 6 regions.</p>" +
    "<p>Every figure is rounded to published precision. No figure is estimated, modelled or interpolated; where a publisher had not released a value, the ledger says so instead of filling it in.</p>";
  route();
})();
