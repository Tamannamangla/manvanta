/**
 * Site-wide content managed in the admin panel: SEO overrides per page, landing page text,
 * redirects and settings. src/data/cms-site.json is the snapshot baked into each build; newer
 * admin edits are applied after load by src/lib/cmsLive.ts through `applyLive`.
 * Relative imports only: the build loads this file without path aliases.
 */
import SITE_JSON from "./cms-site.json";
import type { CatalogueSnapshot } from "./products";
import type { DetailsSnapshot } from "./productDetails";

export interface SeoOverride {
  title?: string;
  description?: string;
  keywords?: string;
  /** Full URL or site path; defaults to the page itself */
  canonical?: string;
  noindex?: boolean;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
}

export interface LandingOverride {
  eyebrow?: string;
  h1?: string;
  lead?: string;
  intro?: string[];
  faqs?: { q: string; a: string }[];
}

export interface SiteSettings {
  /** Google Analytics 4 Measurement ID, e.g. G-XXXXXXXXXX. Public pages only. */
  ga4?: string;
  /** Google Tag Manager container ID, e.g. GTM-XXXXXX. Public pages only. */
  gtm?: string;
  /** Microsoft Clarity project ID (clarity.microsoft.com). Public pages only. */
  clarity?: string;
  /** Bing Webmaster verification code (the msvalidate.01 meta content). */
  bing?: string;
  contact?: { phone?: string; email?: string; addressLine1?: string; addressLine2?: string; reply?: string };
}

export interface SiteSnapshot {
  version: string;
  seo: Record<string, SeoOverride>;
  landings: Record<string, LandingOverride>;
  redirects: [from: string, to: string][];
  settings: SiteSettings;
}

/** Everything the public site gets from the admin server in one go. */
export interface LiveSnapshot {
  version: string;
  catalogue?: CatalogueSnapshot;
  details?: DetailsSnapshot;
  site?: SiteSnapshot;
}

export const SITE: SiteSnapshot = { ...(SITE_JSON as unknown as SiteSnapshot) };

/** The newest admin data seen in the browser (empty on the server and before it arrives). */
export const LIVE: { details?: DetailsSnapshot } = {};

type Hook = (live: LiveSnapshot) => void;
const hooks: Hook[] = [];

/** Modules holding admin-managed data register here to rebuild themselves after a live update. */
export function onCmsUpdate(hook: Hook) {
  hooks.push(hook);
}

export function applyLive(live: LiveSnapshot) {
  if (live.site) Object.assign(SITE, live.site);
  if (live.details) LIVE.details = live.details;
  for (const h of hooks) {
    try {
      h(live);
    } catch (e) {
      console.warn("[cms]", e);
    }
  }
}

/** Page meta with the admin's SEO overrides for that path applied. */
export function withSeo<T extends { title: string; description: string; path: string; keywords?: string; noindex?: boolean }>(
  meta: T,
): T & { canonical?: string; ogTitle?: string; ogDescription?: string; ogImage?: string } {
  const o = SITE.seo[meta.path];
  if (!o) return meta;
  return {
    ...meta,
    title: o.title || meta.title,
    description: o.description || meta.description,
    keywords: o.keywords || meta.keywords,
    noindex: o.noindex ?? meta.noindex,
    canonical: o.canonical || undefined,
    ogTitle: o.ogTitle || undefined,
    ogDescription: o.ogDescription || undefined,
    ogImage: o.ogImage || undefined,
  };
}

/** Where a CMS redirect sends this path, if anywhere. */
export const cmsRedirectFor = (path: string) => SITE.redirects.find(([from]) => from === path)?.[1];
