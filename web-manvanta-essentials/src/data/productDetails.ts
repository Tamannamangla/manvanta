/**
 * Product page details (overview, benefits, applications, industries, grades, specifications), managed in the
 * admin panel. src/data/cms-details.json is the snapshot baked into the build; identical details
 * shared by several grades are stored once (`d`) and referenced by product key (`k`).
 * Only product pages load this module, so the text stays out of the homepage download.
 */
import DETAILS from "./cms-details.json";
import { LIVE } from "./cms";
import type { Category, Item } from "./products";
import type { Guide } from "./guides";

export interface SpecTable {
  title?: string;
  rows: [label: string, value: string][];
}

export interface ProductDetail {
  /** One or more short paragraphs */
  overview: string[];
  /** Functional benefits in finished products */
  benefits?: string[];
  /** Where it is typically used */
  applications?: string[];
  /** Manufacturers and businesses that typically buy this grade (shown in the Industries tab) */
  industries?: string[];
  /** Grades or forms available */
  grades?: string[];
  /** Typical values. Final values always follow the supplier's spec sheet. */
  specs?: SpecTable[];
}

export interface DetailsSnapshot {
  products: { d: ProductDetail[]; k: Record<string, number> };
  guides: Record<string, Guide>;
}

const BAKED = DETAILS as unknown as DetailsSnapshot;
export const detailsSnapshot = (): DetailsSnapshot => LIVE.details ?? BAKED;

/** The details for one catalogue grade. */
export function getProductDetail(item: Item, _category?: Category): ProductDetail | undefined {
  const t = detailsSnapshot().products;
  const i = t.k[item.key];
  return i === undefined ? undefined : t.d[i];
}
