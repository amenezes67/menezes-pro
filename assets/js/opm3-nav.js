/* Autoevaluación OPM3® — consulta con filtros — Menezes.PRO
   Módulo que usa pmbok-nav.js en la pestaña "opm3" de las ediciones con áreas y grupos
   (#/pmbok5/opm3, #/pmbok6/opm3, #/guia/opm3). Los filtros viajan en el hash:
   #/pmbok6/opm3/d=y&a=y5&g=y2&s=0  (d dominio, a área, g grupo, s etapa, c habilitador, p proceso, q texto,
   m modo: 1 = responder la autoevaluación, r = resultados). Las respuestas (0 a 3) se guardan solo en
   localStorage ("mp_opm3": { número de buena práctica: puntos }) y no se envían a ningún servidor.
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
          ev: { start: "Do your own self-assessment", go: "Continue your self-assessment", browse: "Back to browsing", results: "See results", back: "Keep answering", csv: "Download for Excel", wipe: "Delete my answers", sure: "Delete everything?",
                lead: "For each question, mark the option that best describes your organization. To undo an answer, click it again.", pdf: "Download PDF", form: { title: "Your organization's details", lead: "The PDF is created on your device with your results and your answers for the current selection. menezes.PRO receives the details in this form and a summary of your score, but not your individual answers.",
                  f: { company: "Company", address: "Address", city: "City", country: "Country", name: "Your name", role: "Position", email: "Email", phone: "Phone" }, req: "Fields marked with * are required.",
                  agree: "I agree that menezes.PRO may receive and store these details and the summary of my score. *", ask: "Would you like us to contact you about a possible in-depth assessment? *", yes: "Yes, contact me", no: "No, thank you", go: "Send and download PDF", busy: "Preparing the PDF…", sending: "PDF downloaded. Sending your details…", okT: "Your details were sent", ok: "The PDF is in your downloads folder and we have received your details and score. Thank you.", again: "Download the PDF again", noT: "Your details could not be sent",
                  noMail: "The PDF has been downloaded, but we did not receive your details. You can try again. If you would like us to contact you, write to us from the contact page.", fail: "The PDF could not be created. Please try again.", missing: "Fill in the required fields, tick the consent box and answer the last question.", close: "Cancel" },
                rep: { title: "OPM3® self-assessment", by: "Prepared for", date: "Date", scope: "Scope", all: "All domains", contact: "Contact", answers: "Answers", top: "The 15 lowest-scoring gaps. The complete answers follow.", page: "Page",
                  note: "Self-assessment completed by the organization itself with the menezes.PRO tool. It is a guide only: it is not an official PMI assessment or a certification, and menezes.PRO has not verified the answers. OPM3 and PMI are registered marks of the Project Management Institute, Inc." },
                priv: "Your answers are saved in this browser. menezes.PRO only receives a summary of your score if you request the PDF.",
                pick: "Choose an area to start; you don't have to answer everything. Each cell shows how many questions you have answered.",
                opts: ["Not in place", "Partly in place", "In place, not always followed", "In place and always followed"], done: "answered", of: "of", pts: "points",
                res: "Your results", none: "There are no answers yet for this selection.", part: "The result covers only the questions answered, so it will change as you answer more.", possible: "of the possible points",
                cover: "Progress by domain", coverLead: "Questions answered out of all those in each domain. Organizational enablers are not included.", byDom: "Score by domain", byStage: "By improvement stage", byArea: "By knowledge area", byCat: "By enabler", gaps: "Gaps to close", gapLead: "Questions scored below 3, starting with the lowest scores and the earliest stages. Which ones to close first depends on your strategy and your environment.",
                noGaps: "No gaps among the questions answered.", more: "Show all", how: "The percentage is the points obtained divided by the maximum (3 per question answered). It is a guide by menezes.PRO, not an official PMI rating.",
                cols: ["No.", "Domain", "Area or category", "Process group", "Stage or dimension", "Process", "Question", "Score", "Meaning"], file: "opm3-self-assessment" },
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
          ev: { start: "Haga su propia autoevaluación", go: "Continuar su autoevaluación", browse: "Volver a la consulta", results: "Ver resultados", back: "Seguir respondiendo", csv: "Descargar para Excel", wipe: "Borrar mis respuestas", sure: "¿Borrar todo?",
                lead: "En cada pregunta, marque la opción que mejor describe a su organización. Para quitar una respuesta, vuelva a pulsarla.", pdf: "Descargar PDF", form: { title: "Datos de su organización", lead: "El PDF se crea en su equipo con los resultados y las respuestas de la selección actual. menezes.PRO recibe los datos de este formulario y un resumen de su puntaje, pero no cada una de sus respuestas.",
                  f: { company: "Empresa", address: "Dirección", city: "Ciudad", country: "País", name: "Su nombre", role: "Cargo", email: "Correo electrónico", phone: "Teléfono" }, req: "Los campos con * son obligatorios.",
                  agree: "Acepto que menezes.PRO reciba y conserve estos datos y el resumen de mi puntaje. *", ask: "¿Desea que lo contactemos para una posible evaluación exhaustiva? *", yes: "Sí, contáctenme", no: "No, gracias", go: "Enviar y descargar PDF", busy: "Preparando el PDF…", sending: "PDF descargado. Enviando sus datos…", okT: "Sus datos se enviaron", ok: "El PDF está en su carpeta de descargas y recibimos sus datos y su puntaje. Gracias.", again: "Descargar el PDF otra vez", noT: "No se pudieron enviar sus datos",
                  noMail: "El PDF se descargó, pero no recibimos sus datos. Puede intentarlo de nuevo. Si quiere que lo contactemos, escríbanos desde la página de contacto.", fail: "No se pudo crear el PDF. Inténtelo de nuevo.", missing: "Complete los campos obligatorios, marque la casilla de consentimiento y responda la última pregunta.", close: "Cancelar" },
                rep: { title: "Autoevaluación OPM3®", by: "Preparada para", date: "Fecha", scope: "Alcance", all: "Todos los dominios", contact: "Contacto", answers: "Respuestas", top: "Las 15 brechas de menor puntaje. Más abajo están todas las respuestas.", page: "Página",
                  note: "Autoevaluación realizada por la propia organización con la herramienta de menezes.PRO. Es orientativa: no es una evaluación oficial del PMI ni una certificación, y menezes.PRO no ha verificado las respuestas. OPM3 y PMI son marcas registradas del Project Management Institute, Inc." },
                priv: "Sus respuestas se guardan en este navegador. menezes.PRO solo recibe un resumen de su puntaje si usted pide el PDF.",
                pick: "Elija un área para empezar; no hace falta responder todo. Cada celda muestra cuántas preguntas ha respondido.",
                opts: ["No existe", "Existe en parte", "Existe, no siempre se cumple", "Existe y siempre se cumple"], done: "respondidas", of: "de", pts: "puntos",
                res: "Sus resultados", none: "Todavía no hay respuestas en esta selección.", part: "El resultado cubre solo las preguntas respondidas, así que cambiará a medida que responda más.", possible: "de los puntos posibles",
                cover: "Avance por dominio", coverLead: "Preguntas respondidas sobre todas las posibles de cada dominio. No incluye los habilitadores organizacionales.", byDom: "Puntaje por dominio", byStage: "Por etapa de mejora", byArea: "Por área de conocimiento", byCat: "Por habilitador", gaps: "Brechas por cerrar", gapLead: "Preguntas con menos de 3 puntos, empezando por las de menor puntaje y las primeras etapas. Cuáles conviene cerrar primero depende de su estrategia y de su entorno.",
                noGaps: "No hay brechas en las preguntas respondidas.", more: "Ver todas", how: "El porcentaje divide los puntos obtenidos entre el máximo (3 por pregunta respondida). Es una orientación de menezes.PRO, no una calificación oficial del PMI.",
                cols: ["N.º", "Dominio", "Área o categoría", "Grupo de procesos", "Etapa o dimensión", "Proceso", "Pregunta", "Puntuación", "Significado"], file: "autoevaluacion-opm3" },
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
          ev: { start: "Faça sua própria autoavaliação", go: "Continuar sua autoavaliação", browse: "Voltar à consulta", results: "Ver resultados", back: "Continuar respondendo", csv: "Baixar para Excel", wipe: "Apagar minhas respostas", sure: "Apagar tudo?",
                lead: "Em cada pergunta, marque a opção que melhor descreve sua organização. Para remover uma resposta, clique nela de novo.", pdf: "Baixar PDF", form: { title: "Dados da sua organização", lead: "O PDF é criado no seu computador com os resultados e as respostas da seleção atual. A menezes.PRO recebe os dados deste formulário e um resumo da sua pontuação, mas não cada uma das suas respostas.",
                  f: { company: "Empresa", address: "Endereço", city: "Cidade", country: "País", name: "Seu nome", role: "Cargo", email: "E-mail", phone: "Telefone" }, req: "Os campos com * são obrigatórios.",
                  agree: "Concordo que a menezes.PRO receba e guarde estes dados e o resumo da minha pontuação. *", ask: "Deseja que entremos em contato para uma possível avaliação aprofundada? *", yes: "Sim, entrem em contato", no: "Não, obrigado", go: "Enviar e baixar PDF", busy: "Preparando o PDF…", sending: "PDF baixado. Enviando seus dados…", okT: "Seus dados foram enviados", ok: "O PDF está na sua pasta de downloads e recebemos seus dados e sua pontuação. Obrigado.", again: "Baixar o PDF novamente", noT: "Não foi possível enviar seus dados",
                  noMail: "O PDF foi baixado, mas não recebemos seus dados. Você pode tentar de novo. Se quiser que entremos em contato, escreva pela página de contato.", fail: "Não foi possível criar o PDF. Tente de novo.", missing: "Preencha os campos obrigatórios, marque a caixa de consentimento e responda à última pergunta.", close: "Cancelar" },
                rep: { title: "Autoavaliação OPM3®", by: "Preparada para", date: "Data", scope: "Escopo", all: "Todos os domínios", contact: "Contato", answers: "Respostas", top: "As 15 lacunas de menor pontuação. Mais abaixo estão todas as respostas.", page: "Página",
                  note: "Autoavaliação feita pela própria organização com a ferramenta da menezes.PRO. É orientativa: não é uma avaliação oficial do PMI nem uma certificação, e a menezes.PRO não verificou as respostas. OPM3 e PMI são marcas registradas do Project Management Institute, Inc." },
                priv: "Suas respostas ficam salvas neste navegador. A menezes.PRO só recebe um resumo da sua pontuação se você pedir o PDF.",
                pick: "Escolha uma área para começar; não é preciso responder tudo. Cada célula mostra quantas perguntas você respondeu.",
                opts: ["Não existe", "Existe em parte", "Existe, nem sempre se cumpre", "Existe e sempre se cumpre"], done: "respondidas", of: "de", pts: "pontos",
                res: "Seus resultados", none: "Ainda não há respostas nesta seleção.", part: "O resultado cobre somente as perguntas respondidas, por isso mudará à medida que você responder mais.", possible: "dos pontos possíveis",
                cover: "Avanço por domínio", coverLead: "Perguntas respondidas sobre todas as possíveis de cada domínio. Não inclui os habilitadores organizacionais.", byDom: "Pontuação por domínio", byStage: "Por etapa de melhoria", byArea: "Por área de conhecimento", byCat: "Por habilitador", gaps: "Lacunas a fechar", gapLead: "Perguntas com menos de 3 pontos, começando pelas de menor pontuação e pelas primeiras etapas. Quais convém fechar primeiro depende da sua estratégia e do seu ambiente.",
                noGaps: "Não há lacunas nas perguntas respondidas.", more: "Ver todas", how: "A porcentagem divide os pontos obtidos pelo máximo (3 por pergunta respondida). É uma orientação da menezes.PRO, não uma classificação oficial do PMI.",
                cols: ["N.º", "Domínio", "Área ou categoria", "Grupo de processos", "Etapa ou dimensão", "Processo", "Pergunta", "Pontuação", "Significado"], file: "autoavaliacao-opm3" },
          ctx: { area: "Perguntas OPM3® desta área →", group: "Perguntas OPM3® deste grupo de processos →", proc: "Perguntas OPM3® deste processo →" },
          stages: ["Padronizar", "Medir", "Controlar", "Melhorar"], scope: { f: "portfólios", g: "programas", y: "projetos" },
          ask: [function (n, s) { return "«" + n + "» tem um responsável e um procedimento documentado, conhecido e seguido em todos os " + s + "?"; },
                function (n) { return "Está definido o que é mais importante em «" + n + "» e isso é medido com regularidade?"; },
                function (n) { return "Há limites que mostrem quando «" + n + "» se desvia, e esses desvios são corrigidos?"; },
                function (n) { return "As causas dos problemas em «" + n + "» são tratadas e as melhorias passam a fazer parte da forma habitual de trabalhar?"; }],
          note: "As perguntas têm redação própria da menezes.PRO, com base nas boas práticas da terceira edição do OPM3® (2013); não são o questionário oficial do PMI. O número identifica a boa prática no padrão. O domínio de projetos segue o PMBOK® 5; nas demais edições cada processo aparece em sua área atual." }
  }[L];

  var KEYS = ["d", "a", "g", "s", "c", "p", "q", "m"], DOMS = ["f", "g", "y"];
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
    var f = {}, ok = { d: /^[fgy]$/, a: /^[fgy]\d+$/, g: /^[fgy]\d$/, s: /^[0-3]$/, c: /^(all|[cv]\d+)$/, p: /^\d+$/, q: /./, m: /^[1r]$/ };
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

  /* ---------- Respuestas de la autoevaluación ---------- */
  var STORE = "mp_opm3", ans = {};
  function load() {
    try {
      var o = JSON.parse(localStorage.getItem(STORE)) || {}, clean = {};
      Object.keys(o).forEach(function (k) { if (/^\d+$/.test(k) && [0, 1, 2, 3].indexOf(o[k]) >= 0) clean[k] = o[k]; });
      ans = clean;
    } catch (e) { /* sin almacenamiento: las respuestas duran lo que dure la página */ }
  }
  function save() { try { localStorage.setItem(STORE, JSON.stringify(ans)); } catch (e) {} }
  function has(x) { return ans[x.id] !== undefined; }
  function tally(xs) {
    var t = { n: xs.length, done: 0, pts: 0 };
    xs.forEach(function (x) { if (has(x)) { t.done++; t.pts += ans[x.id]; } });
    t.max = t.done * 3; t.pct = t.done ? Math.round(100 * t.pts / t.max) : 0;
    return t;
  }
  function filtered() { return KEYS.some(function (k) { return k !== "m" && st[k]; }); }
  /* Enlace que conserva el modo actual (o el que se indique) */
  function to(f, m) { var n = {}; KEYS.forEach(function (k) { if (f[k]) n[k] = f[k]; }); m = m === undefined ? st.m : m; if (m) n.m = m; else delete n.m; return hash(ED, n); }

  function progress() {
    var t = tally(filtered() ? match(st) : sets[ED]);
    return '<span role="status"><strong>' + t.done + "</strong> " + T.ev.of + " " + t.n + " " + T.ev.done + '</span><span class="o3q-track" aria-hidden="true"><i style="width:' + (t.n ? 100 * t.done / t.n : 0) + '%"></i></span>';
  }
  function tools() {
    var E = T.ev, any = Object.keys(ans).length;
    if (!st.m) return '<p class="o3q-start"><a class="o3q-btn" href="' + to(st, "1") + '">' + (any ? E.go : E.start) + "</a></p>";
    return (st.m === "1" ? '<p class="p7-p o3q-lead">' + E.lead + " " + E.priv + "</p>" : "") +
      '<div class="o3q-tools"><div class="o3q-prog" data-o3-progress>' + progress() + '</div><div class="o3q-acts">' +
      (st.m === "1" ? '<a class="o3q-btn" href="' + to(st, "r") + '">' + E.results + "</a>" : '<a class="o3q-btn' + (any ? ' o3q-btn--ghost' : '') + '" href="' + to(st, "1") + '">' + E.back + "</a>" +
        (any ? '<button type="button" class="o3q-btn" data-o3-pdf aria-expanded="false">' + E.pdf + '</button><button type="button" class="o3q-btn o3q-btn--ghost" data-o3-csv>' + E.csv + '</button><button type="button" class="o3q-btn o3q-btn--ghost" data-o3-wipe>' + E.wipe + "</button>" : "")) +
      '<a class="o3q-btn o3q-btn--ghost" href="' + to(st, "") + '">' + E.browse + "</a></div></div>";
  }

  function options(x) {
    return '<span class="o3q-opts" role="radiogroup" aria-label="' + esc(x.t) + '">' + T.ev.opts.map(function (o, i) {
      return '<label><input type="radio" name="o3-' + x.id + '" value="' + i + '" data-o3-ans="' + x.id + '"' + (ans[x.id] === i ? " checked" : "") + "><b>" + i + "</b> " + o + "</label>";
    }).join("") + "</span>";
  }
  function procScore(o) {
    var t = tally(o.q.map(function (id) { return { id: id }; }));
    return t.done ? t.pts + " / " + t.max + " " + T.ev.pts : "";
  }

  /* Avance: respondidas sobre todas las preguntas de procesos del dominio, sin importar los filtros */
  function coverage() {
    return ["f", "g", "y"].map(function (d) {
      var t = tally(sets[ED].filter(function (x) { return x.proc && x.d === d; })), p = 100 * t.done / t.n;
      return { d: d, n: nm(O.domains[d]), done: t.done, all: t.n, pct: p, txt: (p > 0 && p < 1 ? "< 1" : Math.floor(p)) + " %" };
    });
  }

  /* Grupos de barras con lo respondido: [título, [{ n nombre, f filtro, t recuento }]]; los usan la página y el PDF */
  function breakdown(xs) {
    var E = T.ev, doms = DOMS.slice().reverse();
    return [
      [E.byDom, doms.map(function (d) { return [nm(O.domains[d]), { d: d }, function (x) { return x.proc && x.d === d; }]; }).concat([[T.en, { c: "all" }, function (x) { return x.en; }]])],
      [E.byStage, T.stages.map(function (s, i) { return [s, { s: String(i) }, function (x) { return x.s === i; }]; })],
      [E.byArea, [].concat.apply([], doms.map(function (d) { return areaKeys(d).map(function (a) { return [areaName(a), { d: d, a: a }, function (x) { return x.a === a; }]; }); }))],
      [E.byCat, O.cats.map(function (c, i) { return [nm(c), { c: "c" + i }, function (x) { return x.en && x.en.c === i; }]; })]
    ].map(function (b) {
      return [b[0], b[1].map(function (o) { return { n: o[0], f: o[1], t: tally(xs.filter(o[2])) }; }).filter(function (o) { return o.t.done; })];
    }).filter(function (b) { return b[1].length; });
  }
  function gapsOf(xs) {
    return xs.filter(function (x) { return has(x) && ans[x.id] < 3; }).map(function (x, i) { return { x: x, i: i }; }).sort(function (p, q) {
      return ans[p.x.id] - ans[q.x.id] || (p.x.s || 0) - (q.x.s || 0) || p.i - q.i;
    }).map(function (o) { return o.x; });
  }
  function where(x) { return x.proc ? nm(O.domains[x.d]) + " · " + areaName(x.a) + " · " + T.stages[x.s] : T.en + " · " + nm(O.cats[x.en.c]); }

  function bars(title, rows) {
    return '<section class="pn-section"><h3>' + title + '</h3><ul class="o3q-bars">' + rows.map(function (o) {
      return '<li><a href="' + to(o.f, "1") + '">' + esc(o.n) + '</a><span class="o3q-track" aria-hidden="true"><i style="width:' + o.t.pct + '%"></i></span><span class="o3q-val"><strong>' + o.t.pct + " %</strong><small>" + o.t.done + " " + T.ev.of + " " + o.t.n + " " + T.ev.done + "</small></span></li>";
    }).join("") + "</ul></section>";
  }
  function report() {
    var E = T.ev, xs = match(st), t = tally(xs), h = '<h3 class="o3q-area">' + E.res + "</h3>";
    if (!t.done) return h + '<p class="pn-meta">' + E.none + "</p>";
    h += '<p class="o3q-big"><strong>' + t.pct + " %</strong> " + E.possible + " <small>" + t.pts + " / " + t.max + " " + E.pts + "</small></p>" + (t.done < t.n ? '<p class="p7-p">' + E.part + "</p>" : "") + '<p class="pn-note o3q-how">' + E.how + "</p>";
    h += '<section class="pn-section"><h3>' + E.cover + '</h3><p class="pn-meta o3q-coverlead">' + E.coverLead + '</p><ul class="o3q-cover">' + coverage().map(function (c) {
      return '<li><a href="' + to({ d: c.d }, "1") + '">' + esc(c.n) + "</a><strong>" + c.txt + '</strong><span class="o3q-track" aria-hidden="true"><i style="width:' + c.pct + '%"></i></span><small>' + c.done + " " + E.of + " " + c.all + " " + E.done + "</small></li>";
    }).join("") + "</ul></section>";
    h += breakdown(xs).map(function (b) { return bars(b[0], b[1]); }).join("");
    var gaps = gapsOf(xs), line = function (x) {
      var v = ans[x.id];
      return '<li><span class="o3q-tag">' + v + " · " + E.opts[v] + '</span><span class="o3q-t">' + esc(x.t) + "<small>" + esc(where(x)) + '</small></span><span class="o3q-id" title="' + T.bp + " " + x.id + '">' + x.id + "</span></li>";
    };
    h += '<section class="pn-section"><h3>' + E.gaps + (gaps.length ? " (" + gaps.length + ")" : "") + '</h3><p class="pn-meta">' + (gaps.length ? E.gapLead : E.noGaps) + "</p>";
    if (gaps.length) h += '<ol class="o3q-list o3q-gaps">' + gaps.slice(0, 15).map(line).join("") + "</ol>";
    if (gaps.length > 15) h += '<details class="pn-flow"><summary>' + E.more + " (" + (gaps.length - 15) + ')</summary><ol class="o3q-list o3q-gaps">' + gaps.slice(15).map(line).join("") + "</ol></details>";
    return h + "</section>";
  }

  /* ---------- PDF: datos de la empresa, envío y descarga ---------- */
  var ENDPOINT = "/api/opm3";
  var FIELDS = [["company", 1, "organization"], ["address", 1, "street-address"], ["city", 0, "address-level2"], ["country", 1, "country-name"], ["name", 1, "name"], ["role", 0, "organization-title"], ["email", 1, "email"], ["phone", 0, "tel"]];
  /* La trampa para robots (o3_check) es una casilla no visible: el autocompletado solo llena campos de texto */
  function form() {
    var F = T.ev.form;
    return '<form class="o3q-form" data-o3-form novalidate><h3>' + F.title + '</h3><p class="p7-p">' + F.lead + '</p><div class="o3q-fields">' + FIELDS.map(function (f) {
      return "<label><span>" + F.f[f[0]] + (f[1] ? " *" : "") + '</span><input class="pn-search" name="' + f[0] + '" type="' + ({ email: "email", phone: "tel" }[f[0]] || "text") + '" maxlength="' + (f[0] === "address" ? 200 : 120) + '" autocomplete="' + f[2] + '"' + (f[1] ? " required" : "") + "></label>";
    }).join("") + '</div><input type="checkbox" name="o3_check" tabindex="-1" hidden>' +
      '<label class="o3q-agree"><input type="checkbox" name="consent" required><span>' + F.agree + '</span></label><fieldset class="o3q-ask"><legend>' + F.ask + '</legend><span class="o3q-opts">' +
      [["yes", F.yes], ["no", F.no]].map(function (o) { return '<label><input type="radio" name="contact" value="' + o[0] + '" required>' + o[1] + "</label>"; }).join("") + '</span></fieldset><div class="o3q-acts"><button type="submit" class="o3q-btn">' + F.go +
      '</button><button type="button" class="o3q-btn o3q-btn--ghost" data-o3-pdf-close>' + F.close + '</button></div><p class="o3q-msg" role="status">' + F.req + "</p></form>";
  }
  function script(src) {
    return new Promise(function (ok, fail) {
      var s = document.createElement("script"); s.src = src; s.onload = ok;
      s.onerror = function () { s.remove(); fail(new Error(src)); };
      document.head.appendChild(s);
    });
  }
  function pdfReady() {
    return (window.jspdf ? Promise.resolve() : script("/assets/vendor/jspdf/jspdf-4.2.1.umd.min.js")).then(function () { return window.OPM3PDF ? null : script("/assets/js/opm3-pdf.js"); });
  }
  /* Qué abarca el informe, en palabras, según los filtros */
  function scope() {
    var p = st.p && D.procs.filter(function (o) { return o.id === +st.p; })[0];
    return [st.d && nm(O.domains[st.d]), st.a && areaName(st.a), st.g && groupName(st.g), st.s && T.stages[+st.s],
      st.c && (st.c === "all" ? T.en : nm((st.c[0] === "v" ? O.divs : O.cats)[st.c.slice(1)])), p && p.n + " " + nm(p.name), st.q && "“" + st.q + "”"].filter(Boolean).join(" · ") || T.ev.rep.all;
  }
  function model(company) {
    var xs = match(st), E = T.ev, groups = [];
    xs.filter(has).forEach(function (x) {
      var k = x.proc ? nm(O.domains[x.d]) + " · " + areaName(x.a) : T.en + " · " + nm(O.cats[x.en.c]), sub = x.proc ? (x.proc.ref ? x.proc.ref + " " : "") + x.proc.n : "";
      var g = groups[groups.length - 1];
      if (!g || g.k !== k || g.sub !== sub) groups.push(g = { k: k, sub: sub, rows: [] });
      g.rows.push({ id: x.id, tag: x.proc ? T.stages[x.s] : nm(O.divs[x.en.v]), t: x.t, v: ans[x.id], o: E.opts[ans[x.id]] });
    });
    return { lang: L, company: company, labels: E, scope: scope(), total: tally(xs), cover: coverage(), bars: breakdown(xs), gapCount: gapsOf(xs).length,
             gaps: gapsOf(xs).slice(0, 15).map(function (x) { return { id: x.id, tag: ans[x.id] + " · " + E.opts[ans[x.id]], t: x.t, w: where(x) }; }), groups: groups };
  }
  /* Resumen del puntaje que acompaña al formulario: solo totales, nunca las respuestas una por una */
  function summary() {
    var xs = match(st), part = function (test) { var t = tally(xs.filter(test)); return { n: t.n, done: t.done, pts: t.pts }; }, cov = {};
    coverage().forEach(function (c) { cov[c.d] = { n: c.all, done: c.done }; });
    return { scope: scope(), cover: cov, total: part(function () { return true; }), en: part(function (x) { return x.en; }),
             f: part(function (x) { return x.proc && x.d === "f"; }), g: part(function (x) { return x.proc && x.d === "g"; }), y: part(function (x) { return x.proc && x.d === "y"; }),
             stages: [0, 1, 2, 3].map(function (i) { return part(function (x) { return x.s === i; }); }) };
  }
  /* Enviado: la confirmación ocupa el lugar del formulario para que no pase inadvertida */
  function done(fm, save) {
    var F = T.ev.form, box = document.createElement("div");
    box.className = "o3q-form o3q-done"; box.tabIndex = -1; box.setAttribute("role", "status");
    box.innerHTML = '<h3><span aria-hidden="true">✓</span> ' + F.okT + '</h3><p class="p7-p">' + F.ok + '</p><div class="o3q-acts"><button type="button" class="o3q-btn o3q-btn--ghost">' + F.again + "</button></div>";
    box.querySelector("button").addEventListener("click", function () { save(T.ev.file + ".pdf"); });
    if (!fm.parentNode) return;
    fm.replaceWith(box); box.focus({ preventScroll: true }); box.scrollIntoView({ block: "center" });
  }
  function onSubmit(root, e) {
    var fm = e.target;
    if (!fm.hasAttribute("data-o3-form")) return;
    e.preventDefault();
    var F = T.ev.form, msg = fm.querySelector(".o3q-msg"), btn = fm.querySelector('[type="submit"]'), data = {};
    FIELDS.forEach(function (f) { data[f[0]] = fm.elements[f[0]].value.trim(); });
    var missing = FIELDS.filter(function (f) { return f[1] && !data[f[0]]; })[0];
    if (missing || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || !fm.elements.consent.checked || !fm.elements.contact.value) {
      msg.textContent = F.missing;
      (missing ? fm.elements[missing[0]] : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ? fm.elements.email : !fm.elements.consent.checked ? fm.elements.consent : fm.elements.contact[0]).focus();
      return;
    }
    load();
    if (!tally(match(st)).done) { msg.textContent = T.ev.none; return; }
    btn.disabled = true; btn.textContent = msg.textContent = F.busy; msg.className = "o3q-msg";
    /* Primero el PDF: si no se puede crear, no se envía nada. El envío puede tardar varios segundos;
       keepalive evita que se corte si la persona cierra la página al recibir el archivo. */
    pdfReady().then(function () { return window.OPM3PDF(model(data)); }).then(function (save) {
      var body = { trap: fm.elements.o3_check.checked, consent: true, contact: fm.elements.contact.value, score: summary(), lang: L, page: location.pathname };
      FIELDS.forEach(function (f) { body[f[0]] = data[f[0]]; });
      save(T.ev.file + ".pdf");
      btn.textContent = msg.textContent = F.sending;
      return fetch(ENDPOINT, { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
        .then(function (r) { return r.ok ? r.json() : { ok: false }; }).catch(function () { return { ok: false }; })
        .then(function (r) { if (r.ok) done(fm, save); else warn(F.noT, F.noMail); });
    }).catch(function (err) { console.error(err); warn("", F.fail); }).then(function () { btn.disabled = false; btn.textContent = F.go; });
    function warn(title, text) {
      msg.className = "o3q-msg o3q-warn";
      msg.innerHTML = (title ? "<strong>" + title + "</strong>" : "") + text;
      msg.scrollIntoView({ block: "center" });
    }
  }

  /* Todas las preguntas filtradas, con o sin respuesta; separador ";" en ES/PT, que es el que espera Excel */
  function csv() {
    var sep = L === "en" ? "," : ";", cell = function (v) { return '"' + String(v).replace(/"/g, '""') + '"'; };
    var rows = [T.ev.cols].concat(match(st).map(function (x) {
      var v = has(x) ? ans[x.id] : "";
      return [x.id, x.d.split("").map(function (d) { return nm(O.domains[d]); }).join(", "), x.proc ? areaName(x.a) : nm(O.cats[x.en.c]), x.proc ? groupName(x.g) : "",
              x.proc ? T.stages[x.s] : nm(O.divs[x.en.v]), x.proc ? (x.proc.ref ? x.proc.ref + " " : "") + x.proc.n : "", x.t, v, v === "" ? "" : T.ev.opts[v]];
    }));
    var url = URL.createObjectURL(new Blob(["\ufeff" + rows.map(function (o) { return o.map(cell).join(sep); }).join("\r\n")], { type: "text/csv;charset=utf-8" })), a = document.createElement("a");
    a.href = url; a.download = T.ev.file + ".csv"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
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
    var h = '<p class="pn-meta">' + (st.m ? T.ev.pick : T.pick) + "</p>";
    DOMS.slice().reverse().forEach(function (d) {
      var gs = groupKeys(d), cell = function (f, cls) { var xs = match(f), n = xs.length, txt = st.m ? tally(xs).done + " / " + n : n; return "<td" + (cls ? ' class="' + cls + '"' : "") + ">" + (n ? '<a href="' + to(f) + '" aria-label="' + esc([f.a && areaName(f.a), f.g && groupName(f.g), st.m ? txt + " " + T.ev.done : count(n, T.q)].filter(Boolean).join(", ")) + '">' + txt + "</a>" : "") + "</td>"; };
      h += '<section class="pn-section"><h3>' + esc(nm(O.domains[d])) + '</h3><div class="pn-map-wrap"><table class="pn-map o3q-map"><thead><tr><th>' + T.area + "</th>" +
        gs.map(function (g) { return '<th scope="col"><a href="' + to({ d: d, g: g }) + '">' + esc(groupName(g)) + "</a></th>"; }).join("") + '<th scope="col">' + T.total + "</th></tr></thead><tbody>";
      areaKeys(d).forEach(function (a) {
        h += '<tr><th scope="row">' + (d === "y" ? '<span class="pn-ref">' + a.slice(1) + "</span>" : "") + '<a href="' + to({ d: d, a: a }) + '">' + esc(areaName(a)) + "</a></th>" +
          gs.map(function (g) { return cell({ d: d, a: a, g: g }); }).join("") + cell({ d: d, a: a }, "o3q-tot") + "</tr>";
      });
      h += "</tbody></table></div></section>";
    });
    return h + '<section class="pn-section"><h3>' + T.en + '</h3><p class="pn-meta">' + T.enLead + '</p><ul class="p7-chips">' + O.cats.map(function (c, i) {
      return '<li><a href="' + to({ c: "c" + i }) + '">' + esc(nm(c)) + " (" + match({ c: "c" + i }).length + ")</a></li>";
    }).join("") + "</ul></section>";
  }

  function results() {
    if (st.m === "r") return report();
    if (!filtered()) return overview();
    var xs = match(st), procs = [], h = "", lastA = null, lastP = null, lastC = null;
    xs.forEach(function (x) { if (x.proc && procs.indexOf(x.proc) < 0) procs.push(x.proc); });
    h += '<p class="o3q-sum" role="status"><strong>' + count(xs.length, T.q) + "</strong>" + (procs.length ? " · " + count(procs.length, T.proc) : "");
    if (st.p) {
      var p = D.procs.filter(function (o) { return o.id === +st.p; })[0];
      if (p) h += ' <a class="o3q-chip" href="' + hash(ED, change(st, "a", "y" + p.a)) + '" title="' + T.remove + '">' + T.process + ": " + p.n + " " + esc(nm(p.name)) + ' <span aria-hidden="true">×</span></a>';
    }
    h += ' <a class="o3q-clear" href="' + to({}) + '">' + T.clear + "</a></p>";
    if (!xs.length) return h + '<p class="pn-meta">' + (st.p && !st.q ? T.noProc : T.none) + "</p>";
    xs.forEach(function (x) {
      if (x.proc) {
        var o = x.proc;
        if (o !== lastP && lastP) h += "</ol></div>";
        if (x.a !== lastA) { h += '<h3 class="o3q-area">' + esc(nm(O.domains[o.d])) + " · " + esc(areaName(x.a)) + "</h3>"; lastA = x.a; }
        if (o !== lastP) {
          h += '<div class="o3q-block"><h4>' + (o.ref ? '<span class="pn-ref">' + o.ref + "</span>" : "") +
            (o.id ? '<a href="#/' + (o.old ? "pmbok5" : ED) + "/proceso/" + o.id + '">' + esc(o.n) + "</a>" : esc(o.n)) + "<small>" + esc(groupName(x.g)) + (o.old ? " · " + T.only5 : "") + "</small>" + (st.m ? '<span class="o3q-score" data-o3-score="' + o.q[0] + '">' + procScore(o) + "</span>" : "") + '</h4><ol class="o3q-list">';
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
    return '<li><span class="o3q-tag">' + esc(tag) + '</span><span class="o3q-t">' + esc(x.t) + (extra ? "<small>" + esc(extra) + "</small>" : "") + (st.m ? options(x) : "") + '</span><span class="o3q-id" title="' + T.bp + " " + x.id + '">' + x.id + "</span></li>";
  }

  function view(ed, str, data) {
    ED = ed; D = data[ed]; questions(data); load(); st = parse(str);
    return "<h2>" + T.title + '</h2><p class="pn-meta">' + T.lead + '</p><div data-o3-tools' + (st.m === "1" ? ' class="o3q-stick"' : "") + ">" + tools() + '</div><div data-o3-pdfbox></div><div class="o3q-filters"><div class="o3q-selects" data-o3-selects>' + selects() +
      '</div><input class="pn-search" type="search" data-o3="q" value="' + esc(st.q || "") + '" placeholder="' + T.search + '" aria-label="' + T.search + '"></div>' +
      '<div data-o3-results>' + results() + '</div><p class="pn-note">' + T.note + "</p>";
  }

  /* Un cambio de filtro actualiza el enlace sin crear entradas en el historial ni perder el foco */
  function onInput(root, el) {
    var key = el.getAttribute("data-o3");
    st = change(st, key, key === "q" ? el.value.trim() : el.value);
    history.replaceState(null, "", hash(ED, st));
    root.querySelector("[data-o3-tools]").innerHTML = tools();
    root.querySelector("[data-o3-selects]").innerHTML = selects();
    root.querySelector("[data-o3-results]").innerHTML = results();
    if (key !== "q") root.querySelector('[data-o3="' + key + '"]').focus();
  }

  /* Marcar una respuesta (volver a pulsarla la quita), descargar y borrar */
  function onClick(root, e) {
    var el = e.target;
    if (el.hasAttribute("data-o3-ans")) {
      var id = el.getAttribute("data-o3-ans"), v = +el.value;
      load();
      if (ans[id] === v) { delete ans[id]; el.checked = false; } else ans[id] = v;
      save();
      root.querySelector("[data-o3-progress]").innerHTML = progress();
      var box = el.closest(".o3q-block").querySelector("[data-o3-score]");
      if (box) box.textContent = procScore(O.procs.filter(function (o) { return o.q[0] === +box.getAttribute("data-o3-score"); })[0]);
    } else if (el.hasAttribute("data-o3-csv")) csv();
    else if (el.hasAttribute("data-o3-pdf") || el.hasAttribute("data-o3-pdf-close")) {
      var pb = root.querySelector("[data-o3-pdfbox]"), open = !pb.firstChild, b = root.querySelector("[data-o3-pdf]");
      pb.innerHTML = open ? form() : "";
      if (b) b.setAttribute("aria-expanded", String(open));
      if (open) pb.querySelector("input").focus(); else if (b) b.focus();
    }
    else if (el.hasAttribute("data-o3-wipe")) {
      if (el.getAttribute("data-o3-wipe") !== "sure") { el.setAttribute("data-o3-wipe", "sure"); el.textContent = T.ev.sure; return; }
      ans = {}; save();
      root.querySelector("[data-o3-tools]").innerHTML = tools();
      root.querySelector("[data-o3-results]").innerHTML = results();
      root.querySelector("[data-o3-pdfbox]").innerHTML = "";
      root.querySelector("[data-o3-tools] a").focus();
    }
  }

  /* Enlace desde las páginas de área, grupo y proceso */
  function ctx(ed, kind, id) {
    var f = kind === "area" ? { d: "y", a: "y" + id } : kind === "group" ? { d: "y", g: "y" + id } : { d: "y", p: String(id) };
    return '<p class="o3q-ctx"><a class="pn-cta" href="' + hash(ed, f) + '">' + T.ctx[kind] + "</a></p>";
  }

  window.OPM3NAV = { label: T.title, ready: ready, view: view, onInput: onInput, onClick: onClick, onSubmit: onSubmit, ctx: ctx };
})();
