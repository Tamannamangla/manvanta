/**
 * The written defaults for every public page, computed from the admin's current data, so the SEO
 * editor can show what a page says when no override is set. Runs the public site's own page
 * builder, so titles and descriptions match the website exactly.
 */
import { applyLive, type LiveSnapshot } from "@/data/cms";
import type { Guide } from "@/data/guides";
import type { ProductDetail } from "@/data/productDetails";
import { LANDINGS } from "@/data/landings";
import type { CatalogueSnapshot } from "@/data/products";
import { prerenderPages, type PageMeta } from "@/data/seoPages";
import type { AdminState } from "./types";

export type PageKind = "main" | "category" | "product" | "sector" | "industry" | "location" | "ingredient";
export const KIND_LABEL: Record<PageKind, string> = {
  main: "Main pages",
  category: "Categories",
  product: "Products",
  sector: "Sectors",
  industry: "Industries",
  location: "Locations",
  ingredient: "Ingredients",
};

export const KIND_ONE: Record<PageKind, string> = {
  main: "Main page",
  category: "Category",
  product: "Product",
  sector: "Sector",
  industry: "Industry",
  location: "Location",
  ingredient: "Ingredient",
};

export interface PageDefault extends PageMeta {
  kind: PageKind;
}

function liveFrom(state: AdminState): LiveSnapshot {
  const catPos = new Map(state.categories.map((c, i) => [c.slug, i]));
  const products = state.products
    .filter((p) => p.published)
    .sort((a, b) => (catPos.get(a.category) ?? 999) - (catPos.get(b.category) ?? 999) || a.position - b.position);
  const d: ProductDetail[] = [];
  const k: Record<string, number> = {};
  const items = products.map((p) => {
    const { detail, ...rest } = p.data;
    k[p.key] = d.push(detail ?? { overview: [] }) - 1;
    return { ...rest, key: p.key, id: p.id, category: p.category };
  });
  const guides: Record<string, Guide> = {};
  const categories = state.categories.map(({ guide, position: _p, updatedAt: _u, ...c }) => {
    if (guide) guides[c.slug] = guide;
    return c;
  });
  const catalogue = { version: state.version, categories, items } as unknown as CatalogueSnapshot;
  return { version: state.version, catalogue, details: { products: { d, k }, guides }, site: state.site };
}

let cache: { state: AdminState; pages: PageDefault[] } | null = null;

/** Every public page with its default title, description and keywords (before SEO overrides). */
export function pageDefaults(state: AdminState): PageDefault[] {
  if (cache?.state === state) return cache.pages;
  applyLive(liveFrom(state));
  const landingKind = new Map(LANDINGS.map((l) => [`/${l.slug}`, l.kind]));
  const pages = prerenderPages().map(({ meta }): PageDefault => {
    const kind: PageKind = landingKind.get(meta.path) ?? (meta.path.startsWith("/product/") ? "product" : meta.path.startsWith("/products/") ? "category" : "main");
    return { ...meta, kind };
  });
  cache = { state, pages };
  return pages;
}
