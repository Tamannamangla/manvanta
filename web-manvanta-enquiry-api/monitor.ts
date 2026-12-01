/**
 * 7-day monitoring of the deferred Microsoft Clarity loading (2–8 December 2026).
 *
 * Three sources feed one record per day (Asia/Kolkata date), kept in KV:
 *  - auto:   this server's own daily check (cron at 10:00 IST, or "Run check now" in the admin):
 *            five live pages load, carry the deferred Clarity loader and Google Analytics, and no
 *            copy of the old Clarity snippet; plus Clarity's own session count when its token works.
 *  - agent:  the Rork agent's daily report (Lighthouse medians and the visitor error log), posted
 *            with the MONITOR_TOKEN secret.
 *  - manual: the owner's numbers from the Clarity and GA4 dashboards (sessions per day).
 * The admin dashboard compares each day's Clarity/GA4 ratio with last week's baseline ratio and
 * recommends a rollback after 3 days in a row more than 25% below it.
 */

const SITE = "https://manvantaessentials.com";
const KEY = "monitor:clarity-defer";
export const WINDOW = { from: "2026-12-02", to: "2026-12-08" };
const PAGES = ["/", "/products", "/products/gums", "/product/dairy-ingredients--sodium-caseinate", "/why-manvanta"];

export interface PageCheck {
  path: string;
  status: number;
  ms: number;
  deferredClarity: boolean;
  oldClarity: boolean;
  ga4: boolean;
}
export interface AutoCheck {
  at: string;
  trigger: "cron" | "manual";
  pages: PageCheck[];
  ok: boolean;
  claritySessions: number | null;
  clarityError?: string;
}
export interface AgentReport {
  at: string;
  lighthouse?: { pages: number; runs: number; score: number; lcp: number; tbt: number } | null;
  visitorErrors?: number | null;
  clarityErrors?: number | null;
  note?: string;
}
export interface ManualEntry {
  at: string;
  by: string;
  claritySessions: number | null;
  ga4Sessions: number | null;
  enquiries: number | null;
  recordingsOk: boolean | null;
  note: string;
}
export interface MonitorDay {
  date: string;
  auto?: AutoCheck;
  agent?: AgentReport;
  manual?: ManualEntry;
}
export interface MonitorState {
  baseline: { claritySessions: number | null; ga4Sessions: number | null; by?: string; at?: string };
  days: Record<string, MonitorDay>;
}

export const todayIST = (d = new Date()) => new Date(d.getTime() + 5.5 * 3600_000).toISOString().slice(0, 10);

export async function readMonitor(kv: KVNamespace): Promise<MonitorState> {
  return (await kv.get<MonitorState>(KEY, "json")) ?? { baseline: { claritySessions: null, ga4Sessions: null }, days: {} };
}
async function save(kv: KVNamespace, s: MonitorState) {
  await kv.put(KEY, JSON.stringify(s));
}
function day(s: MonitorState, date: string): MonitorDay {
  return (s.days[date] ??= { date });
}

const n = (v: unknown): number | null => (v === null || v === undefined || v === "" ? null : typeof v === "number" && isFinite(v) ? v : isFinite(Number(v)) ? Number(v) : null);
const count = (v: unknown): number | null => {
  const x = n(v);
  return x === null ? null : Math.max(0, Math.round(x));
};

/** Clarity's sessions for the last 24 hours (one Data Export call; Clarity allows 10 a day). */
async function claritySessions(token: string | undefined): Promise<{ sessions: number | null; error?: string }> {
  if (!token?.trim()) return { sessions: null, error: "No Clarity API token on the server" };
  try {
    const r = await fetch("https://www.clarity.ms/export-data/api/v1/project-live-insights?numOfDays=1", {
      headers: { Authorization: `Bearer ${token.trim()}`, "Content-Type": "application/json" },
    });
    if (!r.ok) return { sessions: null, error: r.status === 403 || r.status === 401 ? `Clarity refused the token (${r.status}); a new one is needed` : `Clarity API returned ${r.status}` };
    const data = (await r.json()) as { metricName?: string; information?: Record<string, unknown>[] }[];
    const traffic = Array.isArray(data) ? data.find((m) => /traffic/i.test(m.metricName ?? "")) : undefined;
    const rows = traffic?.information ?? [];
    const total = rows.reduce((s, row) => s + (n(row.totalSessionCount) ?? 0), 0);
    return { sessions: rows.length ? total : null, error: rows.length ? undefined : "Clarity returned no traffic rows" };
  } catch (e) {
    return { sessions: null, error: e instanceof Error ? e.message : String(e) };
  }
}

