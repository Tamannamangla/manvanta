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
    title: "Quality Commitment",
    text: "We prioritise sourcing materials that meet customer specifications and agreed quality standards.",
    bold: ["customer specifications", "agreed quality standards"],
    detail: "Specification sheets and COAs are shared with every order.",
    feature: true,
  },
  {
    title: "Supply Chain Reliability",
    text: "We focus on dependable sourcing, organised logistics and timely coordination to support uninterrupted operations.",
    bold: ["uninterrupted operations"],
    detail: "Every grade comes from an established, documented source with a known country of origin.",
  },
  {
    title: "Competitive Pricing",
    text: "We strive to offer commercially competitive rates through efficient sourcing and supplier relationships.",
    bold: ["commercially competitive rates"],
    detail: "Every quote is prepared for your volume and delivery location in India.",
  },
  {
    title: "Transparent Transactions",
    text: "We believe in honest communication, clear commercial terms and transparent business practices.",
    bold: ["clear commercial terms"],
    detail: "Price, lead time and terms are confirmed in writing before dispatch.",
  },
  {
    title: "Timely Delivery",
    text: "We are committed to coordinating deliveries according to mutually agreed schedules and customer requirements.",
    bold: ["mutually agreed schedules"],
    detail: "Delivery dates are agreed upfront, and you are kept updated until the order arrives.",
  },
  {
    title: "Customer-Centric Approach",
    text: "We put customer requirements first through responsive communication and personalised business support.",
    bold: ["customer requirements first"],
    detail: "One point of contact handles your enquiry from first quote to delivery.",
  },
  {
    title: "Procurement Efficiency",
    text: "We simplify the sourcing process through structured procurement, supplier coordination and efficient order management.",
    bold: ["simplify the sourcing process"],
    detail: "Source several ingredient families through one supplier and one conversation.",
  },
  {
    title: "Business Integrity",
    text: "We conduct business with honesty, accountability and professionalism in every transaction.",
    bold: ["honesty, accountability and professionalism"],
    detail: "What we quote is what we deliver, with no hidden charges.",
  },
  {
    title: "Long-Term Partnerships",
    text: "We aim to build lasting business relationships based on mutual trust, consistent engagement and shared growth.",
    bold: ["lasting business relationships"],
    detail: "We plan ahead with regular customers so repeat orders stay consistent.",
  },
  {
    title: "Specification-Driven Sourcing",
    text: "We understand individual customer requirements and focus on sourcing materials that align with their technical and commercial needs.",
    bold: ["technical and commercial needs"],
    detail: "Share your application and target spec, and we will suggest grades that fit.",
    feature: true,
  },
];
