/* Navegación por niveles de servicios. La tarjeta se abre y después cambia la página.
   Sin JavaScript, los enlaces funcionan como enlaces normales. */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var body = document.body;

  // Entrada: la página aparece con un desvanecido suave
  if (!reduce && body.classList.contains("svc")) {
    body.classList.add("svc-arriving");
    setTimeout(function () { body.classList.remove("svc-arriving"); }, 400);
  }

  function go(href) {
    if (reduce) { window.location.href = href; return; }
    setTimeout(function () { window.location.href = href; }, 400);
  }

  // Abrir una tarjeta: se expande hasta ocupar la pantalla y luego navega
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest("a[data-open]");
    if (!a) return;
    e.preventDefault();
    var card = a.closest(".svc-card");
    var href = a.getAttribute("href");
    if (reduce || !card) { window.location.href = href; return; }

    var r = card.getBoundingClientRect();
    card.style.top = r.top + "px";
    card.style.left = r.left + "px";
    card.style.width = r.width + "px";
    card.style.height = r.height + "px";
    card.classList.add("svc-opening");
    body.classList.add("svc-leaving");
    // Siguiente cuadro: llevar la tarjeta a pantalla completa
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        card.style.top = "0px";
        card.style.left = "0px";
        card.style.width = "100vw";
        card.style.height = "100vh";
      });
    });
    go(href);
  });

  // Volver: usa el historial si existe; si no, el enlace del nivel superior
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("a[data-back]");
    if (!b || reduce) return;
    if (history.length > 1 && document.referrer.indexOf(location.origin) === 0) {
      e.preventDefault();
      body.classList.add("svc-leaving");
      setTimeout(function () { history.back(); }, 250);
    }
  });
})();
