/* Briefing 1: reliance matrix + taxonomy explorer (kept in sync), trajectories, model charts. */
(function () {
  "use strict";
  var D = window.RELIANCE, B = window.BRIEF, esc = B.esc;
  if (!D) return;

  var byCode = {};
  D.scenarios.forEach(function (s) { byCode[s.code] = s; });
  var ranked = D.scenarios.slice().sort(function (a, b) { return b.n - a.n; });
  var CORRECT_LABELS = { "Appropriate reliance": 1, "Independent success": 1, "Semi-dependent": 1, "Self-corrected success": 1, "Serendipitous success": 1 };
  var STAGES = {
    none: "No breakdown",
    guidance: "Guidance",
    evaluation: "Evaluation",
    application: "Application",
    "guidance-ok": "Guidance issue, answer still right"
  };
  var state = { code: "1-1-1-0", ex: 0 };

  function pct(n, d, digits) { return (100 * n / d).toFixed(digits == null ? 1 : digits) + "%"; }
  function bits(code) { return code.split("-").map(Number); }
  function rankText(s) {
    var r = ranked.indexOf(s) + 1;
    var tie = ranked.filter(function (x) { return x.n === s.n; }).length > 1;
    if (r === 1) return "the most common of the 12 scenarios";
    return (tie ? "tied " : "") + ordinal(tieRank(s)) + " most common of 12";
  }
  function tieRank(s) { return ranked.findIndex(function (x) { return x.n === s.n; }) + 1; }
  function ordinal(n) { var sfx = ["th", "st", "nd", "rd"], v = n % 100; return n + (sfx[(v - 20) % 10] || sfx[v] || sfx[0]); }
  function pathText(code) {
    var b = bits(code);
    return [
      b[0] ? "AI correct" : "AI incorrect",
      b[0] ? (b[1] ? "relevant" : "off-target") : "not relevant",
      b[2] ? "followed" : "not followed",
      b[3] ? "right answer" : "wrong answer"
    ].join(" · ");
  }
  function fullName(s) { return s.label + (s.variant ? " (" + s.variant + ")" : ""); }

  /* ---------------- Matrix ---------------- */
  var ROWS = [
    { k: "1-1", label: "Correct & relevant", n: 212 },
    { k: "1-0", label: "Correct but off-target", n: 47 },
    { k: "0-0", label: "Incorrect", n: 56 }
  ];
  var COLS = [
    { k: "1-1", follow: true, right: true },
    { k: "1-0", follow: true, right: false },
    { k: "0-1", follow: false, right: true },
    { k: "0-0", follow: false, right: false }
  ];
  var maxN = Math.max.apply(null, D.scenarios.map(function (s) { return s.n; }));

  function buildMatrix() {
    var m = document.getElementById("matrix");
    if (!m) return;
    var h = [];
    h.push('<div class="corner" aria-hidden="true"></div>');
    h.push('<div class="colgroup" style="grid-column: span 2">Person followed the AI</div>');
    h.push('<div class="colgroup" style="grid-column: span 2">Person did not follow</div>');
    h.push('<div class="rowhead corner" style="align-self:end;font-weight:500;color:var(--ink-2);font-size:11.5px">AI guidance was…</div>');
    COLS.forEach(function (c) {
      h.push('<div class="colhead"><span class="key ' + (c.right ? "pos" : "neg") + '" aria-hidden="true"></span>' + (c.right ? "Right answer" : "Wrong answer") + "</div>");
    });
    ROWS.forEach(function (r) {
      h.push('<div class="rowhead">' + esc(r.label) + "<span>" + r.n + " conversations</span></div>");
      COLS.forEach(function (c) {
        var code = r.k + "-" + c.k, s = byCode[code];
        var tip = "<b>" + esc(fullName(s)) + "</b><br>" + esc(pathText(code)) + "<br>" + s.n + " of " + D.total + " conversations (" + pct(s.n, D.total, 1) + ")";
        h.push(
          '<button type="button" class="tile ' + (c.right ? "out-pos" : "out-neg") + '" data-code="' + code + '" aria-pressed="false" ' +
          'aria-label="' + esc(fullName(s) + ": " + pathText(code) + ". " + s.n + " of " + D.total + " conversations, " + (100 * s.n / D.total).toFixed(1) + " percent.") + '" data-tip-focus="off" data-tip="' + esc(tip) + '">' +
          '<span class="t-label">' + esc(s.label) + "</span>" +
          '<span class="t-path" aria-hidden="true">' + (c.follow ? "Followed" : "Not followed") + " · " + (c.right ? "right" : "wrong") + "</span>" +
          '<span><span class="t-n"><b>' + s.n + "</b> · " + pct(s.n, D.total, 1) + "</span>" +
          '<span class="t-bar" aria-hidden="true"><i style="width:' + Math.max(2, 100 * s.n / maxN).toFixed(1) + '%"></i></span></span>' +
          "</button>"
        );
      });
    });
    m.innerHTML = h.join("");
    m.addEventListener("click", function (e) {
      var t = e.target.closest(".tile");
      if (!t) return;
      var narrow = window.matchMedia("(max-width: 1080px)").matches;
      // Keyboard activation on narrow layouts moves focus to the result heading, which is announced; skip the live region then.
      select(t.getAttribute("data-code"), { from: "matrix", silent: narrow && e.detail === 0 });
      // On stacked (narrow) layouts the result sits below the matrix: bring it into view.
      if (narrow) {
        var res = document.getElementById("result");
        var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (res) res.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        // Keyboard activation (detail 0): move focus with the view so it is not left off-screen.
        if (e.detail === 0) {
          var title = document.getElementById("result-title");
          if (title) { title.setAttribute("tabindex", "-1"); title.focus({ preventScroll: true }); }
        }
      }
    });
    // Arrow-key movement between tiles
    m.addEventListener("keydown", function (e) {
      var t = e.target.closest(".tile");
      if (!t) return;
      var tiles = Array.prototype.slice.call(m.querySelectorAll(".tile"));
      var i = tiles.indexOf(t), j = -1;
      // Tiles per visual row: 4 on wide layouts, 2 on phones.
      var cols = tiles.filter(function (x) { return x.offsetTop === tiles[0].offsetTop; }).length || 4;
      if (e.key === "ArrowRight") j = i + 1;
      else if (e.key === "ArrowLeft") j = i - 1;
      else if (e.key === "ArrowDown") j = i + cols;
      else if (e.key === "ArrowUp") j = i - cols;
      if (j >= 0 && j < tiles.length && j !== i) { e.preventDefault(); tiles[j].focus(); }
    });
  }

  /* ---------------- Explorer controls ---------------- */
  var form = document.getElementById("explorer-form");
  var q2Memory = 1; // Q2 value to restore when Q1 goes back to "Yes"
  function readForm() {
    return ["q1", "q2", "q3", "q4"].map(function (q) {
      var el = form.querySelector('input[name="' + q + '"]:checked');
      return el ? Number(el.value) : 1;
    });
  }
  function writeForm(b) {
    ["q1", "q2", "q3", "q4"].forEach(function (q, i) {
      var el = form.querySelector('input[name="' + q + '"][value="' + b[i] + '"]');
      if (el) el.checked = true;
    });
    applyLock(b[0]);
  }
  function applyLock(aiCorrect) {
    var yes = form.querySelector('input[name="q2"][value="1"]');
    var fs = document.getElementById("q2-fieldset");
    var note = document.getElementById("q2-note");
    form.dataset.locked = aiCorrect ? "0" : "1";
    if (!aiCorrect) {
      yes.disabled = true;
      fs.classList.add("is-locked");
      note.hidden = false;
    } else {
      yes.disabled = false;
      fs.classList.remove("is-locked");
      note.hidden = true;
    }
  }
  if (form) {
    form.addEventListener("change", function () {
      var b = readForm();
      if (b[0] === 0) {
        if (form.dataset.locked !== "1") q2Memory = b[1]; // remember Q2 at the moment it gets locked
        b[1] = 0; // incorrect guidance cannot be relevant (taxonomy rule)
      } else if (form.dataset.locked === "1") {
        b[1] = q2Memory; // Q1 switched back to "Yes": restore the earlier Q2 answer
      }
      writeForm(b);
      select(b.join("-"), { from: "form" });
    });
  }

  /* ---------------- Result card ---------------- */
  function renderResult() {
    var s = byCode[state.code];
    var box = document.getElementById("result");
    if (!s || !box) return;
    var b = bits(s.code);
    var exs = s.examples || [];
    if (state.ex >= exs.length) state.ex = 0;
    var ex = exs[state.ex];

    var h = [];
    h.push('<div class="result-head">');
    h.push('<span class="code" title="AI correct – relevant – followed – final answer correct">' + s.code + "</span> ");
    h.push('<span class="tag">' + esc(pathText(s.code)) + "</span>");
    h.push('<h4 id="result-title">' + esc(s.label) + "</h4>");
    if (s.variant) h.push('<div class="variant">Variant: ' + esc(s.variant) + ". The paper uses this label for two scenarios.</div>");
    h.push('<div class="count"><b>' + s.n + "</b> of " + D.total + " conversations (" + pct(s.n, D.total, 1) + ") · " + rankText(s) + "</div>");
    h.push("</div>");

    h.push('<div class="result-body"><dl class="dl">');
    h.push("<dt>What happened</dt><dd>" + esc(s.plain) + "</dd>");
    h.push("<dt>Where it broke down</dt><dd><span class=\"tag\">" + STAGES[s.stage] + "</span> " + esc(s.breakdown) + "</dd>");
    h.push("<dt>What an organization could try</dt><dd>" + esc(s.action) + "</dd>");
    h.push("</dl></div>");

    if (ex) {
      h.push('<div class="example">');
      h.push('<div class="example-top"><span class="ex-title">Example</span>');
      if (ex.source === "study") h.push('<span class="badge-study">Study excerpt · shortened, de-identified</span>');
      else h.push('<span class="badge-illustrative">Illustrative · written for this briefing, not a study conversation</span>');
      if (exs.length > 1) {
        h.push('<span class="ex-switch" role="group" aria-label="Choose example">');
        exs.forEach(function (_, i) {
          h.push('<button type="button" data-ex="' + i + '" aria-pressed="' + (i === state.ex) + '">Example ' + (i + 1) + "</button>");
        });
        h.push("</span>");
      }
      h.push("</div>");
      var taskText = ex.taskText || D.tasks[ex.task];
      h.push('<p class="task"><b>Task:</b> ' + esc(taskText) + "</p>");
      h.push('<ol class="turns">');
      ex.turns.forEach(function (t) {
        h.push('<li class="turn ' + (t[0] === "ai" ? "ai" : "person") + '"><span class="who">' + (t[0] === "ai" ? "AI assistant" : "Person") + "</span>" + esc(t[1]) + "</li>");
      });
      h.push("</ol>");
      h.push('<div class="answer ' + (ex.correct ? "is-correct" : "is-wrong") + '"><span class="mark" aria-hidden="true">' + (ex.correct ? "✓" : "✗") + "</span>" +
        "<span><span class=\"ans-label\">Final answer:</span> " + esc(ex.answer) +
        ' <span style="color:var(--ink-2)">— ' + (ex.correct ? "correct" : "incorrect") + "</span></span></div>");
      h.push('<p class="why"><b>Why it fits:</b> ' + esc(ex.why) + "</p>");
      h.push("</div>");
    } else {
      h.push('<div class="example"><p class="why">No example is available for this scenario.</p></div>');
    }
    box.innerHTML = h.join("");
  }
  function announce(s) {
    var live = document.getElementById("explorer-live");
    if (!live) return;
    var locked = form && form.dataset.locked === "1";
    live.textContent = "Showing " + fullName(s) + ": " + s.n + " of " + D.total + " conversations." +
      (locked ? " Question 2 is set to No, because incorrect guidance cannot be relevant." : "");
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("#result [data-ex]");
    if (!b) return;
    state.ex = Number(b.getAttribute("data-ex"));
    renderResult();
    var again = document.querySelector('#result [data-ex="' + state.ex + '"]');
    if (again) again.focus();
  });

  function syncTiles() {
    var tiles = document.querySelectorAll("#matrix .tile");
    Array.prototype.forEach.call(tiles, function (t) {
      t.setAttribute("aria-pressed", String(t.getAttribute("data-code") === state.code));
    });
  }

  function select(code, opts) {
    if (!byCode[code]) return;
    if (code !== state.code) state.ex = 0;
    state.code = code;
    var bb = bits(code);
    if (bb[0] === 1) q2Memory = bb[1];
    if (!opts || opts.from !== "form") writeForm(bb);
    syncTiles();
    renderResult();
    if (!opts || !opts.silent) announce(byCode[code]);
  }

  /* ---------------- Trajectories ---------------- */
  function buildTraj() {
    var el = document.getElementById("traj");
    if (!el) return;
    var h = [];
    D.trajectories.forEach(function (g) {
      var tot = g.items.reduce(function (a, i) { return a + i.n; }, 0);
      h.push('<div class="traj-group"><h4>' + esc(g.group) + "<span>" + tot + " people</span></h4>");
      g.items.forEach(function (it) {
        h.push('<div class="traj"><span class="steps">');
        it.steps.forEach(function (st, i) {
          if (i) h.push('<span class="arrow" aria-hidden="true">→</span><span class="sr-only">then</span>');
          var ok = !!CORRECT_LABELS[st];
          h.push('<span class="chip ' + (ok ? "c-pos" : "c-neg") + '"><i aria-hidden="true"></i>' + esc(st) + '<span class="sr-only"> (' + (ok ? "right answer" : "wrong answer") + ")</span></span>");
        });
        h.push('</span><span class="n">' + it.n + "</span>");
        h.push("</div>");
      });
      h.push("</div>");
    });
    el.innerHTML = h.join("");
  }

  /* ---------------- Horizontal bar charts ---------------- */
  function buildAccuracy() {
    var el = document.getElementById("acc-chart");
    if (!el) return;
    var h = ['<div class="hbars">'];
    D.models.forEach(function (m) {
      var v = (m.value * 100).toFixed(m.kind === "baseline" ? 0 : 1);
      var k = Math.round(m.value * 63);
      var tip = m.kind === "baseline"
        ? "<b>Baseline: " + v + "%</b><br>Advice was followed in 51.75% of conversations, so always guessing \"followed\" is right about 52% of the time."
        : "<b>" + esc(m.label) + ": " + v + "%</b><br>" + esc(m.sub) + "<br>" + k + " of 63 held-out conversations classified correctly";
      var aria = m.label + " (" + m.sub + "): " + v + " percent accuracy" + (m.kind === "baseline" ? "" : ", " + k + " of 63 held-out conversations");
      h.push('<div class="hbar' + (m.kind === "baseline" ? " is-base" : "") + '" tabindex="0" role="img" aria-label="' + esc(aria) + '" data-tip="' + esc(tip) + '">' +
        '<div class="hl">' + esc(m.label) + "<small>" + esc(m.sub) + "</small></div>" +
        '<div class="track"><span class="fill" style="width:' + (m.value * 100).toFixed(1) + '%"></span></div>' +
        '<div class="hv">' + v + "%</div></div>");
    });
    h.push('<div class="hbar axis" aria-hidden="true"><div></div><div class="ticks"><span style="left:0">0%</span><span style="left:50%">50%</span><span style="left:100%">100%</span></div><div></div></div>');
    h.push("</div>");
    el.innerHTML = h.join("");
  }
  function buildImportance() {
    var el = document.getElementById("imp-chart");
    if (!el) return;
    var h = ['<div class="hbars">'];
    D.importance.forEach(function (m) {
      var shown = m.display || String(m.value);
      var tip = "<b>" + esc(m.label) + "</b><br>Relative importance: " + esc(shown) + " (top predictor = 100)" + (m.note ? "<br>" + esc(m.note) : "") + (m.dir && !m.note ? "<br>Direction: " + esc(m.dir) : "");
      var aria = m.label + (m.note ? " (" + m.note + ")" : "") + ": relative importance " + shown + " of 100" + (m.dir ? "; " + m.dir : "");
      h.push('<div class="hbar' + (m.value < 5 ? " is-base" : "") + '" tabindex="0" role="img" aria-label="' + esc(aria) + '" data-tip="' + esc(tip) + '">' +
        '<div class="hl">' + esc(m.label) + (m.dir ? "<small>" + esc(m.dir) + "</small>" : "") + "</div>" +
        '<div class="track"><span class="fill" style="width:' + Math.max(1, m.value) + '%"></span></div>' +
        '<div class="hv">' + esc(shown) + "</div></div>");
    });
    h.push("</div>");
    el.innerHTML = h.join("");
  }

  buildMatrix();
  buildTraj();
  buildAccuracy();
  buildImportance();
  select(state.code, {});
})();
