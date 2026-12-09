(function () {
  "use strict";

  var root = document.documentElement;
  var THEME_KEY = "tramitespdf_theme";

  /* 1. Tema claro / oscuro sin cookies */
  function getEffectiveTheme() {
    var attr = root.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") return attr;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function updateThemeButton() {
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      var current = getEffectiveTheme();
      var labelText = current === "dark" ? "Claro" : "Oscuro";
      var textEl = btn.querySelector(".theme-label");
      if (textEl) textEl.textContent = labelText;
      btn.setAttribute("aria-label", labelText + ": cambiar tema de color");
    }
  }

  function applyTheme(theme) {
    if (theme === "light" || theme === "dark") {
      root.setAttribute("data-theme", theme);
    } else if (root.hasAttribute("data-theme")) {
      root.removeAttribute("data-theme");
    }
    updateThemeButton();
  }

  try {
    var savedTheme = sessionStorage.getItem(THEME_KEY);
    if (savedTheme === "light" || savedTheme === "dark") {
      applyTheme(savedTheme);
    } else {
      updateThemeButton();
    }
  } catch (e) {
    updateThemeButton();
  }

  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = getEffectiveTheme() === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        sessionStorage.setItem(THEME_KEY, next);
      } catch (e) {}
    });
  }

  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () {
      if (!root.hasAttribute("data-theme")) applyTheme(null);
    });
  }

  /* 2. Navegación móvil */
  var menuBtn = document.querySelector(".menu-toggle");
  var siteNav = document.getElementById("site-nav");
  if (menuBtn && siteNav) {
    function setMenu(open) {
      menuBtn.setAttribute("aria-expanded", String(open));
      siteNav.setAttribute("data-open", String(open));
    }

    menuBtn.addEventListener("click", function () {
      var isOpen = menuBtn.getAttribute("aria-expanded") === "true";
      setMenu(!isOpen);
    });

    siteNav.addEventListener("click", function (ev) {
      if (ev.target && ev.target.tagName === "A") setMenu(false);
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuBtn.focus();
      }
    });

    document.addEventListener("click", function (ev) {
      if (
        menuBtn.getAttribute("aria-expanded") === "true" &&
        !siteNav.contains(ev.target) &&
        !menuBtn.contains(ev.target)
      ) {
        setMenu(false);
      }
    });
  }

  /* 3. Simulador interactivo de DNI protegido */
  var dniSheet = document.getElementById("dni-a4-sheet");
  var dniBtns = document.querySelectorAll("[data-dni-preset]");
  if (dniSheet && dniBtns.length) {
    var watermarkEls = document.querySelectorAll(".js-dni-wm");
    var mrzNote = document.getElementById("dni-mrz-note");
    var aepdNote = document.getElementById("dni-aepd-note");
    var bancoNote = document.getElementById("dni-banco-note");
    var exposedNote = document.getElementById("dni-exposed-note");

    var presetCopy = {
      alquiler: {
        wm: "SOLO PARA ALQUILER · INMOBILIARIA · 09/12/2026 · NO VÁLIDO PARA OTROS USOS",
        mrz: true,
        aepd: false,
        banco: false,
        exposed: false
      },
      empleo: {
        wm: "SOLO PARA PROCESO DE SELECCIÓN · 09/12/2026 · NO VÁLIDO PARA OTROS USOS",
        mrz: true,
        aepd: false,
        banco: false,
        exposed: false
      },
      hotel: {
        wm: "SOLO REGISTRO VIAJERO · 09/12/2026 · NO CONSERVAR COPIA",
        mrz: false,
        aepd: true,
        banco: false,
        exposed: false
      },
      banco: {
        wm: "",
        mrz: false,
        aepd: false,
        banco: true,
        exposed: false
      },
      "sin-proteger": {
        wm: "",
        mrz: false,
        aepd: false,
        banco: false,
        exposed: true
      }
    };

    dniBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var preset = btn.getAttribute("data-dni-preset");
        var cfg = presetCopy[preset];
        if (!cfg) return;

        dniBtns.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        dniSheet.setAttribute("data-active-preset", preset);
        if (watermarkEls.length && cfg.wm) {
          watermarkEls.forEach(function (el) {
            el.textContent = cfg.wm;
          });
        }
        if (mrzNote) mrzNote.hidden = !cfg.mrz;
        if (aepdNote) aepdNote.hidden = !cfg.aepd;
        if (bancoNote) bancoNote.hidden = !cfg.banco;
        if (exposedNote) exposedNote.hidden = !cfg.exposed;
      });
    });
  }

  /* 4. Selector interactivo de compresión por sede */
  var sedeMeter = document.getElementById("sede-meter");
  var sedeBtns = document.querySelectorAll("[data-sede-btn]");
  if (sedeMeter && sedeBtns.length) {
    var beforeEl = document.getElementById("sede-before");
    var afterEl = document.getElementById("sede-after");
    var captionEl = document.getElementById("sede-caption");
    var tableRows = document.querySelectorAll("[data-sede-row]");

    var sedeData = {
      dgt: {
        before: "8,42 MB",
        after: "1,74 MB (−79 %)",
        caption: "Ajustado al límite de la DGT (2 MB) · Resolución legible ≥ 150 ppp · PDF plano estándar."
      },
      madrid: {
        before: "8,42 MB",
        after: "3,48 MB (−59 %)",
        caption: "Ajustado al límite de la Comunidad de Madrid (4 MB) · Texto nítido y sin carteras PDF."
      },
      ccaa: {
        before: "8,42 MB",
        after: "4,35 MB (−48 %)",
        caption: "Ajustado a Andalucía, Cataluña y País Vasco (5 MB) · Archivo válido para sede autonómica."
      },
      mercurio: {
        before: "8,42 MB",
        after: "5,38 MB (−36 %)",
        caption: "Ajustado a Extranjería — Mercurio (6 MB) · Conserva la legibilidad de tasas y contratos."
      },
      reg: {
        before: "14,60 MB",
        after: "8,52 MB (−42 %)",
        caption: "Ajustado a REG, SEPE, Seguridad Social y Becas (10 MB) · Sin superar el tamaño por fichero."
      }
    };

    sedeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-sede-btn");
        var data = sedeData[key];
        if (!data) return;

        sedeBtns.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        sedeMeter.setAttribute("data-sede", key);
        if (beforeEl) beforeEl.textContent = data.before;
        if (afterEl) afterEl.textContent = data.after;
        if (captionEl) captionEl.textContent = data.caption;

        tableRows.forEach(function (row) {
          row.classList.toggle("is-highlighted", row.getAttribute("data-sede-row") === key);
        });
      });
    });
  }

  /* 5. Selector de ejemplo para Ocultar datos / IA */
  var redactBox = document.getElementById("ai-doc-specimen");
  var redactBtns = document.querySelectorAll("[data-redact-btn]");
  if (redactBox && redactBtns.length) {
    redactBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-redact-btn");
        redactBtns.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        redactBox.setAttribute("data-redact-mode", mode);
      });
    });
  }
})();
