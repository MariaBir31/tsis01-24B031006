/*
 * Gentle winter snowfall drawn on a fixed canvas.
 * - Never blocks clicks (pointer-events: none in CSS).
 * - Off by default when the visitor prefers reduced motion.
 * - The ❄ button turns it on/off; the choice is remembered.
 * - Pauses when the tab is hidden.
 */
(function () {
  "use strict";

  var KEY = "site-snow";
  var canvas, ctx, btn, flakes = [], raf = null, on = false, w = 0, h = 0, dpr = 1;

  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* ignore */ } }
  function reduced() { return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    canvas.style.width = w + "px"; canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var target = Math.round(Math.min(110, w / 12));
    while (flakes.length < target) flakes.push(makeFlake(true));
    flakes.length = target;
  }

  function makeFlake(anywhere) {
    var r = Math.random() * 2.4 + 0.8;
    return {
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -10,
      r: r,
      speed: r * 0.35 + Math.random() * 0.4,
      drift: Math.random() * Math.PI * 2,
      sway: Math.random() * 0.6 + 0.2,
      alpha: Math.random() * 0.45 + 0.45
    };
  }

  function frame() {
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.drift += 0.01;
      f.y += f.speed;
      f.x += Math.sin(f.drift) * f.sway;
      if (f.y > h + 10) { flakes[i] = makeFlake(false); continue; }
      if (f.x > w + 10) f.x = -10; else if (f.x < -10) f.x = w + 10;
      ctx.beginPath();
      ctx.fillStyle = "rgba(255, 246, 232, " + f.alpha + ")"; // warm white, fits the brown theme
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    raf = requestAnimationFrame(frame);
  }

  function set(state, remember) {
    on = state;
    btn.setAttribute("aria-pressed", String(on));
    canvas.hidden = !on;
    cancelAnimationFrame(raf);
    if (on && !document.hidden) { resize(); frame(); }
    if (remember) store(on ? "on" : "off");
  }

  document.addEventListener("DOMContentLoaded", function () {
    canvas = document.getElementById("snow");
    btn = document.querySelector("[data-testid=snow-toggle]");
    if (!canvas || !btn || !canvas.getContext) return;
    ctx = canvas.getContext("2d");

    var saved = stored();
    var start = saved ? saved === "on" : !reduced();
    btn.addEventListener("click", function () { set(!on, true); });
    window.addEventListener("resize", function () { if (on) resize(); });
    document.addEventListener("visibilitychange", function () {
      if (!on) return;
      if (document.hidden) cancelAnimationFrame(raf); else { cancelAnimationFrame(raf); frame(); }
    });
    set(start, false);
  });
})();
