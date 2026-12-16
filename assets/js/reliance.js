/* Research 1: reliance taxonomy tree (the paper's Figure 1, turned sideways) with an example panel,
   plus the finding 2 and finding 3 charts. */
(function () {
  "use strict";
  var D = window.RELIANCE;
  var byCode = {};
  D.scenarios.forEach(function (s) { byCode[s.code] = s; });
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function pct(n, d) { return (100 * n / d).toFixed(1) + "%"; }
  function pct0(n, d) { return Math.round(100 * n / d) + "%"; }

  /* ---------------- Tree ---------------- */
  var tree = document.getElementById("tree");
  var example = document.getElementById("example");
  var maxN = Math.max.apply(null, D.scenarios.map(function (s) { return s.n; }));

  // Internal nodes: [column, firstLeaf, lastLeaf, html]
  var nodes = [
    { id: "a1", col: 1, from: 0, to: 7, html: "Yes" },
    { id: "a0", col: 1, from: 8, to: 11, html: "No" },
    { id: "b11", col: 2, from: 0, to: 3, html: "Yes", parent: "a1" },
    { id: "b10", col: 2, from: 4, to: 7, html: "No", parent: "a1" },
    { id: "b00", col: 2, from: 8, to: 11, html: "No<small>always, when the AI is wrong</small>", parent: "a0" },
    { id: "c111", col: 3, from: 0, to: 1, html: "Yes", parent: "b11" },
    { id: "c110", col: 3, from: 2, to: 3, html: "No", parent: "b11" },
    { id: "c101", col: 3, from: 4, to: 5, html: "Yes", parent: "b10" },
    { id: "c100", col: 3, from: 6, to: 7, html: "No", parent: "b10" },
    { id: "c001", col: 3, from: 8, to: 9, html: "Yes", parent: "b00" },
    { id: "c000", col: 3, from: 10, to: 11, html: "No", parent: "b00" }
  ];
  var heads = [["AI right?", "AI right?"], ["AI on point?", "On point?"], ["User followed?", "Followed?"], ["Final answer correct?", "Correct?"], ["Outcome · conversations", "Outcome"]];
  // Fourth level: one Yes/No node per outcome (final answer correct?)
  D.scenarios.forEach(function (s, i) {
    var ok = s.code.slice(-1) === "1";
    nodes.push({ id: "d" + s.code.replace(/-/g, ""), col: 4, from: i, to: i, html: ok ? "Yes" : "No", cls: ok ? "yes" : "no" });
  });

  var h = [];
  heads.forEach(function (t, i) { h.push('<div class="colhead" style="grid-column:' + (i + 1) + '"><span class="lg">' + t[0] + '</span><span class="sh" aria-hidden="true">' + t[1] + "</span></div>"); });
  // Brackets: one per parent, drawn in the child column across the parent's rows (pure CSS lines)
  var parents = [
    { id: "a1", col: 2, from: 0, to: 7 }, { id: "a0", col: 2, from: 8, to: 11, single: true },
    { id: "b11", col: 3, from: 0, to: 3 }, { id: "b10", col: 3, from: 4, to: 7 }, { id: "b00", col: 3, from: 8, to: 11 },
    { id: "c111", col: 4, from: 0, to: 1 }, { id: "c110", col: 4, from: 2, to: 3 }, { id: "c101", col: 4, from: 4, to: 5 },
    { id: "c100", col: 4, from: 6, to: 7 }, { id: "c001", col: 4, from: 8, to: 9 }, { id: "c000", col: 4, from: 10, to: 11 }
  ];
  D.scenarios.forEach(function (s, i) { parents.push({ id: "d" + s.code.replace(/-/g, ""), col: 5, from: i, to: i, single: true }); });
  parents.forEach(function (b) {
    h.push('<div class="br' + (b.single ? " single" : "") + '" id="br-' + b.id + '" aria-hidden="true" style="grid-column:' + b.col + ";grid-row:" + (b.from + 2) + " / " + (b.to + 3) + '">' +
      '<i class="m"></i><i class="vt"></i><i class="vb"></i><i class="t"></i><i class="b"></i></div>');
  });
  nodes.forEach(function (n) {
    h.push('<div class="node' + (n.cls ? " " + n.cls : "") + '" id="n-' + n.id + '" style="grid-column:' + n.col + ";grid-row:" + (n.from + 2) + " / " + (n.to + 3) + '"><span>' + n.html + "</span></div>");
  });
  D.scenarios.forEach(function (s, i) {
    var right = s.code.slice(-1) === "1";
    s._right = right;
    h.push('<button type="button" class="leaf ' + (right ? "is-right" : "is-wrong") + '" id="leaf-' + i + '" data-code="' + s.code +
      '" style="grid-column:5;grid-row:' + (i + 2) + '" aria-pressed="false" aria-label="' + esc(s.label + ": " + s.n + " conversations, " + pct(s.n, D.total) +
      ". " + s.plain) + '">' +
      '<span class="nm">' + esc(s.label) + '</span><span class="ct">' + s.n + '</span><span class="bar" style="width:' + (100 * s.n / maxN).toFixed(1) + '%"></span></button>');
  });
  tree.innerHTML = h.join("");

  var current = null;
  // Highlight the selected leaf's path: which half of each bracket leads to it
  function drawLines() {
    Array.prototype.forEach.call(tree.querySelectorAll(".br"), function (b) { b.classList.remove("on-t", "on-b", "on-s"); });
    Array.prototype.forEach.call(tree.querySelectorAll(".node"), function (n) { n.classList.remove("on"); });
    if (!current) return;
    var c = current.code.split("-");
    var a = c[0], r = c[1], f = c[2], ans = c[3];
    function mark(id, top) { var el = document.getElementById("br-" + id); if (el) el.classList.add(top === null ? "on-s" : top ? "on-t" : "on-b"); }
    function on(id) { var el = document.getElementById("n-" + id); if (el) el.classList.add("on"); }
    mark("a" + a, a === "1" ? r === "1" : null); on("a" + a);
    mark("b" + a + r, f === "1"); on("b" + a + r);
    mark("c" + a + r + f, ans === "1"); on("c" + a + r + f);
    mark("d" + a + r + f + ans, null); on("d" + a + r + f + ans);
  }

  function pathText(s) {
    var c = s.code.split("-");
    var parts = [
      c[0] === "1" ? "AI right" : "AI wrong",
      c[1] === "1" ? "on point" : "not on point",
      c[2] === "1" ? "user followed" : "user didn't follow"
    ];
    return parts.join(" → ") + ' → <span class="' + (s._right ? "ok" : "bad") + '"><b>final answer ' + (s._right ? "right" : "wrong") + "</b></span>";
  }

  function render(s) {
    var e = s.ex;
    example.innerHTML =
      '<span class="label sel-lab">Selected outcome</span>' +
      '<h4 id="ex-title" tabindex="-1">' + esc(s.label) + "</h4>" +
      '<p class="path">' + pathText(s) + "</p>" +
      '<p class="count"><b>' + s.n + "</b> conversation" + (s.n === 1 ? "" : "s") + " · " + pct(s.n, D.total) + " of " + D.total + "</p>" +
      '<p class="plain">' + esc(s.plain) + "</p>" +
      '<div class="convo"><p class="ill">Illustrative example <span>· written for this page, not a real conversation</span></p>' +
      "<dl><dt>Quiz</dt><dd class=\"task\">" + esc(D.task) + "</dd>" +
      "<dt>User</dt><dd>" + esc(e.q) + "</dd>" +
      "<dt>AI</dt><dd>" + esc(e.a) + "</dd>" +
      "<dt>Answer</dt><dd>" + esc(e.ans) + ' <span class="verdict ' + (s._right ? "right" : "wrong") + '">' +
      (s._right ? "✓ right" : "✗ wrong (right answer: " + esc(D.rightAnswer) + ")") + "</span></dd></dl>" +
      '<p class="why">' + esc(e.why) + "</p></div>" +
      '<a class="back-tree" href="#tree">↑ Pick another outcome</a>';
  }

  function select(code, opts) {
    opts = opts || {};
    current = byCode[code];
    Array.prototype.forEach.call(tree.querySelectorAll(".leaf"), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-code") === code ? "true" : "false");
    });
    render(current);
    drawLines();
    if (opts.user && window.matchMedia("(max-width: 1080px)").matches) {
      var r = example.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.45 || r.top < 0) example.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  tree.addEventListener("click", function (ev) {
    var b = ev.target.closest && ev.target.closest(".leaf");
    if (b) select(b.getAttribute("data-code"), { user: true });
  });
  tree.addEventListener("keydown", function (ev) {
    var b = ev.target.closest && ev.target.closest(".leaf");
    if (!b || (ev.key !== "ArrowDown" && ev.key !== "ArrowUp")) return;
    var leaves = Array.prototype.slice.call(tree.querySelectorAll(".leaf"));
    var i = leaves.indexOf(b) + (ev.key === "ArrowDown" ? 1 : -1);
    if (i >= 0 && i < leaves.length) { ev.preventDefault(); leaves[i].focus(); select(leaves[i].getAttribute("data-code")); }
  });

  select("1-1-1-0");

  /* ---------------- Finding 2 ---------------- */
  var U = D.usage;
  function stackRow(label, meta, right, wrong, total, tipNoun, firstWrong) {
    var r = Math.round(100 * right / total), w = 100 - r;
    var segR = '<span class="right" style="width:' + r + '%" data-tip="' + right + " of " + total + " " + tipNoun + ': right">' + (r >= 12 ? r + "%" : "") + "</span>";
    var segW = '<span class="wrong" style="width:' + w + '%" data-tip="' + wrong + " of " + total + " " + tipNoun + ': wrong">' + (w >= 12 ? w + "%" : "") + "</span>";
    return '<li><div class="rl"><b>' + label + "</b><span>" + meta + "</span></div>" +
      '<div class="stack" role="img" aria-label="' + esc(label + ": " + w + "% wrong, " + r + "% right (" + wrong + " wrong, " + right + " right of " + total + ")") + '">' +
      (firstWrong ? segW + segR : segR + segW) + "</div></li>";
  }
  var nStudents = U.oneTry.n + U.kept.n;
  document.getElementById("stop-chart").innerHTML =
    stackRow("Used AI once, then stopped", U.oneTry.n + " users · " + pct0(U.oneTry.n, nStudents), U.oneTry.n - U.oneTry.wrong, U.oneTry.wrong, U.oneTry.n, "users", true) +
    stackRow("Kept using AI", U.kept.n + " users · " + pct0(U.kept.n, nStudents), U.kept.n - U.kept.firstWrong, U.kept.firstWrong, U.kept.n, "users", true);
  // Single bars: the share that repeated the previous outcome on the next problem
  function oneBar(label, meta, k, n, cls) {
    var v = Math.round(100 * k / n);
    return '<li><div class="rl"><b>' + label + "</b><span>" + meta + "</span></div>" +
      '<div class="track1" role="img" aria-label="' + esc(label + ": " + v + "% (" + k + " of " + n + " users)") + '">' +
      '<span class="' + cls + '" style="width:' + v + '%" data-tip="' + k + " of " + n + ' users">' + v + "%</span></div></li>";
  }
  document.getElementById("next-chart").innerHTML =
    oneBar("Right again, after a right answer", U.afterRight.n + " users", U.afterRight.nextRight, U.afterRight.n, "right") +
    oneBar("Wrong again, after a wrong answer", U.afterWrong.n + " users", U.afterWrong.nextWrong, U.afterWrong.n, "wrong");

  /* ---------------- Finding 3 ---------------- */
  var f = [];
  D.importance.forEach(function (m) {
    f.push('<li><div class="fl">' + esc(m.label) + "<small>" + esc(m.sub) + '</small></div><div class="fb" role="img" aria-label="' +
      esc(m.label + ": relative importance " + m.value + " of 100") + '" style="width:' + m.value + '%"></div></li>');
  });
  f.push('<li class="axis" aria-hidden="true"><div></div><div class="axis-note"><span>less important</span><span>most important</span></div></li>');
  document.getElementById("feat-chart").innerHTML = f.join("");
})();
