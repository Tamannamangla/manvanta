/**
 * The admin panel's database: one Durable Object instance ("main") with its own SQLite.
 *
 * It holds the catalogue, private suppliers, SEO, landing page text, redirects, settings,
 * enquiries, the media list, admins and the activity log. The public site only ever receives
 * `publicSnapshot()`, which is built from public tables and never touches supplier data.
 */
import { DurableObject } from "cloudflare:workers";
import { SUPPLIERS } from "./suppliers";
import { INDUSTRY_BY_KEY, INDUSTRY_LISTS, INDUSTRY_V1_HASH, industriesHash } from "./product-industries";

export type Role = "owner" | "editor" | "viewer";
export interface Caller {
  email: string;
  name?: string;
}
export interface AdminReply {
  status: number;
  /** JSON text (RPC-safe) */
  json: string;
}
type Json = Record<string, unknown>;
type Row = Record<string, SqlStorageValue>;

interface Env {
  CACHE: KVNamespace;
}

export const OWNER_EMAIL = "manthanmangla@gmail.com";
export const OWNER_EMAILS = ["manthanmangla@gmail.com", "manglastamanna@gmail.com"] as const;
const USES = ["Bakery", "Beverages", "Confectionery", "Dairy", "Savoury", "Spreads", "Pharma"];
export const STATUSES = ["new", "contacted", "in_progress", "converted", "closed"] as const;
const KEEP_VERSIONS = 25;
const KEEP_BACKUPS = 30;

// Append new steps; never edit one that has shipped.
const MIGRATIONS = [
  `CREATE TABLE meta (k TEXT PRIMARY KEY, v TEXT NOT NULL)`,
  `CREATE TABLE categories (slug TEXT PRIMARY KEY, data TEXT NOT NULL, position INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE products (key TEXT PRIMARY KEY, id TEXT NOT NULL UNIQUE, category TEXT NOT NULL, data TEXT NOT NULL,
     published INTEGER NOT NULL DEFAULT 1, position INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL DEFAULT 0, updated_by TEXT NOT NULL DEFAULT '')`,
  `CREATE INDEX products_by_category ON products (category, position)`,
  `CREATE TABLE versions (id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, ref TEXT NOT NULL, data TEXT NOT NULL, at INTEGER NOT NULL, by TEXT NOT NULL)`,
  `CREATE INDEX versions_by_ref ON versions (kind, ref, id)`,
  `CREATE TABLE suppliers (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL UNIQUE COLLATE NOCASE, notes TEXT NOT NULL DEFAULT '', created_at INTEGER NOT NULL)`,
  `CREATE TABLE product_suppliers (product_key TEXT NOT NULL, supplier_id INTEGER NOT NULL, PRIMARY KEY (product_key, supplier_id))`,
  `CREATE TABLE seo (path TEXT PRIMARY KEY, data TEXT NOT NULL, updated_at INTEGER NOT NULL)`,
  `CREATE TABLE landings (path TEXT PRIMARY KEY, data TEXT NOT NULL, updated_at INTEGER NOT NULL)`,
  `CREATE TABLE redirects (from_path TEXT PRIMARY KEY, to_path TEXT NOT NULL, created_at INTEGER NOT NULL)`,
  `CREATE TABLE enquiries (id INTEGER PRIMARY KEY AUTOINCREMENT, created_at INTEGER NOT NULL, type TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'new',
     name TEXT NOT NULL DEFAULT '', company TEXT NOT NULL DEFAULT '', email TEXT NOT NULL DEFAULT '', phone TEXT NOT NULL DEFAULT '',
     city TEXT NOT NULL DEFAULT '', notes TEXT NOT NULL DEFAULT '', subject TEXT NOT NULL DEFAULT '', page TEXT NOT NULL DEFAULT '',
     landing TEXT NOT NULL DEFAULT '', referrer TEXT NOT NULL DEFAULT '', utm TEXT NOT NULL DEFAULT '', lines TEXT NOT NULL DEFAULT '[]',
     unit TEXT NOT NULL DEFAULT 'kg', files TEXT NOT NULL DEFAULT '[]', email_status TEXT NOT NULL DEFAULT 'pending', email_error TEXT NOT NULL DEFAULT '',
     updated_at INTEGER NOT NULL DEFAULT 0)`,
  `CREATE INDEX enquiries_by_date ON enquiries (created_at)`,
  `CREATE TABLE enquiry_events (id INTEGER PRIMARY KEY AUTOINCREMENT, enquiry_id INTEGER NOT NULL, at INTEGER NOT NULL, by TEXT NOT NULL, action TEXT NOT NULL, detail TEXT NOT NULL DEFAULT '')`,
  `CREATE INDEX enquiry_events_by_enquiry ON enquiry_events (enquiry_id, id)`,
  `CREATE TABLE media (id TEXT PRIMARY KEY, name TEXT NOT NULL, type TEXT NOT NULL, size INTEGER NOT NULL, alt TEXT NOT NULL DEFAULT '',
     width INTEGER NOT NULL DEFAULT 0, height INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL, created_by TEXT NOT NULL, updated_at INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE admins (email TEXT PRIMARY KEY, role TEXT NOT NULL, name TEXT NOT NULL DEFAULT '', added_at INTEGER NOT NULL, added_by TEXT NOT NULL, last_seen INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE activity (id INTEGER PRIMARY KEY AUTOINCREMENT, at INTEGER NOT NULL, email TEXT NOT NULL, action TEXT NOT NULL, target TEXT NOT NULL DEFAULT '', detail TEXT NOT NULL DEFAULT '')`,
  `INSERT INTO admins (email, role, added_at, added_by) VALUES ('${OWNER_EMAIL}', 'owner', 0, 'setup')`,
  `INSERT OR IGNORE INTO admins (email, role, added_at, added_by) VALUES ('manglastamanna@gmail.com', 'owner', 0, 'setup')`,
];

// ---------- small validation helpers ----------

class Bad extends Error {
  constructor(
    message: string,
    public status = 400,
  ) {
    super(message);
  }
}

const str = (v: unknown, max: number, label = "Value"): string => {
  if (v === undefined || v === null) return "";
  if (typeof v !== "string") throw new Bad(`${label} must be text`);
  const s = v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim();
  if (s.length > max) throw new Bad(`${label} is too long (max ${max} characters)`);
  return s;
};
const strList = (v: unknown, maxItems: number, maxLen: number, label: string): string[] => {
  if (v === undefined || v === null) return [];
  if (!Array.isArray(v)) throw new Bad(`${label} must be a list`);
  if (v.length > maxItems) throw new Bad(`${label}: at most ${maxItems} entries`);
  return v.map((x) => str(x, maxLen, label)).filter(Boolean);
};
const obj = (v: unknown): Json => (v && typeof v === "object" && !Array.isArray(v) ? (v as Json) : {});
const SLUG = /^[a-z0-9]+(?:-{1,2}[a-z0-9]+)*$/;
const slugOf = (v: unknown, label: string) => {
  const s = str(v, 120, label);
  if (!SLUG.test(s)) throw new Bad(`${label} may use lower-case letters, numbers and hyphens only`);
  return s;
};
const pathOf = (v: unknown, label: string) => {
  const s = str(v, 300, label);
  if (!/^\/[A-Za-z0-9\-._~/%]*$/.test(s) || s.includes("//")) throw new Bad(`${label} must be a site path such as /product/name`);
  return s.length > 1 ? s.replace(/\/+$/, "") : s;
};
const mediaOrPath = (v: unknown, label: string) => {
  const s = str(v, 400, label);
  if (s && !/^(\/|https:\/\/)/.test(s)) throw new Bad(`${label} must start with / or https://`);
  return s;
};
const drop = <T extends Json>(o: T): T => {
  for (const k of Object.keys(o)) {
    const v = o[k];
    if (v === "" || v === undefined || v === false || (Array.isArray(v) && !v.length)) delete o[k];
  }
  return o;
};

/** Documents a product can be marked as "available on request". Keep in step with the website's productFields.ts. */
const DOCUMENTS = ["COA", "TDS", "MSDS / SDS", "Specification sheet", "Halal certificate", "Kosher certificate", "Non-GMO declaration", "Allergen statement"];