async function checkPage(path: string): Promise<PageCheck> {
  const t = Date.now();
  try {
    const r = await fetch(`${SITE}${path}`, { headers: { "User-Agent": "ManvantaMonitor/1.0" }, cf: { cacheTtl: 0 } } as RequestInit);
    const html = await r.text();
    return {
      path,
      status: r.status,
      ms: Date.now() - t,
      deferredClarity: html.includes("zlgub9wbab") && html.includes("e.target!==l") && /setTimeout\(go,\d+\)/.test(html),
      oldClarity: html.includes("function(c,l,a,r,i,t,y)"),
      ga4: html.includes("G-E6S23LDNYL"),
    };
  } catch {
    return { path, status: 0, ms: Date.now() - t, deferredClarity: false, oldClarity: false, ga4: false };
  }
}

export async function runMonitorCheck(kv: KVNamespace, clarityToken: string | undefined, trigger: "cron" | "manual"): Promise<AutoCheck> {
  const pages = await Promise.all(PAGES.map(checkPage));
  // One Clarity call per day at most from here, so the dashboard's own Clarity panel keeps its share.
  const s = await readMonitor(kv);
  const date = todayIST();
  const prev = s.days[date]?.auto;
  const cl = prev && prev.claritySessions !== null ? { sessions: prev.claritySessions } : await claritySessions(clarityToken);
  const check: AutoCheck = {
    at: new Date().toISOString(),
    trigger,
    pages,
    ok: pages.every((p) => p.status === 200 && p.deferredClarity && !p.oldClarity && p.ga4),
    claritySessions: cl.sessions,
    ...(cl.sessions === null && "error" in cl && cl.error ? { clarityError: cl.error } : {}),
  };
  const fresh = await readMonitor(kv);
  day(fresh, date).auto = check;
  await save(kv, fresh);
  return check;
}

export async function saveAgentReport(kv: KVNamespace, body: Record<string, unknown>): Promise<MonitorDay> {
  const s = await readMonitor(kv);
  const date = typeof body.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.date) ? body.date : todayIST();
  const lh = body.lighthouse as Record<string, unknown> | null | undefined;
  day(s, date).agent = {
    at: new Date().toISOString(),
    lighthouse:
      lh && typeof lh === "object"
        ? { pages: count(lh.pages) ?? 0, runs: count(lh.runs) ?? 1, score: count(lh.score) ?? 0, lcp: count(lh.lcp) ?? 0, tbt: count(lh.tbt) ?? 0 }
        : null,
    visitorErrors: count(body.visitorErrors),
    clarityErrors: count(body.clarityErrors),
    note: typeof body.note === "string" ? body.note.slice(0, 600) : undefined,
  };
  await save(kv, s);
  return s.days[date]!;
}

export async function saveManual(kv: KVNamespace, body: Record<string, unknown>, by: string): Promise<MonitorState> {
  const s = await readMonitor(kv);
  if (body.baseline && typeof body.baseline === "object") {
    const b = body.baseline as Record<string, unknown>;
    s.baseline = { claritySessions: count(b.claritySessions), ga4Sessions: count(b.ga4Sessions), by, at: new Date().toISOString() };
  }
  if (typeof body.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.date)) {
    day(s, body.date).manual = {
      at: new Date().toISOString(),
      by,
      claritySessions: count(body.claritySessions),
      ga4Sessions: count(body.ga4Sessions),
      enquiries: count(body.enquiries),
      recordingsOk: typeof body.recordingsOk === "boolean" ? body.recordingsOk : null,
      note: typeof body.note === "string" ? body.note.slice(0, 600) : "",
    };
  }
  await save(kv, s);
  return s;
}

/** Constant-time comparison of a bearer token with the MONITOR_TOKEN secret. */
export function bearerMatches(secret: string | undefined, header: string | null): boolean {
  if (!secret || !header?.startsWith("Bearer ")) return false;
  const got = header.slice(7);
  if (got.length !== secret.length) return false;
  let diff = 0;
  for (let i = 0; i < secret.length; i++) diff |= secret.charCodeAt(i) ^ got.charCodeAt(i);
  return diff === 0;
}
