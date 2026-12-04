/*
 * Virtual turntable: an original looping melody synthesized with the Web Audio API.
 * No audio files are used. Sound starts only after the visitor presses Play.
 */
(function () {
  "use strict";

  // Song presets. Chords are MIDI note numbers; steps are 16th notes (16 per bar).
  var MOODS = {
    lofi: {
      bpm: 76, swing: 0.12, wave: "triangle", cutoff: 1100, chordLen: 16,
      chords: [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]],
      bass: [41, 40, 38, 36],
      kick: [0, 7, 10], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14], stab: [0], melody: [72, null, 69, null, 67, null, 64, null]
    },
    rock: {
      bpm: 126, swing: 0, wave: "sawtooth", cutoff: 1700, chordLen: 2,
      chords: [[40, 47, 52], [36, 43, 48], [43, 50, 55], [38, 45, 50]],
      bass: [28, 24, 31, 26],
      kick: [0, 3, 8, 10], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14], stab: [0, 2, 4, 6, 8, 10, 12, 14], melody: null
    },
    swing: {
      bpm: 104, swing: 0.33, wave: "sine", cutoff: 2400, chordLen: 3,
      chords: [[50, 53, 57, 60], [43, 53, 55, 59], [48, 52, 55, 59], [45, 49, 52, 55]],
      bass: [38, 31, 36, 33], walk: true,
      kick: [0, 8], snare: [], hat: [0, 4, 6, 8, 12, 14], stab: [4, 12], melody: [74, null, 72, 71, null, 69, null, 67]
    }
  };

  var ctx = null, master = null, bus = null, analyser = null, noiseBuf = null, crackle = null;
  var needleDown = false, scratch = null;
  var playing = false, moodName = "lofi", step = 0, bar = 0, nextTime = 0, timer = null;
  var playBtn, statusEl, moodSel, volEl, canvas, c2d, raf = null;

  function level() { return volEl.value / 100 * 1.4; }

  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  function t(path) { return window.SiteI18n ? window.SiteI18n.t(path) : path; }

  // iPhone: Web Audio is muted by the silent (ring) switch unless the page says it plays media.
  var unlockEl = null;
  function iosUnlock() {
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) { /* not supported */ }
    if (navigator.audioSession || !/iP(hone|ad|od)/.test(navigator.userAgent)) return;
    // Older iOS: play a silent looping <audio> element so Safari treats the page as media playback.
    if (!unlockEl) {
      var rate = 8000, n = rate / 2, buf = new ArrayBuffer(44 + n), v = new DataView(buf);
      var w = function (o, str) { for (var i = 0; i < str.length; i++) v.setUint8(o + i, str.charCodeAt(i)); };
      w(0, "RIFF"); v.setUint32(4, 36 + n, true); w(8, "WAVEfmt "); v.setUint32(16, 16, true);
      v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true); v.setUint32(28, rate, true);
      v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, "data"); v.setUint32(40, n, true);
      for (var j = 0; j < n; j++) v.setUint8(44 + j, 128);
      unlockEl = new Audio(URL.createObjectURL(new Blob([buf], { type: "audio/wav" })));
      unlockEl.loop = true;
      unlockEl.setAttribute("playsinline", "");
    }
    var pr = unlockEl.play();
    if (pr && pr.catch) pr.catch(function () { /* ignore */ });
  }

  function initAudio() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = level();
    var comp = ctx.createDynamicsCompressor();
    analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.8;
    bus = ctx.createGain();
    bus.connect(comp); comp.connect(master); master.connect(analyser); analyser.connect(ctx.destination);

    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    var d = noiseBuf.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return true;
  }

  // Vinyl crackle: sparse random clicks over a quiet hiss.
  function startCrackle() {
    var len = ctx.sampleRate * 2;
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) {
      d[i] = (Math.random() * 2 - 1) * 0.012;
      if (Math.random() < 0.0006) d[i] += (Math.random() * 2 - 1) * 0.6;
    }
    crackle = ctx.createBufferSource();
    crackle.buffer = buf; crackle.loop = true;
    var hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 1200;
    var g = ctx.createGain(); g.gain.value = 0.35;
    crackle.connect(hp); hp.connect(g); g.connect(master);
    crackle.start();
  }

  function tone(freq, time, dur, type, cutoff, vol) {
    var o = ctx.createOscillator(); o.type = type; o.frequency.value = freq;
    var f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = cutoff;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(vol, time + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    o.connect(f); f.connect(g); g.connect(bus);
    o.start(time); o.stop(time + dur + 0.05);
  }

  function kick(time) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(140, time);
    o.frequency.exponentialRampToValueAtTime(42, time + 0.18);
    g.gain.setValueAtTime(0.7, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.3);
    o.connect(g); g.connect(bus); o.start(time); o.stop(time + 0.32);
  }

  function noiseHit(time, dur, freq, type, vol) {
    var s = ctx.createBufferSource(); s.buffer = noiseBuf;
    var f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq;
    var g = ctx.createGain();
    g.gain.setValueAtTime(vol, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + dur);
    s.connect(f); f.connect(g); g.connect(bus);
    s.start(time, Math.random() * 0.5); s.stop(time + dur + 0.02);
  }

  function scheduleStep(s, time) {
    var m = MOODS[moodName];
    var sixteenth = 60 / m.bpm / 4;
    var chordIdx = bar % m.chords.length;
    var chord = m.chords[chordIdx];

    if (m.kick.indexOf(s) >= 0) kick(time);
    if (m.snare.indexOf(s) >= 0) noiseHit(time, 0.18, 1800, "bandpass", 0.6);
    if (m.hat.indexOf(s) >= 0) noiseHit(time, moodName === "swing" ? 0.12 : 0.04, 8000, "highpass", 0.15);

    if (m.stab.indexOf(s) >= 0) {
      var len = sixteenth * m.chordLen;
      var vol = moodName === "rock" ? 0.13 : 0.12;
      chord.forEach(function (n) { tone(mtof(n), time, len, m.wave, m.cutoff, vol); });
    }

    // bass
    if (m.walk) {
      if (s % 4 === 0) {
        var root = m.bass[chordIdx];
        var walkNotes = [root, root + 4, root + 7, root + 9];
        tone(mtof(walkNotes[s / 4] + 12), time, sixteenth * 3.5, "triangle", 1400, 0.2);
      }
    } else if (s === 0 || s === 8 || (moodName === "rock" && s % 2 === 0)) {
      tone(mtof(m.bass[chordIdx] + 12), time, moodName === "rock" ? sixteenth * 1.8 : sixteenth * 7, "triangle", 1400, 0.2);
    }

    // simple melody on even steps (8 notes per bar)
    if (m.melody && s % 2 === 0) {
      var note = m.melody[(s / 2 + bar * 3) % m.melody.length];
      if (note) tone(mtof(note), time, sixteenth * 2.5, "triangle", 3500, 0.14);
    }
  }

  function scheduler() {
    var m = MOODS[moodName];
    var sixteenth = 60 / m.bpm / 4;
    while (nextTime < ctx.currentTime + 0.12) {
      var swingOffset = (step % 2 === 1) ? sixteenth * m.swing : 0;
      scheduleStep(step, nextTime + swingOffset);
      nextTime += sixteenth;
      step++;
      if (step === 16) { step = 0; bar++; }
    }
  }

  /* ---------- spectrum (LED style, warm colors) ---------- */
  function drawSpectrum() {
    var w = canvas.width, h = canvas.height;
    var cols = 20, rows = 8, cw = w / cols, rh = h / rows;
    c2d.clearRect(0, 0, w, h);
    var data = new Uint8Array(analyser ? analyser.frequencyBinCount : 0);
    if (analyser && playing) analyser.getByteFrequencyData(data);
    for (var c = 0; c < cols; c++) {
      var v = 0;
      if (data.length) {
        var idx = Math.floor(Math.pow(c / cols, 1.6) * (data.length * 0.7));
        v = data[idx] / 255;
      }
      var lit = playing ? Math.max(1, Math.round(v * rows)) : 1;
      for (var r = 0; r < rows; r++) {
        var on = r < lit;
        var hue = 45 - (r / rows) * 50; // gold -> burgundy
        c2d.fillStyle = on ? "hsl(" + hue + ",85%," + (55 - r * 2) + "%)" : "rgba(255,230,200,0.07)";
        c2d.fillRect(c * cw + 1.5, h - (r + 1) * rh + 1.5, cw - 3, rh - 3);
      }
    }
    if (playing) raf = requestAnimationFrame(drawSpectrum);
  }

  /* ---------- controls ---------- */
  function refreshLabels() {
    if (!playBtn) return;
    playBtn.querySelector(".btn__icon").textContent = playing ? "❚❚" : "\u25B6\uFE0E";
    playBtn.querySelector(".btn__label").textContent = playing ? t("ui.pause") : t("ui.play");
    playBtn.setAttribute("aria-pressed", String(playing));
    if (playing) statusEl.textContent = t("ui.nowPlaying") + ": " + t("moods." + moodName);
    else statusEl.textContent = needleDown ? t("ui.stopped") : t("ui.lifted");
  }

  function ensureAudio() {
    iosUnlock();
    if (!ctx && !initAudio()) { statusEl.textContent = t("ui.audioError"); return false; }
    if (ctx.state !== "running" && ctx.resume) {
      ctx.resume().then(null, function () { statusEl.textContent = t("ui.audioError"); });
    }
    return true;
  }

  // Play from the start (needle was lifted) or continue after a pause (needle stays down).
  function start() {
    if (!ensureAudio()) return;
    if (!crackle) startCrackle();
    if (!needleDown) { step = 0; bar = 0; }
    needleDown = true;
    playing = true;
    nextTime = ctx.currentTime + 0.35; // small delay: needle drop
    master.gain.setTargetAtTime(level(), ctx.currentTime, 0.1);
    clearInterval(timer);
    timer = setInterval(scheduler, 25);
    document.body.classList.remove("is-paused");
    document.body.classList.add("is-playing");
    refreshLabels();
    cancelAnimationFrame(raf); drawSpectrum();
  }

  // Pause: the record stops, the needle stays on it.
  function pause() {
    playing = false;
    clearInterval(timer);
    if (ctx && !scratch) ctx.suspend();
    if (unlockEl) unlockEl.pause();
    document.body.classList.remove("is-playing");
    document.body.classList.toggle("is-paused", needleDown);
    refreshLabels();
    drawSpectrum();
  }

  // Lift the needle: stop and return the tonearm; next play starts from the beginning.
  function lift() {
    needleDown = false;
    pause();
    step = 0; bar = 0;
  }

  function toggle() { if (playing) pause(); else start(); }

  /* ---------- scratching the record ---------- */
  function scratchStart() {
    if (!ensureAudio() || scratch) return;
    var src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    var osc = ctx.createOscillator(); osc.type = "sawtooth"; osc.frequency.value = 90;
    var oscGain = ctx.createGain(); oscGain.gain.value = 0.35;
    var filter = ctx.createBiquadFilter(); filter.type = "bandpass"; filter.Q.value = 1.4; filter.frequency.value = 500;
    var gain = ctx.createGain(); gain.gain.value = 0;
    src.connect(filter); osc.connect(oscGain); oscGain.connect(filter); filter.connect(gain); gain.connect(master);
    src.start(); osc.start();
    if (playing) bus.gain.setTargetAtTime(0.25, ctx.currentTime, 0.03); // duck the music while scratching
    scratch = { src: src, osc: osc, filter: filter, gain: gain };
  }

  function scratchMove(speed) { // speed in degrees per second, sign = direction
    if (!scratch) return;
    var v = Math.min(Math.abs(speed), 1500);
    var now = ctx.currentTime;
    scratch.filter.frequency.setTargetAtTime(350 + v * 2.2, now, 0.02);
    scratch.osc.frequency.setTargetAtTime((speed < 0 ? 60 : 90) + v * 0.35, now, 0.02);
    scratch.gain.gain.setTargetAtTime(Math.min(v / 600, 1) * 0.7, now, 0.02);
  }

  function scratchEnd() {
    if (!scratch) return;
    var sc = scratch; scratch = null;
    var now = ctx.currentTime;
    sc.gain.gain.setTargetAtTime(0, now, 0.04);
    sc.src.stop(now + 0.25); sc.osc.stop(now + 0.25);
    bus.gain.setTargetAtTime(1, now, 0.08);
    if (!playing) setTimeout(function () { if (!playing && !scratch) ctx.suspend(); }, 300);
  }

  function setupRecord() {
    var vinyl = document.getElementById("vinyl");
    var platter = vinyl.parentElement;
    var rot = 0, dragging = false, moved = 0, lastA = 0, lastT = 0;
    function angle(e) {
      var r = vinyl.getBoundingClientRect();
      return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI;
    }
    vinyl.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      dragging = true; moved = 0; lastA = angle(e); lastT = performance.now();
      vinyl.setPointerCapture(e.pointerId);
      document.body.classList.add("is-scratching");
    });
    vinyl.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var a = angle(e), d = a - lastA;
      if (d > 180) d -= 360; else if (d < -180) d += 360;
      var now = performance.now(), dt = Math.max(now - lastT, 8);
      moved += Math.abs(d);
      if (moved > 4 && !scratch) scratchStart();
      rot += d;
      platter.style.transform = "rotate(" + rot.toFixed(1) + "deg)";
      scratchMove(d / dt * 1000);
      lastA = a; lastT = now;
    });
    function release() {
      if (!dragging) return;
      dragging = false;
      document.body.classList.remove("is-scratching");
      if (moved <= 4) toggle(); else scratchEnd();
    }
    vinyl.addEventListener("pointerup", release);
    vinyl.addEventListener("pointercancel", release);
    vinyl.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    playBtn = document.getElementById("play-btn");
    statusEl = document.getElementById("status");
    moodSel = document.getElementById("mood");
    volEl = document.getElementById("volume");
    canvas = document.getElementById("spectrum");
    c2d = canvas.getContext("2d");

    playBtn.addEventListener("click", toggle);
    document.getElementById("knob-play").addEventListener("click", toggle);
    document.getElementById("knob-lift").addEventListener("click", lift);
    setupRecord();
    moodSel.addEventListener("change", function () { moodName = moodSel.value; step = 0; bar = 0; refreshLabels(); });
    volEl.addEventListener("input", function () {
      if (master) master.gain.setTargetAtTime(level(), ctx.currentTime, 0.05);
    });
    document.addEventListener("visibilitychange", function () { if (document.hidden && playing) pause(); });
    drawSpectrum();
  });

  // Used by automated tests: is the audio context running and is there any signal?
  function debug() {
    var peak = 0;
    if (analyser) {
      var d = new Uint8Array(analyser.fftSize);
      analyser.getByteTimeDomainData(d);
      for (var i = 0; i < d.length; i++) peak = Math.max(peak, Math.abs(d[i] - 128));
    }
    return { state: ctx ? ctx.state : "none", playing: playing, needleDown: needleDown, scratching: !!scratch, mood: moodName, peak: peak };
  }

  window.Player = { refreshLabels: refreshLabels, debug: debug };
})();
