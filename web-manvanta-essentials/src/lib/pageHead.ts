import { prerenderPages, type PrerenderPage } from "@/data/seoPages";
import { SITE, withSeo } from "@/data/cms";
import { mediaUrl } from "@/data/productImages";
import { SITE_URL } from "@/data/pageMeta";
import { seo } from "@/lib/seo";

/**
 * Per-page head tags for every public URL, taken from the same data the old build-time writer used
 * (src/data/seoPages.ts): the page's own title, description, keywords, robots and structured data,
 * with the admin panel's SEO overrides applied. The canonical address and og:url are written once
 * for every page by the root route (src/routes/__root.tsx).
 */
let pages: PrerenderPage[] | undefined;
const allPages = () => (pages ??= prerenderPages());
const pageFor = (path: string) => allPages().find((p) => p.meta.path === path);

export function pageHead(path: string): { meta: Array<Record<string, string>>; scripts: Array<Record<string, string>> } {
  const page = pageFor(path);
  const m = page ? withSeo(page.meta) : undefined;
  if (!m) {
    // An address with no page (a product or landing removed since the last publish): not indexed.
    return {
      meta: [
        ...seo({ matches: [] }, { title: "Page not found | Manvanta Essentials", description: "This page doesn't exist." }).meta,
        { name: "robots", content: "noindex, follow" },
      ],
      scripts: [],
    };
  }
  const raw = m.ogImage ? mediaUrl(m.ogImage) : undefined;
  const img = raw ? (/^https?:/.test(raw) ? raw : `${SITE_URL}${raw}`) : undefined;
  return {
    meta: [
      ...seo(
        { matches: [] },
        { title: m.title, description: m.description, ...(img ? { image: img } : {}) },
      ).meta,
      ...(m.keywords ? [{ name: "keywords", content: m.keywords }] : []),
      ...(SITE.settings.bing?.trim() ? [{ name: "msvalidate.01", content: SITE.settings.bing.trim() }] : []),
      { name: "robots", content: m.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1" },
    ],
    scripts: (page?.jsonLd ?? []).map((j) => ({
      type: "application/ld+json",
      "data-path": m.path,
      children: JSON.stringify(j).replace(/</g, "\\u003c"),
    })),
  };
}
