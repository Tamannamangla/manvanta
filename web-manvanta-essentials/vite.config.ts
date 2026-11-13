import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";

import react from "@vitejs/plugin-react";
import { build, defineConfig, type Plugin } from "vite";

import { redirectRules } from "./src/data/products";
import { SITE_URL, llmsFullTxt, llmsTxt, prerenderPages, renderHtml } from "./src/data/seoPages";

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
    async closeBundle() {
      const template = loadAfterPaint(fs.readFileSync(path.join(outDir, "index.html"), "utf8"));
      const pages = prerenderPages();
      const render = await loadRenderer(root);
      let failed = 0;
      for (const page of pages) {
        const file = page.meta.path === "/" ? "index.html" : `${page.meta.path.slice(1)}.html`;
        const target = path.join(outDir, file);
        let appHtml: string | undefined;
        try {
          appHtml = render ? await render(page.meta.path) : undefined;
        } catch (e) {
          failed++;
          console.warn(`[seo] could not render ${page.meta.path}, using the plain copy:`, (e as Error).message);
        }
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(target, renderHtml(template, page, appHtml));
      }
      console.log(`[seo] ${pages.length - failed}/${pages.length} pages rendered with real markup`);
      const today = new Date().toISOString().slice(0, 10);
      const urls = pages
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
      writeRedirects(outDir, new Set(pages.map((p) => p.meta.path)));
    },
  };
}

/**
 * Writes `_redirects`: a permanent 301 from every old product / family URL to its current page,
 * served by the host before any page loads (so Google transfers indexing to the new URL).
 * Fails the build if a redirect would point to a missing page or hide a live one.
 */
function writeRedirects(outDir: string, live: Set<string>) {
  const rules = redirectRules();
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
  fs.writeFileSync(path.join(outDir, "_redirects"), `# Generated at build time from src/data/products.ts. Do not edit.\n${body}\n`);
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

/** Builds src/entry-server.tsx for Node and returns its render(url) function (null if the build fails). */
async function loadRenderer(root: string): Promise<((url: string) => Promise<string>) | null> {
  const ssrOut = path.join(root, "node_modules/.manvanta-ssr");
  try {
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
    if (!file) throw new Error("no server bundle");
    const mod = await import(pathToFileURL(path.join(ssrOut, file)).href);
    return mod.render;
  } catch (e) {
    console.warn("[seo] build-time rendering unavailable, using plain copies:", (e as Error).message);
    return null;
  }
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
