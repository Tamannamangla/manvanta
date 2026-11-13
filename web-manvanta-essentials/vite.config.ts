import fs from "fs";
import path from "path";

import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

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
  return {
    name: "manvanta-seo",
    apply: "build",
    configResolved(c) {
      outDir = path.resolve(c.root, c.build.outDir);
    },
    closeBundle() {
      const template = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
      const pages = prerenderPages();
      for (const page of pages) {
        const file = page.meta.path === "/" ? "index.html" : `${page.meta.path.slice(1)}.html`;
        const target = path.join(outDir, file);
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(target, renderHtml(template, page));
      }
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
    },
  };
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
