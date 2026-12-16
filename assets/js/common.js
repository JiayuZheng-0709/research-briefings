/* Shared helpers: one tooltip for any element with data-tip (hover + keyboard focus). */
(function () {
  "use strict";
  var tip = document.createElement("div");
  tip.className = "tooltip";
  tip.setAttribute("role", "tooltip");
  tip.id = "chart-tooltip";
  document.body.appendChild(tip);
  var current = null;

  function place(x, y) {
    var pad = 12, w = tip.offsetWidth, h = tip.offsetHeight;
    var vw = document.documentElement.clientWidth, vh = document.documentElement.clientHeight;
    var left = x + pad, top = y - h - pad;
    if (left + w > vw - 8) left = Math.max(8, x - w - pad);
    if (top < 8) top = y + pad;
    if (top + h > vh - 8) top = vh - h - 8;
    tip.style.left = left + "px";
    tip.style.top = top + "px";
  }
  function show(el, x, y) {
    current = el;
    tip.innerHTML = el.getAttribute("data-tip");
    tip.classList.add("on");
    if (x == null) {
      var r = el.getBoundingClientRect();
      x = r.left + Math.min(r.width, 160);
      y = r.top + 4;
    }
    place(x, y);
  }
  function hide() { current = null; tip.classList.remove("on"); }
  function keyboardFocus(el) { try { return el.matches(":focus-visible"); } catch (err) { return true; } }
  function inView(el) {
    var r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < document.documentElement.clientHeight;
  }

  document.addEventListener("mouseover", function (e) {
    var el = e.target.closest && e.target.closest("[data-tip]");
    if (el) show(el, e.clientX, e.clientY); else if (current) hide();
  });
  document.addEventListener("mousemove", function (e) {
    if (current) place(e.clientX, e.clientY);
  });
  document.addEventListener("focusin", function (e) {
    var el = e.target.closest && e.target.closest("[data-tip]");
    if (!el || el.getAttribute("data-tip-focus") === "off") { hide(); return; } // tiles: hover only (label already spoken)
    if (keyboardFocus(el)) show(el);
    else if (el !== current) hide(); // focus from a tap/click: keep a tooltip the pointer already opened
  });
  document.addEventListener("focusout", hide);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") hide(); });
  window.addEventListener("scroll", function () {
    // Follow a keyboard-focused element while it stays on screen; otherwise hide (no tooltip pinned over another chart).
    if (current && current === document.activeElement && keyboardFocus(current) && inView(current)) show(current);
    else hide();
  }, { passive: true });

  window.BRIEF = {
    esc: function (s) {
      return String(s).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    },
    fmt: function (v, d) {
      var t = Math.abs(v).toFixed(d == null ? 2 : d);
      return (v < 0 && Number(t) !== 0 ? "−" : "") + t; // never print "−0.00"
    }
  };
})();
