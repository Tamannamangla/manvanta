/**
 * Buying guides shown on each family page, managed in the admin panel (stored in
 * src/data/cms-details.json). Written for buyers (and search engines): what the family does,
 * how to pick a grade, where it is used, and common questions.
 * Generic ingredient names only; never manufacturer or trade names.
 */
import DETAILS from "./cms-details.json";
import { LIVE, onCmsUpdate } from "./cms";

export interface Guide {
  intro: string;
  choose: { title: string; text: string }[];
  applications: string[];
  faqs: { q: string; a: string }[];
}

export const GUIDES: Record<string, Guide> = {};

function load(guides: Record<string, Guide>) {
  for (const k of Object.keys(GUIDES)) delete GUIDES[k];
  Object.assign(GUIDES, guides);
}

load(LIVE.details?.guides ?? (DETAILS as unknown as { guides: Record<string, Guide> }).guides);
onCmsUpdate((live) => live.details && load(live.details.guides));
