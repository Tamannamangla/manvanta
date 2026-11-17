/**
 * The ten promises behind every order. Shared by the Why Manvanta page and the PDF catalogue.
 * `bold` lists phrases inside `text` that are emphasised on the website.
 * `detail` is the short extra line revealed when a card is tapped.
 */
export interface Promise10 {
  title: string;
  text: string;
  bold: string[];
  detail: string;
  feature?: boolean;
}

export const PROMISES: Promise10[] = [
  {
    title: "Specification-first sourcing",
    text: "We only quote grades that match the technical parameters you give us. If we can't meet the spec, we say so immediately.",
    bold: ["the technical parameters you give us", "we say so immediately"],
    detail: "Share your application and target spec, and we will suggest grades that fit or tell you plainly if none do.",
    feature: true,
  },
  {
    title: "Full documentation with every dispatch",
    text: "A specification sheet and a batch-wise COA travel with the material. No exceptions.",
    bold: ["specification sheet", "batch-wise COA", "No exceptions"],
    detail: "Your quality team gets the paperwork it needs before the material reaches your store.",
  },
  {
    title: "Clear commercial terms in writing",
    text: "Price, lead time, payment terms and delivery location are confirmed in writing before you place the order.",
    bold: ["confirmed in writing", "before you place the order"],
    detail: "What we quote is what you pay, with no hidden charges afterwards.",
  },
  {
    title: "Single point of contact",
    text: "One person handles your enquiry through to delivery coordination. You don't get bounced between departments.",
    bold: ["One person", "delivery coordination"],
    detail: "The same contact answers from the first quotation to the material received.",
  },
  {
    title: "Known origin on every grade",
    text: "Country of origin is stated for every product in the catalogue. We don't hide where the material comes from.",
    bold: ["Country of origin", "every product"],
    detail: "Every grade is traceable to an established, documented source.",
  },
  {
    title: "Delivery coordination, not just \u201cex-godown\u201d",
    text: "We arrange and track delivery to your plant anywhere in India and keep you updated until the material arrives.",
    bold: ["arrange and track delivery", "anywhere in India", "until the material arrives"],
    detail: "Delivery dates are agreed upfront, and you are kept updated at every step.",
  },
  {
    title: "Honest \u201cno\u201d when needed",
    text: "If the grade, volume or timeline isn't realistic, we tell you early rather than over-promise.",
    bold: ["we tell you early", "over-promise"],
    detail: "A realistic answer today saves a failed order next month.",
    feature: true,
  },
  {
    title: "Original sealed packing",
    text: "Material is supplied in the original sealed packing, unopened and clearly labelled, so batch details stay intact.",
    bold: ["original sealed packing", "batch details stay intact"],
    detail: "You receive the maker's own packing, not loose or repacked material.",
  },
  {
    title: "One supplier, many ingredient families",
    text: "Gums, preservatives, acids, sweeteners, starches and more \u2014 source several ingredient families through one supplier and one conversation.",
    bold: ["one supplier", "one conversation"],
    detail: "Fewer vendors to chase and one consolidated set of documents.",
  },
  {
    title: "Long-term partnerships",
    text: "We plan ahead with regular customers, so repeat orders arrive on consistent grades, packing and schedules.",
    bold: ["consistent grades", "repeat orders"],
    detail: "Priority attention when your production schedule is tight.",
  },
];
