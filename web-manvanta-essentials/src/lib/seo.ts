import { isNotFound, rootRouteId } from "@tanstack/react-router";
import type { AnyRouteMatch } from "@tanstack/react-router";

// What a route's head() receives: every matched route, the root first and this page last.
type HeadContext = { matches: ReadonlyArray<AnyRouteMatch> };

type Seo = {
  title: string;
  description?: string;
  // A path under public/ ("/og-image.jpg") or a full URL. 1200×630 shows as a large card.
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
};

// A page rendered without a real visitor (a build-time prerender, a local dev server) has no public address.
const LOCAL_HOSTNAMES = new Set(["localhost", "127.0.0.1", "[::1]"]);

// The root loader's { siteOrigin } (src/routes/__root.tsx).
function siteOrigin(ctx: HeadContext): string | undefined {
  const data: unknown = ctx.matches[0]?.loaderData;
  if (typeof data !== "object" || data === null || !("siteOrigin" in data) || typeof data.siteOrigin !== "string") {
    return undefined;
  }
  return LOCAL_HOSTNAMES.has(new URL(data.siteOrigin).hostname) ? undefined : data.siteOrigin;
}

// A page's one spelling of its path: one leading slash, no empty segments, no trailing slash ("/" stays "/").
export function pagePath(pathname: string): string {
  return `/${pathname
    .split("/")
    .filter((segment) => segment !== "")
    .join("/")}`;
}

export function absoluteUrl(ctx: HeadContext, pathOrUrl: string): string {
  const origin = siteOrigin(ctx);
  return origin !== undefined && pathOrUrl.startsWith("/") ? `${origin}${pathOrUrl}` : pathOrUrl;
}

// This page's one address: the matched route's path without query or trailing slash. None unless every matched route
// loaded: a not-found page (an unmatched path, a loader's notFound(), or a path that matches only part of a route)
// and an error page get none.
export function canonicalUrl(ctx: HeadContext): string | undefined {
  const leaf = ctx.matches.at(-1);
  if (
    leaf === undefined ||
    leaf.routeId === rootRouteId ||
    !ctx.matches.every((match) => match.status === "success" && !isNotFound(match.error))
  ) {
    return undefined;
  }
  const url = absoluteUrl(ctx, pagePath(leaf.pathname));
  return url.startsWith("/") ? undefined : url;
}

// Title, description and the share tags (Open Graph, X) of one page, for its route's head(): `head: (ctx) => seo(ctx, { title, description })`.
export function seo(ctx: HeadContext, page: Seo): { meta: Array<Record<string, string>> } {
  const meta: Array<Record<string, string>> = [
    { title: page.title },
    { property: "og:title", content: page.title },
    { name: "twitter:title", content: page.title },
    { property: "og:type", content: page.type ?? "website" },
  ];
  if (page.description !== undefined) {
    meta.push(
      { name: "description", content: page.description },
      { property: "og:description", content: page.description },
      { name: "twitter:description", content: page.description },
    );
  }
  if (page.image !== undefined) {
    const image = absoluteUrl(ctx, page.image);
    meta.push(
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: image },
    );
    if (page.imageAlt !== undefined) {
      meta.push(
        { property: "og:image:alt", content: page.imageAlt },
        { name: "twitter:image:alt", content: page.imageAlt },
      );
    }
  }
  return { meta };
}

/* ---------- The app's own per-page head hook (client side) ---------- */

import { useEffect } from "react";
import { SITE_URL } from "@/data/pageMeta";
import { withSeo } from "@/data/cms";
import { mediaUrl } from "@/data/productImages";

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
 * The same tags are written on the server by the route's head() (src/lib/pageHead.ts);
 * this keeps them right after the admin's live content arrives or a canonical is set.
 */
export function useSeo(
  seo_: { title: string; description: string; path: string; keywords?: string; noindex?: boolean } | null,
) {
  const m = seo_ ? withSeo(seo_) : null;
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
    // Page data written for another address is dropped after in-app navigation.
    document.head.querySelectorAll<HTMLScriptElement>("script[data-path]").forEach((s) => {
      if (s.dataset.path !== path) s.remove();
    });
  }, [title, description, path, keywords, noindex, canonical, ogTitle, ogDescription, ogImage]);
}
