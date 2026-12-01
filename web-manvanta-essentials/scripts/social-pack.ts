/**
 * LinkedIn content pack, built only from what the website already says (buyer guides, ingredient
 * pages, applications, industry pages and company facts), so every post is factual and links to the
 * page that backs it up. Each link carries UTM tags that the site's channel rules (src/lib/channel.ts)
 * read as "Organic Social / linkedin", and GA4 shows by campaign and post.
 *
 *   bun scripts/social-pack.ts [start-date YYYY-MM-DD, a Monday]
 *
 * Writes reports/social/: linkedin-posts-<yyyy-mm>.csv and .md, linkedin-company-page.md,
 * utm-convention.md and communities.md. Re-run any time; nothing is posted automatically.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { BUYER_GUIDES, type BuyerGuide } from "../src/data/buyerGuides";
import { APPLICATIONS } from "../src/data/applications";
import { INDUSTRIES, INGREDIENTS } from "../src/data/landings";
import type { Landing } from "../src/data/landingKit";
import { ALL_ITEMS, CATEGORIES, CONTACT } from "../src/data/products";
import { SITE_URL } from "../src/data/pageMeta";
import { classifyChannel } from "../src/lib/channel";

const OUT = join(import.meta.dir, "..", "reports", "social");
const start = new Date(`${process.argv[2] ?? "2026-12-07"}T00:00:00Z`);
const WEEKS = 12;
/** Tuesday, Wednesday, Thursday: the strongest LinkedIn days for B2B buyers. */
const DAYS = [1, 2, 3];

type Pillar = "comparisons" | "ingredient-spotlight" | "applications" | "industry" | "sourcing-documents";
interface Post {
  id: string;
  date: string;
  day: string;
  pillar: Pillar;
  title: string;
  page: string;
  link: string;
  text: string;
  hashtags: string;
}

