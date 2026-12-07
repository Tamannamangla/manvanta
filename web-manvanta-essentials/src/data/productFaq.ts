/**
 * Visible buyer questions on every product page, built only from the product's own catalogue data
 * (industries, applications, origin, INS number). The same answers feed the page's FAQPage schema,
 * so search engines and AI assistants can quote them. Relative imports only (used by vite.config.ts).
 */
import { CONTACT, itemLabel, type Category, type Item } from "./products";
import type { ProductDetail } from "./productDetails";
import { insOf } from "./keywords";
import { getProductNote } from "./productNotes";

export interface Faq {
  q: string;
  a: string;
}

const joinList = (xs: string[]) =>
  xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;

const lc = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export function productFaqs(item: Item & { category: Category }, detail: ProductDetail | undefined): Faq[] {
  const name = itemLabel(item);
  const out: Faq[] = [];
  const inds = detail?.industries ?? [];
  if (inds.length) {
    const top = inds.slice(0, 10).map(lc);
    out.push({
      q: `Which industries use ${name}?`,
      a: `In India, ${name} is typically bought by ${joinList(top)}.${
        inds.length > top.length ? ` It is also used by ${joinList(inds.slice(10).map(lc))}.` : ""
      }`,
    });
  }
  const apps = detail?.applications?.length ? detail.applications : item.uses;
  if (apps.length) {
    out.push({
      q: `What is ${name} used for?`,
      a: `${name} is used in ${joinList(apps.map((x) => lc(x).replace(/ & /g, " and ")))}.`,
    });
  }
  out.push({
    q: `Where can I buy ${name} in India?`,
    a: `Manvanta Essentials, a B2B food ingredient supplier in Delhi, supplies ${name} to manufacturers across India${
      item.origin ? ` (origin: ${item.origin})` : ""
    }. Ask for a quotation, technical documents or regular supply at manvantaessentials.com, call ${CONTACT.phone} or email ${CONTACT.email}.`,
  });
  out.push({
    q: `What is the minimum order quantity for ${name}?`,
    a: "Best pricing applies to purchase orders of 100 kg or more. Smaller quantities can also be arranged on request; share your requirement for a quotation.",
  });
  const ins = insOf(item);
  if (ins) {
    out.push({ q: `What is the INS number of ${name}?`, a: `${name} carries INS number ${ins}.` });
  }
  out.push(...(getProductNote(item.id)?.faqs ?? []));
  return out;
}
