/* PMBOK® 8 — principios, dominios, matriz, áreas de enfoque y procesos — Menezes.PRO
   Módulo que usa pmbok-nav.js cuando la edición es "pmbok8" (#/pmbok8/...).
   Los procesos no repiten ITTOs: enlazan a su equivalente en la Guía Práctica / PMBOK 6.
   Datos: /assets/data/pmbok8-nav.json (resúmenes propios en EN/ES/PT). */
(function () {
  "use strict";
  var L = (document.documentElement.lang || "en").slice(0, 2);
  if (["en", "es", "pt"].indexOf(L) < 0) L = "en";

  var T = {
    en: { map: "Map", principles: "Principles", domains: "Performance domains", matrix: "Principles × Domains", focus: "Focus areas × Domains", tailoring: "Tailoring",
          standard: "The Standard for Project Management", guide: "PMBOK® Guide", vds: "Value delivery system",
          vdsText: "Projects, programs, portfolios and operations work together to turn strategy into value, within governance, the project environment and its roles.",
          lc: "Life cycles and focus areas", lcText: "Phases, development approaches (predictive, adaptive, hybrid), delivery cadence and the 5 focus areas, formerly process groups.",
          itto: "Inputs, outputs, tools and techniques", ittoText: "Sections 4 and 5 of the Guide. Here they are not repeated: each process links to its equivalent in the Process Groups Practice Guide.",
          app: "Appendices", appText: "Project management offices (PMO), artificial intelligence, procurement and the evolution of the Guide.",
          news: "What changes in the 8th edition", principle: "Principle", domain: "Performance domain", ideas: "Key ideas", from7: "Comes from PMBOK® 7", newP: "New principle",
          conn: "Connections with the domains", outcomes: "Outcomes and how to check them", outcome: "Outcome", check: "How to check it", concepts: "Key concepts", inter: "Interactions with other domains",
          tq: "Tailoring questions", procs: "Processes of this domain", proc: "Process", fa: "Focus area", eq: "Equivalent in the Practice Guide / PMBOK® 6", st: { s: "Same", r: "Renamed", m: "Merged / expanded" },
          seeGuide: "Guide", see6: "PMBOK 6", seeP: "Principle", seeD: "Domain", pick: "Select a cell to see how the principle connects with the domain.",
          mapLead: "How the 8th edition is organized: a standard with principles and focus areas, and a guide with performance domains and processes.",
          pLead: "Six principles that guide behavior, refined from the twelve of PMBOK 7.", dLead: "Seven domains, each with its own processes.",
          mLead: "In PMBOK 8 each principle connects with all seven domains. Select a cell to read a summary of that connection.",
          fLead: "The 40 processes by domain and focus area. They are a non-prescriptive reference; their ITTOs are in the Practice Guide.",
          tLead: "Adapting approach, governance and processes to the context.", what: "What can be tailored", steps: "The tailoring process", byDomain: "Tailoring by domain",
          moved: "PMBOK 7 principles that are no longer principles", nproc: "processes", prev: "Previous", next: "Next", total: "processes in total" },
    es: { map: "Mapa", principles: "Principios", domains: "Dominios de desempeño", matrix: "Principios × Dominios", focus: "Áreas de enfoque × Dominios", tailoring: "Adaptación",
          standard: "El Estándar para la Dirección de Proyectos", guide: "Guía del PMBOK®", vds: "Sistema para la entrega de valor",
          vdsText: "Proyectos, programas, portafolios y operaciones trabajan juntos para convertir la estrategia en valor, dentro de la gobernanza, el entorno del proyecto y sus roles.",
          lc: "Ciclos de vida y áreas de enfoque", lcText: "Fases, enfoques de desarrollo (predictivo, adaptativo, híbrido), cadencia de entrega y las 5 áreas de enfoque, antes llamadas grupos de procesos.",
          itto: "Entradas, salidas, herramientas y técnicas", ittoText: "Secciones 4 y 5 de la Guía. Aquí no se repiten: cada proceso enlaza a su equivalente en la Guía Práctica de Grupos de Procesos.",
          app: "Apéndices", appText: "Oficinas de dirección de proyectos (PMO), inteligencia artificial, adquisiciones y la evolución de la Guía.",
          news: "Qué cambia en la 8.ª edición", principle: "Principio", domain: "Dominio de desempeño", ideas: "Ideas clave", from7: "Viene del PMBOK® 7", newP: "Principio nuevo",
          conn: "Conexión con los dominios", outcomes: "Resultados y cómo comprobarlos", outcome: "Resultado", check: "Cómo comprobarlo", concepts: "Conceptos clave", inter: "Interacción con otros dominios",
          tq: "Preguntas para adaptar", procs: "Procesos de este dominio", proc: "Proceso", fa: "Área de enfoque", eq: "Equivalente en la Guía Práctica / PMBOK® 6", st: { s: "Igual", r: "Renombrado", m: "Fusionado / ampliado" },
          seeGuide: "Guía", see6: "PMBOK 6", seeP: "Principio", seeD: "Dominio", pick: "Seleccione una celda para ver cómo se conecta el principio con el dominio.",
          mapLead: "Cómo se organiza la 8.ª edición: un estándar con principios y áreas de enfoque, y una guía con dominios de desempeño y procesos.",
          pLead: "Seis principios que orientan el comportamiento, depurados a partir de los doce del PMBOK 7.", dLead: "Siete dominios, cada uno con sus propios procesos.",
          mLead: "En el PMBOK 8 cada principio se conecta con los siete dominios. Seleccione una celda para leer un resumen de esa conexión.",
          fLead: "Los 40 procesos por dominio y área de enfoque. Son una referencia no prescriptiva; sus ITTOs están en la Guía Práctica.",
          tLead: "Ajustar el enfoque, la gobernanza y los procesos al contexto.", what: "Qué se puede adaptar", steps: "El proceso de adaptación", byDomain: "Adaptación por dominio",
          moved: "Principios del PMBOK 7 que dejan de ser principio", nproc: "procesos", prev: "Anterior", next: "Siguiente", total: "procesos en total" },
    pt: { map: "Mapa", principles: "Princípios", domains: "Domínios de desempenho", matrix: "Princípios × Domínios", focus: "Áreas de foco × Domínios", tailoring: "Adaptação",
          standard: "O Padrão para Gerenciamento de Projetos", guide: "Guia PMBOK®", vds: "Sistema de entrega de valor",
          vdsText: "Projetos, programas, portfólios e operações trabalham juntos para transformar a estratégia em valor, dentro da governança, do ambiente do projeto e de seus papéis.",
          lc: "Ciclos de vida e áreas de foco", lcText: "Fases, abordagens de desenvolvimento (preditiva, adaptativa, híbrida), cadência de entrega e as 5 áreas de foco, antes chamadas grupos de processos.",
          itto: "Entradas, saídas, ferramentas e técnicas", ittoText: "Seções 4 e 5 do Guia. Aqui não se repetem: cada processo leva ao seu equivalente no Guia Prático de Grupos de Processos.",
          app: "Apêndices", appText: "Escritórios de gerenciamento de projetos (PMO), inteligência artificial, aquisições e a evolução do Guia.",
          news: "O que muda na 8.ª edição", principle: "Princípio", domain: "Domínio de desempenho", ideas: "Ideias-chave", from7: "Vem do PMBOK® 7", newP: "Princípio novo",
          conn: "Conexão com os domínios", outcomes: "Resultados e como verificá-los", outcome: "Resultado", check: "Como verificar", concepts: "Conceitos-chave", inter: "Interação com outros domínios",
          tq: "Perguntas para adaptar", procs: "Processos deste domínio", proc: "Processo", fa: "Área de foco", eq: "Equivalente no Guia Prático / PMBOK® 6", st: { s: "Igual", r: "Renomeado", m: "Fundido / ampliado" },
          seeGuide: "Guia", see6: "PMBOK 6", seeP: "Princípio", seeD: "Domínio", pick: "Selecione uma célula para ver como o princípio se conecta com o domínio.",
          mapLead: "Como a 8.ª edição se organiza: um padrão com princípios e áreas de foco, e um guia com domínios de desempenho e processos.",
          pLead: "Seis princípios que orientam o comportamento, refinados a partir dos doze do PMBOK 7.", dLead: "Sete domínios, cada um com seus próprios processos.",
          mLead: "No PMBOK 8 cada princípio se conecta com os sete domínios. Selecione uma célula para ler um resumo dessa conexão.",
          fLead: "Os 40 processos por domínio e área de foco. São uma referência não prescritiva; seus ITTOs estão no Guia Prático.",
          tLead: "Ajustar a abordagem, a governança e os processos ao contexto.", what: "O que se pode adaptar", steps: "O processo de adaptação", byDomain: "Adaptação por domínio",
          moved: "Princípios do PMBOK 7 que deixam de ser princípio", nproc: "processos", prev: "Anterior", next: "Próximo", total: "processos no total" }
  }[L];
  var ED = "pmbok8", D8 = null, loading = null, PI = {}, DI = {}, PR = {}, G = null;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function nm(o) { return o ? (o[L] || o.en) : ""; }
  function a(kind, id, text, attrs, ed) { return '<a href="#/' + (ed || ED) + "/" + kind + (id ? "/" + id : "") + '"' + (attrs || "") + ">" + text + "</a>"; }
  function num(i) { return (i < 9 ? "0" : "") + (i + 1); }
  function ref(p) { var d = DI[p.d]; return "2." + (d.i + 1) + "." + (d.id === "gobernanza" ? 6 : 2) + "." + p.k; }
  function stTag(p) { return '<span class="p8-st p8-st-' + p.st + '">' + T.st[p.st] + "</span>"; }
  function pLink(p) { return '<span class="pn-ref">' + ref(p) + "</span>" + a("proceso", p.id, esc(nm(p.name))); }

  function ready(url, api) {
    G = api || G;
    if (D8) return Promise.resolve();
    return loading || (loading = fetch(url).then(function (r) { return r.json(); }).then(function (d) {
      D8 = d;
      d.principles.forEach(function (p, i) { p.i = i; PI[p.id] = p; });
      d.domains.forEach(function (x, i) { x.i = i; DI[x.id] = x; x.procs = []; });
      d.procs.forEach(function (p) { PR[p.id] = p; DI[p.d].procs.push(p); p.k = DI[p.d].procs.length; });
    }));
  }

  var TABS = [["mapa", T.map], ["principios", T.principles], ["dominios", T.domains], ["matriz", T.matrix], ["enfoque", T.focus], ["adaptacion", T.tailoring]];
  var TAB_OF = { mapa: "mapa", principios: "principios", principio: "principios", dominios: "dominios", dominio: "dominios", matriz: "matriz", enfoque: "enfoque", proceso: "enfoque", adaptacion: "adaptacion" };

  /* ---------- Mapa ---------- */
  function vMap() {
    var h = "<h2>" + T.map + ' · PMBOK® 8</h2><p class="pn-meta">' + T.mapLead + '</p><div class="p7-map">';
    h += '<section class="p7-book"><h3>' + T.standard + '</h3><div class="p7-box"><h4>' + T.vds + "</h4><p>" + T.vdsText + "</p></div>" +
         '<div class="p7-box"><h4>' + a("principios", "", "6 " + T.principles) + '</h4><ol class="p7-list">' +
         D8.principles.map(function (p) { return "<li>" + a("principio", p.id, esc(nm(p.short))) + "</li>"; }).join("") + "</ol></div>" +
         '<div class="p7-box"><h4>' + a("enfoque", "", T.lc) + "</h4><p>" + T.lcText + "</p></div></section>";
    h += '<div class="p7-arrow" aria-hidden="true">' + a("matriz", "", "⇄") + "</div>";
    h += '<section class="p7-book"><h3>' + T.guide + '</h3><div class="p7-box"><h4>' + a("dominios", "", "7 " + T.domains) + '</h4><ol class="p7-list">' +
         D8.domains.map(function (d) { return "<li>" + a("dominio", d.id, esc(nm(d.name))) + ' <small class="p8-n">' + d.procs.length + "</small></li>"; }).join("") + "</ol>" +
         '<p class="p8-total">' + a("enfoque", "", D8.procs.length + " " + T.total + " →") + "</p></div>" +
         '<div class="p7-box"><h4>' + a("adaptacion", "", T.tailoring) + "</h4><p>" + esc(nm(D8.tailoring.what)) + "</p></div>" +
         '<div class="p7-box"><h4><a href="#/guia/ittos">' + T.itto + "</a></h4><p>" + T.ittoText + "</p></div>" +
         '<div class="p7-box"><h4>' + T.app + "</h4><p>" + T.appText + "</p></div></section></div>";
    h += '<section class="pn-section p8-news"><h3>' + T.news + '</h3><ul class="p8-bullets">' + D8.news.map(function (x) { return "<li>" + esc(nm(x)) + "</li>"; }).join("") + "</ul></section>";
    return h;
  }

  /* ---------- Principios ---------- */
  function vPrinciples() {
    var h = "<h2>" + T.principles + '</h2><p class="pn-meta">' + T.pLead + '</p><div class="pn-cards p7-cards">' + D8.principles.map(function (p) {
      return '<div class="pn-card"><span class="pn-num">' + num(p.i) + "</span>" + a("principio", p.id, "<strong>" + esc(nm(p.short)) + "</strong>") +
             '<span class="pn-count">' + esc(nm(p.name)) + "</span></div>";
    }).join("") + "</div>";
    h += '<section class="pn-section p8-news"><h3>' + T.moved + '</h3><ul class="p8-bullets">' + D8.moved7.map(function (m) {
      return "<li>" + a("principio", m.id, esc(nm(D8.names7[m.id])), "", "pmbok7") + " → " + esc(nm(m.to)) + "</li>"; }).join("") + "</ul></section>";
    return h;
  }
  function pager(list, cur, kind) {
    var i = list.indexOf(cur), pr = list[(i + list.length - 1) % list.length], nx = list[(i + 1) % list.length];
    return '<nav class="p7-pager">' + a(kind, pr.id, "← " + esc(nm(pr.short || pr.name))) + a(kind, nx.id, esc(nm(nx.short || nx.name)) + " →") + "</nav>";
  }
  function vPrinciple(id) {
    var p = PI[id]; if (!p) return null;
    var from = p.from7.length ? p.from7.map(function (x) { return "<li>" + a("principio", x, esc(nm(D8.names7[x])), "", "pmbok7") + "</li>"; }).join("") : "<li>" + T.newP + "</li>";
    return '<h2><span class="pn-ref">' + num(p.i) + "</span>" + esc(nm(p.short)) + '</h2><p class="pn-meta">' + T.principle + " · " + esc(nm(p.name)) + "</p>" +
      '<p class="pn-desc">' + esc(nm(p.sum)) + '</p><ul class="pn-tags"><li><b>' + T.from7 + "</b></li>" + from + "</ul>" +
      '<div class="pn-cols"><div class="pn-col"><h3>' + T.ideas + "</h3><ul>" + p.ideas.map(function (x) { return "<li>" + esc(nm(x)) + "</li>"; }).join("") + "</ul></div></div>" +
      '<section class="pn-section"><h3 class="p7-sub">' + T.conn + '</h3><div class="pn-table-wrap"><table class="pn-table p7-out"><tbody>' +
      D8.domains.map(function (d) { return '<tr><td class="p7-o" style="width:200px">' + a("dominio", d.id, esc(nm(d.name))) + "</td><td>" + esc(nm(D8.matrix[p.id][d.i])) + "</td></tr>"; }).join("") +
      "</tbody></table></div></section>" + pager(D8.principles, p, "principio");
  }

  /* ---------- Dominios ---------- */
  function vDomains() {
    return "<h2>" + T.domains + '</h2><p class="pn-meta">' + T.dLead + '</p><div class="pn-cards p7-cards">' + D8.domains.map(function (d) {
      return '<div class="pn-card"><span class="pn-num">' + num(d.i) + "</span>" + a("dominio", d.id, "<strong>" + esc(nm(d.name)) + "</strong>") +
             '<span class="pn-count">' + d.procs.length + " " + T.nproc + "</span></div>";
    }).join("") + "</div>";
  }
  function procTable(list) {
    return '<div class="pn-table-wrap"><table class="pn-table"><thead><tr><th>Ref.</th><th>' + T.proc + "</th><th>" + T.fa + "</th><th>" + T.eq + "</th></tr></thead><tbody>" +
      list.map(function (p) {
        return "<tr data-row><td>" + '<span class="pn-ref">' + ref(p) + "</span></td><td>" + a("proceso", p.id, esc(nm(p.name))) + "</td><td>" + esc(nm(D8.focus[p.fa - 1].n)) + "</td><td>" + stTag(p) + " " + eqNames(p, true) + "</td></tr>";
      }).join("") + "</tbody></table></div>";
  }
  function g6(id) { return G && G.data6 ? G.data6.guia.procs.filter(function (x) { return x.id === id; })[0] : null; }
  function eqNames(p, short) {
    return p.eq.map(function (id) {
      var x = g6(id); if (!x) return "";
      return short ? '<a class="p8-eq" href="#/guia/proceso/' + id + '" title="' + esc(nm(x.name)) + '">' + x.n6 + "</a>" : x;
    }).join(" ");
  }
  function vDomain(id) {
    var d = DI[id]; if (!d) return null;
    return '<h2><span class="pn-ref">' + num(d.i) + "</span>" + esc(nm(d.name)) + '</h2><p class="pn-meta">' + esc(nm(d.full)) + "</p>" +
      '<p class="pn-desc">' + esc(nm(d.sum)) + "</p>" +
      '<section class="pn-section"><h3>' + T.procs + " (" + d.procs.length + ")</h3>" + procTable(d.procs) + "</section>" +
      '<section class="pn-section"><h3>' + T.outcomes + '</h3><div class="pn-table-wrap"><table class="pn-table p7-out"><thead><tr><th>#</th><th>' + T.outcome + "</th><th>" + T.check + "</th></tr></thead><tbody>" +
      d.out.map(function (o, i) { return '<tr><td><span class="pn-ref">' + (i + 1) + '</span></td><td class="p7-o">' + esc(nm(o.o)) + "</td><td>" + esc(nm(o.c)) + "</td></tr>"; }).join("") +
      "</tbody></table></div></section>" +
      '<div class="pn-cols"><div class="pn-col"><h3>' + T.concepts + "</h3><ul>" + d.concepts.map(function (x) { return "<li>" + esc(nm(x)) + "</li>"; }).join("") + "</ul></div>" +
      '<div class="pn-col"><h3>' + T.inter + '</h3><p class="p7-p">' + esc(nm(d.inter)) + '</p><h3 class="p7-sub">' + a("adaptacion", "", T.tq) + '</h3><p class="p7-p">' + esc(nm(d.tq)) + "</p>" +
      '<h3 class="p7-sub">' + T.principles + "</h3><ul>" + D8.principles.map(function (p) { return "<li>" + a("matriz", p.id + "-" + d.id, esc(nm(p.short))) + "</li>"; }).join("") + "</ul></div></div>" +
      pager(D8.domains, d, "dominio");
  }

  /* ---------- Matriz ---------- */
  function vMatrix(sel) {
    var sp = null, sd = null;
    if (sel) { var s = sel.split("-"); sp = PI[s[0]] ? s[0] : null; sd = DI[s[1]] ? s[1] : null; }
    var h = "<h2>" + T.matrix + '</h2><p class="pn-meta">' + T.mLead + '</p><div class="pn-map-wrap"><table class="p7-mx p8-mx"><thead><tr><th></th>' +
      D8.domains.map(function (d) { return "<th" + (d.id === sd ? ' class="hl"' : "") + ">" + a("dominio", d.id, esc(nm(d.name))) + "</th>"; }).join("") + "</tr></thead><tbody>";
    D8.principles.forEach(function (p) {
      h += "<tr" + (p.id === sp ? ' class="hl"' : "") + '><th scope="row"><span class="pn-ref">' + num(p.i) + "</span>" + a("principio", p.id, esc(nm(p.short))) + "</th>";
      D8.domains.forEach(function (d) {
        var on = p.id === sp && d.id === sd, txt = nm(D8.matrix[p.id][d.i]);
        h += '<td class="l2' + (on ? " on" : "") + '">' + a("matriz", p.id + "-" + d.id, "", ' title="' + esc(txt) + '" aria-label="' + esc(nm(p.short) + " × " + nm(d.name)) + '"') + "</td>";
      });
      h += "</tr>";
    });
    h += '</tbody></table></div><div class="p7-panel">';
    if (sp && sd) {
      var P = PI[sp], Dm = DI[sd];
      h += "<h3>" + esc(nm(P.short)) + " × " + esc(nm(Dm.name)) + "</h3><p>" + esc(nm(D8.matrix[sp][Dm.i])) + '</p><p class="p7-links">' +
        a("principio", sp, "→ " + T.seeP + ": " + esc(nm(P.short))) + a("dominio", sd, "→ " + T.seeD + ": " + esc(nm(Dm.name))) + "</p>";
    } else h += '<p class="pn-meta">' + T.pick + "</p>";
    return h + "</div>";
  }

  /* ---------- Áreas de enfoque × Dominios ---------- */
  function vFocus() {
    var h = "<h2>" + T.focus + '</h2><p class="pn-meta">' + T.fLead + '</p><div class="pn-map-wrap"><table class="pn-map"><thead><tr><th></th>' +
      D8.focus.map(function (f) { return '<th title="' + esc(nm(f.d)) + '">' + esc(nm(f.n)) + "</th>"; }).join("") + "</tr></thead><tbody>";
    D8.domains.forEach(function (d) {
      h += '<tr><th scope="row"><span class="pn-ref">' + num(d.i) + "</span>" + a("dominio", d.id, esc(nm(d.name))) + "</th>";
      [1, 2, 3, 4, 5].forEach(function (f) {
        var ps = d.procs.filter(function (p) { return p.fa === f; });
        h += "<td>" + (ps.length ? "<ul>" + ps.map(function (p) { return "<li>" + pLink(p) + "</li>"; }).join("") + "</ul>" : "") + "</td>";
      });
      h += "</tr>";
    });
    h += '</tbody></table></div><div class="p8-legend">' + ["s", "r", "m"].map(function (s) { return '<span class="p8-st p8-st-' + s + '">' + T.st[s] + "</span>"; }).join("") + "</div>";
    return h + '<section class="pn-section"><h3 class="p7-sub">' + T.fa + '</h3><ol class="p7-steps">' + D8.focus.map(function (f, i) {
      return '<li><span class="pn-num">0' + (i + 1) + "</span><strong>" + esc(nm(f.n)) + "</strong><p>" + esc(nm(f.d)) + " (" + D8.procs.filter(function (p) { return p.fa === i + 1; }).length + " " + T.nproc + ")</p></li>";
    }).join("") + "</ol></section>";
  }

  function vProc(id) {
    var p = PR[+id]; if (!p) return null;
    var d = DI[p.d], sib = d.procs, i = sib.indexOf(p), pr = sib[(i + sib.length - 1) % sib.length], nx = sib[(i + 1) % sib.length];
    var eq = p.eq.map(function (id6) {
      var x = g6(id6); if (!x) return "";
      return '<tr><td><span class="pn-ref">' + x.n6 + "</span></td><td>" + esc(nm(x.name)) + '</td><td><a href="#/guia/proceso/' + id6 + '">' + T.seeGuide + " " + x.n + ' →</a></td><td><a href="#/pmbok6/proceso/' + id6 + '">' + T.see6 + " " + x.n6 + " →</a></td></tr>";
    }).join("");
    return '<h2><span class="pn-ref">' + ref(p) + "</span>" + esc(nm(p.name)) + '</h2><p class="pn-meta">' + T.proc + " · PMBOK® 8</p>" +
      '<ul class="pn-tags"><li><b>' + T.domain + "</b>" + a("dominio", d.id, esc(nm(d.name))) + "</li><li><b>" + T.fa + "</b>" + esc(nm(D8.focus[p.fa - 1].n)) + "</li><li>" + stTag(p) + "</li></ul>" +
      '<p class="pn-desc">' + esc(nm(p.desc)) + "</p>" +
      '<section class="pn-section"><h3>' + T.eq + '</h3><div class="pn-table-wrap"><table class="pn-table"><tbody>' + eq + "</tbody></table></div></section>" +
      '<nav class="p7-pager">' + a("proceso", pr.id, "← " + esc(nm(pr.name))) + a("proceso", nx.id, esc(nm(nx.name)) + " →") + "</nav>";
  }

  /* ---------- Adaptación ---------- */
  function vTailoring() {
    var X = D8.tailoring;
    return "<h2>" + T.tailoring + '</h2><p class="pn-meta">' + T.tLead + '</p><p class="pn-desc">' + esc(nm(X.what)) + "</p>" +
      '<div class="pn-cols"><div class="pn-col"><h3>' + T.what + "</h3><ul>" + X.items.map(function (x) { return "<li>" + esc(nm(x)) + "</li>"; }).join("") + "</ul></div></div>" +
      '<section class="pn-section"><h3 class="p7-sub">' + T.steps + '</h3><ol class="p7-steps">' +
      X.steps.map(function (s, i) { return '<li><span class="pn-num">0' + (i + 1) + "</span><strong>" + esc(nm(s.n)) + "</strong><p>" + esc(nm(s.d)) + "</p></li>"; }).join("") + "</ol></section>" +
      '<section class="pn-section"><h3>' + T.byDomain + '</h3><div class="pn-table-wrap"><table class="pn-table"><tbody>' +
      D8.domains.map(function (d) { return '<tr><td class="p7-o" style="width:200px">' + a("dominio", d.id, esc(nm(d.name))) + "</td><td>" + esc(nm(d.tq)) + "</td></tr>"; }).join("") +
      "</tbody></table></div></section>";
  }

  function view(kind, id) {
    switch (kind) {
      case "principios": return vPrinciples();
      case "principio": return vPrinciple(id);
      case "dominios": return vDomains();
      case "dominio": return vDomain(id);
      case "matriz": return vMatrix(id);
      case "enfoque": return vFocus();
      case "proceso": return vProc(id);
      case "adaptacion": return vTailoring();
      default: return vMap();
    }
  }

  window.PMBOK8 = { tabs: TABS, tabOf: function (k) { return TAB_OF[k] || "mapa"; }, ready: ready, view: view, after: function () {},
                    keepScroll: function (k) { return k === "matriz"; } };
})();
