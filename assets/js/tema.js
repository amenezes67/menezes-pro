/* Modo día / noche (EN/ES/PT).
   - Se carga en <head> sin "defer" para aplicar el tema antes de pintar la página.
   - Por defecto el sitio es oscuro; la elección se guarda en localStorage ("mp_theme").
   - El botón se inserta junto al selector de idioma. */
(function () {
  "use strict";
  var KEY = "mp_theme", root = document.documentElement;
  var T = {
    en: { light: "Switch to light mode", dark: "Switch to dark mode" },
    es: { light: "Cambiar a modo claro", dark: "Cambiar a modo oscuro" },
    pt: { light: "Mudar para modo claro", dark: "Mudar para modo escuro" }
  };
  var t = T[(root.lang || "en").slice(0, 2).toLowerCase()] || T.en;
  var SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.2A8.2 8.2 0 0 1 9.8 4 8.2 8.2 0 1 0 20 14.2z"/></svg>';
  var btn = null;

  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function isLight() { return root.getAttribute("data-theme") === "light"; }

  function apply(theme) {
    root.setAttribute("data-theme", theme === "light" ? "light" : "dark");
    paint();
  }

  // Botón y barra del navegador móvil, según el tema activo
  function paint() {
    var light = isLight();
    Array.prototype.forEach.call(document.querySelectorAll('meta[name="theme-color"]'), function (m) {
      m.setAttribute("content", light ? "#f2f2f2" : "#000000");
    });
    if (!btn) return;
    var label = light ? t.dark : t.light;
    btn.innerHTML = light ? MOON : SUN;
    btn.setAttribute("aria-label", label);
    btn.title = label;
  }

  function init() {
    var lang = document.querySelector(".svc-lang, .language-selector");
    if (lang) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mp-theme";
      btn.addEventListener("click", function () {
        var next = isLight() ? "dark" : "light";
        try { localStorage.setItem(KEY, next); } catch (e) {}
        apply(next);
      });
      lang.parentNode.insertBefore(btn, lang);
    }
    paint();
  }

  apply(saved());
  // Mantener iguales las pestañas abiertas y las páginas recuperadas con "atrás"
  window.addEventListener("storage", function (e) { if (e.key === KEY) apply(e.newValue); });
  window.addEventListener("pageshow", function (e) { if (e.persisted) apply(saved()); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
