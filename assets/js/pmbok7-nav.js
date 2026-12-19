/* PMBOK® 7 — principios, dominios, matriz, adaptación y MMA — Menezes.PRO
   Módulo que usa pmbok-nav.js cuando la edición es "pmbok7" (#/pmbok7/...).
   Datos: /assets/data/pmbok7-nav.json (resúmenes propios en EN/ES/PT). */
(function () {
  "use strict";
  var L = (document.documentElement.lang || "en").slice(0, 2);
  if (["en", "es", "pt"].indexOf(L) < 0) L = "en";

  var T = {
    en: { map: "Map", principles: "Principles", domains: "Performance domains", matrix: "Principles × Domains", tailoring: "Tailoring", mma: "Models, methods & artifacts",
          standard: "The Standard for Project Management", guide: "PMBOK® Guide", vds: "Value delivery system",
          vdsText: "Projects, programs, portfolios and operations work together to turn strategy into value. Governance, roles and the environment shape how that value is delivered.",
          principle: "Principle", domain: "Performance domain", ideas: "Key ideas", outcomes: "Desired outcomes", outcome: "Outcome", check: "How to check it",
          topics: "Main topics", inter: "Interactions with other domains", relP: "Related principles", relD: "Where it shows most", tailorQ: "Tailoring questions",
          strong: "Strong", medium: "Medium", light: "Light", rel: "relationship", pick: "Select a cell to see how the principle shows up in the domain.",
          noteGen: function (p, d, lv) { return "The principle \u201c" + p + "\u201d " + (lv === 2 ? "supports" : "touches") + " the outcomes of the " + d + " domain. Open each page to see the details."; },
          seeP: "Principle", seeD: "Domain", seeM: "Matrix", all: "All", allDomains: "All domains", search: "Filter…", items: "items",
          mapLead: "How the 7th edition is organized: a standard based on principles and a guide based on performance domains.",
          pLead: "Twelve principles that guide behavior. They are not ordered or weighted.", dLead: "Eight groups of related activities that work together to deliver the outcomes.",
          mLead: "How strongly each principle shows up in each domain. The levels are a teaching proposal by Menezes.PRO, not a PMBOK classification.",
          tLead: "Adapting the approach, governance and processes to the context.", mmaLead: "Catalogue of the models, methods and artifacts of section 4, with the domains where they are usually applied.",
          why: "Why tailor", whatT: "What can be tailored", steps: "The tailoring process", byDomain: "Tailoring by domain", type: "Type", cat: "Category", domainsUse: "Domains where it is usually used",
          same: "Same category", mmaRel: "Models, methods and artifacts often used", prev: "Previous", next: "Next", count: { m: "models", h: "methods", a: "artifacts" } },
    es: { map: "Mapa", principles: "Principios", domains: "Dominios de desempeño", matrix: "Principios × Dominios", tailoring: "Adaptación", mma: "Modelos, métodos y artefactos",
          standard: "El Estándar para la Dirección de Proyectos", guide: "Guía del PMBOK®", vds: "Sistema para la entrega de valor",
          vdsText: "Proyectos, programas, portafolios y operaciones trabajan juntos para convertir la estrategia en valor. La gobernanza, los roles y el entorno moldean cómo se entrega ese valor.",
          principle: "Principio", domain: "Dominio de desempeño", ideas: "Ideas clave", outcomes: "Resultados esperados", outcome: "Resultado", check: "Cómo comprobarlo",
          topics: "Temas principales", inter: "Interacción con otros dominios", relP: "Principios relacionados", relD: "Dónde se nota más", tailorQ: "Preguntas para adaptar",
          strong: "Fuerte", medium: "Media", light: "Ligera", rel: "Relación", pick: "Seleccione una celda para ver cómo se manifiesta el principio en el dominio.",
          noteGen: function (p, d, lv) { return "El principio «" + p + "» " + (lv === 2 ? "apoya" : "toca") + " los resultados del dominio " + d + ". Abra cada página para ver el detalle."; },
          seeP: "Principio", seeD: "Dominio", seeM: "Matriz", all: "Todos", allDomains: "Todos los dominios", search: "Filtrar…", items: "elementos",
          mapLead: "Cómo se organiza la 7.ª edición: un estándar basado en principios y una guía basada en dominios de desempeño.",
          pLead: "Doce principios que orientan el comportamiento. No tienen orden ni ponderación.", dLead: "Ocho grupos de actividades relacionadas que actúan juntos para lograr los resultados.",
          mLead: "Qué tan fuerte se manifiesta cada principio en cada dominio. Los niveles son una propuesta didáctica de Menezes.PRO, no una clasificación del PMBOK.",
          tLead: "Ajustar el enfoque, la gobernanza y los procesos al contexto.", mmaLead: "Catálogo de los modelos, métodos y artefactos de la sección 4, con los dominios donde suelen aplicarse.",
          why: "Por qué adaptar", whatT: "Qué se puede adaptar", steps: "El proceso de adaptación", byDomain: "Adaptación por dominio", type: "Tipo", cat: "Categoría", domainsUse: "Dominios donde suele usarse",
          same: "Misma categoría", mmaRel: "Modelos, métodos y artefactos frecuentes", prev: "Anterior", next: "Siguiente", count: { m: "modelos", h: "métodos", a: "artefactos" } },
    pt: { map: "Mapa", principles: "Princípios", domains: "Domínios de desempenho", matrix: "Princípios × Domínios", tailoring: "Adaptação", mma: "Modelos, métodos e artefatos",
          standard: "O Padrão de Gerenciamento de Projetos", guide: "Guia PMBOK®", vds: "Sistema de entrega de valor",
          vdsText: "Projetos, programas, portfólios e operações trabalham juntos para transformar a estratégia em valor. A governança, os papéis e o ambiente moldam como esse valor é entregue.",
          principle: "Princípio", domain: "Domínio de desempenho", ideas: "Ideias-chave", outcomes: "Resultados esperados", outcome: "Resultado", check: "Como verificar",
          topics: "Temas principais", inter: "Interação com outros domínios", relP: "Princípios relacionados", relD: "Onde aparece mais", tailorQ: "Perguntas para adaptar",
          strong: "Forte", medium: "Média", light: "Leve", rel: "Relação", pick: "Selecione uma célula para ver como o princípio aparece no domínio.",
          noteGen: function (p, d, lv) { return "O princípio «" + p + "» " + (lv === 2 ? "apoia" : "toca") + " os resultados do domínio " + d + ". Abra cada página para ver o detalhe."; },
          seeP: "Princípio", seeD: "Domínio", seeM: "Matriz", all: "Todos", allDomains: "Todos os domínios", search: "Filtrar…", items: "itens",
          mapLead: "Como a 7.ª edição se organiza: um padrão baseado em princípios e um guia baseado em domínios de desempenho.",
          pLead: "Doze princípios que orientam o comportamento. Não têm ordem nem ponderação.", dLead: "Oito grupos de atividades relacionadas que atuam juntos para alcançar os resultados.",
          mLead: "Quão forte cada princípio aparece em cada domínio. Os níveis são uma proposta didática da Menezes.PRO, não uma classificação do PMBOK.",
          tLead: "Ajustar a abordagem, a governança e os processos ao contexto.", mmaLead: "Catálogo dos modelos, métodos e artefatos da seção 4, com os domínios onde costumam ser aplicados.",
          why: "Por que adaptar", whatT: "O que se pode adaptar", steps: "O processo de adaptação", byDomain: "Adaptação por domínio", type: "Tipo", cat: "Categoria", domainsUse: "Domínios onde costuma ser usado",
          same: "Mesma categoria", mmaRel: "Modelos, métodos e artefatos frequentes", prev: "Anterior", next: "Próximo", count: { m: "modelos", h: "métodos", a: "artefatos" } }
  }[L];
  var ED = "pmbok7", D7 = null, loading = null, PI = {}, DI = {}, MI = {};
  var LV = ["", T.light, T.medium, T.strong];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function nm(o) { return o ? (o[L] || o.en) : ""; }
  function a(kind, id, text, attrs) { return '<a href="#/' + ED + "/" + kind + (id ? "/" + id : "") + '"' + (attrs || "") + ">" + text + "</a>"; }
  function num(i) { return (i < 9 ? "0" : "") + (i + 1); }
  function lvl(p, d) { return D7.matrix[p][DI[d].i]; }
  function dots(n) { return '<span class="p7-dots" aria-label="' + LV[n] + '">' + [1, 2, 3].map(function (k) { return "<i" + (k <= n ? ' class="on"' : "") + "></i>"; }).join("") + "</span>"; }

  function ready(url) {
    if (D7) return Promise.resolve();
    return loading || (loading = fetch(url).then(function (r) { return r.json(); }).then(function (d) {
      D7 = d;
      d.principles.forEach(function (p, i) { p.i = i; PI[p.id] = p; });
      d.domains.forEach(function (x, i) { x.i = i; DI[x.id] = x; });
      d.mma.forEach(function (m) { MI[m.id] = m; });
    }));
  }

  var TABS = [["mapa", T.map], ["principios", T.principles], ["dominios", T.domains], ["matriz", T.matrix], ["adaptacion", T.tailoring], ["mma", T.mma]];
  var TAB_OF = { mapa: "mapa", principios: "principios", principio: "principios", dominios: "dominios", dominio: "dominios", matriz: "matriz", adaptacion: "adaptacion", mma: "mma", mm: "mma" };

  /* ---------- Mapa ---------- */
  function vMap() {
    var h = "<h2>" + T.map + ' · PMBOK® 7</h2><p class="pn-meta">' + T.mapLead + '</p><div class="p7-map">';
    h += '<section class="p7-book"><h3>' + T.standard + '</h3><div class="p7-box"><h4>' + T.vds + "</h4><p>" + T.vdsText + "</p></div>" +
         '<div class="p7-box"><h4>' + a("principios", "", "12 " + T.principles) + '</h4><ol class="p7-list">' +
         D7.principles.map(function (p) { return "<li>" + a("principio", p.id, esc(nm(p.short))) + "</li>"; }).join("") + "</ol></div></section>";
    h += '<div class="p7-arrow" aria-hidden="true">' + a("matriz", "", "⇄") + "</div>";
    h += '<section class="p7-book"><h3>' + T.guide + '</h3><div class="p7-box"><h4>' + a("dominios", "", "8 " + T.domains) + '</h4><ol class="p7-list">' +
         D7.domains.map(function (d) { return "<li>" + a("dominio", d.id, esc(nm(d.name))) + "</li>"; }).join("") + "</ol></div>" +
         '<div class="p7-box">' + "<h4>" + a("adaptacion", "", T.tailoring) + "</h4><p>" + esc(nm(D7.tailoring.what)) + "</p></div>" +
         '<div class="p7-box"><h4>' + a("mma", "", T.mma) + "</h4><p>" + ["m", "h", "a"].map(function (t) {
           return D7.mma.filter(function (m) { return m.ty === t; }).length + " " + T.count[t]; }).join(" · ") + "</p></div></section>";
    return h + "</div>";
  }

  /* ---------- Principios ---------- */
  function vPrinciples() {
    return "<h2>" + T.principles + '</h2><p class="pn-meta">' + T.pLead + '</p><div class="pn-cards p7-cards">' + D7.principles.map(function (p) {
      return '<div class="pn-card"><span class="pn-num">' + num(p.i) + "</span>" + a("principio", p.id, "<strong>" + esc(nm(p.short)) + "</strong>") +
             '<span class="pn-count">' + esc(nm(p.name)) + "</span></div>";
    }).join("") + "</div>";
  }
  function pager(list, cur, kind) {
    var i = list.indexOf(cur), pr = list[(i + list.length - 1) % list.length], nx = list[(i + 1) % list.length];
    return '<nav class="p7-pager">' + a(kind, pr.id, "← " + esc(nm(pr.short || pr.name))) + a(kind, nx.id, esc(nm(nx.short || nx.name)) + " →") + "</nav>";
  }
  function vPrinciple(id) {
    var p = PI[id]; if (!p) return null;
    var rel = D7.domains.map(function (d) { return { d: d, l: lvl(p.id, d.id) }; }).sort(function (x, y) { return y.l - x.l || x.d.i - y.d.i; });
    return '<h2><span class="pn-ref">' + num(p.i) + "</span>" + esc(nm(p.short)) + '</h2><p class="pn-meta">' + T.principle + " · " + esc(nm(p.name)) + "</p>" +
      '<p class="pn-desc">' + esc(nm(p.sum)) + '</p><div class="pn-cols"><div class="pn-col"><h3>' + T.ideas + "</h3><ul>" +
      p.ideas.map(function (x) { return "<li>" + esc(nm(x)) + "</li>"; }).join("") + '</ul></div><div class="pn-col"><h3>' + T.relD + "</h3><ul>" +
      rel.map(function (r) { return '<li class="p7-rel">' + dots(r.l) + a("dominio", r.d.id, esc(nm(r.d.name))) + a("matriz", p.id + "-" + r.d.id, "⊞", ' class="p7-cell-link" title="' + T.seeM + '"') + "</li>"; }).join("") +
      "</ul></div></div>" + pager(D7.principles, p, "principio");
  }

  /* ---------- Dominios ---------- */
  function vDomains() {
    return "<h2>" + T.domains + '</h2><p class="pn-meta">' + T.dLead + '</p><div class="pn-cards p7-cards">' + D7.domains.map(function (d) {
      return '<div class="pn-card"><span class="pn-num">' + num(d.i) + "</span>" + a("dominio", d.id, "<strong>" + esc(nm(d.name)) + "</strong>") +
             '<span class="pn-count">' + d.out.length + " " + T.outcomes.toLowerCase() + "</span></div>";
    }).join("") + "</div>";
  }
  function mmaChips(list) {
    return ["m", "h", "a"].map(function (t) {
      var xs = list.filter(function (m) { return m.ty === t; });
      return xs.length ? '<div class="p7-mgroup"><h4>' + nm(D7.mmaTypes[t]) + '</h4><ul class="p7-chips">' + xs.map(function (m) { return "<li>" + a("mm", m.id, esc(nm(m.name)), ' title="' + esc(nm(m.desc)) + '"') + "</li>"; }).join("") + "</ul></div>" : "";
    }).join("");
  }
  function vDomain(id) {
    var d = DI[id]; if (!d) return null;
    var rel = D7.principles.map(function (p) { return { p: p, l: lvl(p.id, d.id) }; }).filter(function (r) { return r.l > 1; }).sort(function (x, y) { return y.l - x.l || x.p.i - y.p.i; });
    var mm = D7.mma.filter(function (m) { return m.d.indexOf(d.id) >= 0; });
    var h = '<h2><span class="pn-ref">' + num(d.i) + "</span>" + esc(nm(d.name)) + '</h2><p class="pn-meta">' + esc(nm(d.full)) + "</p>" +
      '<p class="pn-desc">' + esc(nm(d.sum)) + "</p>" +
      '<section class="pn-section"><h3>' + T.outcomes + '</h3><div class="pn-table-wrap"><table class="pn-table p7-out"><thead><tr><th>#</th><th>' + T.outcome + "</th><th>" + T.check + "</th></tr></thead><tbody>" +
      d.out.map(function (o, i) { return '<tr><td><span class="pn-ref">' + (i + 1) + '</span></td><td class="p7-o">' + esc(nm(o.o)) + "</td><td>" + esc(nm(o.c)) + "</td></tr>"; }).join("") +
      "</tbody></table></div></section>" +
      '<div class="pn-cols"><div class="pn-col"><h3>' + T.relP + "</h3><ul>" +
      rel.map(function (r) { return '<li class="p7-rel">' + dots(r.l) + a("principio", r.p.id, esc(nm(r.p.short))) + a("matriz", r.p.id + "-" + d.id, "⊞", ' class="p7-cell-link" title="' + T.seeM + '"') + "</li>"; }).join("") +
      '</ul></div><div class="pn-col"><h3>' + T.topics + '</h3><ul>' + d.topics.map(function (x) { return "<li>" + esc(nm(x)) + "</li>"; }).join("") + "</ul>" +
      "<h3 class=\"p7-sub\">" + T.inter + "</h3><p class=\"p7-p\">" + esc(nm(d.inter)) + "</p>" +
      "<h3 class=\"p7-sub\">" + a("adaptacion", "", T.tailorQ) + "</h3><p class=\"p7-p\">" + esc(nm(D7.tailoring.dom[d.id])) + "</p></div></div>" +
      '<section class="pn-section p7-mma-block"><h3>' + T.mmaRel + " (" + mm.length + ")</h3>" + mmaChips(mm) + "</section>" + pager(D7.domains, d, "dominio");
    return h;
  }

  /* ---------- Matriz ---------- */
  function vMatrix(sel) {
    var sp = null, sd = null;
    if (sel) { var s = sel.split("-"); sp = PI[s[0]] ? s[0] : null; sd = DI[s[1]] ? s[1] : null; }
    var h = "<h2>" + T.matrix + '</h2><p class="pn-meta">' + T.mLead + '</p><div class="p7-legend">' +
      [3, 2, 1].map(function (n) { return '<span><i class="p7-sw l' + n + '"></i>' + LV[n] + "</span>"; }).join("") + "</div>" +
      '<div class="pn-map-wrap"><table class="p7-mx"><thead><tr><th></th>' +
      D7.domains.map(function (d) { return "<th" + (d.id === sd ? ' class="hl"' : "") + ">" + a("dominio", d.id, esc(nm(d.name))) + "</th>"; }).join("") + "</tr></thead><tbody>";
    D7.principles.forEach(function (p) {
      h += "<tr" + (p.id === sp ? ' class="hl"' : "") + '><th scope="row">' + '<span class="pn-ref">' + num(p.i) + "</span>" + a("principio", p.id, esc(nm(p.short))) + "</th>";
      D7.domains.forEach(function (d) {
        var l = lvl(p.id, d.id), on = p.id === sp && d.id === sd;
        h += '<td class="l' + l + (on ? " on" : "") + '">' + a("matriz", p.id + "-" + d.id, l === 3 ? "●" : "", ' aria-label="' + esc(nm(p.short) + " × " + nm(d.name) + ": " + LV[l]) + '"') + "</td>";
      });
      h += "</tr>";
    });
    h += '</tbody></table></div><div class="p7-panel" id="p7-panel">';
    if (sp && sd) {
      var P = PI[sp], Dm = DI[sd], l = lvl(sp, sd), n = D7.notes[sp + "|" + sd];
      h += '<h3>' + esc(nm(P.short)) + " × " + esc(nm(Dm.name)) + ' <span class="p7-lv">' + dots(l) + (L === "en" ? LV[l] + " " + T.rel : T.rel + " " + LV[l].toLowerCase()) + "</span></h3><p>" +
        esc(n ? nm(n) : T.noteGen(nm(P.short), nm(Dm.name), l)) + '</p><p class="p7-links">' + a("principio", sp, "→ " + T.seeP + ": " + esc(nm(P.short))) + a("dominio", sd, "→ " + T.seeD + ": " + esc(nm(Dm.name))) + "</p>";
    } else h += '<p class="pn-meta">' + T.pick + "</p>";
    return h + "</div>";
  }

  /* ---------- Adaptación ---------- */
  function vTailoring() {
    var X = D7.tailoring;
    return "<h2>" + T.tailoring + '</h2><p class="pn-meta">' + T.tLead + '</p><p class="pn-desc">' + esc(nm(X.what)) + "</p>" +
      '<div class="pn-cols"><div class="pn-col"><h3>' + T.why + "</h3><ul>" + X.why.map(function (x) { return "<li>" + esc(nm(x)) + "</li>"; }).join("") +
      '</ul></div><div class="pn-col"><h3>' + T.whatT + "</h3><ul>" + X.items.map(function (x) { return "<li>" + esc(nm(x)) + "</li>"; }).join("") + "</ul></div></div>" +
      '<section class="pn-section"><h3 class="p7-sub">' + T.steps + '</h3><ol class="p7-steps">' +
      X.steps.map(function (s, i) { return '<li><span class="pn-num">0' + (i + 1) + "</span><strong>" + esc(nm(s.n)) + "</strong><p>" + esc(nm(s.d)) + "</p></li>"; }).join("") + "</ol></section>" +
      '<section class="pn-section"><h3>' + T.byDomain + '</h3><div class="pn-table-wrap"><table class="pn-table"><tbody>' +
      D7.domains.map(function (d) { return '<tr><td class="p7-o" style="width:260px">' + a("dominio", d.id, esc(nm(d.name))) + "</td><td>" + esc(nm(X.dom[d.id])) + "</td></tr>"; }).join("") +
      "</tbody></table></div></section>";
  }

  /* ---------- MMA ---------- */
  function vMma() {
    var h = "<h2>" + T.mma + '</h2><p class="pn-meta">' + T.mmaLead + '</p><div class="p7-filters" data-p7f><div class="pn-ed" role="group">' +
      '<button type="button" data-ty="" aria-pressed="true">' + T.all + "</button>" +
      ["m", "h", "a"].map(function (t) { return '<button type="button" data-ty="' + t + '" aria-pressed="false">' + nm(D7.mmaTypes[t]) + "</button>"; }).join("") +
      '</div><select class="pn-search p7-sel" data-dom aria-label="' + T.domain + '"><option value="">' + T.allDomains + "</option>" +
      D7.domains.map(function (d) { return '<option value="' + d.id + '">' + esc(nm(d.name)) + "</option>"; }).join("") + "</select>" +
      '<input class="pn-search" type="search" data-q placeholder="' + T.search + '" aria-label="' + T.search + '"><span class="p7-count" data-count></span></div>';
    ["m", "h", "a"].forEach(function (t) {
      h += '<section class="pn-section" data-tysec="' + t + '"><h3 class="p7-type">' + nm(D7.mmaTypes[t]) + "</h3>";
      Object.keys(D7.mmaCats).forEach(function (c) {
        var xs = D7.mma.filter(function (m) { return m.ty === t && m.cat === c; });
        if (!xs.length) return;
        h += '<div class="p7-cat" data-cat><h4>' + nm(D7.mmaCats[c]) + '</h4><ul class="p7-items">' + xs.map(function (m) {
          return '<li data-it data-ty="' + m.ty + '" data-d="' + m.d.join(" ") + '">' + a("mm", m.id, esc(nm(m.name))) + "<small>" + esc(nm(m.desc)) + "</small></li>";
        }).join("") + "</ul></div>";
      });
      h += "</section>";
    });
    return h;
  }
  function vMm(id) {
    var m = MI[id]; if (!m) return null;
    var same = D7.mma.filter(function (x) { return x.cat === m.cat && x.id !== m.id; });
    return "<h2>" + esc(nm(m.name)) + '</h2><p class="pn-meta">' + nm(D7.mmaTypes[m.ty]) + " · " + nm(D7.mmaCats[m.cat]) + " · PMBOK® 7</p>" +
      '<p class="pn-desc">' + esc(nm(m.desc)) + '</p><ul class="pn-tags"><li><b>' + T.domainsUse + "</b></li>" +
      m.d.map(function (d) { return "<li>" + a("dominio", d, esc(nm(DI[d].name))) + "</li>"; }).join("") + "</ul>" +
      (same.length ? '<section class="pn-section"><h3>' + T.same + '</h3><ul class="p7-chips">' + same.map(function (x) { return "<li>" + a("mm", x.id, esc(nm(x.name)), ' title="' + esc(nm(x.desc)) + '"') + "</li>"; }).join("") + "</ul></section>" : "");
  }

  function after(view) {
    var f = view.querySelector("[data-p7f]"); if (!f) return;
    var ty = "", dom = "", q = "", cnt = f.querySelector("[data-count]");
    function norm(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
    function apply() {
      var n = 0;
      Array.prototype.forEach.call(view.querySelectorAll("[data-it]"), function (li) {
        var ok = (!ty || li.getAttribute("data-ty") === ty) && (!dom || (" " + li.getAttribute("data-d") + " ").indexOf(" " + dom + " ") >= 0) && (!q || norm(li.textContent).indexOf(q) >= 0);
        li.hidden = !ok; if (ok) n++;
      });
      Array.prototype.forEach.call(view.querySelectorAll("[data-cat]"), function (c) { c.hidden = !c.querySelector("[data-it]:not([hidden])"); });
      Array.prototype.forEach.call(view.querySelectorAll("[data-tysec]"), function (c) { c.hidden = !c.querySelector("[data-it]:not([hidden])"); });
      cnt.textContent = n + " " + T.items;
    }
    f.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-ty]"); if (!b) return;
      ty = b.getAttribute("data-ty");
      Array.prototype.forEach.call(f.querySelectorAll("button[data-ty]"), function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      apply();
    });
    f.querySelector("[data-dom]").addEventListener("change", function (e) { dom = e.target.value; apply(); });
    f.querySelector("[data-q]").addEventListener("input", function (e) { q = norm(e.target.value.trim()); apply(); });
    apply();
  }

  function view(kind, id) {
    switch (kind) {
      case "principios": return vPrinciples();
      case "principio": return vPrinciple(id);
      case "dominios": return vDomains();
      case "dominio": return vDomain(id);
      case "matriz": return vMatrix(id);
      case "adaptacion": return vTailoring();
      case "mma": return vMma();
      case "mm": return vMm(id);
      default: return vMap();
    }
  }

  window.PMBOK7 = { tabs: TABS, tabOf: function (k) { return TAB_OF[k] || "mapa"; }, ready: ready, view: view, after: after,
                    keepScroll: function (k) { return k === "matriz"; } };
})();
