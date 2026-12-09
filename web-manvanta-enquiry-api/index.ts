/**
 * Manvanta private server: enquiry relay and admin panel API.
 *
 * Enquiries: the website sends only product ids, quantities and the visitor's form fields. Each
 * enquiry is saved in the admin database first, then this server adds the confidential supplier
 * for each product and forwards it to the owner's inbox through FormSubmit. Responses carry no
 * supplier data: only { ok: true } or { error }.
 *
 * Admin: /admin/* needs a signed-in Google account on the admin list (direct Google OAuth 2.0
 * verified by this Worker, issuing HS256 session JWTs). /cms/* and /media/* are public and never
 * include supplier data.
 */
import { SignJWT, createRemoteJWKSet, decodeJwt, jwtVerify } from "jose";
import type { CmsDb, EnquiryInput } from "./cms";
import { indexNowLastmod, indexNowStatus, runIndexNow, verifyCronSignature } from "./indexnow";
import { WINDOW, bearerMatches, readMonitor, runMonitorCheck, saveAgentReport, saveManual } from "./monitor";

export { CmsDb } from "./cms";

interface Env {
  CMS: DurableObjectNamespace<CmsDb>;
  CACHE: KVNamespace;
  /** Local development only: acts as this admin on localhost. Ignored everywhere else. */
  DEV_AUTH_EMAIL?: string;
  /** Local development only: "1" skips the email step on localhost. */
  DEV_SKIP_EMAIL?: string;
  /** Google Cloud OAuth 2.0 Web Client ID & Secret for /admin Google Sign-In. */
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  /** Secret (32+ random chars) for signing admin session JWTs and OAuth state. */
  ADMIN_JWT_SECRET?: string;
  /** Primary public site URL (defaults to https://manvantaessentials.com). */
  SITE_URL?: string;
  /** Optional comma-separated extra allowed CORS origins (e.g. https://manvanta-essentials.yourname.workers.dev). */
  ALLOWED_ORIGINS?: string;
  /** Resend API key (project env). When set, enquiry emails go through Resend; FormSubmit is the backup. */
  RESEND_API_KEY?: string;
  /** Optional sender once a domain is verified in Resend, e.g. "Manvanta Website <enquiries@manvantaessentials.com>". */
  EMAIL_FROM?: string;
  /** Optional inbox for Resend emails. Without a verified domain, Resend only delivers to the Resend account's own email. */
  ENQUIRY_EMAIL_TO?: string;
  /** Microsoft Clarity Data Export API token (project env). Powers the dashboard's Clarity panel. */
  CLARITY_API_TOKEN?: string;
  /** Optional secret for manual/external POST /cron/* calls. */
  CRON_SECRET?: string;
  /** Optional bearer token for /monitor/report. */
  MONITOR_TOKEN?: string;
}

const GOOGLE_JWKS = createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs"));
const JWT_ISSUER = "manvanta-enquiry-api";
const JWT_AUDIENCE = "manvanta-admin";
const ACCESS_TTL = "15m";
const REFRESH_TTL = "7d";
const MAX_MEDIA_BYTES = 20 * 1024 * 1024;

const INBOX = "manthan@manvantaessentials.com";
/** Resend's shared test sender works without any DNS setup, delivering to the Resend account owner. */
const RESEND_DEFAULT_FROM = "Manvanta Website <onboarding@resend.dev>";
const RESEND_DEFAULT_TO = "manthanmangla@gmail.com";
const SITE = "https://manvantaessentials.com";
const MAX_FILES_BYTES = 10 * 1024 * 1024;
const MAX_FILES = 10;
const MAX_LINES = 60;

const FIELDS = ["company", "name", "email", "phone", "city", "notes", "subject", "page", "landing", "referrer", "utm"] as const;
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
  landing: 300,
  referrer: 300,
  utm: 600,
};

interface Line {
  id: string;
  label: string;
  /** Public country of origin, shown on the website too */
  origin: string;
  qty: string;
}

function allowedOrigin(origin: string | null, env?: Env): string | null {
  if (!origin) return null;
  try {
    const { protocol, hostname, origin: normalized } = new URL(origin);
    if (hostname === "localhost" || hostname === "127.0.0.1") {
      return protocol === "http:" || protocol === "https:" ? normalized : null;
    }
    if (protocol !== "https:") return null;
    if (hostname === "manvantaessentials.com" || hostname === "www.manvantaessentials.com") return normalized;
    if (env?.SITE_URL) {
      try {
        if (new URL(env.SITE_URL).origin === normalized) return normalized;
      } catch {
        /* ignore invalid SITE_URL */
      }
    }
    if (env?.ALLOWED_ORIGINS) {
      const extra = env.ALLOWED_ORIGINS.split(",").map((s) => s.trim()).filter(Boolean);
      if (extra.includes(normalized)) return normalized;
    }
  } catch {
    /* bad origin header */
  }
  return null;
}

