/* Autoevaluación OPM3® — consulta con filtros — Menezes.PRO
   Módulo que usa pmbok-nav.js en la pestaña "opm3" de las ediciones con áreas y grupos
   (#/pmbok5/opm3, #/pmbok6/opm3, #/guia/opm3). Los filtros viajan en el hash:
   #/pmbok6/opm3/d=y&a=y5&g=y2&s=0  (d dominio, a área, g grupo, s etapa, c habilitador, p proceso, q texto).
   Datos: /assets/data/opm3-nav.json. Las preguntas tienen redacción propia (EN/ES/PT);
   no se debe incluir aquí el texto del cuestionario del PMI. */
(function () {
  "use strict";
  var L = (document.documentElement.lang || "en").slice(0, 2);
  if (["en", "es", "pt"].indexOf(L) < 0) L = "en";

  var T = {
    en: { title: "OPM3® self-assessment", lead: "501 questions to find out which good practices your organization already has and which are missing. Filter them by domain, area and process group.",
          domain: "Domain", area: "Knowledge area", group: "Process group", stage: "Improvement stage", enabler: "Organizational enabler", search: "Search the questions…",
          all: "All", allF: "All", allEn: "All enablers", byDiv: "By dimension", byCat: "By category", clear: "Clear filters", q: ["question", "questions"], proc: ["process", "processes"],
          none: "No questions match these filters.", noProc: "OPM3® follows the 5th edition of the PMBOK® Guide, so this process, which was added later, has no questions of its own.",
          pick: "Choose a cell to see its questions, or use the filters above.", areaByGroup: "area by process group", total: "Total", process: "Process", remove: "Remove this filter",
          only5: "PMBOK® 5 only", en: "Organizational enablers", enLead: "Conditions of structure, culture, technology and people that support the three domains.", bp: "Good practice no.",
          ctx: { area: "OPM3® questions for this area →", group: "OPM3® questions for this process group →", proc: "OPM3® questions for this process →" },
          stages: ["Standardize", "Measure", "Control", "Improve"], scope: { f: "portfolios", g: "programs", y: "projects" },
          ask: [function (n, s) { return "Does “" + n + "” have an owner and a documented procedure that is known and followed in all " + s + "?"; },
                function (n) { return "Has the organization defined what matters most in “" + n + "” and does it measure it regularly?"; },
                function (n) { return "Are there limits that show when “" + n + "” is off track, and are deviations corrected?"; },
                function (n) { return "Are the causes of problems in “" + n + "” addressed, and do the improvements become part of the usual way of working?"; }],
          note: "The questions are worded by menezes.PRO, based on the good practices in the third edition of OPM3® (2013); they are not the official PMI questionnaire. The number identifies the good practice in the standard. The project domain follows PMBOK® 5; in the other editions each process is shown in its current area." },
    es: { title: "Autoevaluación OPM3®", lead: "501 preguntas para saber qué buenas prácticas ya tiene su organización y cuáles le faltan. Fíltrelas por dominio, área y grupo de procesos.",
          domain: "Dominio", area: "Área de conocimiento", group: "Grupo de procesos", stage: "Etapa de mejora", enabler: "Habilitador organizacional", search: "Buscar en las preguntas…",
          all: "Todos", allF: "Todas", allEn: "Todos los habilitadores", byDiv: "Por dimensión", byCat: "Por categoría", clear: "Limpiar filtros", q: ["pregunta", "preguntas"], proc: ["proceso", "procesos"],
          none: "Ninguna pregunta coincide con estos filtros.", noProc: "OPM3® sigue la 5.ª edición de la Guía del PMBOK®, por lo que este proceso, agregado después, no tiene preguntas propias.",
          pick: "Elija una celda para ver sus preguntas o use los filtros de arriba.", areaByGroup: "área por grupo de procesos", total: "Total", process: "Proceso", remove: "Quitar este filtro",
          only5: "Solo en PMBOK® 5", en: "Habilitadores organizacionales", enLead: "Condiciones de estructura, cultura, tecnología y personas que sostienen los tres dominios.", bp: "Buena práctica n.º",
          ctx: { area: "Preguntas OPM3® de esta área →", group: "Preguntas OPM3® de este grupo de procesos →", proc: "Preguntas OPM3® de este proceso →" },
          stages: ["Estandarizar", "Medir", "Controlar", "Mejorar"], scope: { f: "portafolios", g: "programas", y: "proyectos" },
          ask: [function (n, s) { return "¿«" + n + "» tiene un responsable y un procedimiento documentado, que se conoce y se sigue en todos los " + s + "?"; },
                function (n) { return "¿Está definido qué es lo más importante en «" + n + "» y se mide con regularidad?"; },
                function (n) { return "¿Hay límites que muestren cuándo «" + n + "» se desvía, y se corrigen esas desviaciones?"; },
                function (n) { return "¿Se atacan las causas de los problemas en «" + n + "» y las mejoras pasan a ser parte de la forma habitual de trabajar?"; }],
          note: "Las preguntas tienen redacción propia de menezes.PRO, a partir de las buenas prácticas de la tercera edición de OPM3® (2013); no son el cuestionario oficial del PMI. El número identifica la buena práctica en el estándar. El dominio de proyectos sigue el PMBOK® 5; en las demás ediciones cada proceso aparece en su área actual." },
    pt: { title: "Autoavaliação OPM3®", lead: "501 perguntas para saber quais boas práticas sua organização já tem e quais faltam. Filtre-as por domínio, área e grupo de processos.",
          domain: "Domínio", area: "Área de conhecimento", group: "Grupo de processos", stage: "Etapa de melhoria", enabler: "Habilitador organizacional", search: "Buscar nas perguntas…",
          all: "Todos", allF: "Todas", allEn: "Todos os habilitadores", byDiv: "Por dimensão", byCat: "Por categoria", clear: "Limpar filtros", q: ["pergunta", "perguntas"], proc: ["processo", "processos"],
          none: "Nenhuma pergunta corresponde a estes filtros.", noProc: "O OPM3® segue a 5.ª edição do Guia PMBOK®, por isso este processo, acrescentado depois, não tem perguntas próprias.",
          pick: "Escolha uma célula para ver suas perguntas ou use os filtros acima.", areaByGroup: "área por grupo de processos", total: "Total", process: "Processo", remove: "Remover este filtro",
          only5: "Somente no PMBOK® 5", en: "Habilitadores organizacionais", enLead: "Condições de estrutura, cultura, tecnologia e pessoas que sustentam os três domínios.", bp: "Boa prática n.º",
          ctx: { area: "Perguntas OPM3® desta área →", group: "Perguntas OPM3® deste grupo de processos →", proc: "Perguntas OPM3® deste processo →" },
          stages: ["Padronizar", "Medir", "Controlar", "Melhorar"], scope: { f: "portfólios", g: "programas", y: "projetos" },
          ask: [function (n, s) { return "«" + n + "» tem um responsável e um procedimento documentado, conhecido e seguido em todos os " + s + "?"; },
                function (n) { return "Está definido o que é mais importante em «" + n + "» e isso é medido com regularidade?"; },
                function (n) { return "Há limites que mostrem quando «" + n + "» se desvia, e esses desvios são corrigidos?"; },
                function (n) { return "As causas dos problemas em «" + n + "» são tratadas e as melhorias passam a fazer parte da forma habitual de trabalhar?"; }],
          note: "As perguntas têm redação própria da menezes.PRO, com base nas boas práticas da terceira edição do OPM3® (2013); não são o questionário oficial do PMI. O número identifica a boa prática no padrão. O domínio de projetos segue o PMBOK® 5; nas demais edições cada processo aparece em sua área atual." }
  }[L];

  var KEYS = ["d", "a", "g", "s", "c", "p", "q"], DOMS = ["f", "g", "y"];
  var O = null, loading = null, sets = {}, ED = "", D = null, st = {};

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function nm(o) { return o ? (o[L] || o.en) : ""; }
  function plain(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function count(n, w) { return n + " " + w[n === 1 ? 0 : 1]; }

  function ready(url) {
    return loading || (loading = fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) { O = d; })
      .catch(function (e) { loading = null; throw e; }));
  }

  /* Preguntas de una edición: los procesos de proyecto toman área, grupo y nombre de esa edición */
  function questions(data) {
    if (sets[ED]) return sets[ED];
    var by = {}, by5 = {}, out = [];
    D.procs.forEach(function (p) { by[p.id] = p; });
    data.pmbok5.procs.forEach(function (p) { by5[p.id] = p; });
    var list = O.procs.map(function (o) {
      if (o.d !== "y") return { d: o.d, a: o.a, g: o.g, n: nm(o.n), q: o.q };
      var p = by[ED === "pmbok5" ? o.p5 : o.p6], old = !p;
      p = p || by5[o.p5];
      return { d: "y", a: +p.a, g: +p.g, n: nm(p.name), ref: p.n, id: p.id, old: old, q: o.q };
    });
    list.sort(function (x, y) {
      var r = function (o) { return o.ref ? +o.ref.split(".")[1] + (o.old ? 100 : 0) : 0; };
      return DOMS.indexOf(x.d) - DOMS.indexOf(y.d) || x.a - y.a || (x.d === "y" ? r(x) - r(y) : x.g - y.g);
    });
    list.forEach(function (o) {
      T.stages.forEach(function (_, s) { out.push(item({ proc: o, d: o.d, a: o.d + o.a, g: o.d + o.g, s: s, id: o.q[s], t: T.ask[s](o.n, T.scope[o.d]) })); });
    });
    O.enablers.forEach(function (e) { out.push(item({ en: e, d: e.d, id: e.id, t: nm(e.t) })); });
    return (sets[ED] = out);
  }
  function item(x) { x.find = plain(x.t + " " + x.id); return x; }

  function areaName(k) { return k[0] === "y" ? nm(D.areas[k.slice(1)]) : nm(O.areas[k[0]][k.slice(1)]); }
  function groupName(k) { return k[0] === "y" ? nm(D.groups[k.slice(1)]) : nm(O.groups[k[0]][k.slice(1)]); }
  function areaKeys(d) { return Object.keys(d === "y" ? D.areas : O.areas[d]).sort(function (a, b) { return a - b; }).map(function (k) { return d + k; }); }
  function groupKeys(d) { return Object.keys(d === "y" ? D.groups : O.groups[d]).sort().map(function (k) { return d + k; }); }

  function match(f) {
    var words = f.q ? plain(f.q).split(/\s+/).filter(Boolean) : [];
    return sets[ED].filter(function (x) {
      if (f.d && x.d.indexOf(f.d) < 0) return false;
      if (f.a && x.a !== f.a) return false;
      if (f.g && x.g !== f.g) return false;
      if (f.s && (x.en || x.s !== +f.s)) return false;
      if (f.p && (!x.proc || x.proc.old || x.proc.d !== "y" || x.proc.id !== +f.p)) return false;
      if (f.c && (!x.en || (f.c !== "all" && (f.c[0] === "v" ? x.en.v : x.en.c) !== +f.c.slice(1)))) return false;
      return words.every(function (w) { return x.find.indexOf(w) >= 0; });
    });
  }

  /* Cambiar un filtro descarta los que ya no pueden convivir con él, para no dejar combinaciones vacías */
  function change(f, key, val) {
    var n = {};
    KEYS.forEach(function (k) { if (f[k]) n[k] = f[k]; });
    if (val) n[key] = val; else delete n[key];
    if (key !== "q" && key !== "s") delete n.p;
    if (key === "a" || key === "g") { if (val) n.d = val[0]; }
    if (key === "d" && val) ["a", "g"].forEach(function (k) { if (n[k] && n[k][0] !== val) delete n[k]; });
    if (key === "c" && val) ["a", "g", "s"].forEach(function (k) { delete n[k]; });
    if ((key === "a" || key === "g" || key === "s") && val) delete n.c;
    return n;
  }

  function encode(f) { return KEYS.filter(function (k) { return f[k]; }).map(function (k) { return k + "=" + encodeURIComponent(f[k]); }).join("&"); }
  function hash(ed, f) { var e = encode(f); return "#/" + ed + "/opm3" + (e ? "/" + e : ""); }
  function parse(str) {
    var f = {}, ok = { d: /^[fgy]$/, a: /^[fgy]\d+$/, g: /^[fgy]\d$/, s: /^[0-3]$/, c: /^(all|[cv]\d+)$/, p: /^\d+$/, q: /./ };
    (str || "").split("&").forEach(function (kv) {
      var i = kv.indexOf("="), k = kv.slice(0, i), v;
      try { v = decodeURIComponent(kv.slice(i + 1)); } catch (e) { return; }
      if (ok[k] && ok[k].test(v)) f[k] = v;
    });
    if (f.a && f.a[0] !== "y" && !O.areas[f.a[0]][f.a.slice(1)] || f.a && f.a[0] === "y" && !D.areas[f.a.slice(1)]) delete f.a;
    if (f.g && groupKeys(f.g[0]).indexOf(f.g) < 0) delete f.g;
    if (f.c && f.c !== "all" && !(f.c[0] === "v" ? O.divs : O.cats)[f.c.slice(1)]) delete f.c;
    return f;
  }

  function select(key, label, first, groups) {
    var h = '<label class="o3q-f"><span>' + label + '</span><select class="pn-search p7-sel" data-o3="' + key + '"><option value="">' + first + "</option>";
    groups.forEach(function (g) {
      if (g[0]) h += '<optgroup label="' + esc(g[0]) + '">';
      g[1].forEach(function (o) {
        var on = st[key] === o[0], n = match(change(st, key, o[0])).length;
        h += '<option value="' + o[0] + '"' + (on ? " selected" : "") + (n || on ? "" : " disabled") + ">" + esc(o[1]) + " (" + n + ")</option>";
      });
      if (g[0]) h += "</optgroup>";
    });
    return h + "</select></label>";
  }
  function selects() {
    var ds = st.d ? [st.d] : DOMS, opt = function (keys, name) { return keys.map(function (k) { return [k, name(k)]; }); };
    return select("d", T.domain, T.all, [["", DOMS.map(function (d) { return [d, nm(O.domains[d])]; })]]) +
      select("a", T.area, T.allF, ds.map(function (d) { return [nm(O.domains[d]), opt(areaKeys(d), areaName)]; })) +
      select("g", T.group, T.all, ds.map(function (d) { return [nm(O.domains[d]), opt(groupKeys(d), groupName)]; })) +
      select("s", T.stage, T.allF, [["", T.stages.map(function (s, i) { return [String(i), s]; })]]) +
      select("c", T.enabler, T.all, [["", [["all", T.allEn]]], [T.byDiv, O.divs.map(function (x, i) { return ["v" + i, nm(x)]; })], [T.byCat, O.cats.map(function (x, i) { return ["c" + i, nm(x)]; })]]);
  }

  /* Sin filtros: cuántas preguntas hay en cada cruce de área y grupo */
  function overview() {
    var h = '<p class="pn-meta">' + T.pick + "</p>";
    DOMS.slice().reverse().forEach(function (d) {
      var gs = groupKeys(d), cell = function (f, cls) { var n = match(f).length; return "<td" + (cls ? ' class="' + cls + '"' : "") + ">" + (n ? '<a href="' + hash(ED, f) + '" aria-label="' + esc([f.a && areaName(f.a), f.g && groupName(f.g), count(n, T.q)].filter(Boolean).join(", ")) + '">' + n + "</a>" : "") + "</td>"; };
      h += '<section class="pn-section"><h3>' + esc(nm(O.domains[d])) + '</h3><div class="pn-map-wrap"><table class="pn-map o3q-map"><thead><tr><th>' + T.area + "</th>" +
        gs.map(function (g) { return '<th scope="col"><a href="' + hash(ED, { d: d, g: g }) + '">' + esc(groupName(g)) + "</a></th>"; }).join("") + '<th scope="col">' + T.total + "</th></tr></thead><tbody>";
      areaKeys(d).forEach(function (a) {
        h += '<tr><th scope="row">' + (d === "y" ? '<span class="pn-ref">' + a.slice(1) + "</span>" : "") + '<a href="' + hash(ED, { d: d, a: a }) + '">' + esc(areaName(a)) + "</a></th>" +
          gs.map(function (g) { return cell({ d: d, a: a, g: g }); }).join("") + cell({ d: d, a: a }, "o3q-tot") + "</tr>";
      });
      h += "</tbody></table></div></section>";
    });
    return h + '<section class="pn-section"><h3>' + T.en + '</h3><p class="pn-meta">' + T.enLead + '</p><ul class="p7-chips">' + O.cats.map(function (c, i) {
      return '<li><a href="' + hash(ED, { c: "c" + i }) + '">' + esc(nm(c)) + " (" + match({ c: "c" + i }).length + ")</a></li>";
    }).join("") + "</ul></section>";
  }

  function results() {
    if (!KEYS.some(function (k) { return st[k]; })) return overview();
    var xs = match(st), procs = [], h = "", lastA = null, lastP = null, lastC = null;
    xs.forEach(function (x) { if (x.proc && procs.indexOf(x.proc) < 0) procs.push(x.proc); });
    h += '<p class="o3q-sum" role="status"><strong>' + count(xs.length, T.q) + "</strong>" + (procs.length ? " · " + count(procs.length, T.proc) : "");
    if (st.p) {
      var p = D.procs.filter(function (o) { return o.id === +st.p; })[0];
      if (p) h += ' <a class="o3q-chip" href="' + hash(ED, change(st, "a", "y" + p.a)) + '" title="' + T.remove + '">' + T.process + ": " + p.n + " " + esc(nm(p.name)) + ' <span aria-hidden="true">×</span></a>';
    }
    h += ' <a class="o3q-clear" href="' + hash(ED, {}) + '">' + T.clear + "</a></p>";
    if (!xs.length) return h + '<p class="pn-meta">' + (st.p && !st.q ? T.noProc : T.none) + "</p>";
    xs.forEach(function (x) {
      if (x.proc) {
        var o = x.proc;
        if (o !== lastP && lastP) h += "</ol></div>";
        if (x.a !== lastA) { h += '<h3 class="o3q-area">' + esc(nm(O.domains[o.d])) + " · " + esc(areaName(x.a)) + "</h3>"; lastA = x.a; }
        if (o !== lastP) {
          h += '<div class="o3q-block"><h4>' + (o.ref ? '<span class="pn-ref">' + o.ref + "</span>" : "") +
            (o.id ? '<a href="#/' + (o.old ? "pmbok5" : ED) + "/proceso/" + o.id + '">' + esc(o.n) + "</a>" : esc(o.n)) + "<small>" + esc(groupName(x.g)) + (o.old ? " · " + T.only5 : "") + '</small></h4><ol class="o3q-list">';
          lastP = o;
        }
        h += row(x, T.stages[x.s]);
      } else {
        if (lastP) { h += "</ol></div>"; lastP = null; }
        if (x.en.c !== lastC) {
          if (lastC !== null) h += "</ol></div>";
          h += '<div class="o3q-block"><h3 class="o3q-area">' + T.en + " · " + esc(nm(O.cats[x.en.c])) + '</h3><ol class="o3q-list">';
          lastC = x.en.c;
        }
        h += row(x, nm(O.divs[x.en.v]), x.en.d.split("").map(function (d) { return nm(O.domains[d]); }).join(", "));
      }
    });
    return h + "</ol></div>";
  }
  function row(x, tag, extra) {
    return '<li><span class="o3q-tag">' + esc(tag) + '</span><span class="o3q-t">' + esc(x.t) + (extra ? "<small>" + esc(extra) + "</small>" : "") + '</span><span class="o3q-id" title="' + T.bp + " " + x.id + '">' + x.id + "</span></li>";
  }

  function view(ed, str, data) {
    ED = ed; D = data[ed]; questions(data); st = parse(str);
    return "<h2>" + T.title + '</h2><p class="pn-meta">' + T.lead + '</p><div class="o3q-filters"><div class="o3q-selects" data-o3-selects>' + selects() +
      '</div><input class="pn-search" type="search" data-o3="q" value="' + esc(st.q || "") + '" placeholder="' + T.search + '" aria-label="' + T.search + '"></div>' +
      '<div data-o3-results>' + results() + '</div><p class="pn-note">' + T.note + "</p>";
  }

  /* Un cambio de filtro actualiza el enlace sin crear entradas en el historial ni perder el foco */
  function onInput(root, el) {
    var key = el.getAttribute("data-o3");
    st = change(st, key, key === "q" ? el.value.trim() : el.value);
    history.replaceState(null, "", hash(ED, st));
    root.querySelector("[data-o3-selects]").innerHTML = selects();
    root.querySelector("[data-o3-results]").innerHTML = results();
    if (key !== "q") root.querySelector('[data-o3="' + key + '"]').focus();
  }

  /* Enlace desde las páginas de área, grupo y proceso */
  function ctx(ed, kind, id) {
    var f = kind === "area" ? { d: "y", a: "y" + id } : kind === "group" ? { d: "y", g: "y" + id } : { d: "y", p: String(id) };
    return '<p class="o3q-ctx"><a class="pn-cta" href="' + hash(ed, f) + '">' + T.ctx[kind] + "</a></p>";
  }

  window.OPM3NAV = { label: T.title, ready: ready, view: view, onInput: onInput, ctx: ctx };
})();