const clean = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_`]/g, "").replace(/\s+/g, " ").trim();
const cut = (s: string, n: number) => (s.length <= n ? s : `${s.slice(0, s.lastIndexOf(" ", n - 1))}…`);
const firstSentences = (s: string, max: number) => {
  const parts = clean(s).match(/[^.!?]+[.!?]+/g) ?? [clean(s)];
  let out = "";
  for (const p of parts) {
    if ((out + p).length > max) break;
    out += p;
  }
  return (out || cut(clean(s), max)).trim();
};

export function utmLink(path: string, campaign: string, content: string) {
  const q = new URLSearchParams({ utm_source: "linkedin", utm_medium: "social", utm_campaign: campaign, utm_content: content });
  return `${SITE_URL}${path}?${q}`;
}

const TAGS: Record<string, string[]> = {
  Preservatives: ["#FoodSafety", "#Preservatives"],
  "Grades and documents": ["#QualityAssurance", "#FoodRegulation"],
  Cocoa: ["#Cocoa", "#Confectionery"],
  "Gums and stabilisers": ["#Hydrocolloids", "#FoodTexture"],
  Proteins: ["#DairyIngredients", "#Protein"],
  Starch: ["#Starch", "#FoodTechnology"],
  "Sweeteners and polyols": ["#SugarReduction", "#Sweeteners"],
  Emulsifiers: ["#Emulsifiers", "#Bakery"],
  Bakery: ["#Bakery", "#BakingIndustry"],
  Acids: ["#FoodAcids", "#FoodTechnology"],
  "Phosphates and minerals": ["#FoodTechnology", "#MeatProcessing"],
  Regulations: ["#FSSAI", "#FoodRegulation"],
  Substitutes: ["#ProductDevelopment", "#FoodInnovation"],
  "Storage and handling": ["#Warehousing", "#QualityAssurance"],
};
const BASE_TAGS = ["#FoodIngredients", "#FoodManufacturing", "#India"];
const tags = (topic?: string) => [...new Set([...(TAGS[topic ?? ""] ?? ["#FoodTechnology"]), ...BASE_TAGS])].slice(0, 5).join(" ");

/** Comparison or document guide: the quick answer plus up to four table rows. */
function guidePost(g: BuyerGuide, cta: string) {
  const [head, ...rows] = [g.table.head, ...g.table.rows];
  const cols = head.slice(1);
  const lines = rows.slice(0, 4).map((r) => {
    const cells = r.slice(1).map((c, k) => (cols.length > 1 && cols[k] ? `${clean(cols[k])}: ${clean(c)}` : clean(c)));
    return `• ${clean(r[0])}: ${cells.join(" | ")}`;
  });
  const faq = g.faqs[0];
  return [
    clean(g.h1),
    firstSentences(g.answer, 420),
    lines.length ? `At a glance:\n${lines.join("\n")}` : "",
    faq ? `A question buyers often ask: ${clean(faq.q)}\n${firstSentences(faq.a, 260)}` : "",
    `${cta} 👇`,
  ]
    .filter(Boolean)
    .join("\n\n");
}

function ingredientPost(l: Landing) {
  const faq = l.faqs[0];
  const grades = l.sections.slice(0, 4).map((s) => `• ${clean(s.title)}: ${firstSentences(s.text, 140)}`);
  return [
    clean(l.h1),
    clean(l.lead),
    firstSentences(l.intro[0] ?? "", 360),
    grades.length > 1 ? `What we cover:\n${grades.join("\n")}` : "",
    faq ? `Buyers often ask: ${clean(faq.q)}\n${firstSentences(faq.a, 240)}` : "",
    "Specifications and COA on request, written quotation usually within 24 hours. Grades and origins on the page 👇",
  ]
    .filter(Boolean)
    .join("\n\n");
}

function applicationPost(a: BuyerGuide) {
  const s = a.sections[0];
  return [
    clean(a.h1),
    firstSentences(a.answer, 420),
    s ? `${clean(s.title)}\n${firstSentences(s.paras.join(" "), 360)}` : "",
    "The full application note, with the matching grades, is on our site 👇",
  ]
    .filter(Boolean)
    .join("\n\n");
}

function industryPost(l: Landing) {
  const needs = l.sections.slice(0, 5).map((s) => `• ${clean(s.title)}`);
  const faq = l.faqs[0];
  return [
    clean(l.h1),
    clean(l.lead),
    firstSentences(l.intro[0] ?? "", 320),
    needs.length ? `Ingredients we supply for this industry:\n${needs.join("\n")}` : "",
    faq ? `${clean(faq.q)}\n${firstSentences(faq.a, 220)}` : "",
    "See the grades, origins and documents for your line 👇",
  ]
    .filter(Boolean)
    .join("\n\n");
}

const bySlug = (slugs: string[]) => slugs.map((s) => BUYER_GUIDES.find((g) => g.slug === s)).filter((g): g is BuyerGuide => !!g);
const ingr = (slugs: string[]) => slugs.map((s) => INGREDIENTS.find((l) => l.slug === `ingredients/${s}`)).filter((l): l is Landing => !!l);

// Target keywords first (xanthan, guar, maltodextrin, sucralose, milk powders, cocoa, I+G, preservatives).
const comparisons = bySlug([
  "xanthan-gum-vs-guar-gum",
  "smp-vs-wmp-vs-dairy-whitener",
  "natural-vs-alkalized-cocoa-powder",
  "sucralose-vs-stevia-vs-erythritol",
  "maltodextrin-vs-dextrose",
  "sodium-benzoate-vs-potassium-sorbate",
  "ip-vs-bp-vs-usp-grade",
  "wpc-80-vs-wpi-90",
  "cmc-vs-xanthan-gum",
  "gms-vs-dmg-emulsifier",
  "high-vs-low-methoxyl-pectin",
  "citric-acid-monohydrate-vs-anhydrous",
]);
const spotlights = ingr(["xanthan-gum", "guar-gum", "maltodextrin-and-dextrose", "sucralose-and-sweeteners", "i-plus-g-and-flavour-enhancers", "milk-powder", "whey-protein", "food-preservatives"]);
const documents = bySlug(["coa-vs-tds-vs-msds", "how-to-read-a-coa", "fssai-food-additive-rules", "halal-and-kosher-documents"]);
const apps = APPLICATIONS.slice(0, 6);
const preferredInd = ["industries/bakery", "industries/dairy", "industries/beverages", "industries/confectionery", "industries/meat-and-poultry", "industries/noodles-and-pasta", "industries/snacks-and-namkeen"];
const industries = [...preferredInd.map((s) => INDUSTRIES.find((l) => l.slug === s)).filter((l): l is Landing => !!l), ...INDUSTRIES].filter((l, i, a) => a.indexOf(l) === i).slice(0, 6);

type Draft = Omit<Post, "id" | "date" | "day" | "link"> & { slug: string };
const queues: Record<Pillar, Draft[]> = {
  comparisons: comparisons.map((g) => ({ pillar: "comparisons", slug: g.slug, title: g.name, page: `/guides/${g.slug}`, text: guidePost(g, "Full comparison with grades and FAQs"), hashtags: tags(g.topic) })),
  "ingredient-spotlight": spotlights.map((l) => ({ pillar: "ingredient-spotlight", slug: l.slug.split("/").pop()!, title: l.name, page: `/${l.slug}`, text: ingredientPost(l), hashtags: tags() })),
  applications: apps.map((a) => ({ pillar: "applications", slug: a.slug, title: a.name, page: `/applications/${a.slug}`, text: applicationPost(a), hashtags: tags(a.topic) })),
  industry: industries.map((l) => ({ pillar: "industry", slug: l.slug.split("/").pop()!, title: l.name, page: `/${l.slug}`, text: industryPost(l), hashtags: tags() })),
  "sourcing-documents": documents.map((g) => ({ pillar: "sourcing-documents", slug: g.slug, title: g.name, page: `/guides/${g.slug}`, text: guidePost(g, "Read the full guide"), hashtags: tags(g.topic) })),
};

// Weekly rhythm: Tue comparison, Wed ingredient spotlight, Thu applications / industry / documents in turn.
const thursday: Pillar[] = ["applications", "industry", "sourcing-documents"];
const posts: Post[] = [];
const dayName = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
for (let w = 0; w < WEEKS; w++) {
  const slots: Pillar[] = ["comparisons", "ingredient-spotlight", thursday[w % 3]];
  slots.forEach((pillar, k) => {
    // Fall back to the next pillar with drafts left when one runs out.
    const order: Pillar[] = [pillar, "comparisons", "ingredient-spotlight", "applications", "industry", "sourcing-documents"];
    const p = order.find((x) => queues[x].length);
    if (!p) return;
    const d = queues[p].shift()!;
    const date = new Date(start.getTime() + (w * 7 + DAYS[k]) * 86_400_000);
    const iso = date.toISOString().slice(0, 10);
    const id = `li-${String(posts.length + 1).padStart(3, "0")}-${d.slug}`.slice(0, 60);
    const campaign = `${d.pillar}-${iso.slice(0, 7)}`;
    posts.push({ id, date: iso, day: dayName[(date.getUTCDay() + 6) % 7], pillar: d.pillar, title: d.title, page: d.page, link: utmLink(d.page, campaign, id), text: d.text, hashtags: d.hashtags });
  });
}

// Every link must read as LinkedIn under the same rules GA4 and the admin use.
for (const p of posts) {
  const utm = Object.fromEntries(new URL(p.link).searchParams);
  const c = classifyChannel({ referrer: "", utm });
  if (c.channel !== "Organic Social" || c.source !== "linkedin") throw new Error(`${p.id} would be counted as ${c.channel}`);
  if (/\bmanufacturer of\b|\bwe manufacture\b|\bour factory\b/i.test(p.text)) throw new Error(`${p.id} describes the business as a manufacturer`);
}

mkdirSync(OUT, { recursive: true });
const month = start.toISOString().slice(0, 7);
const csvCell = (s: string) => `"${s.replace(/"/g, '""')}"`;
writeFileSync(
  join(OUT, `linkedin-posts-${month}.csv`),
  [
    "id,date,day,pillar,title,page,link_with_utm,post_text,hashtags,first_comment",
    ...posts.map((p) => [p.id, p.date, p.day, p.pillar, p.title, `${SITE_URL}${p.page}`, p.link, p.text, p.hashtags, `Full details here: ${p.link}`].map(csvCell).join(",")),
  ].join("\n") + "\n",
);

