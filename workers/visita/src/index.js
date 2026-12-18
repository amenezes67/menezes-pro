// Recibe POST /api/visita con los datos del formulario de primera visita
// y los envía por correo a contacto_web@menezes.pro con Cloudflare Email Routing.
import { EmailMessage } from "cloudflare:email";

const FIELDS = ["name", "email", "country", "phone", "profession", "industry", "lang", "page"];
const LABELS = {
  name: "Nombre", email: "Correo", country: "País", phone: "Teléfono",
  profession: "Profesión", industry: "Industria", lang: "Idioma", page: "Página",
};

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

    // Trampa para bots: el campo "website" está oculto para las personas.
    if (data && data.website) return json({ ok: true }, 200, okOrigin);

    const d = {};
    for (const k of FIELDS) d[k] = clean(data?.[k], k === "page" ? 200 : 120);
    if (!d.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) {
      return json({ ok: false, error: "invalid" }, 400, okOrigin);
    }

    const when = new Date().toISOString();
    const body = [
      "Nuevo visitante registrado en menezes.pro",
      "",
      ...FIELDS.map((k) => `${LABELS[k]}: ${d[k] || "-"}`),
      `Fecha (UTC): ${when}`,
      `País según Cloudflare: ${request.cf?.country || "-"}`,
      "",
      "El visitante aceptó ser contactado con estos datos.",
    ].join("\r\n");

    const from = env.FROM_ADDRESS;
    const to = env.TO_ADDRESS;
    const raw = [
      `From: ${encodeHeader("Menezes.PRO web")} <${from}>`,
      `To: <${to}>`,
      `Reply-To: <${d.email}>`,
      `Subject: ${encodeHeader("Nuevo visitante: " + d.name)}`,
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
