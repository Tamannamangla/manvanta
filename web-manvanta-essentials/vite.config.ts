import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";

import react from "@vitejs/plugin-react";
import { build, defineConfig, type Plugin } from "vite";

interface PageMetaLite {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  noindex?: boolean;
}
interface PrerenderPage {
  meta: PageMetaLite;
}
/** What src/entry-server.tsx exports for the build. */
interface SsrModule {
  render(url: string): Promise<string>;
  prerenderPages(): PrerenderPage[];
  renderHtml(template: string, page: PrerenderPage, appHtml?: string): string;
  llmsTxt(): string;
  llmsFullTxt(): string;
  redirectRules(): [string, string][];
  withSeo(meta: PageMetaLite): PageMetaLite;
  SITE_URL: string;
}

const SECTORS = ["/food-ingredients", "/industrial-chemicals", "/specialty-materials"];
const priority = (p: string) =>
  p === "/" ? "1.0" : p === "/products" || SECTORS.includes(p) ? "0.9" : p.startsWith("/products/") ? "0.8" : p.startsWith("/product/") ? "0.6" : "0.7";

/**
 * After the build, writes a ready-made HTML file for every public URL (own title,
 * description, canonical and readable text) plus sitemap.xml, so Google can index
 * each page without running JavaScript. The host serves `a/b.html` at `/a/b`.
 * Also writes llms.txt and llms-full.txt, plain-text summaries for AI assistants.
 */
function seo(): Plugin {
  let outDir = "dist";
  let root = process.cwd();
  return {
    name: "manvanta-seo",
    apply: "build",
    configResolved(c) {
      outDir = path.resolve(c.root, c.build.outDir);
      root = c.root;
    },
    async buildStart() {
      await syncCmsSnapshot(root);
    },
    async closeBundle() {
      const template = loadAfterPaint(fs.readFileSync(path.join(outDir, "index.html"), "utf8"));
      const ssr = await loadRenderer(root);
      const { SITE_URL, llmsFullTxt, llmsTxt, prerenderPages, renderHtml, withSeo } = ssr;
      const pages = prerenderPages();
      let failed = 0;
      for (const page of pages) {
        const file = page.meta.path === "/" ? "index.html" : `${page.meta.path.slice(1)}.html`;
        const target = path.join(outDir, file);
        let appHtml: string | undefined;
        try {
          appHtml = await ssr.render(page.meta.path);
        } catch (e) {
          failed++;
          console.warn(`[seo] could not render ${page.meta.path}, using the plain copy:`, (e as Error).message);
        }
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(target, renderHtml(template, page, appHtml));
      }
      console.log(`[seo] ${pages.length - failed}/${pages.length} pages rendered with real markup`);
      writeAdminPage(outDir, template);
      const today = new Date().toISOString().slice(0, 10);
      // Pages set to noindex in the admin stay out of the sitemap.
      const listed = pages.filter((p) => !withSeo(p.meta).noindex);
      const urls = listed
        .map(
          ({ meta: { path: p } }) =>
            `  <url><loc>${SITE_URL}${p}</loc><lastmod>${today}</lastmod><priority>${priority(p)}</priority></url>`,
        )
        .join("\n");
      fs.writeFileSync(
        path.join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      );
      fs.writeFileSync(path.join(outDir, "llms.txt"), llmsTxt());
      fs.writeFileSync(path.join(outDir, "llms-full.txt"), llmsFullTxt());
      writeRedirects(outDir, new Set(pages.map((p) => p.meta.path)), ssr.redirectRules());
      scanForSupplierNames(root, outDir);
    },
  };
}

/**
 * Refreshes src/data/cms-*.json from the admin database before bundling, so each publish carries the
 * admin's latest content. If the admin server is unreachable or still empty, the committed snapshot
 * is used unchanged. Set CMS_SNAPSHOT=off to skip.
 */
async function syncCmsSnapshot(root: string) {
  if (process.env.CMS_SNAPSHOT === "off") return console.log("[cms] snapshot refresh skipped");
  const sources = ["https://manvanta-enquiry-api.rork.app", "https://i9a5mvzrdkc2tsqpoq1m2-web-manvanta-enquiry-api.rork.live"];
  for (const base of sources) {
    try {
      const res = await fetch(`${base}/cms/public`, { signal: AbortSignal.timeout(10_000) });
      if (!res.ok) continue;
      const live = (await res.json()) as {
        version?: string;
        catalogue?: { items?: unknown[] };
        details?: { products?: unknown };
        site?: { version?: string };
      };
      if (!live.version || !live.catalogue?.items?.length || !live.details?.products || !live.site?.version) continue;
      const dir = path.join(root, "src/data");
      const write = (f: string, data: unknown, pretty = false) => {
        const next = JSON.stringify(data, null, pretty ? 1 : undefined);
        const file = path.join(dir, f);
        if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== next) fs.writeFileSync(file, next);
      };
      write("cms-catalogue.json", live.catalogue);
      write("cms-details.json", live.details);
      write("cms-site.json", live.site, true);
      console.log(`[cms] snapshot ${live.version} from ${base}: ${live.catalogue.items.length} products`);
      return;
    } catch {
      // try the next address
    }
  }
  console.log("[cms] admin server not reachable or not set up yet; using the committed snapshot");
}

/** The admin panel's page: never indexed, no analytics, no page content. */
function writeAdminPage(outDir: string, template: string) {
  const html = template
    .replace("<!--seo-head-->", '<title>Admin · Manvanta Essentials</title>\n    <meta name="prerender-path" content="/admin" />')
    .replace(/<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex, nofollow" />')
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "");
  fs.writeFileSync(path.join(outDir, "admin.html"), html);
}

