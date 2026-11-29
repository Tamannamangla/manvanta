import { createFileRoute } from "@tanstack/react-router";

import { prerenderPages } from "@/data/seoPages";
import { withSeo } from "@/data/cms";

// Every page meant for search engines, exactly as the build-time writer listed them:
// the site's own address, last modified today, with each page's priority.
const SECTORS = ["/food-ingredients", "/industrial-chemicals", "/specialty-materials"];
const priority = (p: string) =>
  p === "/" ? "1.0" : p === "/products" || SECTORS.includes(p) ? "0.9" : p.startsWith("/products/") ? "0.8" : p.startsWith("/product/") ? "0.6" : "0.7";

const urls = () => {
  const today = new Date().toISOString().slice(0, 10);
  return prerenderPages()
    .map((p) => withSeo(p.meta))
    .filter((m) => !m.noindex)
    .map((m) => `  <url><loc>https://manvantaessentials.com${m.path}</loc><lastmod>${today}</lastmod><priority>${priority(m.path)}</priority></url>`)
    .join("\n");
};

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls()}\n</urlset>\n`,
          { headers: { "content-type": "application/xml; charset=utf-8" } },
        ),
    },
  },
});
