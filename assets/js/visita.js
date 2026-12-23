/* Aviso de cookies y encuesta de primera visita (EN/ES/PT).
   - Guarda el consentimiento en localStorage ("mp_consent": "all" | "essential").
   - Si el visitante acepta y es su primera visita, ofrece un formulario breve y opcional.
   - El formulario se envía a /api/visita (Worker de Cloudflare -> contacto_web@menezes.pro). */
(function () {
  "use strict";
  var KEY_CONSENT = "mp_consent", KEY_VISIT = "mp_visited", KEY_LEAD = "mp_lead";
  var ENDPOINT = "/api/visita";

  var T = {
    en: {
      cookieText: "We use cookies to remember your preferences and to know whether this is your first visit.",
      accept: "Accept", essential: "Essential only",
      title: "Nice to meet you", intro: "Would you tell us who you are? It takes 30 seconds and helps us share content that is useful to you.",
      name: "Name", country: "Country", profession: "Profession", industry: "Industry you work in",
      phone: "Phone", email: "Email", agree: "I agree that Menezes.PRO may contact me using this information.",
      send: "Send", later: "Not now", sending: "Sending…",
      thanks: "Thank you! We received your details.", error: "We could not send the form. Please try again later.",
      required: "Please fill in name and email, and accept the contact consent.", close: "Close"
    },
    es: {
      cookieText: "Usamos cookies para recordar sus preferencias y saber si es su primera visita.",
      accept: "Aceptar", essential: "Solo esenciales",
      title: "Un gusto conocerle", intro: "¿Nos cuenta quién es? Toma 30 segundos y nos ayuda a compartir contenido útil para usted.",
      name: "Nombre", country: "País", profession: "Profesión", industry: "Industria en la que trabaja",
      phone: "Teléfono", email: "Correo electrónico", agree: "Acepto que Menezes.PRO me contacte con estos datos.",
      send: "Enviar", later: "Ahora no", sending: "Enviando…",
      thanks: "¡Gracias! Recibimos sus datos.", error: "No pudimos enviar el formulario. Intente más tarde.",
      required: "Complete nombre y correo, y acepte ser contactado.", close: "Cerrar"
    },
    pt: {
      cookieText: "Usamos cookies para lembrar suas preferências e saber se esta é sua primeira visita.",
      accept: "Aceitar", essential: "Somente essenciais",
      title: "Prazer em conhecer você", intro: "Pode nos contar quem é você? Leva 30 segundos e nos ajuda a compartilhar conteúdo útil para você.",
      name: "Nome", country: "País", profession: "Profissão", industry: "Setor em que trabalha",
      phone: "Telefone", email: "E-mail", agree: "Concordo que a Menezes.PRO entre em contato comigo com estes dados.",
      send: "Enviar", later: "Agora não", sending: "Enviando…",
      thanks: "Obrigado! Recebemos seus dados.", error: "Não foi possível enviar o formulário. Tente mais tarde.",
      required: "Preencha nome e e-mail e aceite ser contatado.", close: "Fechar"
    }
  };

  var lang = (document.documentElement.lang || "en").slice(0, 2).toLowerCase();
  if (!T[lang]) lang = "en";
  var t = T[lang];

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function loadCss() {
    if (document.querySelector('link[href="/assets/css/visita.css"]')) return;
    var l = document.createElement("link");
    l.rel = "stylesheet"; l.href = "/assets/css/visita.css";
    document.head.appendChild(l);
  }

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    if (attrs) for (var a in attrs) e.setAttribute(a, attrs[a]);
    if (text) e.textContent = text;
    return e;
  }

  function showBanner() {
    var bar = el("div", { "class": "mp-cookie", role: "region", "aria-label": "Cookies" });
    var p = el("p", null, t.cookieText);
    var btns = el("div", { "class": "mp-cookie-btns" });
    var ess = el("button", { type: "button", "class": "mp-btn mp-btn--ghost" }, t.essential);
    var ok = el("button", { type: "button", "class": "mp-btn" }, t.accept);
    btns.appendChild(ess); btns.appendChild(ok);
    bar.appendChild(p); bar.appendChild(btns);
    document.body.appendChild(bar);
    ess.addEventListener("click", function () { set(KEY_CONSENT, "essential"); bar.remove(); });
    ok.addEventListener("click", function () {
      set(KEY_CONSENT, "all"); bar.remove();
      firstVisit();
    });
  }

  function firstVisit() {
    var seen = get(KEY_VISIT);
    set(KEY_VISIT, String(Date.now()));
    if (seen || get(KEY_LEAD)) return;
    setTimeout(showForm, 1200);
  }

  function field(name, label, type, required, autocomplete) {
    var wrap = el("label", { "class": "mp-field" });
    wrap.appendChild(el("span", null, label + (required ? " *" : "")));
    var input = el("input", { name: name, type: type || "text", maxlength: "120" });
    if (required) input.required = true;
    if (autocomplete) input.setAttribute("autocomplete", autocomplete);
    wrap.appendChild(input);
    return wrap;
  }

  function showForm() {
    var box = el("div", { "class": "mp-lead", role: "dialog", "aria-labelledby": "mp-lead-title" });
    var x = el("button", { type: "button", "class": "mp-x", "aria-label": t.close }, "×");
    var h = el("p", { id: "mp-lead-title", "class": "mp-lead-title" }, t.title);
    var intro = el("p", { "class": "mp-lead-intro" }, t.intro);
    var form = el("form", { novalidate: "" });
    form.appendChild(field("name", t.name, "text", true, "name"));
    form.appendChild(field("email", t.email, "email", true, "email"));
    form.appendChild(field("country", t.country, "text", false, "country-name"));
    form.appendChild(field("phone", t.phone, "tel", false, "tel"));
    form.appendChild(field("profession", t.profession, "text", false, "organization-title"));
    form.appendChild(field("industry", t.industry, "text", false));
    // Trampa para robots: una casilla no visible, porque el autocompletado sí llena los campos de texto ocultos.
    var hp = el("input", { name: "mp_check", type: "checkbox", tabindex: "-1", hidden: "" });
    form.appendChild(hp);
    var agreeWrap = el("label", { "class": "mp-agree" });
    var agree = el("input", { type: "checkbox", name: "agree" });
    agreeWrap.appendChild(agree);
    agreeWrap.appendChild(el("span", null, t.agree));
    form.appendChild(agreeWrap);
    var msg = el("p", { "class": "mp-msg", "aria-live": "polite" });
    var btns = el("div", { "class": "mp-cookie-btns" });
    var later = el("button", { type: "button", "class": "mp-btn mp-btn--ghost" }, t.later);
    var send = el("button", { type: "submit", "class": "mp-btn" }, t.send);
    btns.appendChild(later); btns.appendChild(send);
    form.appendChild(msg); form.appendChild(btns);
    box.appendChild(x); box.appendChild(h); box.appendChild(intro); box.appendChild(form);
    document.body.appendChild(box);

    function dismiss() { set(KEY_LEAD, "dismissed"); box.remove(); }
    x.addEventListener("click", dismiss);
    later.addEventListener("click", dismiss);
    box.addEventListener("keydown", function (e) { if (e.key === "Escape") dismiss(); });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = {};
      ["name", "email", "country", "phone", "profession", "industry"].forEach(function (k) {
        data[k] = (form.elements[k].value || "").trim();
      });
      var okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email);
      if (!data.name || !okEmail || !agree.checked) { msg.textContent = t.required; return; }
      data.trap = hp.checked;
      data.lang = lang;
      data.page = location.pathname;
      send.disabled = true; send.textContent = t.sending; msg.textContent = "";
      fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function () {
          set(KEY_LEAD, "sent");
          form.remove(); intro.textContent = t.thanks;
          setTimeout(function () { box.remove(); }, 4000);
        })
        .catch(function () {
          msg.textContent = t.error;
          send.disabled = false; send.textContent = t.send;
        });
    });
  }

  function init() {
    loadCss();
    var c = get(KEY_CONSENT);
    if (!c) showBanner();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
