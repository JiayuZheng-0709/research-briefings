/* Briefing 2: dot-and-whisker charts built as HTML (stays legible on small screens). */
(function () {
  "use strict";
  var J = window.JOBQ, B = window.BRIEF, esc = B.esc, f = B.fmt;
  if (!J) return;

  var SIG_TEXT = { p01: "p < .01", p05: "p < .05", p10: "p < .10 (weak evidence)", ns: "not statistically significant" };

  function cls(est, sig, reverse) {
    if (sig === "ns") return "is-null";
    var good = reverse ? est < 0 : est > 0;
    return good ? "is-pos" : "is-neg";
  }
  function pos(v, ax) { return (100 * (v - ax.min) / (ax.max - ax.min)); }
  function clamp(v) { return Math.max(0, Math.min(100, v)); }

  function track(est, se, sig, reverse, ax) {
    var lo = est - 1.96 * se, hi = est + 1.96 * se;
    var h = ['<div class="ci-track">'];
    ax.ticks.forEach(function (t) {
      if (t === 0) return;
      h.push('<span class="ci-tick" style="left:' + pos(t, ax).toFixed(2) + '%"></span>');
    });
    h.push('<span class="ci-zero" style="left:' + pos(0, ax).toFixed(2) + '%"></span>');
    var l = clamp(pos(lo, ax)), r = clamp(pos(hi, ax));
    h.push('<span class="ci-line" style="left:' + l.toFixed(2) + "%;width:" + (r - l).toFixed(2) + '%"></span>');
    h.push('<span class="ci-dot' + (sig === "p05" || sig === "p01" ? "" : " hollow") + '" style="left:' + pos(est, ax).toFixed(2) + '%"></span>');
    h.push("</div>");
    return { html: h.join(""), lo: lo, hi: hi };
  }
  function axisRow(ax, leftLabel, rightLabel) {
    var h = ['<div class="ci-axis" aria-hidden="true"><div></div><div><div class="ticks">'];
    ax.ticks.forEach(function (t) {
      h.push('<span style="left:' + pos(t, ax).toFixed(2) + '%">' + (t === 0 ? "0" : (t > 0 ? "+" : "−") + Math.abs(t).toFixed(2).replace(/0$/, "")) + "</span>");
    });
    h.push("</div>");
    if (leftLabel) h.push('<div class="dirs"><span>← ' + leftLabel + "</span><span>" + rightLabel + " →</span></div>");
    h.push("</div><div></div></div>");
    return h.join("");
  }
  function ciText(lo, hi) { return "[" + f(lo) + ", " + f(hi) + "]"; }

  /* ---- Finding 1: education vs six dimensions ---- */
  function buildEducation() {
    var el = document.getElementById("edu-chart");
    if (!el) return;
    var E = J.education, ax = E.axis, h = ['<div class="ciplot">'];
    E.groups.forEach(function (g) {
      h.push('<div class="ci-group"><div>' + esc(g.name) + "</div><div></div><div></div></div>");
      g.rows.forEach(function (r) {
        var t = track(r.est, r.se, r.sig, r.reverse, ax);
        var tip = "<b>" + esc(r.label) + "</b><br>" + f(r.est, 3) + " SD per year of education<br>95% CI " + ciText(t.lo, t.hi) + "<br>" + SIG_TEXT[r.sig] + (r.reverse ? "<br>Higher = more negative affect" : "");
        h.push('<div class="ci-row ' + cls(r.est, r.sig, r.reverse) + '" data-key="' + r.key + '" tabindex="0" role="img" data-tip="' + esc(tip) + '" aria-label="' +
          esc(r.label + ": " + f(r.est, 3) + " standard deviations per year of education, 95% interval " + ciText(t.lo, t.hi) + ", " + SIG_TEXT[r.sig]) + '">' +
          '<div class="lab">' + esc(r.label) + "<small>" + esc(r.sub) + "</small></div>" + t.html +
          '<div class="ci-val">' + f(r.est, 3) + "<small>" + (r.sig === "ns" ? "inconclusive" : r.sig === "p10" ? "weak evidence" : SIG_TEXT[r.sig]) + "</small></div></div>");
      });
    });
    h.push(axisRow(ax, "lower", "higher"));
    h.push("</div>");
    el.innerHTML = h.join("");
  }

  /* Satisfaction-only vs. six-dimension view */
  function setupToggle() {
    var seg = document.getElementById("view-toggle");
    if (!seg) return;
    var msg = document.getElementById("view-msg");
    var MSG = {
      all: "Measured six ways, the picture splits: more-educated workers report <b>more empowerment and satisfaction</b> (and weakly higher status), but <b>lower job efficacy</b>.",
      sat: "A satisfaction-only survey would suggest education simply goes with better jobs (<b>+0.035 SD per year</b>). It would miss the lower job efficacy."
    };
    function set(view) {
      Array.prototype.forEach.call(seg.querySelectorAll("button"), function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-view") === view));
      });
      Array.prototype.forEach.call(document.querySelectorAll("#edu-chart .ci-row"), function (r) {
        r.classList.toggle("is-faded", view === "sat" && r.getAttribute("data-key") !== "sat");
      });
      msg.innerHTML = MSG[view];
    }
    seg.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (b) set(b.getAttribute("data-view"));
    });
    set("all");
  }

  /* ---- Finding 2: matched comparisons. One row per dimension; the three matching methods are stacked inside it ---- */
  function buildMatchingCompact() {
    var el = document.getElementById("psm-chart");
    if (!el) return;
    var M = J.matching, ax = M.axis, h = ['<div class="ciplot">'];
    M.rows.forEach(function (r) {
      var k = "is-multi"; // colors are set per method below
      var tip = "<b>" + esc(r.label) + "</b>: over-qualified minus matched workers (SD)";
      var aria = r.label + ", over-qualified minus matched comparison workers: ";
      M.methods.forEach(function (m, i) {
        var lo = r.est[i] - 1.96 * r.se[i], hi = r.est[i] + 1.96 * r.se[i];
        tip += "<br>" + esc(m) + ": " + f(r.est[i], 3) + " " + ciText(lo, hi) + (r.sig[i] === "ns" ? "" : " (" + SIG_TEXT[r.sig[i]].replace(" (weak evidence)", "") + ")");
        aria += m + " " + f(r.est[i], 3) + ", 95% interval " + ciText(lo, hi) + ", " + SIG_TEXT[r.sig[i]] + (i < 2 ? "; " : ".");
      });
      h.push('<div class="ci-row ' + k + '" tabindex="0" role="img" aria-label="' + esc(aria) + '" data-tip="' + esc(tip) + '"><div class="lab">' + esc(r.label) + '</div><div class="ci-track ci-multi">');
      ax.ticks.forEach(function (t) { if (t !== 0) h.push('<span class="ci-tick" style="left:' + pos(t, ax).toFixed(2) + '%"></span>'); });
      h.push('<span class="ci-zero" style="left:' + pos(0, ax).toFixed(2) + '%"></span>');
      M.methods.forEach(function (m, i) {
        var lo = r.est[i] - 1.96 * r.se[i], hi = r.est[i] + 1.96 * r.se[i];
        var c = cls(r.est[i], r.sig[i]);
        var top = (22 + 28 * i) + "%";
        h.push('<span class="' + c + '"><span class="ci-line" style="top:' + top + ";left:" + clamp(pos(lo, ax)).toFixed(2) + "%;width:" + (clamp(pos(hi, ax)) - clamp(pos(lo, ax))).toFixed(2) + '%"></span>' +
          '<span class="ci-dot' + (r.sig[i] === "p05" || r.sig[i] === "p01" ? "" : " hollow") + '" style="top:' + top + ";left:" + pos(r.est[i], ax).toFixed(2) + '%"></span></span>');
      });
      var lo2 = Math.min.apply(null, r.est), hi2 = Math.max.apply(null, r.est);
      h.push('</div><div class="ci-val">' + f(lo2, 2) + " to " + f(hi2, 2) + "<small>range, 3 methods</small></div></div>");
    });
    h.push(axisRow({ min: ax.min, max: ax.max, ticks: [-0.2, 0, 0.2] }, "lower", "higher"));
    h.push("</div>");
    el.innerHTML = h.join("");
  }

  /* ---- Finding 3: two interaction coefficients (separate models) ---- */
  function buildModerator(id, key) {
    var el = document.getElementById(id);
    if (!el) return;
    var M = J.moderators, r = M[key], ax = M.axis;
    var t = track(r.est, r.se, r.sig, false, ax);
    var tip = "<b>Interaction coefficient</b><br>" + f(r.est, 3) + " SD (SE " + r.se.toFixed(3) + ")<br>95% CI " + ciText(t.lo, t.hi) + "<br>Outcome: job efficacy";
    el.innerHTML = '<div class="ciplot"><div class="ci-row is-neg" tabindex="0" role="img" data-tip="' + esc(tip) + '" aria-label="' +
      esc(r.label + ": " + f(r.est, 3) + " standard deviations, 95% interval " + ciText(t.lo, t.hi)) + '">' +
      '<div class="lab">Interaction<small>on job efficacy</small></div>' + t.html + '<div class="ci-val">' + f(r.est, 3) + "<small>" + ciText(t.lo, t.hi) + "</small></div></div>" +
      axisRow(ax) + "</div>";
  }

  buildEducation();
  setupToggle();
  buildMatchingCompact();
  buildModerator("mod-exp", "expectations");
  buildModerator("mod-bel", "beliefs");
})();
