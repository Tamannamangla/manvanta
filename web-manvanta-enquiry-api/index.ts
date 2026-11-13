/**
 * Manvanta enquiry relay.
 *
 * The website sends only product ids, quantities and the visitor's form fields. This server
 * adds the confidential supplier for each product (SUPPLIERS never leaves the server) and
 * forwards the enquiry to the owner's inbox through FormSubmit. Responses carry no supplier
 * data: only { ok: true } or { error }.
 */
import { SUPPLIERS } from "./suppliers";

const INBOX = "manthanmangla@gmail.com";
const SITE = "https://manvantaessentials.com";
const MAX_FILES_BYTES = 10 * 1024 * 1024;
const MAX_FILES = 10;
const MAX_LINES = 60;

const FIELDS = ["company", "name", "email", "phone", "city", "notes", "subject", "page"] as const;
type Field = (typeof FIELDS)[number];
const FIELD_LIMITS: Record<Field, number> = {
  company: 160,
  name: 120,
  email: 160,
  phone: 40,
  city: 80,
  notes: 4000,
  subject: 120,
  page: 300,
};

interface Line {
  id: string;
  label: string;
  /** Public country of origin, shown on the website too */
  origin: string;
  qty: string;
}

function allowedOrigin(origin: string | null): string | null {
  if (!origin) return null;
  try {
    const { protocol, hostname } = new URL(origin);
    if (protocol !== "https:" && hostname !== "localhost") return null;
    if (
      hostname === "manvantaessentials.com" ||
      hostname === "www.manvantaessentials.com" ||
      hostname === "manvanta-essentials.rork.app" ||
      hostname.endsWith(".rork.live") ||
      hostname === "localhost"
    )
      return origin;
  } catch {
    /* bad origin header */
  }
  return null;
}

function corsHeaders(origin: string | null): Record<string, string> {
  const ok = allowedOrigin(origin);
  return {
    ...(ok ? { "Access-Control-Allow-Origin": ok } : {}),
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  };
}

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max) : "";

function parseLines(raw: unknown): Line[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .slice(0, MAX_LINES)
    .map((l) => {
      const o = (l ?? {}) as Record<string, unknown>;
      return { id: clean(o.id, 160), label: clean(o.label, 240), origin: clean(o.origin, 160), qty: clean(o.qty, 40) };
    })
    .filter((l) => l.id || l.label);
}

/** "Category: Product (Supplier) · Origin: Country — 500 kg". The supplier is looked up here, never sent by the browser. */
function productText(lines: Line[], unit: string): string {
  return lines
    .map((l) => {
      const supplier = SUPPLIERS[l.id];
      const name = l.label || l.id;
      return `${name}${supplier ? ` (${supplier})` : ""}${l.origin ? ` · Origin: ${l.origin}` : ""} — ${l.qty || "?"} ${unit}`;
    })
    .join("\n");
}

function buildPayload(f: Record<Field, string>, lines: Line[], unit: string): Record<string, string> {
  const payload: Record<string, string> = {
    _subject: `${f.subject || "Quote request"} — ${f.company || f.name || "New enquiry"}${f.email ? ` (${f.email})` : ""}`,
    _template: "table",
    _captcha: "false",
    Company: f.company,
    "Contact person": f.name,
    // FormSubmit uses a field named "email" as the Reply-To address
    email: f.email,
    Phone: f.phone,
    "Delivery city": f.city,
    Products: productText(lines, unit),
    Notes: f.notes,
    Page: f.page,
  };
  if (f.email) payload._replyto = f.email;
  for (const k of Object.keys(payload)) if (!payload[k]) delete payload[k];
  return payload;
}

const upstreamHeaders = { Origin: SITE, Referer: `${SITE}/` };