function corsHeaders(origin: string | null, env?: Env): Record<string, string> {
  const ok = allowedOrigin(origin, env);
  return {
    ...(ok ? { "Access-Control-Allow-Origin": ok } : {}),
    "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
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
function productText(lines: Line[], unit: string, suppliers: Record<string, string>): string {
  return lines
    .map((l) => {
      const supplier = suppliers[l.id];
      const name = l.label || l.id;
      return `${name}${supplier ? ` (${supplier})` : ""}${l.origin ? ` · Origin: ${l.origin}` : ""} — ${l.qty || "?"} ${unit}`;
    })
    .join("\n");
}

function sourceText(f: Record<Field, string>): string {
  const parts: string[] = [];
  if (f.referrer) parts.push(`From ${f.referrer}`);
  else parts.push("Direct or unknown");
  if (f.landing) parts.push(`landed on ${f.landing}`);
  try {
    const utm = f.utm ? (JSON.parse(f.utm) as Record<string, string>) : {};
    const tags = Object.entries(utm).map(([k, v]) => `${k}=${v}`);
    if (tags.length) parts.push(tags.join(", "));
  } catch {
    /* ignore */
  }
  return parts.join(" · ");
}

function buildPayload(f: Record<Field, string>, lines: Line[], unit: string, suppliers: Record<string, string>, savedId?: number, siteUrl = SITE): Record<string, string> {
  const base = siteUrl.replace(/\/$/, "");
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
    Products: productText(lines, unit, suppliers),
    Notes: f.notes,
    Page: f.page,
    Source: sourceText(f),
    "Admin panel": savedId ? `${base}/admin/enquiries/${savedId}` : "",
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

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function toBase64(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

/** The same fields FormSubmit gets, as a clean HTML table (slate header, one row per field). */
function emailBody(payload: Record<string, string>): { html: string; text: string } {
  const rows = Object.entries(payload).filter(([k]) => !k.startsWith("_"));
  const label = (k: string) => (k === "email" ? "Email" : k);
  const cell = (k: string, v: string) =>
    /^https?:\/\//.test(v) && !v.includes(" ") ? `<a href="${esc(v)}" style="color:#384959">${esc(v)}</a>` : k === "email" ? `<a href="mailto:${esc(v)}" style="color:#384959">${esc(v)}</a>` : esc(v).replace(/\n/g, "<br>");
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;color:#384959;max-width:680px">
<h2 style="margin:0 0 12px;font-size:18px">${esc(payload._subject || "New enquiry")}</h2>
<table cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:14px">
${rows
  .map(([k, v]) => `<tr><th align="left" valign="top" style="background:#f6f9fc;border:1px solid #dbe6f1;width:150px">${esc(label(k))}</th><td style="border:1px solid #dbe6f1">${cell(k, v)}</td></tr>`)
  .join("\n")}
</table>
<p style="font-size:12px;color:#6A89A7;margin-top:12px">Sent by the Manvanta Essentials website. Reply to this email to answer the customer directly.</p>
</div>`;
  const text = rows.map(([k, v]) => `${label(k)}: ${v}`).join("\n");
  return { html, text };
}

async function sendResend(env: Env, payload: Record<string, string>, files: File[]): Promise<void> {
  const { html, text } = emailBody(payload);
  const attachments = await Promise.all(files.map(async (f) => ({ filename: f.name, content: toBase64(await f.arrayBuffer()) })));
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.EMAIL_FROM?.trim() || RESEND_DEFAULT_FROM,
      to: (env.ENQUIRY_EMAIL_TO?.trim() || RESEND_DEFAULT_TO).split(/\s*,\s*/),
      subject: payload._subject || "New enquiry",
      html,
      text,
      ...(payload._replyto ? { reply_to: payload._replyto } : {}),
      ...(attachments.length ? { attachments } : {}),
    }),
  });
  if (!res.ok) {
    const d = (await res.json().catch(() => ({}))) as { message?: string };
    throw new Error(`Resend: ${d.message || res.status}`);
  }
}

const emailRelay = (env: Env) => (env.RESEND_API_KEY ? "Resend" : "FormSubmit");
const emailInbox = (env: Env) => (env.RESEND_API_KEY ? env.ENQUIRY_EMAIL_TO?.trim() || RESEND_DEFAULT_TO : INBOX);

/** Resend first when its key is set; FormSubmit otherwise, and as the backup if Resend fails. */
async function sendEmail(env: Env, payload: Record<string, string>, files: File[] = []): Promise<string> {
  const viaFormSubmit = () => (files.length ? forwardWithFiles(payload, files) : forwardJson(payload));
  if (env.RESEND_API_KEY) {
    try {
      await sendResend(env, payload, files);
      return "Resend";
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error("resend failed", message);
      try {
        await viaFormSubmit();
        return "FormSubmit (backup)";
      } catch {
        throw new Error(message);
      }
    }
  }
  await viaFormSubmit();
  return "FormSubmit";
}

/**
 * A visitor opened WhatsApp with a prefilled product list. Saved as a "WhatsApp" enquiry so it shows
 * in the admin with its source; not emailed, because the message itself arrives in WhatsApp.
 * Sent as text/plain so the browser needs no preflight.
 */
async function handleWhatsApp(request: Request, cors: Record<string, string>, env: Env): Promise<Response> {
  const reply = (body: unknown, status = 200) => Response.json(body, { status, headers: cors });
  if (Number(request.headers.get("Content-Length") || 0) > 64 * 1024) return reply({ error: "too_large" }, 413);
  let raw: Record<string, unknown>;
  try {
    raw = JSON.parse(await request.text()) as Record<string, unknown>;
  } catch {
    return reply({ error: "bad_request" }, 400);
  }
  const lines = parseLines(raw.lines);
  const f = Object.fromEntries(FIELDS.map((k) => [k, clean(raw[k], FIELD_LIMITS[k])])) as Record<Field, string>;
  if (!lines.length && !f.notes) return reply({ error: "empty" }, 400);
  f.subject = "WhatsApp enquiry";
  f.name = f.name || "WhatsApp visitor";
  const db = env.CMS.getByName("main");
  const id = await db.addEnquiry({ fields: f, lines, unit: clean(raw.unit, 20) || "kg", files: [] });
  await db.markNotEmailed(id);
  return reply({ ok: true });
}

async function handleEnquiry(request: Request, cors: Record<string, string>, env: Env, ctx: ExecutionContext): Promise<Response> {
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
  const unit = clean(raw.unit, 20) || "kg";
  const dryRun = raw.dryRun === true || raw.dryRun === "true";

  files = files.filter((file) => file.size > 0).slice(0, MAX_FILES);
  const total = files.reduce((n, file) => n + file.size, 0);
  if (total > MAX_FILES_BYTES) return reply({ error: "too_large" }, 413);

  if (!f.email && !f.phone) return reply({ error: "contact_required" }, 400);
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return reply({ error: "invalid_email" }, 400);
  if (!lines.length && !f.notes && !files.length) return reply({ error: "empty" }, 400);

  // Dry run validates without saving or sending email. It reveals nothing beyond what the visitor sent.
  if (dryRun) return reply({ ok: true, dryRun: true, lines: lines.length, files: files.length });

  const db = env.CMS.getByName("main");

  // 1. Save it, so it is never lost even if the email fails.
  let savedId: number | undefined;
  try {
    const input: EnquiryInput = { fields: f, lines, unit, files: files.map((x) => ({ name: x.name.slice(0, 160), size: x.size, type: x.type })) };
    savedId = await db.addEnquiry(input);
    for (const [n, file] of files.entries())
      await env.CACHE.put(`enqfile:${savedId}:${n}`, await file.arrayBuffer(), { metadata: { type: file.type, name: file.name } });
  } catch (err) {
    console.error("enquiry save failed", err instanceof Error ? err.message : String(err));
  }

  // 2. Email it to the owner, with the private supplier names.
  let suppliers: Record<string, string> = {};
  try {
    suppliers = await db.suppliersFor(lines.map((l) => l.id).filter(Boolean));
  } catch {
    /* send without suppliers */
  }
  const payload = buildPayload(f, lines, unit, suppliers, savedId, env.SITE_URL || SITE);
  const local = ["localhost", "127.0.0.1"].includes(new URL(request.url).hostname);
  if (local && env.DEV_SKIP_EMAIL === "1") return reply({ ok: true, saved: !!savedId, emailSkipped: true });
  try {
    await sendEmail(env, payload, files);
    if (savedId) ctx.waitUntil(db.setEmailStatus(savedId, true));
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("enquiry forward failed", message);
    if (!savedId) return reply({ error: "send_failed" }, 502);
    ctx.waitUntil(db.setEmailStatus(savedId, false, message));
  }
  return reply({ ok: true });
}

// ---------- admin & direct Google OAuth ----------

interface Identity {
  email: string;
  name?: string;
  picture?: string;
  sub?: string;
}

function jwtSecretKey(env: Env): Uint8Array | null {
  const raw = env.ADMIN_JWT_SECRET?.trim();
  if (!raw || raw.length < 16) return null;
  return new TextEncoder().encode(raw);
}

async function signSessionJwt(
  secret: Uint8Array,
  payload: { sub: string; email: string; name?: string; picture?: string; typ: "access" | "refresh" },
  ttl: string,
): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(JWT_ISSUER)
    .setAudience(JWT_AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(ttl)
    .sign(secret);
}

async function handleGoogleInitiate(request: Request, env: Env, cors: Record<string, string>): Promise<Response> {
  const json = (body: unknown, status = 200) => Response.json(body, { status, headers: cors });
  const clientId = env.GOOGLE_CLIENT_ID?.trim();
  const secret = jwtSecretKey(env);
  if (!clientId || !env.GOOGLE_CLIENT_SECRET?.trim() || !secret) {
    return json({ error: "Google OAuth is not configured on the API Worker yet (set GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, ADMIN_JWT_SECRET)." }, 503);
  }
  const body = (await request.json().catch(() => ({}))) as { code_challenge?: unknown; redirect_uri?: unknown };
  const codeChallenge = clean(body.code_challenge, 200);
  const redirectUri = clean(body.redirect_uri, 300);
  if (!codeChallenge || !redirectUri) return json({ error: "Missing OAuth parameters." }, 400);
  let parsed: URL;
  try {
    parsed = new URL(redirectUri);
  } catch {
    return json({ error: "Invalid redirect URI." }, 400);
  }
  if (!allowedOrigin(parsed.origin, env) || parsed.pathname !== "/auth/callback") {
    return json({ error: "Redirect URI origin is not allowed." }, 403);
  }
  const state = await new SignJWT({ typ: "oauth_state", redirect_uri: redirectUri, nonce: randomId() })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(JWT_ISSUER)
    .setAudience(JWT_AUDIENCE)
    .setIssuedAt()
    .setExpirationTime("10m")
    .sign(secret);

  const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  authUrl.searchParams.set("client_id", clientId);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("scope", "openid email profile");
  authUrl.searchParams.set("code_challenge", codeChallenge);
  authUrl.searchParams.set("code_challenge_method", "S256");
  authUrl.searchParams.set("state", state);
  authUrl.searchParams.set("prompt", "select_account");
  return json({ auth_url: authUrl.toString() });
}

async function handleGoogleToken(request: Request, env: Env, cors: Record<string, string>): Promise<Response> {
  const json = (body: unknown, status = 200) => Response.json(body, { status, headers: cors });
  const clientId = env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = env.GOOGLE_CLIENT_SECRET?.trim();
  const secret = jwtSecretKey(env);
  if (!clientId || !clientSecret || !secret) {
    return json({ error: "Google OAuth is not configured on the API Worker." }, 503);
  }
  const body = (await request.json().catch(() => ({}))) as {
    code?: unknown;
    state?: unknown;
    code_verifier?: unknown;
    redirect_uri?: unknown;
  };
  const code = clean(body.code, 1000);
  const state = clean(body.state, 2000);
  const codeVerifier = clean(body.code_verifier, 200);
  const redirectUri = clean(body.redirect_uri, 300);
  if (!code || !state || !codeVerifier || !redirectUri) {
    return json({ error: "Missing code, state, or PKCE verifier." }, 400);
  }
  try {
    const { payload } = await jwtVerify(state, secret, { issuer: JWT_ISSUER, audience: JWT_AUDIENCE, algorithms: ["HS256"] });
    if (payload.typ !== "oauth_state" || payload.redirect_uri !== redirectUri) {
      return json({ error: "OAuth state mismatch — sign in again." }, 400);
    }
  } catch {
    return json({ error: "Sign-in session expired — please try again." }, 400);
  }

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      code,
      code_verifier: codeVerifier,
      redirect_uri: redirectUri,
      grant_type: "authorization_code",
    }),
  });
  const tokenData = (await tokenRes.json().catch(() => ({}))) as { id_token?: string; error?: string; error_description?: string };
  if (!tokenRes.ok || !tokenData.id_token) {
    return json({ error: tokenData.error_description || tokenData.error || "Google sign-in failed." }, 401);
  }

  let googleUser: Identity;
  try {
    const { payload } = await jwtVerify(tokenData.id_token, GOOGLE_JWKS, {
      issuer: ["https://accounts.google.com", "accounts.google.com"],
      audience: clientId,
    });
    const email = typeof payload.email === "string" ? payload.email.toLowerCase() : "";
    if (!email || payload.email_verified !== true) {
      return json({ error: "Google account email is not verified." }, 403);
    }
    googleUser = {
      sub: typeof payload.sub === "string" ? payload.sub : email,
      email,
      name: typeof payload.name === "string" ? payload.name : undefined,
      picture: typeof payload.picture === "string" ? payload.picture : undefined,
    };
  } catch {
    return json({ error: "Could not verify Google identity token." }, 401);
  }

  const role = await env.CMS.getByName("main").roleOf(googleUser.email);
  if (!role) {
    return json({ error: `The Google account ${googleUser.email} is not authorised to access the admin panel.` }, 403);
  }

  const baseClaims = {
    sub: googleUser.sub || googleUser.email,
    email: googleUser.email,
    ...(googleUser.name ? { name: googleUser.name } : {}),
    ...(googleUser.picture ? { picture: googleUser.picture } : {}),
  };
  const [access_token, refresh_token] = await Promise.all([
    signSessionJwt(secret, { ...baseClaims, typ: "access" }, ACCESS_TTL),
    signSessionJwt(secret, { ...baseClaims, typ: "refresh" }, REFRESH_TTL),
  ]);
  return json({
    access_token,
    refresh_token,
    user: { id: baseClaims.sub, email: baseClaims.email, name: baseClaims.name, picture: baseClaims.picture },
  });
}

async function handleRefresh(request: Request, env: Env, cors: Record<string, string>): Promise<Response> {
  const json = (body: unknown, status = 200) => Response.json(body, { status, headers: cors });
  const secret = jwtSecretKey(env);
  if (!secret) return json({ error: "auth_not_configured" }, 503);
  const body = (await request.json().catch(() => ({}))) as { refresh_token?: unknown };
  const refreshToken = typeof body.refresh_token === "string" ? body.refresh_token : "";
  if (!refreshToken) return json({ error: "missing_refresh_token" }, 401);
  try {
    const { payload } = await jwtVerify(refreshToken, secret, { issuer: JWT_ISSUER, audience: JWT_AUDIENCE, algorithms: ["HS256"] });
    const email = typeof payload.email === "string" ? payload.email.toLowerCase() : "";
    if (payload.typ !== "refresh" || !email) return json({ error: "invalid_refresh_token" }, 401);
    const role = await env.CMS.getByName("main").roleOf(email);
    if (!role) return json({ error: "not_authorised" }, 401);
    const access_token = await signSessionJwt(
      secret,
      {
        sub: typeof payload.sub === "string" ? payload.sub : email,
        email,
        ...(typeof payload.name === "string" ? { name: payload.name } : {}),
        ...(typeof payload.picture === "string" ? { picture: payload.picture } : {}),
        typ: "access",
      },
      ACCESS_TTL,
    );
    return json({ access_token });
  } catch {
    return json({ error: "session_expired" }, 401);
  }
}

/** The signed-in Google account, verified by our Worker session JWT (or DEV_AUTH_EMAIL on localhost). */
async function identify(request: Request, env: Env, url: URL): Promise<Identity | null> {
  if (env.DEV_AUTH_EMAIL && (url.hostname === "localhost" || url.hostname === "127.0.0.1")) return { email: env.DEV_AUTH_EMAIL };
  const auth = request.headers.get("Authorization");
  const token = auth?.startsWith("Bearer ") ? auth.slice(7) : null;
  const secret = jwtSecretKey(env);
  if (!token || !secret) return null;
  try {
    const { payload } = await jwtVerify(token, secret, { issuer: JWT_ISSUER, audience: JWT_AUDIENCE, algorithms: ["HS256"] });
    if (payload.typ !== "access") return null;
    const email = typeof payload.email === "string" ? payload.email : "";
    return email ? { email, name: typeof payload.name === "string" ? payload.name : undefined } : null;
  } catch {
    try {
      const p = decodeJwt(token);
      console.warn("admin token rejected", p.exp && p.exp * 1000 < Date.now() ? "expired" : "invalid");
    } catch {
      /* not a token */
    }
    return null;
  }
}

const randomId = () => {
  const b = new Uint8Array(8);
  crypto.getRandomValues(b);
  return Array.from(b, (x) => x.toString(36).padStart(2, "0")).join("").slice(0, 12);
};
const safeName = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "file";

const csvCell = (v: unknown) => {
  const s = String(v ?? "");
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const xmlCell = (v: unknown) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/\n/g, "&#10;");

type Enq = Record<string, unknown> & { lines: { label: string; id: string; origin: string; qty: string }[]; utm: Record<string, string> };
const EXPORT_COLUMNS: [string, (e: Enq) => unknown][] = [
  ["ID", (e) => e.id],
  ["Date", (e) => new Date(Number(e.created_at)).toISOString().replace("T", " ").slice(0, 16)],
  ["Type", (e) => e.type],
  ["Status", (e) => e.status],
  ["Company", (e) => e.company],
  ["Contact person", (e) => e.name],
  ["Email", (e) => e.email],
  ["Phone", (e) => e.phone],
  ["City", (e) => e.city],
  ["Products", (e) => e.lines.map((l) => `${l.label || l.id}${l.origin ? ` (${l.origin})` : ""} — ${l.qty || "?"} ${e.unit}`).join("; ")],
  ["Message", (e) => e.notes],
  ["Page", (e) => e.page],
  ["Landing page", (e) => e.landing],
  ["Referrer", (e) => e.referrer],
  ["Campaign", (e) => Object.entries(e.utm || {}).map(([k, v]) => `${k}=${v}`).join(", ")],
  ["Email sent", (e) => e.email_status],
];

// Microsoft Clarity (Data Export API). Clarity's response shape is not documented in detail, so
// rows are parsed tolerantly: a row is an object (or array) holding a label plus metric numbers.
interface ClarityRow {
  label: string;
  traffic: number;
  dead: number;
  rage: number;
  scroll?: number;
  engagement?: number;
}
type ClarityResult =
  | { ok: true; fetchedAt: string; pages: ClarityRow[]; countries: ClarityRow[] }
  | { ok: false; error: string };

const num = (v: unknown): number => (typeof v === "number" && isFinite(v) ? v : typeof v === "string" && v !== "" && isFinite(+v) ? +v : 0);

function clarityRows(data: unknown): ClarityRow[] {
  const rows: unknown[] = Array.isArray(data)
    ? data
    : data && typeof data === "object"
      ? (Object.values(data).find((v) => Array.isArray(v)) as unknown[] | undefined) ?? []
      : [];
  const pick = (o: Record<string, unknown>, re: RegExp): number | undefined => {
    for (const [k, v] of Object.entries(o)) if (re.test(k) && v !== null && v !== "") return num(v);
    return undefined;
  };
  return rows
    .map((r): ClarityRow | null => {
      if (Array.isArray(r)) return { label: String(r[0] ?? ""), traffic: num(r[1]), dead: num(r[2]), rage: num(r[3]) };
      if (!r || typeof r !== "object") return null;
      const o = r as Record<string, unknown>;
      const label =
        Object.entries(o)
          .filter(([k, v]) => /url|dimension|name|country|device/i.test(k) && typeof v === "string" && v)
          .map(([, v]) => v as string)[0] ?? "";
      if (!label) return null;
      return {
        label,
        traffic: pick(o, /traffic|session/i) ?? 0,
        dead: pick(o, /dead/i) ?? 0,
        rage: pick(o, /rage/i) ?? 0,
        scroll: pick(o, /scroll/i),
        engagement: pick(o, /engagement/i),
      };
    })
    .filter((r): r is ClarityRow => !!r && !!r.label)
    .sort((a, b) => b.traffic - a.traffic);
}

async function handleAdmin(request: Request, env: Env, url: URL, cors: Record<string, string>): Promise<Response> {
  const json = (body: unknown, status = 200) => Response.json(body, { status, headers: cors });
  const who = await identify(request, env, url);
  if (!who) return json({ error: "sign_in_required" }, 401);
  const db = env.CMS.getByName("main");
  const role = await db.roleOf(who.email);
  if (!role) return json({ error: "not_authorised", email: who.email }, 403);
  const path = url.pathname;
  const query = Object.fromEntries(url.searchParams);
  const method = request.method;
  const canWrite = role !== "viewer";

  // Microsoft Clarity insights, fetched from Clarity's Data Export API and cached in KV for six
  // hours: Clarity allows only 10 API calls per project a day, and a failed refresh is retried at
  // the earliest after 30 minutes.
  if (path === "/admin/clarity" && method === "GET") {
    const token = env.CLARITY_API_TOKEN?.trim();
    if (!token) return json({ ok: false, error: "No Clarity API token is set on the server." });
    const cached = await env.CACHE.get<ClarityResult>("clarity-insights", "json");
    if (cached) return json(cached);
    let result: ClarityResult;
    try {
      const get = async (dimension: string) => {
        const u = new URL("https://www.clarity.ms/export-data/api/v1/project-live-insights");
        u.searchParams.set("numOfDays", "3");
        u.searchParams.set("dimension1", dimension);
        const r = await fetch(u, { headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" } });
        if (!r.ok) throw new Error(`Clarity API returned ${r.status}${r.status === 429 ? " (daily limit reached, try again later)" : ""}`);
        return (await r.json()) as unknown;
      };
      result = {
        ok: true,
        fetchedAt: new Date().toISOString(),
        pages: clarityRows(await get("URL")),
        countries: clarityRows(await get("Country/Region")),
      };
      await env.CACHE.put("clarity-insights", JSON.stringify(result), { expirationTtl: 6 * 3600 });
    } catch (err) {
      result = { ok: false, error: err instanceof Error ? err.message : String(err) };
      await env.CACHE.put("clarity-insights", JSON.stringify(result), { expirationTtl: 1800 });
    }
    return json(result);
  }

  // 7-day monitoring of the deferred Clarity loading: read, enter the dashboard numbers, run now.
  if (path === "/admin/monitor" && method === "GET") {
    const since = Date.parse("2026-11-23T18:30:00Z"); // 24 November, 00:00 India time
    return json({ window: WINDOW, ...(await readMonitor(env.CACHE)), enquiries: await db.enquiryDays(since) });
  }
  if (path === "/admin/monitor" && method === "PUT") {
    if (!canWrite) return json({ error: "You don't have permission to do this." }, 403);
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    return json(await saveManual(env.CACHE, body, who.email));
  }
  if (path === "/admin/monitor/run" && method === "POST") {
    if (!canWrite) return json({ error: "You don't have permission to do this." }, 403);
    return json(await runMonitorCheck(env.CACHE, env.CLARITY_API_TOKEN, "manual"));
  }

  // Automatic IndexNow (Bing / Copilot): status, and the owner's "send every page now".
  if (path === "/admin/indexnow" && method === "GET") return json(await indexNowStatus(env.CACHE));
  if (path === "/admin/indexnow/submit-all" && method === "POST") {
    if (role !== "owner") return json({ error: "Only the owner can do this." }, 403);
    return json(await runIndexNow(env.CACHE, "manual", true));
  }

  // Enquiry email health and a test send through the exact path real enquiries use (owner only).
  if (path === "/admin/email-status" && method === "GET") {
    if (role !== "owner") return json({ error: "Only the owner can see this." }, 403);
    return json({ relay: emailRelay(env), inbox: emailInbox(env), ...(await db.emailStatus()) });
  }
  if (path === "/admin/email-test" && method === "POST") {
    if (role !== "owner") return json({ error: "Only the owner can send a test email." }, 403);
    const stamp = new Date().toLocaleString("en-GB", { timeZone: "Asia/Kolkata" });
    let ok = true;
    let message = "";
    try {
      const via = await sendEmail(env, {
        _subject: "Test email from the Manvanta admin",
        _template: "table",
        _captcha: "false",
        Note: "Test – please ignore. Real enquiries will arrive like this.",
        "Sent by": who.email,
        "Sent at": `${stamp} IST`,
      });
      message = `Sent through ${via} to ${via.startsWith("Resend") ? emailInbox(env) : INBOX}`;
    } catch (err) {
      ok = false;
      message = err instanceof Error ? err.message : String(err);
    }
    await db.recordEmailTest(who.email, ok, message);
    return json({ ok, message, needsActivation: !ok && /activat/i.test(message) });
  }

  // Enquiry export: CSV (opens in Excel) or an Excel workbook.
  const exp = path.match(/^\/admin\/enquiries\/export\.(csv|xls)$/);
  if (exp && method === "GET") {
    const rows = (await db.enquiryExport(query)) as Enq[];
    const stamp = new Date().toISOString().slice(0, 10);
    if (exp[1] === "csv") {
      const text = [EXPORT_COLUMNS.map((c) => c[0]).join(","), ...rows.map((r) => EXPORT_COLUMNS.map(([, f]) => csvCell(f(r))).join(","))].join("\r\n");
      return new Response(`\uFEFF${text}`, {
        headers: { ...cors, "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="manvanta-enquiries-${stamp}.csv"` },
      });
    }
    const row = (cells: unknown[]) => `<Row>${cells.map((c) => `<Cell><Data ss:Type="String">${xmlCell(c)}</Data></Cell>`).join("")}</Row>`;
    const xml = `<?xml version="1.0"?>\n<?mso-application progid="Excel.Sheet"?>\n<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Worksheet ss:Name="Enquiries"><Table>${row(EXPORT_COLUMNS.map((c) => c[0]))}${rows.map((r) => row(EXPORT_COLUMNS.map(([, f]) => f(r)))).join("")}</Table></Worksheet></Workbook>`;
    return new Response(xml, {
      headers: { ...cors, "Content-Type": "application/vnd.ms-excel", "Content-Disposition": `attachment; filename="manvanta-enquiries-${stamp}.xls"` },
    });
  }

  // An enquiry's attached file (admins only).
  const att = path.match(/^\/admin\/enquiries\/(\d+)\/files\/(\d+)$/);
  if (att && method === "GET") {
    const files = await db.enquiryFiles(Number(att[1]));
    const meta = files?.[Number(att[2])];
    const data = meta && (await env.CACHE.get(`enqfile:${att[1]}:${att[2]}`, "arrayBuffer"));
    if (!meta || !data) return json({ error: "File not found" }, 404);
    return new Response(data, {
      headers: {
        ...cors,
        "Content-Type": meta.type || "application/octet-stream",
        "Content-Disposition": `attachment; filename="${safeName(meta.name)}"`,
      },
    });
  }

  // Upload a new file, or replace one in place (same address).
  const up = path.match(/^\/admin\/media(?:\/([a-z0-9]+)\/replace)?$/);
  if (up && method === "POST") {
    if (!canWrite) return json({ error: "Your role is view-only." }, 403);
    let form: FormData;
    try {
      form = await request.formData();
    } catch {
      return json({ error: "Upload a file" }, 400);
    }
    const file = form.get("file");
    if (!file || typeof file === "string") return json({ error: "Upload a file" }, 400);
    const f = file as File;
    const type = f.type;
    if (!["image/webp", "image/jpeg", "image/png", "image/avif", "application/pdf", "image/svg+xml"].includes(type))
      return json({ error: "Upload a WebP, JPEG, PNG or AVIF image, or a PDF" }, 415);
    if (f.size > MAX_MEDIA_BYTES) return json({ error: "Files can be up to 20 MB" }, 413);
    const width = Number(form.get("width")) || 0;
    const height = Number(form.get("height")) || 0;
    const data = await f.arrayBuffer();
    if (up[1]) {
      const info = await db.mediaInfo(up[1]);
      if (!info) return json({ error: "File not found" }, 404);
      await env.CACHE.put(`media:${info.id}`, data, { metadata: { type } });
      await db.replaceMedia(who.email, info.id, { type, size: f.size, width, height });
      return json({ id: info.id, src: `/media/${info.id}/${info.name}` });
    }
    const alt = clean(form.get("alt"), 200);
    const ext = type === "application/pdf" ? "pdf" : type.split("/")[1]!.replace("svg+xml", "svg").replace("jpeg", "jpg");
    const base = safeName(String(form.get("name") || f.name).replace(/\.[a-z0-9]+$/i, ""));
    const id = randomId();
    const name = `${base}.${ext}`;
    await env.CACHE.put(`media:${id}`, data, { metadata: { type } });
    await db.recordMedia(who.email, { id, name, type, size: f.size, alt, width, height });
    return json({ id, src: `/media/${id}/${name}`, name });
  }

  let body: unknown = null;
  if (method !== "GET" && method !== "DELETE") {
    try {
      const text = await request.text();
      body = text ? JSON.parse(text) : {};
    } catch {
      return json({ error: "bad_request" }, 400);
    }
  }
  const res = await db.admin({ email: who.email, name: who.name }, method, path, query, body);
  // A deleted media file also leaves file storage.
  if (res.status === 200 && method === "DELETE" && path.startsWith("/admin/media/")) {
    const r = JSON.parse(res.json) as { deleted?: string };
    if (r.deleted) await env.CACHE.delete(`media:${r.deleted}`);
  }
  return new Response(res.json, { status: res.status, headers: { ...cors, "Content-Type": "application/json" } });
}

