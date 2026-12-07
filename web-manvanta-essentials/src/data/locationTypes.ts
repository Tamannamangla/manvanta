/**
 * Input shapes for location pages (/locations/<slug>). City and state text is written by hand
 * for each place; industrial areas and food parks are taken from the official sources listed
 * with each page. Relative imports only (loaded by vite.config.ts).
 */

/** Industry page slugs (without "industries/"). Checked against INDUSTRIES at build time. */
export type IndustrySlug =
  | "bakery"
  | "dairy"
  | "ice-cream"
  | "beverages"
  | "confectionery"
  | "chocolate"
  | "indian-sweets"
  | "nutrition"
  | "plant-based"
  | "sugar-free"
  | "food-processing"
  | "snacks-namkeen"
  | "sauces-condiments"
  | "pharma"
  | "meat-poultry"
  | "noodles-pasta"
  | "frozen-foods"
  | "ready-to-eat"
  | "edible-oil-refining"
  | "fruit-processing";

/** Hub grouping for city pages. */
export type Region = "North India" | "West India" | "Central India" | "South India" | "East and North-East India";

export interface Source {
  label: string;
  url: string;
}

export interface FAQ {
  q: string;
  a: string;
}

export interface CityInput {
  slug: string;
  /** Display name, e.g. "Bengaluru" or "Delhi NCR". */
  name: string;
  /** State or union territory shown in the eyebrow and structured data. */
  state: string;
  /** State page this city belongs to (omit for Delhi and Chandigarh, which are union territories). */
  stateSlug?: string;
  region: Region;
  /** Opening paragraph written for this city. */
  about: string;
  /** Further paragraphs written for this city: industrial areas, food parks, local industries and what they buy. */
  local: string[];
  /** Industrial areas and estates, checked against the sources. */
  areas: string[];
  focus: IndustrySlug[];
  families: string[];
  /** 3 to 5 nearby city pages. */
  near: string[];
  /** 2 or 3 questions written for this city. */
  faqs: FAQ[];
  sources: Source[];
  /** Publishing batch; pages go live when LIVE_BATCH reaches it. */
  batch: number;
  h1?: string;
  title?: string;
  keywords?: string[];
}

export interface StateInput {
  slug: string;
  name: string;
  kind: "State" | "Union Territory";
  /** Paragraphs written for this state: main food industries and where they are. */
  about: string[];
  /** Main food industries, each with one line written for this state. */
  foodIndustries: { name: string; text: string; to?: IndustrySlug }[];
  families: string[];
  /** City pages in this state, linked from the state page. */
  cities: string[];
  /** Other towns we supply, listed as plain text. */
  towns: string[];
  faqs: FAQ[];
  sources: Source[];
  batch: number;
  keywords?: string[];
}
