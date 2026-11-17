import type { Item } from "./products";
import type { ProductDetail } from "./productDetails";

/** Documents a product can be marked as "available on request". Keep in step with the API's cms.ts. */
export const DOCUMENTS = [
  "COA",
  "TDS",
  "MSDS / SDS",
  "Specification sheet",
  "Halal certificate",
  "Kosher certificate",
  "Non-GMO declaration",
  "Allergen statement",
] as const;

/** One buyer-facing field and whether a product has it. Weights add up to 100. */
interface Check {
  key: string;
  label: string;
  weight: number;
  has: (i: Partial<Item>, d?: ProductDetail) => boolean;
}

const filled = (s?: string) => !!s && s.trim().length > 0;

export const COMPLETENESS_CHECKS: Check[] = [
  { key: "overview", label: "Description", weight: 14, has: (_, d) => !!d?.overview?.some((p) => p.trim().length > 60) },
  { key: "specs", label: "Specifications", weight: 14, has: (_, d) => !!d?.specs?.some((t) => t.rows.length > 0) },
  { key: "origin", label: "Country of origin", weight: 10, has: (i) => filled(i.origin) },
  { key: "pack", label: "Pack size", weight: 10, has: (i) => filled(i.pack) },
  { key: "purity", label: "Purity / assay", weight: 8, has: (i) => filled(i.purity) },
  { key: "form", label: "Physical form", weight: 8, has: (i) => filled(i.form) },
  { key: "documents", label: "Documents available", weight: 8, has: (i) => !!i.documents?.length || !!i.downloads?.length },
  { key: "image", label: "Product photo", weight: 8, has: (i) => filled(i.image) || !!i.images?.length },
  { key: "applications", label: "Applications", weight: 8, has: (_, d) => !!d?.applications?.length },
  { key: "grades", label: "Grades / forms list", weight: 6, has: (_, d) => !!d?.grades?.length },
  { key: "industries", label: "Industries", weight: 6, has: (i, d) => !!i.uses?.length || !!d?.industries?.length },
];

/** INS is only expected for additives, so it is reported but not scored. */
export function completeness(i: Partial<Item>, d?: ProductDetail): { score: number; missing: string[] } {
  let score = 0;
  const missing: string[] = [];
  for (const c of COMPLETENESS_CHECKS) {
    if (c.has(i, d)) score += c.weight;
    else missing.push(c.label);
  }
  return { score, missing };
}