/**
 * Supplier names are confidential: fail the build if any appears anywhere in the public site.
 * The names come from the private server's seed list (web-manvanta-enquiry-api/suppliers.ts); names
 * added later in the admin are checked by the server whenever public content is saved.
 */
function scanForSupplierNames(root: string, outDir: string) {
  const file = path.resolve(root, "../web-manvanta-enquiry-api/suppliers.ts");
  if (!fs.existsSync(file)) return console.log("[suppliers] private list not available here; scan skipped");
  const names = new Set<string>();
  for (const m of fs.readFileSync(file, "utf8").matchAll(/":\s*"([^"]+)"/g))
    for (const n of m[1].split(" / ")) if (n.trim() && !/^source to confirm$/i.test(n.trim())) names.add(n.trim());
  const esc = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const patterns = [...names].map((n) => ({ n, re: new RegExp(`(?<![A-Za-z0-9])${esc(n)}(?![A-Za-z0-9])`, n.length <= 4 ? "" : "i") }));
  const walk = (d: string): string[] =>
    fs.readdirSync(d).flatMap((f) => {
      const p = path.join(d, f);
      return fs.statSync(p).isDirectory() ? walk(p) : [p];
    });
  const hits: string[] = [];
  for (const f of walk(outDir).filter((f) => /\.(html|txt|xml|json|js|webmanifest)$/.test(f) || f.endsWith("_redirects"))) {
    const text = fs.readFileSync(f, "utf8");
    for (const { n, re } of patterns) if (re.test(text)) hits.push(`${path.relative(outDir, f)} contains a supplier name (${n.length} letters)`);
  }
  if (hits.length) throw new Error(`[suppliers] confidential names found in the public site:\n${hits.slice(0, 20).join("\n")}`);
  console.log(`[suppliers] ${names.size} confidential names checked: none in the public site`);
}

/**
 * Writes `_redirects`: a permanent 301 from every old product / family URL to its current page,
 * served by the host before any page loads (so Google transfers indexing to the new URL).
 * Fails the build if a redirect would point to a missing page or hide a live one.
 */
function writeRedirects(outDir: string, live: Set<string>, rules: [string, string][]) {
  const errors: string[] = [];
  const seen = new Set<string>();
  for (const [from, to] of rules) {
    if (seen.has(from)) errors.push(`duplicate redirect for ${from}`);
    seen.add(from);
    if (!live.has(to)) errors.push(`${from} -> ${to}: target is not a page`);
    if (live.has(from)) errors.push(`${from} is still a live page; it can't also redirect`);
    if (from.endsWith("*") && [...live].some((p) => p.startsWith(from.slice(0, -1)))) errors.push(`${from} would hide live pages`);
  }
  if (errors.length) throw new Error(`[redirects] ${errors.join("; ")}`);
  // Exact rules first, wildcard rules last.
  const ordered = [...rules].sort((a, b) => Number(a[0].includes("*")) - Number(b[0].includes("*")));
  const body = ordered.map(([from, to]) => `${from} ${to} 301`).join("\n");
  fs.writeFileSync(path.join(outDir, "_redirects"), `# Generated at build time from src/data/products.ts and the admin's redirects. Do not edit.\n${body}\n`);
  console.log(`[redirects] ${rules.length} permanent redirects written`);
}

/**
 * Pages arrive fully drawn (build-time rendering), so the app's JavaScript is only needed for
 * interactivity. Start downloading it right after the first paint instead of competing with the
 * stylesheet, photo and fonts for bandwidth on slow mobile connections.
 */
function loadAfterPaint(html: string): string {
  const entry = html.match(/<script type="module" crossorigin src="([^"]+)"><\/script>/);
  if (!entry) return html;
  const deps = [...html.matchAll(/<link rel="modulepreload" crossorigin href="([^"]+)">/g)].map((m) => m[1]);
  const loader = `<script>(function(){var done=0;function go(){if(done)return;done=1;var h=document.head;${JSON.stringify(deps)}.forEach(function(u){var l=document.createElement("link");l.rel="modulepreload";l.crossOrigin="";l.href=u;h.appendChild(l)});var s=document.createElement("script");s.type="module";s.crossOrigin="";s.src=${JSON.stringify(entry[1])};h.appendChild(s)}requestAnimationFrame(function(){setTimeout(go,0)});setTimeout(go,2500)})()</script>`;
  return html
    .replace(entry[0], "")
    .replace(/\s*<link rel="modulepreload" crossorigin href="[^"]+">/g, "")
    .replace("</body>", `  ${loader}\n  </body>`);
}

/** Builds src/entry-server.tsx for Node and returns its exports (render, page list, SEO, redirects). */
async function loadRenderer(root: string): Promise<SsrModule> {
  const ssrOut = path.join(root, "node_modules/.manvanta-ssr");
  await build({
    configFile: false,
    root,
    logLevel: "warn",
    plugins: [react()],
    resolve: { alias: { "@": path.resolve(root, "./src") } },
    envPrefix: ["VITE_", "EXPO_PUBLIC_"],
    build: { ssr: "src/entry-server.tsx", outDir: ssrOut, emptyOutDir: true, copyPublicDir: false, minify: false },
  });
  const file = fs.readdirSync(ssrOut).find((f) => /^entry-server\.m?js$/.test(f));
  if (!file) throw new Error("[seo] no server bundle");
  // A fresh URL each time, so a second build in the same process never reuses old content.
  return (await import(`${pathToFileURL(path.join(ssrOut, file)).href}?t=${Date.now()}`)) as SsrModule;
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), seo()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  // Expose both VITE_* (Vite default) and EXPO_PUBLIC_* (Rork's cross-platform
  // public-env convention, written by tools like getOrCreateAuthConfig).
  envPrefix: ["VITE_", "EXPO_PUBLIC_"],
}));
