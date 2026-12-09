import { prerenderPages } from "@/data/seoPages";
import { withSeo } from "@/data/cms";
import { BACKEND_URL } from "@/lib/backend";

/*
 * The sitemap is split by type: /sitemap.xml is a sitemap index listing one child sitemap per
 * kind of page. Every page meant for search engines is in exactly one child. Change dates come
 * from the enquiry server's IndexNow job, which fingerprints every page's visible content; a page
 * it has not seen yet (or when the server cannot be reached) gets today's date.
 */
const SITE = "https://manvantaessentials.com";
const LASTMOD_URL = `${BACKEND_URL}/indexnow/lastmod`;
const SECTORS = ["/food-ingredients", "/industrial-chemicals", "/specialty-materials"];
const priority = (p: string) =>
  p === "/" ? "1.0" : p === "/products" || SECTORS.includes(p) ? "0.9" : p.startsWith("/products/") ? "0.8" : p.startsWith("/product/") ? "0.6" : "0.7";

/** Child sitemaps, in index order. A page belongs to the first whose test matches. */
export const SITEMAPS = [
  { name: "locations", test: (p: string) => p === "/locations" || p.startsWith("/locations/") },
  { name: "pages", test: () => true },
] as const;
export type SitemapName = (typeof SITEMAPS)[number]["name"];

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

const sitemapOf = (path: string): SitemapName => SITEMAPS.find((s) => s.test(path))!.name;

const paths = () =>
  prerenderPages()
    .map((p) => withSeo(p.meta))
    .filter((m) => !m.noindex)
    .map((m) => m.path);

const xml = (body: string) =>
  new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`, {
    headers: { "content-type": "application/xml; charset=utf-8" },
  });

export async function childSitemap(name: SitemapName): Promise<Response> {
  const today = new Date().toISOString().slice(0, 10);
  const dates = await changeDates();
  const urls = paths()
    .filter((p) => sitemapOf(p) === name)
    .map((p) => {
      const loc = `${SITE}${p}`;
      return `  <url><loc>${loc}</loc><lastmod>${dates[loc] ?? today}</lastmod><priority>${priority(p)}</priority></url>`;
    })
    .join("\n");
  return xml(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`);
}

export async function sitemapIndex(): Promise<Response> {
  const today = new Date().toISOString().slice(0, 10);
  const dates = await changeDates();
  const all = paths();
  const items = SITEMAPS.map((s) => {
    // The child's lastmod is the newest change among its own pages.
    const newest = all
      .filter((p) => sitemapOf(p) === s.name)
      .map((p) => dates[`${SITE}${p}`] ?? today)
      .sort()
      .pop() ?? today;
    return `  <sitemap><loc>${SITE}/sitemap-${s.name}.xml</loc><lastmod>${newest}</lastmod></sitemap>`;
  }).join("\n");
  return xml(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>`);
}
