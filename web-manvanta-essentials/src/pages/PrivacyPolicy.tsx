import { CONTACT } from "@/data/products";
import { useSeo } from "@/lib/seo";
import { PAGE_META } from "@/data/pageMeta";

/** Plain-language privacy promise, kept to what the site actually does. */
export default function PrivacyPolicy() {
  useSeo(PAGE_META.privacy);
  return (
    <section className="mx-auto max-w-3xl px-5 py-14 lg:px-8">
      <p className="eyebrow text-accent">Privacy</p>
      <h1 className="mt-2 text-4xl font-extrabold text-primary sm:text-5xl">Privacy policy</h1>
      <p className="mt-4 text-[17px] leading-relaxed text-foreground/85">
        Manvanta Essentials is a business-to-business supplier. This page explains, in plain language, what
        details we receive through this website, what we do with them, and what you can ask us to do about it.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-primary">Who we are</h2>
      <p className="mt-3 leading-relaxed text-foreground/85">
        Manvanta Essentials, {CONTACT.address}. Founder: Manthan Mangla. For any privacy question, write to{" "}
        <a href={`mailto:${CONTACT.email}`} className="font-semibold text-primary underline-offset-4 hover:underline">
          {CONTACT.email}
        </a>{" "}
        or call {CONTACT.phone}.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-primary">What we collect</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-foreground/85">
        <li>
          <strong>Enquiry details you give us:</strong> your name, company, phone number, email address,
          delivery city, the products and quantities you ask about, your message and any file you attach.
        </li>
        <li>
          <strong>How you reached us:</strong> the page you sent the enquiry from, and, where your browser
          shares it, the site or search that brought you here. This helps us see which pages are worth improving.
        </li>
        <li>
          <strong>Website usage data:</strong> public pages use Google Analytics 4, which records pages
          visited in a way that does not identify you by name.
        </li>
      </ul>

      <h2 className="mt-10 text-2xl font-extrabold text-primary">What we do with it</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-foreground/85">
        <li>To reply to your enquiry with a quotation, specifications and documents.</li>
        <li>To keep a record of enquiries and orders, so we can serve you consistently.</li>
        <li>To improve the website and our product range.</li>
      </ul>
      <p className="mt-3 leading-relaxed text-foreground/85">
        We do not sell or rent your details, and we do not use them for advertising. Enquiries are stored in our
        private admin panel and sent by email to our founder. Nothing you send is shown publicly on this website.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-primary">Cookies</h2>
      <p className="mt-3 leading-relaxed text-foreground/85">
        The only cookie this website sets is the analytics cookie from Google Analytics 4, on public pages. The
        admin panel is private and is not tracked. You can block analytics cookies in your browser without losing
        any part of the site.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-primary">Your choices under Indian law</h2>
      <p className="mt-3 leading-relaxed text-foreground/85">
        Under the Digital Personal Data Protection Act, 2023, you can ask us to show you the details we hold about
        you, correct them, or erase them. Email us and we will act within a reasonable time. We keep enquiry records
        only as long as they serve the purposes above or a legal requirement.
      </p>

      <h2 className="mt-10 text-2xl font-extrabold text-primary">Other channels</h2>
      <p className="mt-3 leading-relaxed text-foreground/85">
        If you contact us on WhatsApp or by phone, that conversation is also governed by the privacy terms of the
        service you used (for example WhatsApp or your phone operator). We keep a note of business conversations so
        quotations and orders stay consistent.
      </p>

      <p className="mt-10 text-sm text-foreground/60">Last updated: 30 November 2026</p>
    </section>
  );
}
