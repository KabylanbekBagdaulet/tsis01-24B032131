"use strict";

(function () {
  var STORAGE_KEY_LANG = "portfolio-lang";
  var STORAGE_KEY_THEME = "portfolio-theme";

  function safeGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      /* storage unavailable */
    }
  }

  function getByPath(obj, path) {
    if (Object.prototype.hasOwnProperty.call(obj, path)) return obj[path];
    return path.split(".").reduce(function (acc, part) {
      return acc ? acc[part] : undefined;
    }, obj);
  }

  function resolveLang() {
    var saved = safeGet(STORAGE_KEY_LANG);
    if (saved === "kk" || saved === "ru" || saved === "en") return saved;
    return "kk";
  }

  function resolveTheme() {
    var saved = safeGet(STORAGE_KEY_THEME);
    if (saved === "light" || saved === "dark") return saved;
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  /* ---------- i18n ---------- */

  var langButtons = Array.prototype.slice.call(document.querySelectorAll("[data-lang]"));

  function applyLanguage(lang) {
    var dict = I18N[lang];
    if (!dict) return;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = getByPath(dict, el.getAttribute("data-i18n"));
      if (typeof value === "string") {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var value = getByPath(dict, el.getAttribute("data-i18n-alt"));
      if (typeof value === "string") {
        el.setAttribute("alt", value);
        el.setAttribute("aria-label", value);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var value = getByPath(dict, el.getAttribute("data-i18n-aria"));
      if (typeof value === "string") {
        el.setAttribute("aria-label", value);
      }
    });

    document.documentElement.lang = lang;
    if (typeof dict.metaTitle === "string") {
      document.title = dict.metaTitle;
    }
    var metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription && typeof dict.metaDescription === "string") {
      metaDescription.setAttribute("content", dict.metaDescription);
    }

    langButtons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });

    safeSet(STORAGE_KEY_LANG, lang);
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  /* ---------- theme ---------- */

  var themeToggle = document.querySelector(".theme-toggle");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    safeSet(STORAGE_KEY_THEME, theme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  /* ---------- mobile menu ---------- */

  var menuToggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");

  function setMenu(open) {
    if (!menuToggle || !nav) return;
    document.body.classList.toggle("nav-open", open);
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      var open = !document.body.classList.contains("nav-open");
      setMenu(open);
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setMenu(false);
    });

    document.addEventListener("click", function (event) {
      if (!document.body.classList.contains("nav-open")) return;
      if (!event.target.closest(".site-header")) setMenu(false);
    });
  }

  /* ---------- active nav link ---------- */

  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-nav a[href^='#']"));
  var sections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  function updateActiveNav() {
    var scrollPos = window.scrollY + 120;
    var activeId = null;
    sections.forEach(function (section) {
      if (section.offsetTop <= scrollPos) activeId = section.id;
    });
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + activeId);
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  /* ---------- reveal on scroll ---------- */

  var revealElements = document.querySelectorAll(".reveal");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach(function (el) {
      el.classList.add("visible");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- init ---------- */

  applyTheme(resolveTheme());
  applyLanguage(resolveLang());
})();
