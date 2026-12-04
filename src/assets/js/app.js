/* Site logic: language switching, rendering lists from i18n.js, menu, contact form. */
(function () {
  "use strict";

  var LANGS = ["kk", "ru", "en"];
  var STORE_KEY = "site-lang";
  var dict = window.I18N;
  var cfg = window.SITE_CONFIG;
  var current = "en";
  // Original cover designs for the record shelf (drawn in CSS, no real album art)
  var COVERS = ["numetal", "rock", "postpunk", "classics", "study"];
  // Book spine colours (the last one is black, like my Agatha Christie series)
  var SPINES = [
    { bg: "#6b2430", h: 92 }, { bg: "#a8642b", h: 84 }, { bg: "#c9a24a", h: 78 },
    { bg: "#3f4a36", h: 95 }, { bg: "#2f3d4f", h: 88 }, { bg: "#7c3a5a", h: 90 },
    { bg: "#4a2a1f", h: 97 }, { bg: "#8c6a3c", h: 90 }, { bg: "#1c1716", h: 100 }
  ];
  var boxOrder = [], boxPos = -1, openBook = -1;

  function get(obj, path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, obj);
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function safeStore(action, value) {
    try {
      if (action === "get") return localStorage.getItem(STORE_KEY);
      localStorage.setItem(STORE_KEY, value);
    } catch (e) { /* storage blocked: language just is not remembered */ }
    return null;
  }

  function pickInitialLang() {
    var fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(fromUrl) >= 0) return fromUrl;
    var saved = safeStore("get");
    if (LANGS.indexOf(saved) >= 0) return saved;
    var nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return LANGS.indexOf(nav) >= 0 ? nav : "en";
  }

  /* ---------- render lists ---------- */
  function renderLists(t) {
    var subj = document.getElementById("subjects-list");
    subj.replaceChildren();
    t.subjects.list.forEach(function (s, i) {
      var li = el("li", "subject reveal");
      var disc = el("span", "subject__disc");
      disc.setAttribute("aria-hidden", "true");
      disc.textContent = String(i + 1).padStart(2, "0");
      var body = el("div", "subject__body");
      var h = el("h3", null, s.name);
      if (s.now) { var tag = el("span", "tag", t.subjects.nowTag); h.appendChild(document.createTextNode(" ")); h.appendChild(tag); }
      body.appendChild(h);
      body.appendChild(el("p", null, s.text));
      li.appendChild(disc); li.appendChild(body);
      subj.appendChild(li);
    });

    fillSimple("hobbies", t.activities.hobbies);
    fillSimple("achievements", t.activities.ach);
    fillSimple("extra", t.activities.extra);
    fillSimple("skills", t.projects.skills);

    var shelf = document.getElementById("shelf");
    shelf.replaceChildren();
    t.activities.shelf.forEach(function (r, i) {
      var li = el("li", "record reveal");
      var b = el("div", "record__btn");
      var cover = COVERS[i % COVERS.length];
      var sleeve = el("span", "record__sleeve cover--" + cover); sleeve.setAttribute("aria-hidden", "true");
      var disc = el("span", "record__disc disc--" + cover); disc.setAttribute("aria-hidden", "true");
      var g = el("span", "record__genre", r.genre);
      var bands = el("span", "record__bands", r.bands);
      b.appendChild(sleeve); b.appendChild(disc); b.appendChild(g); b.appendChild(bands);
      li.appendChild(b);
      shelf.appendChild(li);
    });

    renderGallery("gallery", t.activities.gallery);
    renderGallery("drawings", t.extras.drawings);
    renderBooks(t.extras);
    renderBox(t.extras, false);

    var pr = document.getElementById("projects-list");
    pr.replaceChildren();
    t.projects.list.forEach(function (p) {
      var li = el("li", "project reveal");
      li.appendChild(el("p", "project__tag", p.tag));
      li.appendChild(el("h3", null, p.name));
      li.appendChild(el("p", null, p.text));
      if (p.link && cfg[p.link]) {
        var a = el("a", "project__link", p.linkText + " →");
        a.href = cfg[p.link]; a.target = "_blank"; a.rel = "noopener noreferrer";
        li.appendChild(a);
      }
      pr.appendChild(li);
    });

    var pl = document.getElementById("plans-list");
    pl.replaceChildren();
    t.plans.list.forEach(function (p) {
      var li = el("li", "timeline__item reveal");
      li.appendChild(el("span", "timeline__when", p.when));
      li.appendChild(el("p", null, p.what));
      pl.appendChild(li);
    });
  }

  /* ---------- galleries with lightbox ---------- */
  function renderGallery(id, items) {
    var gal = document.getElementById(id);
    gal.replaceChildren();
    items.forEach(function (g) {
      var li = el("li", "photo reveal" + (g.wide ? " photo--wide" : ""));
      var fig = el("figure");
      var btn = el("button", "photo__zoom");
      btn.type = "button";
      var img = el("img");
      img.src = g.src; img.alt = g.alt; img.decoding = "async";
      btn.appendChild(img);
      btn.addEventListener("click", function () { openLightbox(g); });
      fig.appendChild(btn);
      fig.appendChild(el("figcaption", null, g.cap));
      li.appendChild(fig);
      gal.appendChild(li);
    });
  }

  function openLightbox(g) {
    var box = document.getElementById("lightbox");
    var img = el("img");
    img.src = g.src; img.alt = g.alt;
    document.getElementById("lightbox-frame").replaceChildren(img);
    document.getElementById("lightbox-cap").textContent = g.cap;
    if (box.showModal) box.showModal(); else window.open(g.src, "_blank", "noopener");
  }

  function setupLightbox() {
    var box = document.getElementById("lightbox");
    document.getElementById("lightbox-close").addEventListener("click", function () { box.close(); });
    box.addEventListener("click", function (e) { if (e.target === box) box.close(); }); // click on backdrop
  }

  /* ---------- book shelf ---------- */
  function renderBooks(x) {
    var ul = document.getElementById("books");
    ul.replaceChildren();
    x.books.forEach(function (bk, i) {
      var li = el("li", "book");
      var b = el("button", "book__spine" + (i === openBook ? " is-out" : ""));
      b.type = "button";
      b.setAttribute("aria-pressed", String(i === openBook));
      b.style.setProperty("--spine", SPINES[i % SPINES.length].bg);
      b.style.setProperty("--h", SPINES[i % SPINES.length].h + "%");
      b.appendChild(el("span", "book__title", bk.title));
      b.appendChild(el("span", "book__author", bk.author));
      b.addEventListener("click", function () {
        openBook = openBook === i ? -1 : i;
        renderBooks(x);
        var again = ul.querySelectorAll(".book__spine")[i];
        if (again) again.focus();
      });
      li.appendChild(b);
      ul.appendChild(li);
    });
    var note = document.getElementById("book-note");
    if (openBook >= 0) {
      var bk = x.books[openBook];
      note.replaceChildren(el("strong", null, bk.title + " - " + bk.author), document.createElement("br"), document.createTextNode(bk.line));
    } else {
      note.textContent = "";
    }
  }

  /* ---------- blind box ---------- */
  function shuffle(n) {
    var a = [];
    for (var i = 0; i < n; i++) a.push(i);
    for (var j = n - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)); var tmp = a[j]; a[j] = a[k]; a[k] = tmp; }
    return a;
  }

  function renderBox(x, advance) {
    var total = x.facts.length;
    if (boxOrder.length !== total) { boxOrder = shuffle(total); boxPos = -1; }
    var factEl = document.getElementById("box-fact");
    var countEl = document.getElementById("box-count");
    var label = document.querySelector("#box-btn .blindbox__label");
    var restarted = false;
    if (advance) {
      boxPos++;
      if (boxPos >= total) { boxOrder = shuffle(total); boxPos = 0; restarted = true; }
    }
    if (boxPos >= 0) {
      factEl.textContent = (restarted ? x.boxAll + " " : "") + x.facts[boxOrder[boxPos]];
      countEl.textContent = x.boxCount.replace("{n}", String(boxPos + 1)).replace("{total}", String(total));
      label.textContent = x.boxAgain;
    } else {
      factEl.textContent = ""; countEl.textContent = ""; label.textContent = x.boxOpen;
    }
  }

  function setupBox() {
    var btn = document.getElementById("box-btn");
    var wrap = document.getElementById("blindbox");
    btn.addEventListener("click", function () {
      if (wrap.classList.contains("is-shaking")) return;
      wrap.classList.remove("is-open");
      wrap.classList.add("is-shaking");
      var delay = prefersReduced() ? 0 : 650;
      setTimeout(function () {
        wrap.classList.remove("is-shaking");
        wrap.classList.add("is-open");
        renderBox(dict[current].extras, true);
      }, delay);
    });
  }

  /* ---------- lamp (dim mode) ---------- */
  function setupLamp() {
    var btn = document.querySelector("[data-testid=lamp-toggle]");
    var saved = null;
    try { saved = localStorage.getItem("site-lamp"); } catch (e) { /* ignore */ }
    function set(on, remember) {
      document.documentElement.classList.toggle("is-dim", !on);
      btn.setAttribute("aria-pressed", String(on));
      if (remember) { try { localStorage.setItem("site-lamp", on ? "on" : "off"); } catch (e) { /* ignore */ } }
    }
    set(saved !== "off", false);
    btn.addEventListener("click", function () {
      set(btn.getAttribute("aria-pressed") !== "true", true);
      btn.classList.remove("is-swinging"); void btn.offsetWidth; btn.classList.add("is-swinging");
    });
  }

  /* ---------- hints for the lamp and the snow button ----------
     Each hint is shown on every visit until the visitor has used that control once. */
  function setupHints() {
    function used(name) { try { return localStorage.getItem("site-used-" + name) === "1"; } catch (e) { return false; } }
    function markUsed(name) { try { localStorage.setItem("site-used-" + name, "1"); } catch (e) { /* ignore */ } }
    var lamp = document.getElementById("hint-lamp");
    var snow = document.getElementById("hint-snow");
    var snowBtn = document.querySelector("[data-testid=snow-toggle]");
    var lampBtn = document.querySelector("[data-testid=lamp-toggle]");

    function placeSnowHint() {
      var r = snowBtn.getBoundingClientRect();
      snow.style.top = Math.round(r.bottom + 12) + "px";
      snow.style.right = Math.max(8, Math.round(window.innerWidth - r.right - 6)) + "px";
    }
    function hide(el) {
      if (el.hidden) return;
      el.classList.remove("is-shown");
      setTimeout(function () { el.hidden = true; }, 600);
      if (el === snow) window.removeEventListener("resize", placeSnowHint);
    }

    setTimeout(function () {
      if (!used("lamp")) lamp.hidden = false;
      // the snow hint only makes sense while snow is falling
      if (!used("snow") && snowBtn.getAttribute("aria-pressed") === "true") {
        snow.hidden = false; placeSnowHint(); window.addEventListener("resize", placeSnowHint);
      }
      requestAnimationFrame(function () {
        if (!lamp.hidden) lamp.classList.add("is-shown");
        if (!snow.hidden) snow.classList.add("is-shown");
      });
      setTimeout(function () { hide(lamp); hide(snow); }, 9000);
    }, 1200);

    lampBtn.addEventListener("click", function () { markUsed("lamp"); hide(lamp); });
    snowBtn.addEventListener("click", function () { markUsed("snow"); hide(snow); });
  }

  function fillSimple(id, items) {
    var ul = document.getElementById(id);
    ul.replaceChildren();
    items.forEach(function (x) { ul.appendChild(el("li", null, x)); });
  }

  /* ---------- apply language ---------- */
  function applyLang(lang) {
    var t = dict[lang];
    if (!t) return;
    current = lang;
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t.meta.description);

    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      var v = get(t, n.getAttribute("data-i18n"));
      if (typeof v === "string") n.textContent = v;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (n) {
      n.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":");
        var v = get(t, p[1]);
        if (typeof v === "string") n.setAttribute(p[0], v);
      });
    });

    renderLists(t);
    clearFormErrors();

    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });

    safeStore("set", lang);
    var url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);

    if (window.Player) window.Player.refreshLabels();
  }

  /* ---------- mobile menu ---------- */
  function setupMenu() {
    var btn = document.querySelector(".menu-btn");
    var nav = document.getElementById("site-nav");
    function close() { btn.setAttribute("aria-expanded", "false"); nav.classList.remove("is-open"); }
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    });
    nav.addEventListener("click", function (e) { if (e.target.tagName === "A") close(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { close(); btn.focus(); }
    });
  }

  /* ---------- active nav ---------- */
  function setupActiveNav() {
    if (!("IntersectionObserver" in window)) return;
    var links = {};
    document.querySelectorAll(".nav a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].removeAttribute("aria-current"); });
          links[en.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { obs.observe(s); });
  }

  function prefersReduced() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /* ---------- contact form ---------- */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function clearFormErrors() {
    document.querySelectorAll(".field__err").forEach(function (p) { p.textContent = ""; });
    document.querySelectorAll(".form [aria-invalid]").forEach(function (f) { f.removeAttribute("aria-invalid"); });
    var ok = document.getElementById("form-ok");
    if (ok) ok.textContent = "";
  }

  function setupForm() {
    var form = document.getElementById("contact-form");
    if (!cfg.contactEmail) return; // no public e-mail configured: keep form hidden
    form.hidden = false;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var c = dict[current].contact;
      clearFormErrors();
      var name = form.elements.name, email = form.elements.email, msg = form.elements.message;
      var errors = [];
      function fail(field, text) { field.setAttribute("aria-invalid", "true"); document.getElementById(field.id + "-err").textContent = text; errors.push(field); }

      if (!name.value.trim()) fail(name, c.errRequired);
      if (!email.value.trim()) fail(email, c.errRequired);
      else if (!EMAIL_RE.test(email.value.trim())) fail(email, c.errEmail);
      var m = msg.value.trim();
      if (!m) fail(msg, c.errRequired);
      else if (m.length < 10) fail(msg, c.errShort);
      else if (m.length > 1000) fail(msg, c.errLong);

      if (errors.length) { errors[0].focus(); return; }

      var subject = "Website message from " + name.value.trim();
      var body = m + "\n\n- " + name.value.trim() + " <" + email.value.trim() + ">";
      document.getElementById("form-ok").textContent = c.ok;
      location.href = "mailto:" + cfg.contactEmail + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }

  /* ---------- init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    if (!dict || !cfg) return;
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () { applyLang(b.dataset.lang); });
    });
    var gh = document.getElementById("github-link");
    if (gh) gh.href = cfg.github;
    var ig = document.getElementById("instagram-link");
    if (ig && cfg.instagram) { ig.href = cfg.instagram; ig.hidden = false; }
    setupMenu();
    setupForm();
    setupLightbox();
    setupBox();
    setupLamp();
    setupHints();
    applyLang(pickInitialLang());
    setupActiveNav();
  });

  window.SiteI18n = { t: function (path) { return get(dict[current], path); } };
})();
