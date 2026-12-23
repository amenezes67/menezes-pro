/* PDF de la autoevaluación OPM3® — Menezes.PRO
   Se carga solo al pedir el PDF, después de jsPDF (assets/vendor/jspdf, licencia MIT).
   window.OPM3PDF(modelo) devuelve una promesa con la función que descarga el archivo.
   El documento se arma por completo en el navegador. */
(function () {
  "use strict";
  var LOGO = "/assets/img/ui/logo-horizontal-light.png", RATIO = 666 / 228;
  var W = 210, H = 297, M = 18, BOTTOM = H - 30, GOLD = [198, 167, 106], DARK = [119, 91, 36], INK = [30, 30, 30], GREY = [105, 104, 98], LINE = [214, 211, 203];

  function image(src) {
    return new Promise(function (ok, fail) {
      var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { fail(new Error(src)); }; i.src = src;
    });
  }
  /* Las fuentes incluidas en el PDF cubren el alfabeto latino occidental; lo demás se reemplaza */
  function safe(s) { return String(s).normalize("NFC").replace(/[^\x20-\x7e\u00a0-\u00ff\u2013\u2014\u2018\u2019\u201c\u201d\u2026\u20ac]/g, function (c) { var b = c.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); return /^[\x20-\x7e]+$/.test(b) ? b : "?"; }); }

  window.OPM3PDF = function (m) {
    return image(LOGO).then(function (logo) {
      var E = m.labels, R = E.rep, doc = new window.jspdf.jsPDF({ unit: "mm", format: "a4", compress: true }), y = M;
      function font(size, color, bold) { doc.setFont("helvetica", bold ? "bold" : "normal"); doc.setFontSize(size); doc.setTextColor(color[0], color[1], color[2]); }
      function lh(size) { return size * 0.3528 * 1.35; }
      function room(h) { if (y + h > BOTTOM) { doc.addPage(); y = M + 4; } }
      function split(t, w) { return doc.splitTextToSize(safe(t), w); }
      function para(t, size, color, bold, w, x) {
        font(size, color, bold);
        split(t, w || W - 2 * M).forEach(function (l) { room(lh(size)); font(size, color, bold); doc.text(l, x || M, y + size * 0.3528); y += lh(size); });
      }
      function rule(c, w) { doc.setDrawColor(c[0], c[1], c[2]); doc.setLineWidth(w || 0.2); doc.line(M, y, W - M, y); }
      function heading(t, keep) { y += 5; room(12 + (keep || 0)); para(t, 13, DARK, true); y += 1.5; rule(GOLD, 0.4); y += 3.5; }

      doc.setProperties({ title: safe(R.title + " - " + m.company.company), author: "menezes.PRO" });
      doc.addImage(logo, "PNG", M - 3, 10, 52, 52 / RATIO, "logo");
      y = 34;
      para(R.title, 22, INK, true); y += 2;
      para(R.by + " " + m.company.company, 13, DARK, true); y += 3;
      [[R.contact, [m.company.name, m.company.role].filter(Boolean).join(", ")], [E.form.f.address, [m.company.address, m.company.city, m.company.country].filter(Boolean).join(", ")],
       [E.form.f.email, m.company.email], [E.form.f.phone, m.company.phone], [R.date, new Date().toLocaleDateString({ es: "es-CO", pt: "pt-BR", en: "en-US" }[m.lang], { day: "numeric", month: "long", year: "numeric" })],
       [R.scope, m.scope + " (" + m.total.done + " " + E.of + " " + m.total.n + " " + E.done + ")"]].forEach(function (r) {
        if (!r[1]) return;
        font(10, INK); var ls = split(r[1], W - 2 * M - 40);
        room(ls.length * lh(10)); font(10, GREY); doc.text(safe(r[0]), M, y + 3.5); font(10, INK);
        ls.forEach(function (l) { doc.text(l, M + 40, y + 3.5); y += lh(10); });
      });

      heading(E.res);
      font(28, INK, true); var pct = m.total.pct + " %"; doc.text(pct, M, y + 9);
      var px = M + doc.getTextWidth(pct) + 4; font(11, GREY); doc.text(safe(E.possible + "  (" + m.total.pts + " / " + m.total.max + " " + E.pts + ")"), px, y + 9); y += 14;
      if (m.total.done < m.total.n) para(E.part, 9.5, INK);
      para(E.how, 9, GREY);

      /* Avance: tres columnas, una por dominio */
      y += 4; room(30); para(E.cover, 11, DARK, true); para(E.coverLead, 8.5, GREY); y += 2;
      var cw = (W - 2 * M - 16) / 3;
      m.cover.forEach(function (c, i) {
        var x = M + i * (cw + 8);
        font(9.5, INK); doc.text(safe(c.n), x, y + 3.4); font(15, INK, true); doc.text(c.txt, x, y + 10);
        doc.setFillColor(228, 226, 220); doc.rect(x, y + 12, cw, 2.4, "F");
        if (c.pct) { doc.setFillColor(GOLD[0], GOLD[1], GOLD[2]); doc.rect(x, y + 12, cw * c.pct / 100, 2.4, "F"); }
        font(8.5, GREY); doc.text(safe(c.done + " " + E.of + " " + c.all + " " + E.done), x, y + 18.4);
      });
      y += 20;

      m.bars.forEach(function (b) {
        y += 4; room(16); para(b[0], 11, DARK, true); y += 1.5;
        b[1].forEach(function (o) {
          font(9.5, INK); var ls = split(o.n, 66), h = Math.max(6, ls.length * lh(9.5) + 1.5); room(h); font(9.5, INK);
          ls.forEach(function (l, i) { doc.text(l, M, y + 3.6 + i * lh(9.5)); });
          doc.setFillColor(228, 226, 220); doc.rect(M + 70, y + 1.4, 56, 2.4, "F");
          if (o.t.pct) { doc.setFillColor(GOLD[0], GOLD[1], GOLD[2]); doc.rect(M + 70, y + 1.4, 56 * o.t.pct / 100, 2.4, "F"); }
          font(9.5, INK, true); doc.text(o.t.pct + " %", M + 130, y + 3.6);
          font(8.5, GREY); doc.text(safe(o.t.done + " " + E.of + " " + o.t.n + " " + E.done), W - M, y + 3.6, { align: "right" });
          y += h;
        });
      });

      /* Fila: etiqueta a la izquierda, pregunta al centro, número a la derecha */
      function row(tag, t, sub, id) {
        font(8.5, DARK); var a = split(tag, 36);
        font(9.5, INK); var b = split(t, W - 2 * M - 54);
        font(8, GREY); var c = sub ? split(sub, W - 2 * M - 54) : [];
        var h = Math.max(a.length * lh(8.5), b.length * lh(9.5) + c.length * lh(8)) + 3;
        room(h);
        font(8.5, DARK); a.forEach(function (l, i) { doc.text(l, M, y + 3.4 + i * lh(8.5)); });
        font(9.5, INK); b.forEach(function (l, i) { doc.text(l, M + 40, y + 3.4 + i * lh(9.5)); });
        font(8, GREY); c.forEach(function (l, i) { doc.text(l, M + 40, y + 3.2 + b.length * lh(9.5) + i * lh(8)); });
        doc.text(String(id), W - M, y + 3.4, { align: "right" });
        y += h; rule(LINE); y += 1.2;
      }

      heading(E.gaps + (m.gapCount ? " (" + m.gapCount + ")" : ""), 20);
      para(!m.gapCount ? E.noGaps : m.gapCount > 15 ? R.top : E.gapLead, 9.5, GREY); y += 2;
      m.gaps.forEach(function (g) { row(g.tag, g.t, g.w, g.id); });

      heading(R.answers, 25);
      var last = "";
      m.groups.forEach(function (g) {
        if (g.k !== last) { y += 2; room(26); para(g.k, 11, DARK, true); y += 1; last = g.k; }
        if (g.sub) { room(18); y += 1; para(g.sub, 10, INK, true); y += 0.5; }
        g.rows.forEach(function (r) { row(r.v + " · " + r.o, r.t, r.tag, r.id); });
      });

      /* Marca de agua, aviso y número en cada página */
      var n = doc.getNumberOfPages(), ww = 150, wh = ww / RATIO;
      for (var i = 1; i <= n; i++) {
        doc.setPage(i);
        doc.saveGraphicsState(); doc.setGState(new doc.GState({ opacity: 0.08 }));
        doc.addImage(logo, "PNG", (W - ww) / 2, (H - wh) / 2, ww, wh, "logo");
        doc.restoreGraphicsState();
        y = H - 24; rule(GOLD, 0.3);
        font(7, GREY); doc.splitTextToSize(safe(R.note), W - 2 * M - 26).forEach(function (l, k) { doc.text(l, M, H - 20 + k * 3.2); });
        doc.text(safe(R.page + " " + i + " / " + n), W - M, H - 20, { align: "right" });
        doc.text("menezes.pro", W - M, H - 16.8, { align: "right" });
      }
      return function (name) { doc.save(name); };
    });
  };
})();