async function forwardJson(payload: Record<string, string>): Promise<void> {
  const res = await fetch(`https://formsubmit.co/ajax/${INBOX}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json", ...upstreamHeaders },
    body: JSON.stringify(payload),
  });
  const data = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
  if (!res.ok || String(data.success) !== "true") throw new Error(data.message || `FormSubmit ${res.status}`);
}

/** FormSubmit's AJAX endpoint drops attachments, so files go through its normal form endpoint. */
async function forwardWithFiles(payload: Record<string, string>, files: File[]): Promise<void> {
  const body = new FormData();
  for (const [k, v] of Object.entries(payload)) body.append(k, v);
  for (const file of files) body.append("attachment", file, file.name);
  const res = await fetch(`https://formsubmit.co/${INBOX}`, {
    method: "POST",
    headers: upstreamHeaders,
    body,
    redirect: "manual",
  });
  // Success is a 200 thank-you page or a redirect; anything 4xx/5xx is a failure.
  if (res.status >= 400) throw new Error(`FormSubmit ${res.status}`);
}

async function handleEnquiry(request: Request, cors: Record<string, string>): Promise<Response> {
  const reply = (body: unknown, status = 200) => Response.json(body, { status, headers: cors });

  const length = Number(request.headers.get("Content-Length") || 0);
  if (length > MAX_FILES_BYTES + 512 * 1024) return reply({ error: "too_large" }, 413);

  const type = request.headers.get("Content-Type") || "";
  let raw: Record<string, unknown> = {};
  let files: File[] = [];
  try {
    if (type.includes("multipart/form-data")) {
      const form = await request.formData();
      for (const [k, v] of form.entries()) {
        if (typeof v !== "string") files.push(v as File);
        else if (k === "lines") raw.lines = JSON.parse(v);
        else raw[k] = v;
      }
    } else if (type.includes("application/json")) {
      raw = (await request.json()) as Record<string, unknown>;
    } else {
      return reply({ error: "unsupported_type" }, 415);
    }
  } catch {
    return reply({ error: "bad_request" }, 400);
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success to bots.
  if (clean(raw._honey, 200)) return reply({ ok: true });

  const f = Object.fromEntries(FIELDS.map((k) => [k, clean(raw[k], FIELD_LIMITS[k])])) as Record<Field, string>;
  const lines = parseLines(raw.lines);
  const unit = clean(raw.unit, 10) || "kg";
  const dryRun = raw.dryRun === true || raw.dryRun === "true";

  files = files.filter((file) => file.size > 0).slice(0, MAX_FILES);
  const total = files.reduce((n, file) => n + file.size, 0);
  if (total > MAX_FILES_BYTES) return reply({ error: "too_large" }, 413);

  if (!f.email && !f.phone) return reply({ error: "contact_required" }, 400);
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return reply({ error: "invalid_email" }, 400);
  if (!lines.length && !f.notes && !files.length) return reply({ error: "empty" }, 400);

  const payload = buildPayload(f, lines, unit);
  // Dry run validates without sending email. It reveals nothing beyond what the visitor sent.
  if (dryRun) return reply({ ok: true, dryRun: true, lines: lines.length, files: files.length });

  try {
    if (files.length) await forwardWithFiles(payload, files);
    else await forwardJson(payload);
  } catch (err) {
    console.error("enquiry forward failed", err instanceof Error ? err.message : String(err));
    return reply({ error: "send_failed" }, 502);
  }
  return reply({ ok: true });
}

export default {
  async fetch(request: Request): Promise<Response> {
    const origin = request.headers.get("Origin");
    const cors = corsHeaders(origin);
    const url = new URL(request.url);

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (url.pathname === "/ping") return Response.json({ ok: true }, { headers: cors });

    if (url.pathname === "/enquiry") {
      if (request.method !== "POST") return Response.json({ error: "method_not_allowed" }, { status: 405, headers: cors });
      if (!allowedOrigin(origin)) return Response.json({ error: "forbidden" }, { status: 403, headers: cors });
      return handleEnquiry(request, cors);
    }
    return Response.json({ error: "not_found" }, { status: 404, headers: cors });
  },
} satisfies ExportedHandler;
