import path from "path";

import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

import { ALL_ITEMS, CATEGORIES } from "./src/data/products";

const SITE_URL = "https://manvantaessentials.com";

/** Writes sitemap.xml with every page, family and product so Google can find them all. */
function sitemap(): Plugin {
  return {
    name: "manvanta-sitemap",
    apply: "build",
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      const pages: [path: string, priority: string][] = [
        ["/", "1.0"],
        ["/products", "0.9"],
        ["/why-manvanta", "0.7"],
        ["/about", "0.7"],
        ["/contact", "0.8"],
        ["/visiting-card", "0.3"],
        ...CATEGORIES.map((c): [string, string] => [`/products/${c.slug}`, "0.8"]),
        ...ALL_ITEMS.map((i): [string, string] => [`/product/${i.id}`, "0.6"]),
      ];
      const urls = pages
        .map(
          ([p, pr]) =>
            `  <url><loc>${SITE_URL}${p}</loc><lastmod>${today}</lastmod><priority>${pr}</priority></url>`,
        )
        .join("\n");
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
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
  plugins: [react(), sitemap()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  // Expose both VITE_* (Vite default) and EXPO_PUBLIC_* (Rork's cross-platform
  // public-env convention, written by tools like getOrCreateAuthConfig).
  envPrefix: ["VITE_", "EXPO_PUBLIC_"],
}));
