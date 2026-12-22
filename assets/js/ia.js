/* Copiar los ejemplos de pregunta de la página de IA */
(function () {
  "use strict";
  var T = { en: ["Copied", "Text selected"], pt: ["Copiado", "Texto selecionado"] }[document.documentElement.lang.slice(0, 2)] || ["Copiado", "Texto seleccionado"];
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".ia-copy");
    if (!b) return;
    var original = b.getAttribute("data-label") || b.textContent;
    b.setAttribute("data-label", original);
    var show = function (t) {
      b.textContent = t;
      clearTimeout(b._t);
      b._t = setTimeout(function () { b.textContent = original; }, 2200);
    };
    var p = b.parentNode.querySelector("p");
    var select = function () {
      var r = document.createRange(), s = window.getSelection();
      r.selectNodeContents(p); s.removeAllRanges(); s.addRange(r);
      show(T[1]);
    };
    if (!navigator.clipboard) { select(); return; }
    navigator.clipboard.writeText(p.textContent.trim()).then(function () { show(T[0]); }, select);
  });
})();
