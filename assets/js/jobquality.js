/* Research 2: education bars, over-qualified panel, and the two finding-3 line charts. */
(function () {
  "use strict";
  var D = window.JOBQ;
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- Finding 2: one more year of schooling ---------- */
  var maxAbs = 0;
  D.education.forEach(function (g) { g.rows.forEach(function (r) { maxAbs = Math.max(maxAbs, Math.abs(r.est)); }); });
  var h = [];
  D.education.forEach(function (g) {
    h.push('<p class="grp">' + esc(g.group) + "</p>");
    g.rows.forEach(function (r) {
      var w = 46 * Math.abs(r.est) / maxAbs;               // % of track; zero line at 50%
      var left = r.est >= 0 ? 50 : 50 - w;
      var cls, txt;
      if (r.sig === "none") { cls = "null"; txt = "No clear link"; }
      else if (r.sig === "weak") { cls = "weak"; txt = r.est > 0 ? "Slightly higher" : "Slightly lower"; }
      else { cls = r.est > 0 ? "pos" : "neg"; txt = r.est > 0 ? "Higher" : "Lower"; }
      h.push('<div class="drow" role="img" aria-label="' + esc(r.label + ": " + txt.toLowerCase() + " with more schooling") + '">' +
        '<div class="dl">' + esc(r.label) + "<small>" + esc(r.sub) + "</small></div>" +
        '<div class="track"><span class="b ' + cls + '" style="left:' + left.toFixed(1) + "%;width:" + w.toFixed(1) + '%"></span></div>' +
        '<div class="vt ' + cls + '">' + txt + "</div></div>");
    });
  });
  document.getElementById("edu-chart").innerHTML = h.join("");

  document.getElementById("oq-list").innerHTML = D.overqualified.map(function (r) {
    return '<li class="' + (r.hit ? "hit" : "") + '"><span>' + esc(r.label) + '</span><span class="r">' + esc(r.result) + "</span></li>";
  }).join("");

  /* ---------- Finding 3: line charts from published coefficients ---------- */
  var NS = "http://www.w3.org/2000/svg";
  function lineChart(el, opt) {
    var W = 460, H = 236, m = { l: 34, r: 150, t: 22, b: 42 };
    var iw = W - m.l - m.r, ih = H - m.t - m.b;
    var ys = [];
    opt.series.forEach(function (s) { ys = ys.concat(s.y); });
    var y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), pad = (y1 - y0) * 0.12;
    y0 -= pad; y1 += pad;
    function X(v) { return m.l + iw * (v - opt.x0) / (opt.x1 - opt.x0); }
    function Y(v) { return m.t + ih * (1 - (v - y0) / (y1 - y0)); }
    var s = [];
    s.push('<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opt.aria) + '" xmlns="' + NS + '">');
    // axes
    s.push('<line x1="' + m.l + '" y1="' + m.t + '" x2="' + m.l + '" y2="' + (m.t + ih) + '" stroke="#161616"/>');
    s.push('<line x1="' + m.l + '" y1="' + (m.t + ih) + '" x2="' + (m.l + iw) + '" y2="' + (m.t + ih) + '" stroke="#161616"/>');
    s.push('<text x="' + (m.l - 8) + '" y="' + (m.t - 8) + '">Sense of growth ↑</text>');
    opt.xlabels.forEach(function (xl) {
      s.push('<text x="' + X(xl.v) + '" y="' + (m.t + ih + 20) + '" text-anchor="' + (xl.anchor || "middle") + '">' + esc(xl.t) + "</text>");
    });
    if (opt.xtitle) s.push('<text x="' + (m.l + iw / 2) + '" y="' + (m.t + ih + 37) + '" text-anchor="middle">' + esc(opt.xtitle) + "</text>");
    // gap bracket at the right end
    if (opt.gapAt != null) {
      var a = Y(opt.series[0].y[opt.series[0].y.length - 1]), b = Y(opt.series[1].y[opt.series[1].y.length - 1]);
      var gx = X(opt.gapAt) + 10;
      s.push('<path d="M' + (gx - 4) + " " + a + " H" + gx + " V" + b + " H" + (gx - 4) + '" fill="none" stroke="#6b6b6b"/>');
      s.push('<text class="gap" x="' + (gx - 8) + '" y="' + ((a + b) / 2 + 4).toFixed(1) + '" text-anchor="end">gap</text>');
    }
    // series (comparison first, focus group on top)
    opt.series.slice().reverse().forEach(function (se) {
      var pts = se.x.map(function (xv, i) { return X(xv).toFixed(1) + "," + Y(se.y[i]).toFixed(1); });
      s.push('<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + se.color + '" stroke-width="' + (se.hot ? 3 : 2.5) + '" stroke-linecap="round"' + (se.dash ? ' stroke-dasharray="6 5"' : "") + "/>");
      if (se.dots) se.x.forEach(function (xv, i) { s.push('<circle cx="' + X(xv) + '" cy="' + Y(se.y[i]) + '" r="4.5" fill="' + se.color + '" stroke="#fff" stroke-width="2"/>'); });
    });
    // direct labels at line ends, nudged apart
    var ends = opt.series.map(function (se) { return { se: se, y: Y(se.y[se.y.length - 1]) }; });
    var need = 8 + 15 * (ends[0].se.label.split("|").length + ends[1].se.label.split("|").length) / 2;
    if (Math.abs(ends[0].y - ends[1].y) < need) {
      var mid = (ends[0].y + ends[1].y) / 2, up = ends[0].y <= ends[1].y ? 0 : 1;
      ends[up].y = mid - need / 2; ends[1 - up].y = mid + need / 2;
    }
    ends.forEach(function (e) {
      var lx = X(opt.x1) + (opt.gapAt != null ? 22 : 12);
      var lines = e.se.label.split("|");
      lines.forEach(function (ln, i) {
        s.push('<text class="lab ' + (e.se.hot ? "hot" : "cold") + '" x="' + lx + '" y="' + (e.y + 4 + (i - (lines.length - 1) / 2) * 15).toFixed(1) + '">' + esc(ln) + "</text>");
      });
    });
    s.push("</svg>");
    el.innerHTML = s.join("");
  }

  var E = D.expectations;
  lineChart(document.getElementById("line-expect"), {
    x0: -0.25, x1: 1.25,
    xlabels: [{ v: 0, t: "Got the expected job" }, { v: 1, t: "Did not" }],
    series: [
      { label: "Expected|a good job", x: [0, 1], y: [E.expect, E.expect + E.gap + E.interaction], color: "#cc4a26", hot: true, dots: true },
      { label: "Did not expect|one (no clear|change)", x: [0, 1], y: [0, E.gap], color: "#8a8a8a", dots: true, dash: true }
    ],
    aria: "Line chart. Among people who expected a good job, sense of growth is lower when they did not get the expected job; among people who did not expect one, there is no clear change."
  });

  var B = D.beliefs;
  lineChart(document.getElementById("line-belief"), {
    x0: B.min, x1: B.max, gapAt: B.max,
    xlabels: [{ v: B.min, t: "weaker", anchor: "start" }, { v: B.max, t: "stronger", anchor: "end" }],
    xtitle: "Hard-work beliefs",
    series: [
      { label: "Over-|qualified", x: [B.min, B.max], y: [B.overq + (B.belief + B.interaction) * B.min, B.overq + (B.belief + B.interaction) * B.max], color: "#cc4a26", hot: true },
      { label: "Other|workers", x: [B.min, B.max], y: [B.belief * B.min, B.belief * B.max], color: "#8a8a8a" }
    ],
    aria: "Line chart. Sense of growth rises with stronger hard-work beliefs for other workers, but much less for over-qualified workers, so the gap between them widens as beliefs get stronger."
  });
})();