/** Product fields as the website reads them (plus `detail`). Order follows the original data. */
function cleanProduct(raw: unknown): Json {
  const o = obj(raw);
  const uses = strList(o.uses, 10, 40, "Industries");
  for (const u of uses) if (!USES.includes(u)) throw new Bad(`Unknown industry "${u}"`);
  const images = (Array.isArray(o.images) ? o.images : []).slice(0, 12).map((m) => {
    const r = obj(m);
    const src = mediaOrPath(r.src, "Image");
    const alt = str(r.alt, 200, "Alt text");
    if (src && !alt) throw new Bad("Every product image needs alt text");
    return { src, alt };
  });
  const downloads = (Array.isArray(o.downloads) ? o.downloads : []).slice(0, 12).map((m) => {
    const r = obj(m);
    return { src: mediaOrPath(r.src, "File"), label: str(r.label, 120, "File label") || "Specification sheet" };
  });
  const name = str(o.name, 160, "Name");
  if (!name) throw new Bad("Name is required");
  const out: Json = drop({
    group: str(o.group, 120, "Subcategory"),
    name,
    purpose: str(o.purpose, 200, "Purpose"),
    origin: str(o.origin, 120, "Country of origin"),
    uses,
    isNew: o.isNew === true,
    pack: str(o.pack, 120, "Packaging"),
    grade: str(o.grade, 120, "Grade"),
    ins: str(o.ins, 40, "INS number"),
    purity: str(o.purity, 120, "Purity"),
    form: str(o.form, 120, "Physical form"),
    documents: strList(o.documents, 12, 60, "Documents").filter((d) => DOCUMENTS.includes(d)),
    image: mediaOrPath(o.image, "Main image"),
    images: images.filter((m) => m.src),
    downloads: downloads.filter((d) => d.src),
    also: strList(o.also, 12, 120, "Extra categories"),
  });
  // `uses` is always present on the website's items, even when empty.
  if (!out.uses) out.uses = [];
  const ordered: Json = {};
  for (const k of ["group", "name", "purpose", "origin", "uses", "isNew", "pack", "grade", "ins", "purity", "form", "documents", "image", "images", "downloads", "also"])
    if (k in out) ordered[k] = out[k];
  ordered.detail = cleanDetail(o.detail);
  return ordered;
}

function cleanDetail(raw: unknown): Json {
  const o = obj(raw);
  const specs = (Array.isArray(o.specs) ? o.specs : []).slice(0, 8).map((t) => {
    const r = obj(t);
    const rows = (Array.isArray(r.rows) ? r.rows : []).slice(0, 60).map((row) => {
      const [a, b] = Array.isArray(row) ? row : [];
      return [str(a, 160, "Specification"), str(b, 300, "Specification value")];
    });
    return drop({ title: str(r.title, 120, "Table title"), rows: rows.filter(([a, b]) => a || b) });
  });
  const d: Json = drop({
    overview: strList(o.overview, 10, 3000, "Description"),
    benefits: strList(o.benefits, 30, 400, "Benefits"),
    applications: strList(o.applications, 30, 300, "Applications"),
    industries: strList(o.industries, 30, 300, "Industries"),
    grades: strList(o.grades, 30, 300, "Available grades"),
    specs: specs.filter((s) => (s.rows as unknown[] | undefined)?.length),
  } as Json);
  if (!d.overview) d.overview = [];
  const ordered: Json = {};
  for (const k of ["overview", "benefits", "applications", "industries", "grades", "specs"]) if (k in d) ordered[k] = d[k];
  return ordered;
}

function cleanGuide(raw: unknown): Json | undefined {
  if (!raw) return undefined;
  const o = obj(raw);
  const pairs = (v: unknown, a: string, b: string, max: number) =>
    (Array.isArray(v) ? v : []).slice(0, max).map((x) => {
      const r = obj(x);
      return { [a]: str(r[a], 300, "Guide heading"), [b]: str(r[b], 3000, "Guide text") };
    });
  const g = {
    intro: str(o.intro, 4000, "Guide intro"),
    choose: pairs(o.choose, "title", "text", 20).filter((x) => x.title || x.text),
    applications: strList(o.applications, 40, 300, "Guide applications"),
    faqs: pairs(o.faqs, "q", "a", 30).filter((x) => x.q || x.a),
  };
  return g.intro || g.choose.length || g.applications.length || g.faqs.length ? g : undefined;
}

