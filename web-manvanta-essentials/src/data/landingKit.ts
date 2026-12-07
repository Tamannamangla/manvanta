/**
 * Shared shape and helpers for landing pages (sectors, industries, locations).
 * Sections are always filled from the real catalogue, so pages stay in sync with it.
 * Relative imports only: seoPages.ts (and so vite.config.ts) loads this file.
 */
import { ALL_ITEMS, CATEGORIES, type Category, type Item, type Use } from "./products";

export type CatItem = Item & { category: Category };
export type LandingKind = "sector" | "industry" | "location" | "ingredient";

export interface LandingSection {
  title: string;
  text: string;
  /** Family page that holds these grades. */
  family: Category;
  items: CatItem[];
}

export interface Landing {
  kind: LandingKind;
  /** URL path without the leading slash, e.g. "food-ingredients" or "locations/delhi". */
  slug: string;
  /** Short label for links and breadcrumbs. */
  name: string;
  /** Hub page grouping, e.g. "Delhi NCR & North India". */
  group?: string;
  /** Parent hub in the breadcrumb. */
  parent?: { name: string; path: string };
  eyebrow: string;
  h1: string;
  lead: string;
  title: string;
  description: string;
  keywords: string;
  overviewTitle?: string;
  intro: string[];
  sections: LandingSection[];
  industriesTitle?: string;
  industries: { name: string; text: string; to?: string }[];
  /** Industrial areas served (location pages). */
  areas?: { title: string; list: string[] };
  /** For location pages: the place, for Service structured data. */
  place?: { type: "City" | "State"; name: string; state?: string };
  points: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  /** Slugs of closely related pages shown at the end. */
  related?: string[];
  /** Heading for the related pages (location pages: "Cities we supply in Gujarat"). */
  relatedTitle?: string;
  /** Ingredient pages: site paths of guides, applications and tools to read next. */
  reading?: string[];
  /** Official sources for regulatory points (FSSAI), or for the industrial areas on a location page. */
  sources?: { label: string; url: string }[];
}

export const fam = (slug: string) => {
  const c = CATEGORIES.find((x) => x.slug === slug);
  if (!c) throw new Error(`Unknown family ${slug}`);
  return c;
};

const textOf = (i: CatItem) => `${i.group ?? ""} ${i.name} ${i.purpose ?? ""}`;

export interface PickOptions {
  groups?: string[];
  use?: Use | Use[];
  name?: RegExp;
  not?: RegExp;
}

/** A section of grades from one family, filtered by group, use or name. Fails the build if empty. */
export const pick = (title: string, text: string, slug: string, o: PickOptions = {}): LandingSection => {
  const uses = o.use ? ([] as Use[]).concat(o.use) : undefined;
  const items = ALL_ITEMS.filter(
    (i) =>
      i.category.slug === slug &&
      (!o.groups || (i.group !== undefined && o.groups.includes(i.group))) &&
      (!uses || uses.some((u) => i.uses.includes(u))) &&
      (!o.name || o.name.test(textOf(i))) &&
      !(o.not && o.not.test(textOf(i))),
  );
  if (!items.length) throw new Error(`Landing section "${title}" (${slug}) matched no grades`);
  return { title, text, family: fam(slug), items };
};

export const section = (title: string, text: string, slug: string, groups?: string[]) => pick(title, text, slug, { groups });

export const COMMON_POINTS = [
  {
    title: "Documents with every grade",
    text: "Specifications, certificates of analysis and other technical documents are shared on request, before and with each order.",
  },
  {
    title: "Origin stated for each grade",
    text: "Grade pages list the country of origin where we hold it, and the quotation confirms it, so your quality and purchase teams know exactly what they are approving.",
  },
  {
    title: "Clear, quotation-based pricing",
    text: "Send your grades and quantities and we reply with a written quotation, usually within 24 hours.",
  },
  {
    title: "One point of contact",
    text: "Quotations, documents and regular supply schedules are handled by one person who knows your account.",
  },
];

export const COMMON_FAQS = [
  {
    q: "Do you supply outside India?",
    a: "No. Manvanta Essentials supplies businesses within India only, and does not export.",
  },
  {
    q: "How do I get a price?",
    a: "Prices are given by quotation. Send the grades and quantities you need through the enquiry form, by email to manthan@manvantaessentials.com or by phone on +91 79883 57585, and we reply within 24 hours.",
  },
  {
    q: "Can I get specifications and a COA before ordering?",
    a: "Yes. Detailed specifications and documentation are available on request for every grade in the catalogue.",
  },
];
