import { useEffect } from "react";
import { SITE_URL } from "@/data/seoPages";
import { withSeo } from "@/data/cms";
import { mediaUrl } from "@/data/productImages";

export { SITE_URL };

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.rel = "canonical";
    document.head.appendChild(el);
  }
  el.href = href;
}

/**
 * Per-page title, description and canonical URL so Google shows each page
 * with its own heading and snippet. `path` is the clean URL (no query string).
 */
export function useSeo(
  seo: { title: string; description: string; path: string; keywords?: string; noindex?: boolean } | null,
) {
  const m = seo ? withSeo(seo) : null;
  const { title, description, path, keywords, noindex, canonical, ogTitle, ogDescription, ogImage } = m ?? {};
  useEffect(() => {
    if (!title || !description || path === undefined) return;
    const url = `${SITE_URL}${path === "/" ? "/" : path}`;
    document.title = title;
    setMeta("name", "description", description);
    if (keywords) {
      setMeta("name", "keywords", keywords);
    } else {
      document.head.querySelector<HTMLMetaElement>('meta[name="keywords"]')?.remove();
    }
    setMeta("property", "og:title", ogTitle || title);
    setMeta("property", "og:description", ogDescription || description);
    setMeta("property", "og:url", url);
    if (ogImage) {
      const img = mediaUrl(ogImage);
      setMeta("property", "og:image", /^https?:/.test(img) ? img : `${SITE_URL}${img}`);
    }
    setMeta("name", "robots", noindex ? "noindex, follow" : "index, follow");
    setCanonical(canonical ? (canonical.startsWith("/") ? `${SITE_URL}${canonical}` : canonical) : url);
    // Page data written at build time belongs to the first page only; drop it after in-app navigation.
    document.head.querySelectorAll<HTMLScriptElement>("script[data-path]").forEach((s) => {
      if (s.dataset.path !== path) s.remove();
    });
  }, [title, description, path, keywords, noindex, canonical, ogTitle, ogDescription, ogImage]);
}
