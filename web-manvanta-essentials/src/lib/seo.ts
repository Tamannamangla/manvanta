import { useEffect } from "react";

export const SITE_URL = "https://manvantaessentials.com";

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
export function useSeo(seo: { title: string; description: string; path: string; noindex?: boolean } | null) {
  const { title, description, path, noindex } = seo ?? {};
  useEffect(() => {
    if (!title || !description || path === undefined) return;
    const url = `${SITE_URL}${path === "/" ? "/" : path}`;
    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("name", "robots", noindex ? "noindex, follow" : "index, follow");
    setCanonical(url);
  }, [title, description, path, noindex]);
}
