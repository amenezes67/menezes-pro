// Recibe los formularios del sitio y los envía por correo con Cloudflare Email Routing:
//   POST /api/visita  formulario de primera visita
//   POST /api/opm3    datos de la empresa al descargar el PDF de la autoevaluación OPM3
import { EmailMessage } from "cloudflare:email";

const FORMS = {
  "/api/visita": {
    fields: ["name", "email", "country", "phone", "profession", "industry", "lang", "page"],
    required: ["name"],
    title: "Nuevo visitante registrado en menezes.pro",
    subject: (d) => "Nuevo visitante: " + d.name,
    consent: "El visitante aceptó ser contactado con estos datos.",
    from: (env) => env.FROM_ADDRESS,
    to: (env) => env.TO_ADDRESS,
  },
  "/api/opm3": {
    fields: ["company", "address", "city", "country", "name", "role", "email", "phone", "lang", "page"],
    required: ["company", "address", "country", "name"],
    needsConsent: true,
    keepTrapped: true,
    title: "Nueva autoevaluación OPM3 descargada en menezes.pro",
    subject: (d, data) => (data.contact === "yes" ? "[Pide contacto] " : "") + "Autoevaluación OPM3: " + d.company,
    consent: "La persona aceptó que menezes.PRO reciba y conserve estos datos y el resumen de su puntaje.",
    extra: opm3Lines,
    from: (env) => env.OPM3_ADDRESS,
    to: (env) => env.OPM3_TO_ADDRESS || env.TO_ADDRESS,
  },
};
const LABELS = {
  name: "Nombre", email: "Correo", country: "País", phone: "Teléfono",
  profession: "Profesión", industry: "Industria", lang: "Idioma", page: "Página",
  company: "Empresa", address: "Dirección", city: "Ciudad", role: "Cargo",
};

// Puntaje de la autoevaluación: solo se aceptan números enteros dentro del rango posible (501 preguntas).
function opm3Lines(data) {
  const s = data.score || {};
  const int = (v) => Math.min(1503, Math.max(0, Math.trunc(Number(v)) || 0));
  const pct = (a, b) => (b ? Math.round((1000 * a) / b) / 10 + " %" : "-");
  const cover = (o) => `${pct(int(o?.done), int(o?.n))} (${int(o?.done)} de ${int(o?.n)} preguntas)`;
  const score = (o) => (int(o?.done) ? `${pct(int(o.pts), 3 * int(o.done))} (${int(o.pts)} de ${3 * int(o.done)} puntos, ${int(o.done)} respondidas)` : "sin respuestas");
  return [
    `¿Desea contacto para una evaluación exhaustiva?: ${data.contact === "yes" ? "SÍ" : "No"}`,
    "",
    "AVANCE (preguntas respondidas sobre las posibles)",
    `Portafolio: ${cover(s.cover?.f)}`,
    `Programa: ${cover(s.cover?.g)}`,
    `Proyecto: ${cover(s.cover?.y)}`,
    "",
    "PUNTAJE (puntos obtenidos sobre los posibles en lo respondido)",
    `Alcance del informe: ${clean(s.scope, 300) || "-"}`,
    `Total: ${score(s.total)}`,
    `Portafolio: ${score(s.f)}`,
    `Programa: ${score(s.g)}`,
    `Proyecto: ${score(s.y)}`,
    `Habilitadores organizacionales: ${score(s.en)}`,
    ...["Estandarizar", "Medir", "Controlar", "Mejorar"].map((n, i) => `Etapa ${n}: ${score(s.stages?.[i])}`),
    "",
  ];
}

function json(body, status, origin) {
  const headers = { "Content-Type": "application/json; charset=utf-8" };
  if (origin) { headers["Access-Control-Allow-Origin"] = origin; headers["Vary"] = "Origin"; }
  return new Response(JSON.stringify(body), { status, headers });
}

function clean(v, max) {
  return String(v ?? "").replace(/[\r\n\t]+/g, " ").replace(/[<>]/g, "").trim().slice(0, max);
}

// Codifica un encabezado con caracteres no ASCII (RFC 2047).
function encodeHeader(s) {
  return /^[\x20-\x7e]*$/.test(s) ? s : "=?UTF-8?B?" + btoa(unescape(encodeURIComponent(s))) + "?=";
}

function b64(s) {
  const b = btoa(unescape(encodeURIComponent(s)));
  return b.replace(/.{1,76}/g, "$&\r\n");
}

export default {
  async fetch(request, env) {
    const allowed = (env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
    const origin = request.headers.get("Origin") || "";
    const okOrigin = allowed.includes(origin) ? origin : "";

    const form = FORMS[new URL(request.url).pathname.replace(/\/$/, "")];
    if (!form) return json({ ok: false }, 404, okOrigin);

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": okOrigin || allowed[0] || "",
          "Access-Control-Allow-Methods": "POST",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      });
    }
    if (request.method !== "POST") return json({ ok: false }, 405, okOrigin);
    if (allowed.length && !okOrigin) return json({ ok: false }, 403, "");

    let data;
    try { data = await request.json(); } catch { return json({ ok: false }, 400, okOrigin); }

    // Trampa para bots: un campo oculto para las personas. El autocompletado del navegador puede llenarlo,
    // así que el formulario de OPM3 se envía igual, marcado para revisar, y no se pierde ningún contacto.
    const trapped = Boolean(data && (data.website || data.trap));
    if (trapped && !form.keepTrapped) return json({ ok: true }, 200, okOrigin);

    const d = {};
    for (const k of form.fields) d[k] = clean(data?.[k], k === "page" || k === "address" ? 200 : 120);
    if (form.needsConsent && data?.consent !== true) return json({ ok: false, error: "consent" }, 400, okOrigin);
    if (form.required.some((k) => !d[k]) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) {
      return json({ ok: false, error: "invalid" }, 400, okOrigin);
    }

    const when = new Date().toISOString();
    const body = [
      form.title,
      "",
      ...form.fields.map((k) => `${LABELS[k]}: ${d[k] || "-"}`),
      ...(form.extra ? form.extra(data) : []),
      `Fecha (UTC): ${when}`,
      `País según Cloudflare: ${request.cf?.country || "-"}`,
      "",
      form.consent,
    ].join("\r\n");

    const from = form.from(env);
    const to = form.to(env);
    const raw = [
      `From: ${encodeHeader("Menezes.PRO web")} <${from}>`,
      `To: <${to}>`,
      `Reply-To: <${d.email}>`,
      `Subject: ${encodeHeader((trapped ? "[Revisar] " : "") + form.subject(d, data))}`,
      `Date: ${new Date().toUTCString()}`,
      `Message-ID: <${crypto.randomUUID()}@menezes.pro>`,
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=UTF-8",
      "Content-Transfer-Encoding: base64",
      "",
      b64(body),
    ].join("\r\n");

    try {
      await env.EMAIL.send(new EmailMessage(from, to, raw));
    } catch (e) {
      console.error("send failed", e && e.message);
      return json({ ok: false, error: "send" }, 502, okOrigin);
    }
    return json({ ok: true }, 200, okOrigin);
  },
};
