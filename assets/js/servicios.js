/* Servicios (2 niveles): las tarjetas se despliegan en su lugar.
   Sin JavaScript, las tarjetas quedan visibles y cerradas. */
(function () {
  "use strict";
  var body = document.body;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Entrada desde el inicio: desvanecido suave de la página
  if (!reduce && body.classList.contains("svc")) {
    body.classList.add("svc-arriving");
    setTimeout(function () { body.classList.remove("svc-arriving"); }, 400);
  }

  // Desplegar / plegar una tarjeta
  document.addEventListener("click", function (e) {
    var head = e.target.closest && e.target.closest(".svc-head");
    if (!head) return;
    var card = head.closest(".svc-area");
    var open = card.classList.toggle("is-open");
    head.setAttribute("aria-expanded", open ? "true" : "false");
    if (open && !reduce) {
      // Al abrir, asegurar que el panel quede visible
      setTimeout(function () {
        var r = card.getBoundingClientRect();
        if (r.bottom > window.innerHeight) window.scrollBy({ top: r.bottom - window.innerHeight + 24, behavior: "smooth" });
      }, 300);
    }
  });

  // Volver: usa el historial si viene del mismo sitio
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("a[data-back]");
    if (!b || reduce) return;
    if (history.length > 1 && document.referrer.indexOf(location.origin) === 0) {
      e.preventDefault();
      history.back();
    }
  });

  // Filtro de Conocimiento: muestra solo la categoría elegida, sin cambiar de página
  document.addEventListener("click", function (e) {
    var f = e.target.closest && e.target.closest("[data-filter]");
    if (!f) return;
    var cat = f.getAttribute("data-filter");
    var group = f.parentNode;
    Array.prototype.forEach.call(group.querySelectorAll("[data-filter]"), function (b) {
      b.setAttribute("aria-pressed", b === f ? "true" : "false");
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-kn] [data-cat]"), function (c) {
      c.hidden = !(cat === "all" || c.getAttribute("data-cat") === cat);
    });
  });

  // Carrusel de la portada: desplazar una tarjeta a la vez
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-carousel-prev],[data-carousel-next]");
    if (!b) return;
    var track = document.querySelector("[data-carousel]");
    if (!track) return;
    var step = track.firstElementChild ? track.firstElementChild.getBoundingClientRect().width + 1 : 300;
    track.scrollBy({ left: b.hasAttribute("data-carousel-next") ? step : -step, behavior: reduce ? "auto" : "smooth" });
  });
})();
