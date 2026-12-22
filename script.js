(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme toggle ---------- */
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  function applyTheme(theme, persist) {
    root.dataset.theme = theme;
    if (themeMeta) themeMeta.setAttribute("content", theme === "dark" ? "#0a1013" : "#f7f6f1");
    var btn = document.querySelector("[data-theme-toggle]");
    if (btn) btn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    if (persist) {
      try { localStorage.setItem("pm-theme", theme); } catch (e) {}
    }
  }
  applyTheme(root.dataset.theme || "light", false);
  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
    });
  });

  /* ---------- Mobile nav ---------- */
  var navToggle = document.querySelector("[data-nav-toggle]");
  var navLinks = document.getElementById("nav-links");
  function setMenu(open) {
    if (!navToggle || !navLinks) return;
    navLinks.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      setMenu(!navLinks.classList.contains("is-open"));
    });
    navLinks.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navLinks.classList.contains("is-open")) {
        setMenu(false);
        navToggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) setMenu(false);
    });
  }

  /* ---------- Header state, progress bar, active nav ---------- */
  var header = document.querySelector("[data-header]");
  var progress = document.querySelector("[data-scroll-progress]");
  var sectionIds = ["build", "work", "ai", "experience", "skills", "contact"];
  var navAnchors = Array.prototype.slice.call(document.querySelectorAll("#nav-links a"));
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 8);

    if (progress) {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progress.style.transform = "scaleX(" + ratio + ")";
    }

    var current = "";
    for (var i = 0; i < sectionIds.length; i++) {
      var sec = document.getElementById(sectionIds[i]);
      if (sec && sec.getBoundingClientRect().top <= 140) current = sectionIds[i];
    }
    navAnchors.forEach(function (a) {
      var isActive = a.getAttribute("href") === "#" + current;
      a.classList.toggle("is-active", isActive);
      if (isActive) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach(function (el) {
      if (!el.classList.contains("is-visible")) revealObserver.observe(el);
    });
  }

  /* ---------- AI pillar tabs + diagram highlight ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".ai-tab"));
  var panels = Array.prototype.slice.call(document.querySelectorAll(".ai-panel"));
  var flowNodes = Array.prototype.slice.call(document.querySelectorAll(".flow-node"));

  function selectPillar(pillar, focusTab) {
    tabs.forEach(function (tab) {
      var active = tab.dataset.pillar === pillar;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && focusTab) tab.focus();
    });
    panels.forEach(function (panel) {
      panel.hidden = panel.dataset.panel !== pillar;
    });
    flowNodes.forEach(function (node) {
      var pillars = (node.dataset.pillars || "").split(/\s+/);
      var lit = pillars.indexOf(pillar) !== -1;
      node.classList.toggle("is-lit", lit);
      node.classList.toggle("is-dim", !lit);
    });
  }

  if (tabs.length) {
    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        selectPillar(tab.dataset.pillar, false);
      });
      tab.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % tabs.length;
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (index - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = tabs.length - 1;
        if (next !== null) {
          e.preventDefault();
          selectPillar(tabs[next].dataset.pillar, true);
        }
      });
    });
    selectPillar("sdlc", false);
  }

  /* ---------- Copy email ---------- */
  document.querySelectorAll("[data-copy-email]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var email = btn.getAttribute("data-copy-email");
      var note = document.querySelector("[data-copy-note]");
      function show(message) {
        if (!note) return;
        note.textContent = message;
        window.setTimeout(function () { note.textContent = ""; }, 2400);
      }
      function fallback() {
        try {
          var ta = document.createElement("textarea");
          ta.value = email;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          var ok = document.execCommand("copy");
          document.body.removeChild(ta);
          show(ok ? "Copied ✓" : "Copy failed — use the email link");
        } catch (e) {
          show("Copy failed — use the email link");
        }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () { show("Copied ✓"); }, fallback);
      } else {
        fallback();
      }
    });
  });

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
