import { createFileRoute } from "@tanstack/react-router";

import { prerenderPages } from "@/data/seoPages";
import { withSeo } from "@/data/cms";

// Every page meant for search engines, exactly as the build-time writer listed them: the site's
// own address, the day its content last changed, and its priority. The change dates come from the
// enquiry server's IndexNow job, which fingerprints every page's visible content; a page it has not
// seen yet (or when the server cannot be reached) gets today's date.
const LASTMOD_URL = "https://manvanta-enquiry-api.rork.app/indexnow/lastmod";
const SECTORS = ["/food-ingredients", "/industrial-chemicals", "/specialty-materials"];
const priority = (p: string) =>
  p === "/" ? "1.0" : p === "/products" || SECTORS.includes(p) ? "0.9" : p.startsWith("/products/") ? "0.8" : p.startsWith("/product/") ? "0.6" : "0.7";

async function changeDates(): Promise<Record<string, string>> {
  try {
    const res = await fetch(LASTMOD_URL, { signal: AbortSignal.timeout(3000) });
    if (!res.ok) return {};
    const data = (await res.json()) as Record<string, unknown>;
    return Object.fromEntries(Object.entries(data).filter((e): e is [string, string] => typeof e[1] === "string" && /^\d{4}-\d{2}-\d{2}$/.test(e[1])));
  } catch {
    return {};
  }
}

const urls = async () => {
  const today = new Date().toISOString().slice(0, 10);
  const dates = await changeDates();
  return prerenderPages()
    .map((p) => withSeo(p.meta))
    .filter((m) => !m.noindex)
    .map((m) => {
      const loc = `https://manvantaessentials.com${m.path}`;
      return `  <url><loc>${loc}</loc><lastmod>${dates[loc] ?? today}</lastmod><priority>${priority(m.path)}</priority></url>`;
    })
    .join("\n");
};

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () =>
        new Response(
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${await urls()}\n</urlset>\n`,
          { headers: { "content-type": "application/xml; charset=utf-8" } },
        ),
    },
  },
});