const counts = Object.entries(posts.reduce<Record<string, number>>((a, p) => ((a[p.pillar] = (a[p.pillar] ?? 0) + 1), a), {}))
  .map(([k, v]) => `${k} ${v}`)
  .join(", ");
writeFileSync(
  join(OUT, `linkedin-posts-${month}.md`),
  `# LinkedIn posts: ${WEEKS} weeks from ${posts[0].date}

${posts.length} posts, three a week (Tuesday, Wednesday, Thursday): ${counts}.
Every post is written from a page already on the website and links back to it with tracking tags.

How to post each one:
1. Copy the post text into LinkedIn (company page, then reshare from your personal profile with one line of your own).
2. Put the link in the first comment, not the post: LinkedIn shows posts with links to fewer people. The comment text is ready below each post.
3. Add 3–5 of the hashtags. Post between 9 and 11 am IST.
4. Reply to every comment the same day. Questions are often the start of an enquiry: move them to WhatsApp or email.

Industry news posts are not included, because news has to be real and current: when FSSAI publishes a change, or you exhibit at a trade show, write a short post about it and use the campaign \`industry-update-<yyyy-mm>\`.

${posts
  .map(
    (p) => `---

## ${p.date} (${p.day}) · ${p.pillar} · ${p.title}

\`${p.id}\`

${p.text}

${p.hashtags}

**First comment:** Full details here: ${p.link}
`,
  )
  .join("\n")}`,
);

const families = CATEGORIES.map((c) => c.name);
const pageLink = (path: string, content: string) => utmLink(path, "company-page", content);
writeFileSync(
  join(OUT, "linkedin-company-page.md"),
  `# LinkedIn company page: ready-to-paste copy