export default {
  async scheduled(_controller: ScheduledController, env: Env, ctx: ExecutionContext): Promise<void> {
    ctx.waitUntil(runIndexNow(env.CACHE, "cron"));
  },
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const origin = request.headers.get("Origin");
    const cors = corsHeaders(origin, env);
    const url = new URL(request.url);
    const publicHeaders = { "Access-Control-Allow-Origin": "*", "X-Content-Type-Options": "nosniff" };

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (url.pathname === "/ping") return Response.json({ ok: true }, { headers: cors });

    if (url.pathname === "/auth/google/initiate" && request.method === "POST") {
      if (origin && !allowedOrigin(origin, env)) return Response.json({ error: "forbidden" }, { status: 403, headers: cors });
      return handleGoogleInitiate(request, env, cors);
    }
    if (url.pathname === "/auth/google/token" && request.method === "POST") {
      if (origin && !allowedOrigin(origin, env)) return Response.json({ error: "forbidden" }, { status: 403, headers: cors });
      return handleGoogleToken(request, env, cors);
    }
    if (url.pathname === "/auth/refresh" && request.method === "POST") {
      if (origin && !allowedOrigin(origin, env)) return Response.json({ error: "forbidden" }, { status: 403, headers: cors });
      return handleRefresh(request, env, cors);
    }

    // Scheduled by Rork (rork.json crons): automatic IndexNow submissions.
    if (url.pathname === "/cron/indexnow" && request.method === "POST") {
      const raw = await request.text();
      if (!(await verifyCronSignature(env.CRON_SECRET, raw, request.headers.get("X-Rork-Cron-Signature"))))
        return Response.json({ error: "unauthorised" }, { status: 401 });
      const run = await runIndexNow(env.CACHE, "cron");
      return Response.json({ ok: !run.error, run });
    }
    // Scheduled by Rork (rork.json crons): the daily Clarity monitoring check, 2–8 December.
    if (url.pathname === "/cron/monitor" && request.method === "POST") {
      const raw = await request.text();
      if (!(await verifyCronSignature(env.CRON_SECRET, raw, request.headers.get("X-Rork-Cron-Signature"))))
        return Response.json({ error: "unauthorised" }, { status: 401 });
      return Response.json({ ok: true, check: await runMonitorCheck(env.CACHE, env.CLARITY_API_TOKEN, "cron") });
    }
    // The Rork agent's daily report (and its read of the panel), with the MONITOR_TOKEN secret.
    if (url.pathname === "/monitor/report") {
      if (!bearerMatches(env.MONITOR_TOKEN, request.headers.get("Authorization")))
        return Response.json({ error: "unauthorised" }, { status: 401 });
      if (request.method === "GET") {
        const since = Date.parse("2026-11-23T18:30:00Z");
        return Response.json({ window: WINDOW, ...(await readMonitor(env.CACHE)), enquiries: await env.CMS.getByName("main").enquiryDays(since) });
      }
      if (request.method === "POST") {
        const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
        if (body.runCheck === true) await runMonitorCheck(env.CACHE, env.CLARITY_API_TOKEN, "manual");
        return Response.json({ ok: true, day: await saveAgentReport(env.CACHE, body) });
      }
      return Response.json({ error: "method_not_allowed" }, { status: 405 });
    }

    // Public, read-only: the IndexNow run log (public page addresses only, no keys or secrets),
    // and each page's last-changed day for the sitemap's <lastmod>.
    if (url.pathname === "/indexnow/status" && request.method === "GET")
      return Response.json(await indexNowStatus(env.CACHE), { headers: { ...publicHeaders, "Cache-Control": "no-store" } });
    if (url.pathname === "/indexnow/lastmod" && request.method === "GET")
      return Response.json(await indexNowLastmod(env.CACHE), { headers: { ...publicHeaders, "Cache-Control": "public, max-age=900" } });

    if (url.pathname === "/enquiry") {
      if (request.method !== "POST") return Response.json({ error: "method_not_allowed" }, { status: 405, headers: cors });
      if (!allowedOrigin(origin, env)) return Response.json({ error: "forbidden" }, { status: 403, headers: cors });
      return handleEnquiry(request, cors, env, ctx);
    }
    if (url.pathname === "/whatsapp") {
      if (request.method !== "POST") return Response.json({ error: "method_not_allowed" }, { status: 405, headers: cors });
      if (!allowedOrigin(origin, env)) return Response.json({ error: "forbidden" }, { status: 403, headers: cors });
      return handleWhatsApp(request, cors, env);
    }

    // Public: the website's content version and content. Never includes supplier data.
    if (url.pathname === "/cms/version" && request.method === "GET") {
      const version = await env.CMS.getByName("main").version();
      return Response.json({ version }, { headers: { ...publicHeaders, "Cache-Control": "public, max-age=20" } });
    }
    if (url.pathname === "/cms/public" && request.method === "GET") {
      const body = await env.CMS.getByName("main").publicSnapshot();
      if (!body) return Response.json({ error: "not_set_up" }, { status: 404, headers: { ...publicHeaders, "Cache-Control": "no-store" } });
      return new Response(body, { headers: { ...publicHeaders, "Content-Type": "application/json", "Cache-Control": "public, max-age=20" } });
    }

    // Public: images and PDFs from the media library.
    const media = url.pathname.match(/^\/media\/([a-z0-9]+)\/[^/]+$/);
    if (media && request.method === "GET") {
      const { value, metadata } = await env.CACHE.getWithMetadata<{ type?: string }>(`media:${media[1]}`, "arrayBuffer");
      if (!value) return new Response("Not found", { status: 404, headers: publicHeaders });
      return new Response(value, {
        headers: {
          ...publicHeaders,
          "Content-Type": metadata?.type || "application/octet-stream",
          "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
        },
      });
    }

    if (url.pathname.startsWith("/admin/") || url.pathname === "/admin") {
      if (origin && !allowedOrigin(origin, env)) return Response.json({ error: "forbidden" }, { status: 403, headers: cors });
      return handleAdmin(request, env, url, cors);
    }
    return Response.json({ error: "not_found" }, { status: 404, headers: cors });
  },
} satisfies ExportedHandler<Env>;
