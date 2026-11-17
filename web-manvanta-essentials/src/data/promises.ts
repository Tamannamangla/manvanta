/**
 * The seven commitments behind every order. Shared by the Why Manvanta page and the PDF catalogue.
 * `bold` lists phrases inside `text` that are emphasised on the website.
 * `detail` is the short extra line revealed when a card is tapped.
 */
export interface Commitment {
  title: string;
  text: string;
  bold: string[];
  detail: string;
  feature?: boolean;
}

export const PROMISES: Commitment[] = [
  {
    title: "Specification-first sourcing",
    text: "We only quote grades that match the technical parameters you give us. If we cannot meet the spec, we say so immediately.",
    bold: ["match the technical parameters", "we say so immediately"],
    detail: "Send your specification and target parameters, and we quote only grades that meet them.",
    feature: true,
  },
  {
    title: "Full documentation with every dispatch",
    text: "Specification sheet and batch COA travel with the material. No exceptions.",
    bold: ["batch COA", "No exceptions"],
    detail: "Documents are shared before dispatch and travel with every consignment.",
  },
  {
    title: "Clear commercial terms in writing",
    text: "Price, lead time, payment terms and delivery location are confirmed before you place the order.",
    bold: ["confirmed before you place the order"],
    detail: "Your quotation states every term in writing, so nothing is left to sort out later.",
  },
  {
    title: "Single point of contact",
    text: "One person handles your enquiry through to delivery coordination. You do not get bounced between departments.",
    bold: ["One person", "through to delivery coordination"],
    detail: "The same person answers from your first quotation to the delivered order.",
  },
  {
    title: "Known origin on every grade",
    text: "Country of origin is stated for every product in the catalogue. We do not hide where the material comes from.",
    bold: ["Country of origin is stated"],
    detail: "You can check the origin on any product page, or ask us and we will confirm it in writing.",
  },
  {
    title: "Delivery coordination, not just \u201cex-godown\u201d",
    text: "We arrange and track delivery to your plant anywhere in India and keep you updated until the material arrives.",
    bold: ["anywhere in India", "until the material arrives"],
    detail: "You get dispatch details and updates, and we stay on it until the material reaches your plant.",
  },
  {
    title: "Honest \u201cno\u201d when needed",
    text: "If the grade, volume or timeline is not realistic, we tell you early rather than over-promise.",
    bold: ["we tell you early", "rather than over-promise"],
    detail: "A clear no at the start is worth more than a yes that slips later.",
    feature: true,
  },
];