Every line below comes from facts already on the website. Change nothing that is not true for you.

## Name
${CONTACT.brand}

## Tagline (max 120 characters)
Trusted ingredients. Reliable partners. B2B food ingredient and food chemical supplier, Delhi, supplying across India.

## Website (use this tracked link in the page's website field)
${pageLink("/", "website-button")}

## Industry
Wholesale (or "Food and Beverage Manufacturing" if LinkedIn asks for the industry you serve)

## Company size and type
Fill in your real team size. Type: Privately held.

## Location
${CONTACT.address}, India

## About (max 2,000 characters)
${CONTACT.brand} is a B2B supplier of food ingredients, food chemicals and powders, based in Delhi and supplying manufacturers across India.

We offer ${ALL_ITEMS.length} grades in ${CATEGORIES.length} product families, including ${families.slice(0, 8).join(", ").toLowerCase()} and more. The country of origin is shown for every grade, so you know exactly what you are buying.

How we work:
• Specification first: tell us your product and process, and we suggest the grade that fits.
• Documents: specification sheets, COA and other technical documents are shared on request for every grade.
• Written quotations, usually within 24 hours.
• One point of contact, with delivery coordinated anywhere in India.

We are a supplier and trader, not a manufacturer, and we supply within India only.

Free buyer guides, comparisons and calculators: ${pageLink("/guides", "about-guides")}
Request a quotation: ${pageLink("/contact", "about-contact")}
Phone / WhatsApp: ${CONTACT.phone} · ${CONTACT.email}

## Specialities (LinkedIn allows up to 20)
${[...families, "Food chemicals", "Food ingredient supplier", "COA and technical documents", "Bulk ingredient supply India"].slice(0, 20).join(", ")}

## Featured section (pin these links)
- Food ingredients we supply: ${pageLink("/food-ingredients", "featured-food-ingredients")}
- Ingredient supplier pages (xanthan, guar, maltodextrin, sucralose, I+G, milk powder…): ${pageLink("/ingredients", "featured-ingredients")}
- Full product catalogue: ${pageLink("/products", "featured-catalogue")}
- Buyer guides and comparisons: ${pageLink("/guides", "featured-guides")}
- Request a quotation: ${pageLink("/contact", "featured-contact")}

