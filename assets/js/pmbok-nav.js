/* Navegador de procesos PMBOK (5.ª y 6.ª ed.) — Menezes.PRO
   Una sola página: el contenido se arma desde /assets/data/pmbok-nav.json
   y la vista se elige con el hash (#/pmbok6/mapa, #/pmbok6/proceso/92, ...). */
(function () {
  "use strict";
  var root = document.querySelector("[data-pmbok]");
  if (!root) return;
  var L = (document.documentElement.lang || "en").slice(0, 2);
  if (["en", "es", "pt"].indexOf(L) < 0) L = "en";

  var T = {
    en: { map: "Process map", groups: "Process groups", areas: "Knowledge areas", procs: "Processes", ittos: "ITTOs",
          inputs: "Inputs", tools: "Tools & techniques", outputs: "Outputs", group: "Process group", area: "Knowledge area",
          ref: "Ref.", process: "Process", from: "Comes from", to: "Input to", inputOf: "Input of", toolOf: "Tool or technique of",
          outputOf: "Output of", nproc: "processes", search: "Filter…", none: "—", mapLead: "Processes by knowledge area and process group.",
          ittoLead: "Inputs, tools & techniques and outputs used across the processes.", procLead: "All processes in the edition, in PMBOK order.",
          used: "uses", notFound: "Not found.", ed: "PMBOK® edition", depara: "PMBOK 6 → Guide", from6: "PMBOK® 6", guideRef: "Practice Guide", guideRefShort: "Guide",
          deparaLead: "The processes and their ITTOs are the same as in PMBOK® 6; only the numbering changes, because the Guide orders processes by process group (sections 4 to 8).",
          guideMapLead: "Processes by process group, numbered as in the Practice Guide." },
    es: { map: "Mapa de procesos", groups: "Grupos de procesos", areas: "Áreas de conocimiento", procs: "Procesos", ittos: "ITTOs",
          inputs: "Entradas", tools: "Herramientas y técnicas", outputs: "Salidas", group: "Grupo de procesos", area: "Área de conocimiento",
          ref: "Ref.", process: "Proceso", from: "Proviene de", to: "Es entrada de", inputOf: "Entrada de", toolOf: "Herramienta o técnica de",
          outputOf: "Salida de", nproc: "procesos", search: "Filtrar…", none: "—", mapLead: "Procesos por área de conocimiento y grupo de procesos.",
          ittoLead: "Entradas, herramientas y técnicas y salidas que usan los procesos.", procLead: "Todos los procesos de la edición, en el orden del PMBOK.",
          used: "usos", notFound: "No encontrado.", ed: "Edición PMBOK®", depara: "DE → PARA", from6: "PMBOK® 6", guideRef: "Guía Práctica", guideRefShort: "Guía",
          deparaLead: "Los procesos y sus ITTOs son los mismos del PMBOK® 6; solo cambia la numeración, porque la Guía ordena los procesos por grupo de procesos (secciones 4 a 8).",
          guideMapLead: "Procesos por grupo de procesos, con la numeración de la Guía Práctica." },
    pt: { map: "Mapa de processos", groups: "Grupos de processos", areas: "Áreas de conhecimento", procs: "Processos", ittos: "ITTOs",
          inputs: "Entradas", tools: "Ferramentas e técnicas", outputs: "Saídas", group: "Grupo de processos", area: "Área de conhecimento",
          ref: "Ref.", process: "Processo", from: "Vem de", to: "É entrada de", inputOf: "Entrada de", toolOf: "Ferramenta ou técnica de",
          outputOf: "Saída de", nproc: "processos", search: "Filtrar…", none: "—", mapLead: "Processos por área de conhecimento e grupo de processos.",
          ittoLead: "Entradas, ferramentas e técnicas e saídas usadas pelos processos.", procLead: "Todos os processos da edição, na ordem do PMBOK.",
          used: "usos", notFound: "Não encontrado.", ed: "Edição PMBOK®", depara: "DE → PARA", from6: "PMBOK® 6", guideRef: "Guia Prático", guideRefShort: "Guia",
          deparaLead: "Os processos e seus ITTOs são os mesmos do PMBOK® 6; só muda a numeração, porque o Guia ordena os processos por grupo de processos (seções 4 a 8).",
          guideMapLead: "Processos por grupo de processos, com a numeração do Guia Prático." }
  }[L];
  var EDS = { pmbok5: "PMBOK® 5", pmbok6: "PMBOK® 6", pmbok7: "PMBOK® 7", pmbok8: "PMBOK® 8", guia: { en: "Process Groups: Practice Guide", es: "Grupos de Procesos: Guía Práctica", pt: "Grupos de Processos: Guia Prático" }[L] };
  var MODS = { pmbok7: "PMBOK7", pmbok8: "PMBOK8" };
  function mod(ed) { return MODS[ed] ? window[MODS[ed]] : null; }
  var O3 = window.OPM3NAV || null;
  var view = root.querySelector("[data-view]");
  var DATA = null, idx = {};

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function nm(o) { return o[L] || o.en; }
  function desc(it) { var x = DATA.desc && DATA.desc[it.en]; return x ? (x[L] || x.en) : ""; }
  function link(ed, kind, id, text) { return '<a href="#/' + ed + "/" + kind + "/" + id + '">' + text + "</a>"; }
  function procLink(ed, p) { return '<span class="pn-ref">' + p.n + "</span>" + link(ed, "proceso", p.id, esc(nm(p.name))); }
  function numSort(a, b) { var x = a.n.split("."), y = b.n.split("."); return (x[0] - y[0]) || (x[1] - y[1]); }

  function index(ed) {
    if (idx[ed]) return idx[ed];
    var D = DATA[ed], use = {}, byId = {};
    D.procs.forEach(function (p) {
      byId[p.id] = p;
      ["i", "t", "o"].forEach(function (k) {
        p[k].forEach(function (id) { (use[id] = use[id] || { i: [], t: [], o: [] })[k].push(p); });
      });
    });
    Object.keys(use).forEach(function (id) { ["i", "t", "o"].forEach(function (k) { use[id][k].sort(numSort); }); });
    return (idx[ed] = { use: use, byId: byId });
  }

  function bar(ed, tab) {
    var tabs = mod(ed) ? mod(ed).tabs : [["mapa", T.map], ["grupos", T.groups], ["areas", T.areas], ["procesos", T.procs], ["ittos", T.ittos]];
    if (ed === "guia") tabs.push(["depara", T.depara]);
    if (O3 && !MODS[ed]) tabs.push(["opm3", O3.label]);
    var p7tab = !!MODS[ed] || ["mapa", "grupos", "areas", "procesos", "ittos", "opm3"].indexOf(tab) < 0;
    var h = '<div class="pn-bar"><nav class="pn-ed" aria-label="' + T.ed + '">';
    Object.keys(EDS).forEach(function (e) { h += '<a href="#/' + e + "/" + ((tab === "depara" && e !== "guia") || !!MODS[e] !== !!MODS[ed] || (p7tab && e !== ed) ? "mapa" : tab) + '"' + (e === ed ? ' aria-current="true"' : "") + ">" + EDS[e] + "</a>"; });
    h += '</nav><nav class="pn-tabs" aria-label="' + T.ed + '">';
    tabs.forEach(function (t) { h += '<a href="#/' + ed + "/" + t[0] + '"' + (t[0] === tab ? ' aria-current="true"' : "") + ">" + t[1] + "</a>"; });
    return h + "</nav></div>";
  }

  function vMap(ed) {
    if (ed === "guia") return vGuideMap(ed);
    var D = DATA[ed], h = "<h2>" + T.map + " " + EDS[ed] + '</h2><p class="pn-meta">' + T.mapLead + '</p><div class="pn-map-wrap"><table class="pn-map"><thead><tr><th></th>';
    [1, 2, 3, 4, 5].forEach(function (g) { h += "<th>" + link(ed, "grupo", g, esc(nm(D.groups[g]))) + "</th>"; });
    h += "</tr></thead><tbody>";
    Object.keys(D.areas).sort(function (a, b) { return a - b; }).forEach(function (a) {
      h += '<tr><th scope="row"><span class="pn-ref">' + a + "</span>" + link(ed, "area", a, esc(nm(D.areas[a]))) + "</th>";
      [1, 2, 3, 4, 5].forEach(function (g) {
        var ps = D.procs.filter(function (p) { return p.a == a && p.g == g; });
        h += "<td>" + (ps.length ? "<ul>" + ps.map(function (p) { return "<li>" + procLink(ed, p) + "</li>"; }).join("") + "</ul>" : "") + "</td>";
      });
      h += "</tr>";
    });
    return h + "</tbody></table></div>";
  }

  function vGuideMap(ed) {
    var D = DATA[ed], h = "<h2>" + T.map + " · " + EDS[ed] + '</h2><p class="pn-meta">' + T.guideMapLead + '</p><div class="pn-map-wrap"><table class="pn-map pn-map--groups"><thead><tr>';
    [1, 2, 3, 4, 5].forEach(function (g) { h += "<th>" + link(ed, "grupo", g, esc(nm(D.groups[g]))) + "</th>"; });
    h += "</tr></thead><tbody><tr>";
    [1, 2, 3, 4, 5].forEach(function (g) {
      h += "<td><ul>" + D.procs.filter(function (p) { return p.g == g; }).map(function (p) { return "<li>" + procLink(ed, p) + "</li>"; }).join("") + "</ul></td>";
    });
    return h + "</tr></tbody></table></div>";
  }

  function vDePara(ed) {
    var D = DATA.guia, rows = D.procs.slice().sort(function (a, b) { return numSort({ n: a.n6 }, { n: b.n6 }); });
    var h = "<h2>" + T.depara + '</h2><p class="pn-meta">' + T.deparaLead + '</p><input class="pn-search" type="search" data-filter placeholder="' + T.search + '" aria-label="' + T.search + '">' +
      '<div class="pn-table-wrap"><table class="pn-table pn-depara"><thead><tr><th>' + T.from6 + "</th><th>" + T.process + '</th><th aria-hidden="true"></th><th>' + T.guideRefShort + "</th><th>" + T.group + "</th><th>" + T.area + "</th></tr></thead><tbody>";
    var lastA = null;
    rows.forEach(function (p) {
      h += '<tr data-row' + (lastA !== null && lastA !== p.a ? ' class="pn-break"' : "") + '><td>' + link("pmbok6", "proceso", p.id, '<span class="pn-ref">' + p.n6 + "</span>") + "</td><td>" + link(ed, "proceso", p.id, esc(nm(p.name))) +
           '</td><td class="pn-arrow" aria-hidden="true">→</td><td>' + link(ed, "proceso", p.id, '<span class="pn-ref">' + p.n + "</span>") + "</td><td>" + link(ed, "grupo", p.g, esc(nm(D.groups[p.g]))) + "</td><td>" + esc(nm(D.areas[p.a])) + "</td></tr>";
      lastA = p.a;
    });
    return h + "</tbody></table></div>";
  }

  function cards(ed, kind, dict, key) {
    var D = DATA[ed], h = '<div class="pn-cards">';
    Object.keys(dict).sort(function (a, b) { return a - b; }).forEach(function (k) {
      var n = D.procs.filter(function (p) { return p[key] == k; }).length;
      h += '<div class="pn-card"><span class="pn-num">' + (kind === "area" ? k : "0" + k) + "</span>" + link(ed, kind, k, "<strong>" + esc(nm(dict[k])) + "</strong>") +
           '<span class="pn-count">' + n + " " + T.nproc + "</span></div>";
    });
    return h + "</div>";
  }
  function vGroups(ed) { return "<h2>" + T.groups + '</h2><p class="pn-meta">' + EDS[ed] + "</p>" + cards(ed, "grupo", DATA[ed].groups, "g"); }
  function vAreas(ed) { return "<h2>" + T.areas + '</h2><p class="pn-meta">' + EDS[ed] + "</p>" + cards(ed, "area", DATA[ed].areas, "a"); }

  function vGroup(ed, g) {
    var D = DATA[ed]; if (!D.groups[g]) return null;
    var h = "<h2>" + esc(nm(D.groups[g])) + '</h2><p class="pn-meta">' + T.group + " · " + EDS[ed] + "</p>" + (O3 ? O3.ctx(ed, "group", g) : "") + '<div class="pn-cols">';
    Object.keys(D.areas).sort(function (a, b) { return a - b; }).forEach(function (a) {
      var ps = D.procs.filter(function (p) { return p.a == a && p.g == g; });
      if (!ps.length) return;
      h += '<div class="pn-col"><h3>' + link(ed, "area", a, esc(nm(D.areas[a]))) + "</h3><ul>" + ps.map(function (p) { return "<li>" + procLink(ed, p) + "</li>"; }).join("") + "</ul></div>";
    });
    return h + "</div>";
  }

  function vArea(ed, a) {
    var D = DATA[ed]; if (!D.areas[a]) return null;
    var h = '<h2><span class="pn-ref">' + a + "</span>" + esc(nm(D.areas[a])) + '</h2><p class="pn-meta">' + T.area + " · " + EDS[ed] + "</p>" + (O3 ? O3.ctx(ed, "area", a) : "") + '<div class="pn-cols">';
    [1, 2, 3, 4, 5].forEach(function (g) {
      var ps = D.procs.filter(function (p) { return p.a == a && p.g == g; });
      h += '<div class="pn-col"><h3>' + link(ed, "grupo", g, esc(nm(D.groups[g]))) + "</h3>" +
           (ps.length ? "<ul>" + ps.map(function (p) { return "<li>" + procLink(ed, p) + "</li>"; }).join("") + "</ul>" : '<p class="pn-empty">' + T.none + "</p>") + "</div>";
    });
    return h + "</div>";
  }

  function vProcs(ed) {
    var D = DATA[ed], h = "<h2>" + T.procs + '</h2><p class="pn-meta">' + T.procLead + " · " + EDS[ed] + '</p><input class="pn-search" type="search" data-filter placeholder="' + T.search + '" aria-label="' + T.search + '">' +
      '<div class="pn-table-wrap"><table class="pn-table"><thead><tr><th>' + T.ref + "</th><th>" + T.process + "</th><th>" + T.area + "</th><th>" + T.group + "</th></tr></thead><tbody>";
    D.procs.forEach(function (p) {
      h += '<tr data-row><td><span class="pn-ref">' + p.n + "</span></td><td>" + link(ed, "proceso", p.id, esc(nm(p.name))) + "</td><td>" + link(ed, "area", p.a, esc(nm(D.areas[p.a]))) +
           "</td><td>" + link(ed, "grupo", p.g, esc(nm(D.groups[p.g]))) + "</td></tr>";
    });
    return h + "</tbody></table></div>";
  }

  function flowList(ed, title, ps, self) {
    ps = ps.filter(function (p) { return p.id !== self; });
    if (!ps.length) return "";
    return '<details class="pn-flow"><summary>' + title + " (" + ps.length + ")</summary><ul>" + ps.map(function (p) { return "<li>" + procLink(ed, p) + "</li>"; }).join("") + "</ul></details>";
  }

  function vProc(ed, id) {
    var D = DATA[ed], X = index(ed), p = X.byId[id]; if (!p) return null;
    var h = '<h2><span class="pn-ref">' + p.n + "</span>" + esc(nm(p.name)) + '</h2><p class="pn-meta">' + EDS[ed] + "</p>" +
      '<ul class="pn-tags"><li><b>' + T.group + "</b>" + link(ed, "grupo", p.g, esc(nm(D.groups[p.g]))) + "</li><li><b>" + T.area + "</b>" + link(ed, "area", p.a, esc(nm(D.areas[p.a]))) + "</li>" +
      (p.n6 ? "<li><b>" + T.from6 + "</b>" + link("pmbok6", "proceso", p.id, p.n6 + " → " + T.guideRefShort + " " + p.n) + "</li>" : "") + "</ul>" +
      (O3 ? O3.ctx(ed, "proc", p.id) : "") + '<div class="pn-cols pn-ito">';
    [["i", T.inputs], ["t", T.tools], ["o", T.outputs]].forEach(function (col) {
      var items = p[col[0]].map(function (iid) {
        var u = X.use[iid], extra = "";
        if (col[0] === "i") extra = flowList(ed, T.from, u.o, p.id);
        if (col[0] === "o") extra = flowList(ed, T.to, u.i, p.id);
        return { n: nm(D.ittos[iid]), h: '<li><a href="#/' + ed + "/itto/" + iid + '" title="' + esc(desc(D.ittos[iid])) + '">' + esc(nm(D.ittos[iid])) + "</a>" + extra + "</li>" };
      }).sort(function (a, b) { return a.n.localeCompare(b.n, L); });
      h += '<div class="pn-col"><h3>' + col[1] + "</h3><ul>" + items.map(function (x) { return x.h; }).join("") + "</ul></div>";
    });
    return h + "</div>";
  }

  function vIttos(ed) {
    var D = DATA[ed], X = index(ed);
    var list = Object.keys(D.ittos).map(function (id) { var u = X.use[id] || { i: [], t: [], o: [] }; return { id: id, n: nm(D.ittos[id]), c: u.i.length + u.t.length + u.o.length }; })
      .sort(function (a, b) { return a.n.localeCompare(b.n, L); });
    return "<h2>" + T.ittos + '</h2><p class="pn-meta">' + T.ittoLead + " · " + EDS[ed] + '</p><input class="pn-search" type="search" data-filter placeholder="' + T.search + '" aria-label="' + T.search + '">' +
      '<ul class="pn-alpha">' + list.map(function (x) { return "<li data-row>" + link(ed, "itto", x.id, esc(x.n)) + "<small>" + x.c + "</small></li>"; }).join("") + "</ul>";
  }

  function vItto(ed, id) {
    var D = DATA[ed], X = index(ed); if (!D.ittos[id]) return null;
    var u = X.use[id] || { i: [], t: [], o: [] }, ds = desc(D.ittos[id]), h = "<h2>" + esc(nm(D.ittos[id])) + '</h2><p class="pn-meta">ITTO · ' + EDS[ed] + "</p>" +
      (ds ? '<p class="pn-desc">' + esc(ds) + "</p>" : "");
    [["o", T.outputOf], ["i", T.inputOf], ["t", T.toolOf]].forEach(function (s) {
      if (!u[s[0]].length) return;
      h += '<section class="pn-section"><h3>' + s[1] + " (" + u[s[0]].length + ')</h3><div class="pn-table-wrap"><table class="pn-table"><thead><tr><th>' + T.ref + "</th><th>" + T.process + "</th><th>" + T.area + "</th><th>" + T.group + "</th></tr></thead><tbody>";
      u[s[0]].forEach(function (p) {
        h += '<tr><td><span class="pn-ref">' + p.n + "</span></td><td>" + link(ed, "proceso", p.id, esc(nm(p.name))) + "</td><td>" + link(ed, "area", p.a, esc(nm(D.areas[p.a]))) +
             "</td><td>" + link(ed, "grupo", p.g, esc(nm(D.groups[p.g]))) + "</td></tr>";
      });
      h += "</tbody></table></div></section>";
    });
    return h;
  }

  var TAB_OF = { mapa: "mapa", grupos: "grupos", grupo: "grupos", areas: "areas", area: "areas", procesos: "procesos", proceso: "procesos", ittos: "ittos", itto: "ittos", depara: "depara", opm3: "opm3" };
  function render() {
    var parts = location.hash.replace(/^#\/?/, "").split("/");
    var ed = EDS[parts[0]] ? parts[0] : "pmbok6", kind = TAB_OF[parts[1]] ? parts[1] : "mapa", id = parts[2];
    if (MODS[ed]) return renderMod(ed, parts);
    if (kind === "opm3" && O3) return renderOpm3(ed, parts);
    var body;
    switch (kind) {
      case "grupos": body = vGroups(ed); break;
      case "areas": body = vAreas(ed); break;
      case "procesos": body = vProcs(ed); break;
      case "ittos": body = vIttos(ed); break;
      case "grupo": body = vGroup(ed, id); break;
      case "area": body = vArea(ed, id); break;
      case "proceso": body = vProc(ed, +id); break;
      case "itto": body = vItto(ed, id); break;
      case "depara": body = ed === "guia" ? vDePara(ed) : null; break;
      default: body = vMap(ed);
    }
    view.innerHTML = bar(ed, TAB_OF[kind]) + (body || '<p class="pn-meta">' + T.notFound + "</p>");
    if (parts.length > 2 || parts[1]) { var top = root.getBoundingClientRect().top + window.scrollY - 12; if (window.scrollY > top) window.scrollTo(0, top); }
  }

  function scrollTop(parts) { if (parts.length > 2 || parts[1]) { var top = root.getBoundingClientRect().top + window.scrollY - 12; if (window.scrollY > top) window.scrollTo(0, top); } }
  function renderMod(ed, parts) {
    var M = mod(ed), k = parts[1] || "mapa", nf = '<p class="pn-meta">' + T.notFound + "</p>";
    if (!M) { view.innerHTML = bar(ed, "mapa") + nf; return; }
    M.ready(root.getAttribute("data-" + ed) || "/assets/data/" + ed + "-nav.json", { data6: DATA }).then(function () {
      view.innerHTML = bar(ed, M.tabOf(k)) + (M.view(k, parts[2]) || nf);
      M.after(view);
      if (!M.keepScroll(k)) scrollTop(parts);
    }).catch(function () { view.innerHTML = bar(ed, "mapa") + nf; });
  }

  var firstHash = location.hash;
  function renderOpm3(ed, parts) {
    var at = location.hash;
    O3.ready(root.getAttribute("data-opm3") || "/assets/data/opm3-nav.json").then(function () {
      if (location.hash !== at) return;
      view.innerHTML = bar(ed, "opm3") + O3.view(ed, parts[2], DATA);
      /* Quien llega desde un enlace de otra página ve la autoevaluación, no la introducción del navegador */
      if (at === firstHash) root.scrollIntoView({ behavior: "instant", block: "start" }); else scrollTop(parts);
      firstHash = null;
    }).catch(function () { view.innerHTML = bar(ed, "opm3") + '<p class="pn-meta">' + T.notFound + "</p>"; });
  }

  if (O3) view.addEventListener("click", function (e) { O3.onClick(view, e); });
  if (O3) view.addEventListener("submit", function (e) { O3.onSubmit(view, e); });
  view.addEventListener("input", function (e) {
    if (e.target.hasAttribute("data-o3")) return O3.onInput(view, e.target);
    if (!e.target.hasAttribute("data-filter")) return;
    var q = e.target.value.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    Array.prototype.forEach.call(view.querySelectorAll("[data-row]"), function (r) {
      r.hidden = q && r.textContent.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").indexOf(q) < 0;
    });
  });

  fetch(root.getAttribute("data-pmbok")).then(function (r) { return r.json(); }).then(function (d) {
    DATA = d; render(); window.addEventListener("hashchange", render);
  }).catch(function () { view.innerHTML = '<p class="pn-meta">' + T.notFound + "</p>"; });
})();
