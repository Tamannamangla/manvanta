import { useState } from "react";
import { useSearchParams } from "@/lib/useSearchParams";
import { Building2, CheckCircle2, Headset, Linkedin, Mail, MapPin, Phone, Star, Store } from "lucide-react";
import { CONTACT, ORDER_TERMS, getCategory, getItem, itemLabel } from "@/data/products";
import { FullQuoteForm, type QuoteLine } from "@/components/QuoteForm";
import { FloatingShapes, Reveal } from "@/components/motion";
import { DocumentRequestForm } from "@/components/buyer/DocumentRequest";
import { useSeo } from "@/lib/seo";
import { PAGE_META } from "@/data/pageMeta";

export default function Contact() {
  const [params] = useSearchParams();
  const initial = params.get("product");
  const documents = params.get("type") === "documents";
  useSeo(PAGE_META.contact);
  const [lines, setLines] = useState<QuoteLine[]>([
    { slug: getItem(initial)?.id ?? getCategory(initial ?? undefined)?.items[0]?.id ?? "", qty: "" },
  ]);
  const selected = lines.filter((l) => l.slug);

  return (
    <>
      <section className="hero-wash relative overflow-hidden">
        <FloatingShapes />
        <div className="relative mx-auto max-w-7xl px-5 py-12 lg:px-8">
          <Reveal eager>
            <h1 className="text-[42px] font-extrabold leading-tight text-primary sm:text-[56px]">Request a quote</h1>
            <p className="mt-3 max-w-xl text-lg text-foreground/85">
              {documents
                ? "Need a COA, TDS or MSDS first? Request the documents below, or ask for pricing further down."
                : "Tell us what you need and where to deliver in India — we'll get back with clear, fair pricing."}
            </p>
          </Reveal>
        </div>
      </section>

      {documents && (
        <section id="documents" className="mx-auto max-w-7xl px-5 pt-12 lg:px-8" aria-labelledby="doc-title">
          <div className="card-raised max-w-3xl p-6 md:p-8">
            <h2 id="doc-title" className="text-2xl font-extrabold text-primary md:text-3xl">
              Request COA, TDS or MSDS
            </h2>
            <p className="mb-6 mt-2 text-[15px] text-foreground/80">Choose the documents and the grade. We reply within 24 hours.</p>
            <DocumentRequestForm productId={getItem(initial)?.id} idPrefix="cdoc" />
          </div>
        </section>
      )}

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-[1.5fr_1fr] lg:px-8">
        <Reveal>
          <FullQuoteForm lines={lines} setLines={setLines} />
        </Reveal>

        <div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-border bg-secondary p-6">
              <h2 className="font-display text-lg font-extrabold text-primary">Your selection</h2>
              {selected.length ? (
                <ul className="mt-4 space-y-3">
                  {selected.map((l, i) => {
                    const p = getItem(l.slug);
                    if (!p) return null;
                    return (
                      <li key={i} className="flex items-center gap-3 rounded-xl bg-white p-2 pr-4">
                        <img src={p.category.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                        <span className="flex-1 text-sm">
                          <span className="block text-xs text-muted-foreground">{p.category.name}</span>
                          <span className="font-semibold">{itemLabel(p)}</span>
                        </span>
                        <span className="text-sm font-bold text-primary">{l.qty ? `${l.qty} kg` : "—"}</span>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-muted-foreground">Choose products in the form to see them here.</p>
              )}
              <ul className="mt-5 space-y-2 border-t border-primary/10 pt-5 text-sm font-medium">
                {["Reply within 24 hours", "Fair, transparent pricing", "Timely, scheduled delivery"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-leaf" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
              <dl className="mt-5 space-y-3 border-t border-primary/10 pt-5 text-sm" aria-label="Ordering terms">
                {(
                  [
                    ["Order quantity", ORDER_TERMS.quantity],
                    ["Dispatch", ORDER_TERMS.dispatch],
                    ["Delivery", ORDER_TERMS.delivery],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs font-bold uppercase tracking-widest text-primary">{k}</dt>
                    <dd className="mt-0.5 leading-snug text-foreground/85">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <address className="card-raised space-y-4 p-6 not-italic">
              <h2 className="font-display text-lg font-extrabold text-primary">Contact us</h2>
              <p className="flex items-start gap-3 font-medium">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                <a href={CONTACT.mapsHref} target="_blank" rel="noreferrer" className="hover:text-primary">
                  {CONTACT.addressLines[0]}
                  <br />
                  {CONTACT.addressLines[1]}
                </a>
              </p>
              <p className="flex items-center gap-3 font-medium">
                <Mail className="h-5 w-5 text-primary" aria-hidden />
                <a href={`mailto:${CONTACT.email}`} className="hover:text-primary">
                  {CONTACT.email}
                </a>
              </p>
              <p className="flex items-center gap-3 font-medium">
                <Phone className="h-5 w-5 text-primary" aria-hidden />
                <a href={CONTACT.phoneHref} className="hover:text-primary">
                  {CONTACT.phone}
                </a>
              </p>
              <p className="flex items-center gap-3 font-medium">
                <Linkedin className="h-5 w-5 text-primary" aria-hidden />
                <a href={CONTACT.linkedinHref} target="_blank" rel="noreferrer" className="hover:text-primary">
                  {CONTACT.linkedinLabel}
                </a>
              </p>
              <p className="flex items-center gap-3 font-medium">
                <Star className="h-5 w-5 text-leaf" aria-hidden />
                <a href={CONTACT.googleReviewHref} target="_blank" rel="noreferrer" className="hover:text-primary">
                  Rate us on Google
                </a>
              </p>
              <p className="flex items-center gap-3 font-medium">
                <Building2 className="h-5 w-5 text-primary" aria-hidden />
                <a href={CONTACT.mapsHref} target="_blank" rel="noreferrer" className="hover:text-primary">
                  Google Business Profile
                </a>
              </p>
              <p className="flex items-center gap-3 font-medium">
                <Store className="h-5 w-5 text-primary" aria-hidden />
                <a href={CONTACT.indiamartHref} target="_blank" rel="noreferrer" className="hover:text-primary">
                  IndiaMART
                </a>
              </p>
              <p className="flex items-center gap-3 font-medium">
                <Headset className="h-5 w-5 text-leaf" aria-hidden /> {CONTACT.reply}
              </p>
            </address>
          </Reveal>
        </div>
      </section>
    </>
  );
}