## Custom button
Choose "Contact us" or "Visit website" and paste: ${pageLink("/contact", "cta-button")}

## Personal profile (founder)
In your own headline, name the company and what buyers get, e.g. "Founder, ${CONTACT.brand} | Food ingredients and food chemicals for manufacturers across India". Add the website link above in your profile's Contact info and Featured section, using utm_content=founder-profile instead.
`,
);

writeFileSync(
  join(OUT, "utm-convention.md"),
  `# Tracking links (UTM) convention

Every link you share outside the website gets these tags, always in lower case. The website reads them, so the visit and any enquiry it leads to are credited to the right channel in Google Analytics and in your admin.

- utm_source: where the link is placed: linkedin, quora, reddit, whatsapp-status, email-signature, newsletter
- utm_medium: social for social networks and forums, email for emails and signatures, referral for directories and partner sites
- utm_campaign: the content pillar and month: comparisons-2026-12, ingredient-spotlight-2026-12, applications-2026-12, industry-2026-12, sourcing-documents-2026-12, industry-update-2026-12; company-page for the LinkedIn page itself
- utm_content: the post id from the content pack (li-001-xanthan-gum-vs-guar-gum), or where on the page the link sits (featured-guides)

Example:
${utmLink("/guides/xanthan-gum-vs-guar-gum", "comparisons-2026-12", "li-001-xanthan-gum-vs-guar-gum")}

Rules
- Never tag links between your own pages: it would overwrite the real source of the visit.
- Never use utm_medium=cpc or paid unless it really is a paid ad, so free and paid stay separate.
- The website address shown to Google stays the same: tagged links all point to one page (the canonical address ignores the tags).

Where to see results
- Google Analytics: Reports > Acquisition > Traffic acquisition, switch the table to "Session campaign" or "Session manual ad content". With the custom dimension set up (see the report), Explore by "traffic_channel".
- Admin > Enquiries: each enquiry shows its channel (for example "Organic Social") and, on the enquiry, the campaign and post id.
`,
);

writeFileSync(
  join(OUT, "communities.md"),
  `# Where buyers ask questions (advice only)

These are places where food manufacturers and technologists ask the questions your guides already answer. They are not directory listings. Help first, link only when the page truly answers the question, and always say you work at ${CONTACT.brand}.

Places to look
- LinkedIn groups: search LinkedIn for "food technology India", "food safety India", "bakery industry India", "dairy technology" and "FSSAI". Join 3–5 active groups (posts in the last week, real discussion).
- LinkedIn hashtags to follow and comment on: #FoodTechnology, #FoodSafety, #FSSAI, #Bakery, #DairyIndustry.
- Quora: questions on food additives, INS numbers, FSSAI rules, ingredient substitutes and where to buy ingredients in India.
- Reddit: r/foodscience for technical questions (strict about self-promotion: answer fully in the comment; a link is optional).
- Alumni and student groups of food technology colleges and institutes, where product developers ask about grades and suppliers.

House rules (to protect the brand)
- At least four helpful answers for every one that links to the website.
- Answer the question in the reply itself; the link is "more detail", never the whole answer.
- Use the matching guide's facts only: no prices, no quantities, no claims the website does not make, and never describe the business as a manufacturer.
- Use tagged links: utm_source=quora / reddit / linkedin-group, utm_medium=social, utm_campaign=community-<yyyy-mm>.
- Never post the same text in several places, never message people unasked, never buy likes or followers.

Good questions to answer (each has a guide on the site)
${[...comparisons.slice(0, 6), ...documents]
  .map((g) => `- ${clean(g.faqs[0]?.q ?? g.h1)} → ${utmLink(`/guides/${g.slug}`, "community-2026-12", g.slug)}`)
  .join("\n")}
`,
);

console.log(`Wrote ${posts.length} posts (${counts}) and the company page, UTM and communities notes to ${OUT}`);