function cleanCategory(raw: unknown): Json {
  const o = obj(raw);
  const name = str(o.name, 120, "Name");
  if (!name) throw new Bad("Name is required");
  const powder = str(o.powder, 7, "Powder colour") || "#EDE7DA";
  if (!/^#[0-9A-Fa-f]{6}$/.test(powder)) throw new Bad("Powder colour must look like #F3EBD8");
  const out: Json = {
    name,
    image: mediaOrPath(o.image, "Image") || "/images/acid_casein.webp",
    powder,
    summary: str(o.summary, 600, "Summary"),
  };
  const guide = cleanGuide(o.guide);
  if (guide) out.guide = guide;
  return out;
}

function cleanSeo(raw: unknown): Json {
  const o = obj(raw);
  return drop({
    title: str(o.title, 120, "SEO title"),
    description: str(o.description, 320, "Meta description"),
    keywords: str(o.keywords, 600, "Keywords"),
    canonical: str(o.canonical, 300, "Canonical"),
    noindex: o.noindex === true,
    ogTitle: str(o.ogTitle, 120, "Social title"),
    ogDescription: str(o.ogDescription, 320, "Social description"),
    ogImage: mediaOrPath(o.ogImage, "Social image"),
  });
}

function cleanLanding(raw: unknown): Json {
  const o = obj(raw);
  return drop({
    eyebrow: str(o.eyebrow, 120, "Eyebrow"),
    h1: str(o.h1, 160, "Headline"),
    lead: str(o.lead, 600, "Lead"),
    intro: strList(o.intro, 10, 3000, "Intro"),
    faqs: (Array.isArray(o.faqs) ? o.faqs : [])
      .slice(0, 30)
      .map((x) => ({ q: str(obj(x).q, 300, "Question"), a: str(obj(x).a, 3000, "Answer") }))
      .filter((x) => x.q && x.a),
  });
}

function cleanSettings(raw: unknown): Json {
  const o = obj(raw);
  const ga4 = str(o.ga4, 20, "Measurement ID").toUpperCase();
  if (ga4 && !/^G-[A-Z0-9]{4,16}$/.test(ga4)) throw new Bad("The Measurement ID looks like G-XXXXXXXXXX");
  const gtm = str(o.gtm, 20, "Tag Manager ID").toUpperCase();
  if (gtm && !/^GTM-[A-Z0-9]{4,16}$/.test(gtm)) throw new Bad("The Tag Manager ID looks like GTM-XXXXXX");
  const clarity = str(o.clarity, 24, "Clarity ID").toLowerCase();
  if (clarity && !/^[a-z0-9]{6,24}$/.test(clarity)) throw new Bad("The Clarity ID is the short code shown by clarity.microsoft.com");
  const bing = str(o.bing, 120, "Bing verification code");
  if (bing && !/^[A-Za-z0-9+/=]+$/.test(bing)) throw new Bad("The Bing verification code is the content Bing Webmaster gives for the msvalidate.01 tag");
  const c = obj(o.contact);
  const email = str(c.email, 160, "Email");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Bad("Email address is not valid");
  const contact = drop({
    phone: str(c.phone, 40, "Phone"),
    email,
    addressLine1: str(c.addressLine1, 160, "Address line 1"),
    addressLine2: str(c.addressLine2, 160, "Address line 2"),
    reply: str(c.reply, 160, "Reply time"),
  });
  return drop({ ga4, gtm, clarity, bing, contact: Object.keys(contact).length ? contact : undefined });
}

export const ENQUIRY_TYPES = ["Quotation", "Quote list", "Document request", "Technical documents", "Regular supply", "WhatsApp"] as const;

const typeFromSubject = (subject: string) =>
  /^quote list/i.test(subject)
    ? "Quote list"
    : /^document request/i.test(subject)
      ? "Document request"
      : /whatsapp/i.test(subject)
    ? "WhatsApp"
    : /regular supply/i.test(subject)
      ? "Regular supply"
      : /technical/i.test(subject)
        ? "Technical documents"
        : "Quotation";

export interface EnquiryInput {
  fields: Record<string, string>;
  lines: { id: string; label: string; origin: string; qty: string }[];
  unit: string;
  files: { name: string; size: number; type: string }[];
}

// ---------- the Durable Object ----------

export class CmsDb extends DurableObject<Env> {
  private sql: SqlStorage;
  private snapshotCache: { version: string; body: string } | null = null;
  private alarmChecked = false;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    ctx.blockConcurrencyWhile(async () => this.migrate());
  }

  private migrate(): void {
    const sql = this.sql;
    sql.exec("CREATE TABLE IF NOT EXISTS _migrations (version INTEGER NOT NULL)");
    const done = sql.exec<{ version: number }>("SELECT version FROM _migrations").toArray()[0]?.version ?? 0;
    for (let v = done; v < MIGRATIONS.length; v++) {
      this.ctx.storage.transactionSync(() => {
        sql.exec(MIGRATIONS[v]!);
        sql.exec("DELETE FROM _migrations");
        sql.exec("INSERT INTO _migrations (version) VALUES (?)", v + 1);
      });
    }
    this.fillIndustries();
    this.fillIns();
  }

  /**
   * One-time content step: adds verified INS numbers to products that have none yet.
   * Only single-substance products whose INS is certain; never overwrites a value set in the admin.
   */
  private fillIns(): void {
    const STEP = "fill:ins-v1";
    if (this.meta(STEP) || !this.imported()) return;
    const INS: Record<string, string> = {
      "gums--acacia-locust-bean-gum-acacia-arabic-gum": "414",
      "gums--acacia-locust-bean-locust-bean-gum": "410",
      "gums--guar-agar-guar-gum": "412",
      "gums--guar-agar-agar-agar-powder": "406",
      "gums--cellulose-ethers-methylcellulose-mx-meat-binding": "461",
    };
    this.ctx.storage.transactionSync(() => {
      let n = 0;
      for (const r of this.all<{ key: string; data: string }>("SELECT key, data FROM products")) {
        const ins = INS[r.key];
        if (!ins) continue;
        const data = JSON.parse(r.data) as Json;
        if (typeof data.ins === "string" && data.ins.trim()) continue;
        data.ins = ins;
        this.sql.exec("UPDATE products SET data = ? WHERE key = ?", JSON.stringify(data), r.key);
        n++;
      }
      this.setMeta(STEP, String(Date.now()));
      if (n) {
        this.log("system", "products.ins", "", `Added verified INS numbers on ${n} products`);
        this.bump();
      }
    });
  }

  /**
   * One-time content step: adds the written "Industries" buyer lists to products that have none yet,
   * and upgrades lists still exactly equal to the first (v1) version to the longer v2 lists.
   * Never overwrites lists edited in the admin. Runs again only if the step name changes.
   */
  private fillIndustries(): void {
    const STEP = "fill:industries-v2";
    if (this.meta(STEP) || !this.imported()) return;
    this.ctx.storage.transactionSync(() => {
      let n = 0;
      for (const r of this.all<{ key: string; data: string }>("SELECT key, data FROM products")) {
        const list = INDUSTRY_LISTS[INDUSTRY_BY_KEY[r.key] ?? -1];
        const data = JSON.parse(r.data) as Json;
        const detail = (data.detail ?? { overview: [] }) as Json;
        if (!list) continue;
        const cur = detail.industries;
        const empty = !Array.isArray(cur) || cur.length === 0;
        const untouchedV1 = !empty && INDUSTRY_V1_HASH[r.key] === industriesHash(cur);
        if (!empty && !untouchedV1) continue;
        if (JSON.stringify(cur) === JSON.stringify(list)) continue;
        const next: Json = {};
        for (const [k, v] of Object.entries(detail)) {
          if (k === "industries") {
            next.industries = list;
            continue;
          }
          if (k === "grades" || k === "specs") if (!("industries" in next)) next.industries = list;
          next[k] = v;
        }
        if (!("industries" in next)) next.industries = list;
        data.detail = next;
        this.sql.exec("UPDATE products SET data = ? WHERE key = ?", JSON.stringify(data), r.key);
        n++;
      }
      this.setMeta(STEP, String(Date.now()));
      if (n) {
        this.log("system", "products.industries", "", `Added or expanded Industries lists on ${n} products`);
        this.bump();
      }
    });
  }

  // ----- helpers -----

  private all<T = Row>(q: string, ...args: unknown[]): T[] {
    return this.sql.exec(q, ...args).toArray() as T[];
  }
  private first<T = Row>(q: string, ...args: unknown[]): T | undefined {
    return this.all<T>(q, ...args)[0];
  }
  private meta(k: string): string | undefined {
    return this.first<{ v: string }>("SELECT v FROM meta WHERE k = ?", k)?.v;
  }
  private setMeta(k: string, v: string) {
    this.sql.exec("INSERT INTO meta (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v", k, v);
  }
  /** Marks public content as changed, so visitors' browsers fetch it again. */
  private bump() {
    this.setMeta("version", `v${Date.now().toString(36)}`);
    this.snapshotCache = null;
  }
  private log(by: string, action: string, target = "", detail = "") {
    this.sql.exec("INSERT INTO activity (at, email, action, target, detail) VALUES (?, ?, ?, ?, ?)", Date.now(), by, action, target, detail.slice(0, 500));
  }
  private saveVersion(kind: string, ref: string, data: unknown, by: string) {
    this.sql.exec("INSERT INTO versions (kind, ref, data, at, by) VALUES (?, ?, ?, ?, ?)", kind, ref, JSON.stringify(data), Date.now(), by);
    this.sql.exec(
      "DELETE FROM versions WHERE kind = ? AND ref = ? AND id NOT IN (SELECT id FROM versions WHERE kind = ? AND ref = ? ORDER BY id DESC LIMIT ?)",
      kind,
      ref,
      kind,
      ref,
      KEEP_VERSIONS,
    );
  }
  private imported() {
    return !!this.first("SELECT 1 AS x FROM products LIMIT 1");
  }

  /** Throws if public text contains a private supplier name. */
  private guardPublic(value: unknown) {
    const text = JSON.stringify(value);
    for (const { name } of this.all<{ name: string }>("SELECT name FROM suppliers")) {
      const esc = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`(?<![A-Za-z0-9])${esc}(?![A-Za-z0-9])`, name.length <= 4 ? "" : "i");
      if (re.test(text))
        throw new Bad(`This text contains the private supplier name "${name}". Supplier names must never appear on the website.`, 422);
    }
  }

  private async ensureBackupAlarm() {
    if (this.alarmChecked) return;
    this.alarmChecked = true;
    if ((await this.ctx.storage.getAlarm()) === null) await this.ctx.storage.setAlarm(Date.now() + 60 * 60 * 1000);
  }

  /** Daily backup into KV (last 30 kept). */
  override async alarm(): Promise<void> {
    if (this.imported() && this.env.CACHE) {
      const day = new Date().toISOString().slice(0, 10);
      await this.env.CACHE.put(`backup:${day}`, JSON.stringify(this.backup()));
      const { keys } = await this.env.CACHE.list({ prefix: "backup:" });
      const old = keys.map((k) => k.name).sort().slice(0, Math.max(0, keys.length - KEEP_BACKUPS));
      for (const k of old) await this.env.CACHE.delete(k);
    }
    await this.ctx.storage.setAlarm(Date.now() + 24 * 60 * 60 * 1000);
  }

  // ----- public -----

  version(): string {
    return this.meta("version") ?? "";
  }

  /** Everything the public website reads. No supplier data, no unpublished products. */
  publicSnapshot(): string | null {
    if (!this.imported()) return null;
    const version = this.version();
    if (this.snapshotCache?.version === version) return this.snapshotCache.body;
    const cats = this.all<{ slug: string; data: string }>("SELECT slug, data FROM categories ORDER BY position, slug");
    const categories: Json[] = [];
    const guides: Json = {};
    for (const c of cats) {
      const { guide, ...rest } = JSON.parse(c.data) as Json;
      categories.push({ slug: c.slug, ...rest });
      if (guide) guides[c.slug] = guide;
    }
    const catPos = new Map(cats.map((c, i) => [c.slug, i]));
    const rows = this.all<{ key: string; id: string; category: string; data: string; position: number }>(
      "SELECT key, id, category, data, position FROM products WHERE published = 1",
    ).sort((a, b) => (catPos.get(a.category) ?? 999) - (catPos.get(b.category) ?? 999) || a.position - b.position);
    const items: Json[] = [];
    const d: Json[] = [];
    const seen = new Map<string, number>();
    const k: Record<string, number> = {};
    for (const r of rows) {
      const { detail, ...rest } = JSON.parse(r.data) as Json;
      items.push({ key: r.key, id: r.id, category: r.category, ...rest });
      const s = JSON.stringify(detail ?? { overview: [] });
      let i = seen.get(s);
      if (i === undefined) {
        i = d.length;
        d.push(JSON.parse(s) as Json);
        seen.set(s, i);
      }
      k[r.key] = i;
    }
    const site = this.siteData(version);
    const body = JSON.stringify({ version, catalogue: { version, categories, items }, details: { products: { d, k }, guides }, site });
    this.snapshotCache = { version, body };
    return body;
  }

  private siteData(version: string) {
    const seo: Json = {};
    for (const r of this.all<{ path: string; data: string }>("SELECT path, data FROM seo ORDER BY path")) seo[r.path] = JSON.parse(r.data);
    const landings: Json = {};
    for (const r of this.all<{ path: string; data: string }>("SELECT path, data FROM landings ORDER BY path")) landings[r.path] = JSON.parse(r.data);
    const redirects = this.all<{ from_path: string; to_path: string }>("SELECT from_path, to_path FROM redirects ORDER BY created_at, from_path").map(
      (r) => [r.from_path, r.to_path],
    );
    const settings = JSON.parse(this.meta("settings") ?? "{}") as Json;
    return { version, seo, landings, redirects, settings };
  }

  /** Supplier names for the products in an enquiry, for the owner's email only. */
  suppliersFor(ids: string[]): Record<string, string> {
    const out: Record<string, string> = {};
    for (const id of ids) {
      const names = this.all<{ name: string }>(
        `SELECT s.name FROM products p JOIN product_suppliers ps ON ps.product_key = p.key JOIN suppliers s ON s.id = ps.supplier_id WHERE p.id = ? ORDER BY s.name`,
        id,
      ).map((r) => r.name);
      if (names.length) out[id] = names.join(" / ");
      else if (!this.imported() && SUPPLIERS[id] && !/source to confirm/i.test(SUPPLIERS[id])) out[id] = SUPPLIERS[id];
    }
    return out;
  }

  addEnquiry(e: EnquiryInput): number {
    const f = e.fields;
    const row = this.sql
      .exec<{ id: number }>(
        `INSERT INTO enquiries (created_at, type, name, company, email, phone, city, notes, subject, page, landing, referrer, utm, lines, unit, files, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id`,
        Date.now(),
        typeFromSubject(f.subject ?? ""),
        f.name ?? "",
        f.company ?? "",
        f.email ?? "",
        f.phone ?? "",
        f.city ?? "",
        f.notes ?? "",
        f.subject ?? "",
        f.page ?? "",
        f.landing ?? "",
        f.referrer ?? "",
        f.utm ?? "",
        JSON.stringify(e.lines),
        e.unit,
        JSON.stringify(e.files),
        Date.now(),
      )
      .one();
    this.sql.exec("INSERT INTO enquiry_events (enquiry_id, at, by, action) VALUES (?, ?, 'website', 'received')", row.id, Date.now());
    return row.id;
  }

  setEmailStatus(id: number, ok: boolean, error = "") {
    this.sql.exec("UPDATE enquiries SET email_status = ?, email_error = ? WHERE id = ?", ok ? "sent" : "failed", error.slice(0, 300), id);
    this.sql.exec(
      "INSERT INTO enquiry_events (enquiry_id, at, by, action, detail) VALUES (?, ?, 'system', ?, ?)",
      id,
      Date.now(),
      ok ? "emailed" : "email failed",
      ok ? "" : error.slice(0, 300),
    );
  }

  /** WhatsApp enquiries are not emailed: the customer's message arrives in WhatsApp. */
  markNotEmailed(id: number) {
    this.sql.exec("UPDATE enquiries SET email_status = 'whatsapp' WHERE id = ?", id);
  }

  /** Enquiry email health for Settings: last test, last real send/failure, failures in 30 days. */
  emailStatus() {
    const last = (status: string) =>
      this.first<{ id: number; created_at: number; email_error: string }>(
        "SELECT id, created_at, email_error FROM enquiries WHERE email_status = ? ORDER BY created_at DESC LIMIT 1",
        status,
      ) ?? null;
    const test = this.meta("email_test");
    return {
      lastTest: test ? (JSON.parse(test) as { at: number; ok: boolean; message: string; by: string }) : null,
      lastSent: last("sent"),
      lastFailed: last("failed"),
      failed30d: this.first<{ n: number }>("SELECT COUNT(*) AS n FROM enquiries WHERE email_status = 'failed' AND created_at > ?", Date.now() - 30 * 86_400_000)?.n ?? 0,
    };
  }

  recordEmailTest(by: string, ok: boolean, message: string) {
    this.setMeta("email_test", JSON.stringify({ at: Date.now(), ok, message: message.slice(0, 300), by }));
    this.log(by, ok ? "sent test email" : "test email not delivered", "", message);
  }

  // ----- admin -----

  /** The signed-in person's admin role, or null when they are not on the list. */
  roleOf(email: string): Role | null {
    const r = this.first<{ role: Role }>("SELECT role FROM admins WHERE email = ?", email.toLowerCase());
    return r?.role ?? null;
  }

  recordMedia(by: string, m: { id: string; name: string; type: string; size: number; alt: string; width: number; height: number }) {
    this.sql.exec(
      "INSERT INTO media (id, name, type, size, alt, width, height, created_at, created_by, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      m.id,
      m.name,
      m.type,
      m.size,
      m.alt,
      m.width,
      m.height,
      Date.now(),
      by,
      Date.now(),
    );
    this.log(by, "uploaded file", m.name);
  }

  replaceMedia(by: string, id: string, m: { type: string; size: number; width: number; height: number }) {
    this.sql.exec("UPDATE media SET type = ?, size = ?, width = ?, height = ?, updated_at = ? WHERE id = ?", m.type, m.size, m.width, m.height, Date.now(), id);
    this.bump();
    this.log(by, "replaced file", this.first<{ name: string }>("SELECT name FROM media WHERE id = ?", id)?.name ?? id);
  }

  mediaInfo(id: string) {
    return this.first<{ id: string; name: string; type: string; updated_at: number }>("SELECT id, name, type, updated_at FROM media WHERE id = ?", id) ?? null;
  }

  enquiryFiles(id: number) {
    const r = this.first<{ files: string }>("SELECT files FROM enquiries WHERE id = ?", id);
    return r ? (JSON.parse(r.files) as { name: string; size: number; type: string }[]) : null;
  }

  /** Where a media file is used (products, categories, SEO). */
  private mediaUses(id: string): string[] {
    const needle = `%/media/${id}/%`;
    const uses: string[] = [];
    for (const r of this.all<{ name: string }>("SELECT json_extract(data, '$.name') AS name FROM products WHERE data LIKE ?", needle)) uses.push(`Product: ${r.name}`);
    for (const r of this.all<{ name: string }>("SELECT json_extract(data, '$.name') AS name FROM categories WHERE data LIKE ?", needle)) uses.push(`Category: ${r.name}`);
    for (const r of this.all<{ path: string }>("SELECT path FROM seo WHERE data LIKE ?", needle)) uses.push(`SEO: ${r.path}`);
    return uses;
  }

  /** One admin request. The caller's identity was verified by the Worker; the role is checked here. */
  async admin(caller: Caller, method: string, path: string, query: Record<string, string>, body: unknown): Promise<AdminReply> {
    const email = caller.email.toLowerCase();
    const role = this.roleOf(email);
    const reply = (status: number, body: unknown): AdminReply => ({ status, json: JSON.stringify(body) });
    if (!role) return reply(403, { error: "not_authorised", email });
    await this.ensureBackupAlarm();
    this.sql.exec("UPDATE admins SET last_seen = ?, name = CASE WHEN ? != '' THEN ? ELSE name END WHERE email = ?", Date.now(), caller.name ?? "", caller.name ?? "", email);
    const write = method !== "GET";
    if (write && role === "viewer") return reply(403, { error: "Your role is view-only." });
    const ownerOnly = /^\/admin\/(admins|settings|backup|import)/.test(path) && (write || path.startsWith("/admin/backup"));
    if (ownerOnly && role !== "owner") return reply(403, { error: "Only the owner can do this." });
    try {
      return reply(200, this.route(email, role, method, path, query, obj(body)));
    } catch (e) {
      if (e instanceof Bad) return reply(e.status, { error: e.message });
      console.error("admin error", method, path, e instanceof Error ? e.stack : String(e));
      return reply(500, { error: "Something went wrong on the server. Nothing was changed." });
    }
  }

  private route(by: string, role: Role, method: string, path: string, q: Record<string, string>, b: Json): unknown {
    const seg = path.split("/").filter(Boolean).map(decodeURIComponent); // ["admin", ...]
    const [, area, id, sub] = seg;
    const M = method;

    if (area === "me" && M === "GET") return { email: by, role, imported: this.imported(), version: this.version() };
    if (area === "state" && M === "GET") return this.state(role);
    if (area === "import" && M === "POST") return this.importAll(by, b);
    if (area === "dashboard" && M === "GET") return this.dashboard();

    if (area === "products") {
      if (!id && M === "POST") return this.saveProduct(by, null, b);
      if (id === "bulk" && M === "POST") return this.bulkProducts(by, b);
      if (id && !sub && M === "PUT") return this.saveProduct(by, id, b);
      if (id && !sub && M === "DELETE") return this.deleteProduct(by, id);
      if (id && sub === "duplicate" && M === "POST") return this.duplicateProduct(by, id);
    }
    if (area === "categories") {
      if (!id && M === "POST") return this.saveCategory(by, null, b);
      if (id === "reorder" && M === "POST") return this.reorderCategories(by, b);
      if (id && M === "PUT") return this.saveCategory(by, id, b);
      if (id && M === "DELETE") return this.deleteCategory(by, id);
    }
    if (area === "suppliers") {
      if (!id && M === "POST") return this.saveSupplier(by, null, b);
      if (id && M === "PUT") return this.saveSupplier(by, Number(id), b);
      if (id && M === "DELETE") return this.deleteSupplier(by, Number(id));
    }
    if (area === "seo" && M === "PUT") return this.savePageOverride(by, "seo", b);
    if (area === "landings" && M === "PUT") return this.savePageOverride(by, "landings", b);
    if (area === "redirects") {
      if (M === "POST") return this.addRedirect(by, b);
      if (M === "DELETE") return this.deleteRedirect(by, q.from ?? "");
    }
    if (area === "versions") {
      if (!id && M === "GET") return this.versionList(q.kind ?? "", q.ref ?? "");
      if (id && sub === "restore" && M === "POST") return this.restoreVersion(by, Number(id));
    }
    if (area === "enquiries") {
      if (!id && M === "GET") return this.enquiryList(q);
      if (id && !sub && M === "GET") return this.enquiryDetail(Number(id));
      if (id && !sub && M === "PATCH") return this.updateEnquiry(by, Number(id), b);
    }
    if (area === "media") {
      if (!id && M === "GET") return this.all("SELECT * FROM media ORDER BY created_at DESC").map((m) => ({ ...m, uses: this.mediaUses(String(m.id)) }));
      if (id && M === "PATCH") return this.updateMedia(by, id, b);
      if (id && M === "DELETE") return this.deleteMedia(by, id, q.force === "1");
    }
    if (area === "settings" && M === "PUT") return this.saveSettings(by, b);
    if (area === "admins") {
      if (M === "GET") return this.all("SELECT email, role, name, added_at, added_by, last_seen FROM admins ORDER BY added_at");
      if (!id && M === "POST") return this.saveAdmin(by, null, b);
      if (id && M === "PUT") return this.saveAdmin(by, id, b);
      if (id && M === "DELETE") return this.deleteAdmin(by, id);
    }
    if (area === "activity" && M === "GET") {
      const before = Number(q.before) || Number.MAX_SAFE_INTEGER;
      return this.all("SELECT * FROM activity WHERE id < ? ORDER BY id DESC LIMIT 100", before);
    }
    if (area === "backup" && M === "GET") {
      this.log(by, "downloaded backup");
      return this.backup();
    }
    throw new Bad("Not found", 404);
  }

  // ----- state -----

  private state(role: Role) {
    const categories = this.all<{ slug: string; data: string; position: number; updated_at: number }>(
      "SELECT slug, data, position, updated_at FROM categories ORDER BY position, slug",
    ).map((c) => ({ slug: c.slug, position: c.position, updatedAt: c.updated_at, ...(JSON.parse(c.data) as Json) }));
    const links = new Map<string, number[]>();
    for (const l of this.all<{ product_key: string; supplier_id: number }>("SELECT product_key, supplier_id FROM product_suppliers"))
      links.set(l.product_key, [...(links.get(l.product_key) ?? []), l.supplier_id]);
    const products = this.all<{ key: string; id: string; category: string; data: string; published: number; position: number; updated_at: number; updated_by: string }>(
      "SELECT * FROM products ORDER BY category, position",
    ).map((p) => ({
      key: p.key,
      id: p.id,
      category: p.category,
      published: !!p.published,
      position: p.position,
      updatedAt: p.updated_at,
      updatedBy: p.updated_by,
      supplierIds: links.get(p.key) ?? [],
      data: JSON.parse(p.data) as Json,
    }));
    const suppliers = this.all("SELECT id, name, notes, created_at FROM suppliers ORDER BY name COLLATE NOCASE");
    const site = this.siteData(this.version());
    const newEnquiries = this.first<{ n: number }>("SELECT COUNT(*) AS n FROM enquiries WHERE status = 'new'")?.n ?? 0;
    return { role, imported: this.imported(), version: this.version(), categories, products, suppliers, site, newEnquiries };
  }

  private importAll(by: string, b: Json) {
    if (this.imported()) throw new Bad("The catalogue is already in the database.", 409);
    const cat = obj(b.catalogue);
    const det = obj(b.details);
    const site = obj(b.site);
    const items = Array.isArray(cat.items) ? (cat.items as Json[]) : [];
    const cats = Array.isArray(cat.categories) ? (cat.categories as Json[]) : [];
    const prod = obj(det.products);
    const d = Array.isArray(prod.d) ? (prod.d as Json[]) : [];
    const k = obj(prod.k) as Record<string, number>;
    const guides = obj(det.guides);
    if (!items.length || !cats.length) throw new Bad("Nothing to import");
    const version = str(cat.version, 60, "Version") || `v${Date.now().toString(36)}`;
    const now = Date.now();
    this.ctx.storage.transactionSync(() => {
      cats.forEach((c, i) => {
        const slug = slugOf(c.slug, "Category address");
        const data = cleanCategory({ ...c, guide: guides[slug] });
        this.sql.exec("INSERT INTO categories (slug, data, position, updated_at) VALUES (?, ?, ?, ?)", slug, JSON.stringify(data), i, now);
      });
      const pos = new Map<string, number>();
      for (const it of items) {
        const key = str(it.key, 160, "Key");
        const id = slugOf(it.id, "Address");
        const category = slugOf(it.category, "Category");
        const n = pos.get(category) ?? 0;
        pos.set(category, n + 1);
        const detail = d[k[key] ?? -1] ?? { overview: [] };
        const data = cleanProduct({ ...it, detail });
        this.sql.exec(
          "INSERT INTO products (key, id, category, data, published, position, updated_at, updated_by) VALUES (?, ?, ?, ?, 1, ?, ?, 'import')",
          key,
          id,
          category,
          JSON.stringify(data),
          n,
          now,
        );
      }
      for (const [path, data] of Object.entries(obj(site.seo))) this.sql.exec("INSERT INTO seo (path, data, updated_at) VALUES (?, ?, ?)", path, JSON.stringify(cleanSeo(data)), now);
      for (const [path, data] of Object.entries(obj(site.landings)))
        this.sql.exec("INSERT INTO landings (path, data, updated_at) VALUES (?, ?, ?)", path, JSON.stringify(cleanLanding(data)), now);
      for (const r of Array.isArray(site.redirects) ? site.redirects : [])
        if (Array.isArray(r)) this.sql.exec("INSERT OR IGNORE INTO redirects (from_path, to_path, created_at) VALUES (?, ?, ?)", pathOf(r[0], "From"), pathOf(r[1], "To"), now);
      this.setMeta("settings", JSON.stringify(cleanSettings(site.settings)));
      // Private suppliers from the server's seed list, linked to their products.
      for (const [productId, names] of Object.entries(SUPPLIERS)) {
        const product = this.first<{ key: string }>("SELECT key FROM products WHERE id = ?", productId);
        for (const name of names.split(" / ").map((s) => s.trim())) {
          if (!name || /^source to confirm$/i.test(name)) continue;
          this.sql.exec("INSERT OR IGNORE INTO suppliers (name, created_at) VALUES (?, ?)", name, now);
          const s = this.first<{ id: number }>("SELECT id FROM suppliers WHERE name = ?", name)!;
          if (product) this.sql.exec("INSERT OR IGNORE INTO product_suppliers (product_key, supplier_id) VALUES (?, ?)", product.key, s.id);
        }
      }
      this.setMeta("version", version);
      this.setMeta("imported_at", String(now));
      this.log(by, "imported catalogue", `${items.length} products`, `${cats.length} categories`);
    });
    this.snapshotCache = null;
    // First production backup a few seconds after the catalogue lands; alarm() then repeats daily.
    void this.ctx.storage.setAlarm(Date.now() + 5000);
    return { ok: true, products: items.length, categories: cats.length };
  }

  // ----- products -----

  private setSuppliers(key: string, ids: unknown) {
    this.sql.exec("DELETE FROM product_suppliers WHERE product_key = ?", key);
    for (const sid of Array.isArray(ids) ? ids.slice(0, 20) : []) {
      const n = Number(sid);
      if (this.first("SELECT 1 AS x FROM suppliers WHERE id = ?", n))
        this.sql.exec("INSERT OR IGNORE INTO product_suppliers (product_key, supplier_id) VALUES (?, ?)", key, n);
    }
  }

  private saveProduct(by: string, key: string | null, b: Json) {
    const id = slugOf(b.id, "Address");
    const category = slugOf(b.category, "Category");
    if (!this.first("SELECT 1 AS x FROM categories WHERE slug = ?", category)) throw new Bad("Choose an existing category");
    const data = cleanProduct(b.data);
    for (const a of (data.also as string[] | undefined) ?? [])
      if (a === category || !this.first("SELECT 1 AS x FROM categories WHERE slug = ?", a)) throw new Bad(`Extra category "${a}" is not valid`);
    this.guardPublic({ id, data });
    const published = b.published === false ? 0 : 1;
    const clash = this.first<{ key: string }>("SELECT key FROM products WHERE id = ?", id);
    const now = Date.now();
    if (key === null) {
      if (clash) throw new Bad("Another product already uses this address", 409);
      if (this.first("SELECT 1 AS x FROM redirects WHERE from_path = ?", `/product/${id}`))
        throw new Bad("This address used to belong to another product and now redirects. Choose a different address.", 409);
      const newKey = id;
      if (this.first("SELECT 1 AS x FROM products WHERE key = ?", newKey)) throw new Bad("This address was used before. Choose a different one.", 409);
      const position = (this.first<{ n: number }>("SELECT COALESCE(MAX(position), -1) + 1 AS n FROM products WHERE category = ?", category)?.n ?? 0) as number;
      this.ctx.storage.transactionSync(() => {
        this.sql.exec(
          "INSERT INTO products (key, id, category, data, published, position, updated_at, updated_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
          newKey,
          id,
          category,
          JSON.stringify(data),
          published,
          position,
          now,
          by,
        );
        this.setSuppliers(newKey, b.supplierIds);
        this.bump();
        this.log(by, "added product", String(data.name));
      });
      return { key: newKey };
    }
    const old = this.first<{ key: string; id: string; category: string; data: string; published: number }>("SELECT * FROM products WHERE key = ?", key);
    if (!old) throw new Bad("Product not found", 404);
    if (clash && clash.key !== key) throw new Bad("Another product already uses this address", 409);
    if (b.expectedUpdatedAt !== undefined && Number(b.expectedUpdatedAt) !== Number(this.first<{ u: number }>("SELECT updated_at AS u FROM products WHERE key = ?", key)?.u))
      throw new Bad("Someone else saved this product since you opened it. Reload to see their changes.", 409);
    this.ctx.storage.transactionSync(() => {
      this.saveVersion("product", key, { id: old.id, category: old.category, published: !!old.published, data: JSON.parse(old.data) }, by);
      this.sql.exec(
        "UPDATE products SET id = ?, category = ?, data = ?, published = ?, updated_at = ?, updated_by = ? WHERE key = ?",
        id,
        category,
        JSON.stringify(data),
        published,
        now,
        by,
        key,
      );
      if (b.supplierIds !== undefined) this.setSuppliers(key, b.supplierIds);
      if (old.id !== id) this.moveAddress(by, `/product/${old.id}`, `/product/${id}`);
      this.bump();
      this.log(by, "edited product", String(data.name), old.id !== id ? `address ${old.id} → ${id}` : "");
    });
    return { key };
  }

  /** An address changed: keep its SEO settings and send the old address to the new one (301). */
  private moveAddress(by: string, from: string, to: string) {
    const seo = this.first<{ data: string }>("SELECT data FROM seo WHERE path = ?", from);
    if (seo) {
      this.sql.exec("DELETE FROM seo WHERE path = ?", from);
      this.sql.exec("INSERT OR REPLACE INTO seo (path, data, updated_at) VALUES (?, ?, ?)", to, seo.data, Date.now());
    }
    this.sql.exec("DELETE FROM redirects WHERE from_path = ?", to);
    this.putRedirect(from, to);
    this.log(by, "added redirect", from, `→ ${to}`);
  }

  /** Adds from → to and repoints older redirects, so there are never chains or loops. */
  private putRedirect(from: string, to: string) {
    let target = to;
    for (let i = 0; i < 20; i++) {
      const next = this.first<{ to_path: string }>("SELECT to_path FROM redirects WHERE from_path = ?", target);
      if (!next) break;
      target = next.to_path;
    }
    if (target === from) throw new Bad("This redirect would create a loop");
    this.sql.exec("INSERT OR REPLACE INTO redirects (from_path, to_path, created_at) VALUES (?, ?, ?)", from, target, Date.now());
    this.sql.exec("UPDATE redirects SET to_path = ? WHERE to_path = ?", target, from);
  }

  private duplicateProduct(by: string, key: string) {
    const p = this.first<{ id: string; category: string; data: string }>("SELECT id, category, data FROM products WHERE key = ?", key);
    if (!p) throw new Bad("Product not found", 404);
    let id = `${p.id}-copy`;
    for (let n = 2; this.first("SELECT 1 AS x FROM products WHERE id = ? OR key = ?", id, id); n++) id = `${p.id}-copy-${n}`;
    const data = JSON.parse(p.data) as Json;
    data.name = `${data.name} (copy)`;
    const supplierIds = this.all<{ supplier_id: number }>("SELECT supplier_id FROM product_suppliers WHERE product_key = ?", key).map((r) => r.supplier_id);
    return this.saveProduct(by, null, { id, category: p.category, data, published: false, supplierIds });
  }

  private deleteProduct(by: string, key: string) {
    const p = this.first<{ id: string; category: string; data: string; published: number }>("SELECT * FROM products WHERE key = ?", key);
    if (!p) throw new Bad("Product not found", 404);
    this.ctx.storage.transactionSync(() => {
      this.saveVersion("product", key, { id: p.id, category: p.category, published: !!p.published, data: JSON.parse(p.data), deleted: true }, by);
      this.sql.exec("DELETE FROM products WHERE key = ?", key);
      this.sql.exec("DELETE FROM product_suppliers WHERE product_key = ?", key);
      this.bump();
      this.log(by, "deleted product", String((JSON.parse(p.data) as Json).name), p.id);
    });
    return { ok: true };
  }

  private bulkProducts(by: string, b: Json) {
    const keys = strList(b.keys, 500, 160, "Products");
    const action = str(b.action, 20, "Action");
    if (!["publish", "unpublish", "delete"].includes(action)) throw new Bad("Unknown action");
    if (action === "delete") {
      for (const k of keys) this.deleteProduct(by, k);
      return { ok: true, count: keys.length };
    }
    this.ctx.storage.transactionSync(() => {
      for (const k of keys) this.sql.exec("UPDATE products SET published = ?, updated_at = ?, updated_by = ? WHERE key = ?", action === "publish" ? 1 : 0, Date.now(), by, k);
      this.bump();
      this.log(by, action === "publish" ? "published products" : "hid products", `${keys.length} products`);
    });
    return { ok: true, count: keys.length };
  }

  // ----- categories -----

  private saveCategory(by: string, slug: string | null, b: Json) {
    const newSlug = slugOf(b.slug, "Address");
    const data = cleanCategory(b);
    this.guardPublic({ newSlug, data });
    const now = Date.now();
    if (slug === null) {
      if (this.first("SELECT 1 AS x FROM categories WHERE slug = ?", newSlug)) throw new Bad("A category already uses this address", 409);
      const position = this.first<{ n: number }>("SELECT COALESCE(MAX(position), -1) + 1 AS n FROM categories")?.n ?? 0;
      this.ctx.storage.transactionSync(() => {
        this.sql.exec("INSERT INTO categories (slug, data, position, updated_at) VALUES (?, ?, ?, ?)", newSlug, JSON.stringify(data), position, now);
        this.bump();
        this.log(by, "added category", String(data.name));
      });
      return { slug: newSlug };
    }
    const old = this.first<{ data: string }>("SELECT data FROM categories WHERE slug = ?", slug);
    if (!old) throw new Bad("Category not found", 404);
    if (newSlug !== slug && this.first("SELECT 1 AS x FROM categories WHERE slug = ?", newSlug)) throw new Bad("A category already uses this address", 409);
    this.ctx.storage.transactionSync(() => {
      this.saveVersion("category", slug, { slug, ...(JSON.parse(old.data) as Json) }, by);
      this.sql.exec("UPDATE categories SET slug = ?, data = ?, updated_at = ? WHERE slug = ?", newSlug, JSON.stringify(data), now, slug);
      if (newSlug !== slug) {
        this.sql.exec("UPDATE products SET category = ? WHERE category = ?", newSlug, slug);
        for (const p of this.all<{ key: string; data: string }>("SELECT key, data FROM products WHERE data LIKE ?", `%"${slug}"%`)) {
          const d = JSON.parse(p.data) as Json;
          if (Array.isArray(d.also) && d.also.includes(slug)) {
            d.also = (d.also as string[]).map((a) => (a === slug ? newSlug : a));
            this.sql.exec("UPDATE products SET data = ? WHERE key = ?", JSON.stringify(d), p.key);
          }
        }
        this.moveAddress(by, `/products/${slug}`, `/products/${newSlug}`);
      }
      this.bump();
      this.log(by, "edited category", String(data.name));
    });
    return { slug: newSlug };
  }

  private reorderCategories(by: string, b: Json) {
    const slugs = strList(b.slugs, 200, 120, "Categories");
    this.ctx.storage.transactionSync(() => {
      slugs.forEach((s, i) => this.sql.exec("UPDATE categories SET position = ? WHERE slug = ?", i, s));
      this.bump();
      this.log(by, "reordered categories");
    });
    return { ok: true };
  }

  private deleteCategory(by: string, slug: string) {
    const n = this.first<{ n: number }>("SELECT COUNT(*) AS n FROM products WHERE category = ?", slug)?.n ?? 0;
    if (n > 0) throw new Bad(`This category still has ${n} products. Move or delete them first.`, 409);
    const old = this.first<{ data: string }>("SELECT data FROM categories WHERE slug = ?", slug);
    if (!old) throw new Bad("Category not found", 404);
    this.ctx.storage.transactionSync(() => {
      this.saveVersion("category", slug, { slug, ...(JSON.parse(old.data) as Json), deleted: true }, by);
      this.sql.exec("DELETE FROM categories WHERE slug = ?", slug);
      this.bump();
      this.log(by, "deleted category", String((JSON.parse(old.data) as Json).name));
    });
    return { ok: true };
  }

  // ----- suppliers (private) -----

  private saveSupplier(by: string, id: number | null, b: Json) {
    const name = str(b.name, 120, "Supplier name");
    if (name.length < 2) throw new Bad("Supplier name is required");
    const notes = str(b.notes, 2000, "Notes");
    const dupe = this.first<{ id: number }>("SELECT id FROM suppliers WHERE name = ?", name);
    if (dupe && dupe.id !== id) throw new Bad("This supplier already exists", 409);
    if (id === null) {
      const row = this.sql.exec<{ id: number }>("INSERT INTO suppliers (name, notes, created_at) VALUES (?, ?, ?) RETURNING id", name, notes, Date.now()).one();
      this.log(by, "added supplier", `#${row.id}`);
      return { id: row.id, warning: this.publicMentions(name) };
    }
    if (!this.first("SELECT 1 AS x FROM suppliers WHERE id = ?", id)) throw new Bad("Supplier not found", 404);
    this.sql.exec("UPDATE suppliers SET name = ?, notes = ? WHERE id = ?", name, notes, id);
    this.log(by, "edited supplier", `#${id}`);
    return { id, warning: this.publicMentions(name) };
  }

  /** Warns when a supplier's name already appears in public content (it must be removed there). */
  private publicMentions(name: string): string {
    try {
      const snap = this.publicSnapshot() ?? "";
      const esc = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return new RegExp(`(?<![A-Za-z0-9])${esc}(?![A-Za-z0-9])`, name.length <= 4 ? "" : "i").test(snap)
        ? `"${name}" already appears in public website text. Edit that text so the name is removed before the next publish.`
        : "";
    } catch {
      return "";
    }
  }

  private deleteSupplier(by: string, id: number) {
    this.ctx.storage.transactionSync(() => {
      this.sql.exec("DELETE FROM product_suppliers WHERE supplier_id = ?", id);
      this.sql.exec("DELETE FROM suppliers WHERE id = ?", id);
      this.log(by, "deleted supplier", `#${id}`);
    });
    return { ok: true };
  }

  // ----- SEO, landings, redirects -----

  private savePageOverride(by: string, table: "seo" | "landings", b: Json) {
    const path = pathOf(b.path, "Page");
    const data = table === "seo" ? cleanSeo(b.data) : cleanLanding(b.data);
    this.guardPublic(data);
    const old = this.first<{ data: string }>(`SELECT data FROM ${table} WHERE path = ?`, path);
    this.ctx.storage.transactionSync(() => {
      if (old) this.saveVersion(table, path, JSON.parse(old.data), by);
      if (Object.keys(data).length) this.sql.exec(`INSERT OR REPLACE INTO ${table} (path, data, updated_at) VALUES (?, ?, ?)`, path, JSON.stringify(data), Date.now());
      else this.sql.exec(`DELETE FROM ${table} WHERE path = ?`, path);
      this.bump();
      this.log(by, table === "seo" ? "edited SEO" : "edited landing page", path);
    });
    return { ok: true };
  }

  private addRedirect(by: string, b: Json) {
    const from = pathOf(b.from, "Old address");
    const to = pathOf(b.to, "New address");
    if (from === "/" || from === to) throw new Bad("Choose two different addresses");
    if (/^\/product\//.test(from) && this.first("SELECT 1 AS x FROM products WHERE id = ? AND published = 1", from.slice(9)))
      throw new Bad("A live product uses the old address. Change or hide that product first.");
    this.ctx.storage.transactionSync(() => {
      this.putRedirect(from, to);
      this.bump();
      this.log(by, "added redirect", from, `→ ${to}`);
    });
    return { ok: true };
  }

  private deleteRedirect(by: string, from: string) {
    this.ctx.storage.transactionSync(() => {
      this.sql.exec("DELETE FROM redirects WHERE from_path = ?", from);
      this.bump();
      this.log(by, "removed redirect", from);
    });
    return { ok: true };
  }

  // ----- versions -----

  private versionList(kind: string, ref: string) {
    return this.all("SELECT id, kind, ref, data, at, by FROM versions WHERE kind = ? AND ref = ? ORDER BY id DESC", kind, ref).map((v) => ({
      ...v,
      data: JSON.parse(String(v.data)),
    }));
  }

  private restoreVersion(by: string, vid: number) {
    const v = this.first<{ kind: string; ref: string; data: string }>("SELECT kind, ref, data FROM versions WHERE id = ?", vid);
    if (!v) throw new Bad("Version not found", 404);
    const data = JSON.parse(v.data) as Json;
    if (v.kind === "product") {
      const exists = this.first("SELECT 1 AS x FROM products WHERE key = ?", v.ref);
      if (exists) return this.saveProduct(by, v.ref, { id: data.id, category: data.category, published: data.published, data: data.data });
      // Restoring a deleted product: same key, so its private supplier link can be set again.
      const r = this.saveProduct(by, null, { id: data.id, category: data.category, published: false, data: data.data });
      if (r.key !== v.ref) {
        this.sql.exec("UPDATE products SET key = ? WHERE key = ?", v.ref, r.key);
      }
      return { key: v.ref };
    }
    if (v.kind === "category") {
      const exists = this.first("SELECT 1 AS x FROM categories WHERE slug = ?", v.ref);
      return this.saveCategory(by, exists ? v.ref : null, data);
    }
    if (v.kind === "seo" || v.kind === "landings") return this.savePageOverride(by, v.kind, { path: v.ref, data });
    throw new Bad("Cannot restore this version");
  }

  // ----- enquiries -----

  private enquiryWhere(q: Record<string, string>): [string, unknown[]] {
    const where: string[] = [];
    const args: unknown[] = [];
    if (q.status && (STATUSES as readonly string[]).includes(q.status)) {
      where.push("status = ?");
      args.push(q.status);
    }
    if (q.type && (ENQUIRY_TYPES as readonly string[]).includes(q.type)) {
      where.push("type = ?");
      args.push(q.type);
    }
    if (q.from) {
      where.push("created_at >= ?");
      args.push(Date.parse(q.from) || 0);
    }
    if (q.to) {
      where.push("created_at < ?");
      args.push((Date.parse(q.to) || 0) + 86_400_000);
    }
    if (q.product) {
      where.push("lines LIKE ?");
      args.push(`%"id":"${q.product.replace(/[%_"]/g, "")}"%`);
    }
    if (q.q) {
      const like = `%${q.q.slice(0, 80).replace(/[%_]/g, "")}%`;
      where.push("(name LIKE ? OR company LIKE ? OR email LIKE ? OR phone LIKE ? OR notes LIKE ? OR lines LIKE ? OR city LIKE ?)");
      args.push(like, like, like, like, like, like, like);
    }
    return [where.length ? `WHERE ${where.join(" AND ")}` : "", args];
  }

  private enquiryList(q: Record<string, string>) {
    const [where, args] = this.enquiryWhere(q);
    const limit = q.all === "1" ? 100000 : 50;
    const offset = Math.max(0, Number(q.offset) || 0);
    const rows = this.all(`SELECT * FROM enquiries ${where} ORDER BY id DESC LIMIT ? OFFSET ?`, ...args, limit, offset).map(parseEnquiry);
    const total = this.first<{ n: number }>(`SELECT COUNT(*) AS n FROM enquiries ${where}`, ...args)?.n ?? 0;
    return { rows, total };
  }

  private enquiryDetail(id: number) {
    const e = this.first("SELECT * FROM enquiries WHERE id = ?", id);
    if (!e) throw new Bad("Enquiry not found", 404);
    const events = this.all("SELECT * FROM enquiry_events WHERE enquiry_id = ? ORDER BY id", id);
    const enquiry = parseEnquiry(e);
    // Private: which supplier each requested product comes from (admin only).
    const suppliers = this.suppliersFor((enquiry.lines as { id: string }[]).map((l) => l.id).filter(Boolean));
    return { enquiry, events, suppliers };
  }

  private updateEnquiry(by: string, id: number, b: Json) {
    const e = this.first<{ status: string }>("SELECT status FROM enquiries WHERE id = ?", id);
    if (!e) throw new Bad("Enquiry not found", 404);
    const status = b.status === undefined ? e.status : str(b.status, 20, "Status");
    if (!(STATUSES as readonly string[]).includes(status)) throw new Bad("Unknown status");
    const note = str(b.note, 4000, "Note");
    this.ctx.storage.transactionSync(() => {
      if (status !== e.status) {
        this.sql.exec("UPDATE enquiries SET status = ?, updated_at = ? WHERE id = ?", status, Date.now(), id);
        this.sql.exec("INSERT INTO enquiry_events (enquiry_id, at, by, action, detail) VALUES (?, ?, ?, 'status', ?)", id, Date.now(), by, `${e.status} → ${status}`);
      }
      if (note) this.sql.exec("INSERT INTO enquiry_events (enquiry_id, at, by, action, detail) VALUES (?, ?, ?, 'note', ?)", id, Date.now(), by, note);
      this.log(by, "updated enquiry", `#${id}`, status !== e.status ? status : "note");
    });
    return this.enquiryDetail(id);
  }

  enquiryExport(q: Record<string, string>) {
    return this.enquiryList({ ...q, all: "1" }).rows;
  }

  /** Enquiries per India-time calendar day since `since` (ms), for the monitoring panel. */
  enquiryDays(since: number): Record<string, number> {
    const out: Record<string, number> = {};
    for (const r of this.all<{ created_at: number }>("SELECT created_at FROM enquiries WHERE created_at >= ?", since)) {
      const d = new Date(r.created_at + 5.5 * 3600_000).toISOString().slice(0, 10);
      out[d] = (out[d] ?? 0) + 1;
    }
    return out;
  }

  private dashboard() {
    const now = Date.now();
    const count = (q: string, ...a: unknown[]) => this.first<{ n: number }>(q, ...a)?.n ?? 0;
    const startOfDay = new Date(new Date().toISOString().slice(0, 10)).getTime();
    const day = new Date().getUTCDay() || 7;
    const week = startOfDay - (day - 1) * 86_400_000;
    const month = Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), 1);
    const byStatus: Record<string, number> = {};
    for (const r of this.all<{ status: string; n: number }>("SELECT status, COUNT(*) AS n FROM enquiries GROUP BY status")) byStatus[r.status] = r.n;
    const byType: Record<string, number> = {};
    for (const r of this.all<{ type: string; n: number }>("SELECT type, COUNT(*) AS n FROM enquiries WHERE created_at > ? GROUP BY type", now - 90 * 86_400_000)) byType[r.type] = r.n;
    const pages = new Map<string, number>();
    const products = new Map<string, { label: string; n: number }>();
    for (const r of this.all<{ page: string; landing: string; lines: string }>("SELECT page, landing, lines FROM enquiries WHERE created_at > ?", now - 90 * 86_400_000)) {
      let p = r.page;
      try {
        p = new URL(r.page).pathname;
      } catch {
        /* keep as is */
      }
      pages.set(p || "(unknown)", (pages.get(p || "(unknown)") ?? 0) + 1);
      for (const l of JSON.parse(r.lines) as { id: string; label: string }[]) {
        const cur = products.get(l.id) ?? { label: l.label || l.id, n: 0 };
        cur.n++;
        products.set(l.id, cur);
      }
    }
    const top = <T>(m: Map<string, T>, n: (v: T) => number) =>
      [...m.entries()].sort((a, b) => n(b[1]) - n(a[1])).slice(0, 8);
    return {
      products: count("SELECT COUNT(*) AS n FROM products"),
      published: count("SELECT COUNT(*) AS n FROM products WHERE published = 1"),
      categories: count("SELECT COUNT(*) AS n FROM categories"),
      enquiries: count("SELECT COUNT(*) AS n FROM enquiries"),
      week: count("SELECT COUNT(*) AS n FROM enquiries WHERE created_at >= ?", week),
      month: count("SELECT COUNT(*) AS n FROM enquiries WHERE created_at >= ?", month),
      byStatus,
      byType,
      latest: this.all("SELECT * FROM enquiries ORDER BY id DESC LIMIT 10").map(parseEnquiry),
      byPage: top(pages, (v) => v).map(([page, n]) => ({ page, n })),
      byProduct: top(products, (v) => v.n).map(([id, v]) => ({ id, label: v.label, n: v.n })),
      emailFailed: count("SELECT COUNT(*) AS n FROM enquiries WHERE email_status = 'failed' AND created_at > ?", now - 30 * 86_400_000),
    };
  }

  // ----- media -----

  private updateMedia(by: string, id: string, b: Json) {
    const alt = str(b.alt, 200, "Alt text");
    if (!this.first("SELECT 1 AS x FROM media WHERE id = ?", id)) throw new Bad("File not found", 404);
    this.guardPublic(alt);
    this.sql.exec("UPDATE media SET alt = ?, updated_at = ? WHERE id = ?", alt, Date.now(), id);
    this.log(by, "edited alt text", id);
    return { ok: true };
  }

  private deleteMedia(by: string, id: string, force: boolean) {
    const m = this.first<{ name: string }>("SELECT name FROM media WHERE id = ?", id);
    if (!m) throw new Bad("File not found", 404);
    const uses = this.mediaUses(id);
    if (uses.length && !force) return { ok: false, uses };
    this.sql.exec("DELETE FROM media WHERE id = ?", id);
    this.log(by, "deleted file", m.name, uses.length ? `was used by ${uses.length}` : "");
    return { ok: true, deleted: id };
  }

  // ----- settings and admins -----

  private saveSettings(by: string, b: Json) {
    const s = cleanSettings(b);
    this.guardPublic(s);
    this.ctx.storage.transactionSync(() => {
      this.saveVersion("settings", "site", JSON.parse(this.meta("settings") ?? "{}"), by);
      this.setMeta("settings", JSON.stringify(s));
      this.bump();
      this.log(by, "edited settings");
    });
    return { ok: true };
  }

  private saveAdmin(by: string, target: string | null, b: Json) {
    const email = (target ?? str(b.email, 160, "Email")).toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Bad("Enter a valid Google account email");
    const role = str(b.role, 10, "Role") as Role;
    if (!["owner", "editor", "viewer"].includes(role)) throw new Bad("Choose a role");
    const existing = this.first<{ role: Role }>("SELECT role FROM admins WHERE email = ?", email);
    if (target === null && existing) throw new Bad("This person is already an admin", 409);
    if (target !== null && !existing) throw new Bad("Admin not found", 404);
    if (existing?.role === "owner" && role !== "owner" && this.ownerCount() <= 1) throw new Bad("There must always be at least one owner");
    if (target === null) this.sql.exec("INSERT INTO admins (email, role, added_at, added_by) VALUES (?, ?, ?, ?)", email, role, Date.now(), by);
    else this.sql.exec("UPDATE admins SET role = ? WHERE email = ?", role, email);
    this.log(by, target === null ? "added admin" : "changed admin role", email, role);
    return { ok: true };
  }

  private ownerCount() {
    return this.first<{ n: number }>("SELECT COUNT(*) AS n FROM admins WHERE role = 'owner'")?.n ?? 0;
  }

  private deleteAdmin(by: string, email: string) {
    const e = email.toLowerCase();
    if (e === by) throw new Bad("You cannot remove yourself");
    const existing = this.first<{ role: Role }>("SELECT role FROM admins WHERE email = ?", e);
    if (!existing) throw new Bad("Admin not found", 404);
    if (existing.role === "owner" && this.ownerCount() <= 1) throw new Bad("There must always be at least one owner");
    this.sql.exec("DELETE FROM admins WHERE email = ?", e);
    this.log(by, "removed admin", e);
    return { ok: true };
  }

  /** Every table except binary files (images, PDFs and attachments stay in file storage). */
  private backup() {
    const tables = ["meta", "categories", "products", "suppliers", "product_suppliers", "seo", "landings", "redirects", "enquiries", "enquiry_events", "media", "admins", "versions", "activity"];
    const out: Json = { format: "manvanta-cms-backup-1", createdAt: new Date().toISOString() };
    for (const t of tables) out[t] = this.all(`SELECT * FROM ${t}`);
    return out;
  }
}

function parseEnquiry(e: Row): Json {
  const out: Json = { ...e };
  for (const k of ["lines", "files"]) {
    try {
      out[k] = JSON.parse(String(e[k] ?? "[]"));
    } catch {
      out[k] = [];
    }
  }
  try {
    out.utm = e.utm ? JSON.parse(String(e.utm)) : {};
  } catch {
    out.utm = {};
  }
  return out;
}
