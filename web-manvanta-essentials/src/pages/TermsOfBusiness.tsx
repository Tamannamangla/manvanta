import { useSeo } from "@/lib/seo";
import { PAGE_META } from "@/data/pageMeta";

/** Plain-language terms of business, kept to what the site actually promises. */
export default function TermsOfBusiness() {
  useSeo(PAGE_META.terms);
  return (
    <section className="mx-auto max-w-3xl px-5 py-14 lg:px-8">
      <p className="eyebrow text-accent">Terms</p>
      <h1 className="mt-2 text-4xl font-extrabold text-primary sm:text-5xl">Terms of business</h1>
      <p className="mt-4 text-[17px] leading-relaxed text-foreground/85">
        These terms describe how Manvanta Essentials works with business customers. They are a summary, not a
        replacement for the quotation and invoice agreed for your order — where those documents say something
        different, they apply.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-primary">Who we supply</h2>
      <p className="mt-3 leading-relaxed text-foreground/85">
        We supply businesses only — manufacturers, processors, traders and institutions — within India. We do not
        sell to consumers and we do not export. We are an independent supplier and dealer: unless a page says
        otherwise, we are not the manufacturer and not an authorised representative of any producer.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-primary">Prices and quotations</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-foreground/85">
        <li>Prices are given by quotation only; nothing on this website is an offer at a fixed price.</li>
        <li>A quotation states the price, quantity, packaging, lead time and how long the quotation stands.</li>
        <li>Freight and delivery charges are confirmed with each quotation, for your delivery city.</li>
      </ul>

      <h2 className="mt-10 text-2xl font-extrabold text-primary">Orders, delivery and documents</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-foreground/85">
        <li>An order exists once we confirm it to you in writing (email or WhatsApp message included).</li>
        <li>Delivery is made to the agreed schedule. For Delhi NCR customers, collection from our Budhpur
          address can also be arranged.</li>
        <li>A specification sheet accompanies every quotation on request, and a certificate of analysis is
          provided with the goods as quoted.</li>
        <li>If anything about a delivery is not right, contact us promptly and we will put it right.</li>
      </ul>

      <h2 className="mt-10 text-2xl font-extrabold text-primary">Payment</h2>
      <p className="mt-3 leading-relaxed text-foreground/85">
        Payment terms and any advance are as stated on the quotation and invoice. Regular customers may be offered
        a credit arrangement in writing.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-primary">Product information</h2>
      <p className="mt-3 leading-relaxed text-foreground/85">
        Descriptions, origins and applications on this website and in our documents are given in good faith from
        our producers' information. You remain responsible for confirming that a grade suits your recipe, process
        and legal requirements before use. Brand names of the products we supply belong to their owners.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-primary">Governing law</h2>
      <p className="mt-3 leading-relaxed text-foreground/85">
        These terms and our dealings are governed by Indian law, and the courts of Delhi have jurisdiction.
      </p>

      <p className="mt-10 text-sm text-foreground/60">Last updated: 30 November 2026</p>
    </section>
  );
}
