import { useState } from "react";
import { Link } from "@/lib/router";
import { useLocation } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, ExternalLink, FileText, MapPin, Phone } from "lucide-react";
import { CONTACT, itemLabel } from "@/data/products";
import { INGREDIENTS, getLanding, sectorsForItems } from "@/data/landings";
import { readingLinks } from "@/data/ingredients";
import { getTool } from "@/data/tools";
import { AddToQuoteButton } from "@/components/buyer/QuoteList";
import { DocumentRequestButton } from "@/components/buyer/DocumentRequest";
import { IngredientLinks } from "@/components/buyer/IngredientLinks";
import { getProductImage } from "@/data/productImages";
import { landingMeta, relatedOf } from "@/data/pageMeta";
import { Reveal } from "@/components/motion";
import { SectionHead, LineLink } from "@/components/home/SectionHead";
import { GuideLinks, PageLinks } from "@/components/GuideLinks";
import { applicationsForIndustry } from "@/data/applications";
import { guidesForFamilies } from "@/data/buyerGuides";
import { useSeo } from "@/lib/seo";
import { cn } from "@/lib/utils";
import NotFound from "./NotFound";

const SHOWN = 8;

/** Landing page: sectors, industries (/industries/*) and locations (/locations/*). */
export default function Landing() {
  const { pathname } = useLocation();
  const landing = getLanding(pathname.replace(/^\/|\/$/g, ""));
  useSeo(landing ? landingMeta(landing) : null);
  const [open, setOpen] = useState<Record<string, boolean>>({});

  if (!landing) return <NotFound />;

  const total = landing.sections.reduce((n, s) => n + s.items.length, 0);
  const others = relatedOf(landing);
  const lead = landing.sections[0]?.items[0];
  const n = (k: number) => String(k).padStart(2, "0");
  const step = landing.areas ? 1 : 0;
  const gradeIds = [...new Set(landing.sections.flatMap((s) => s.items.map((i) => i.id)))];
  const ingredient = landing.kind === "ingredient";
  const reading = ingredient ? readingLinks(landing, (s) => getTool(s)?.name) : [];
  const industryIngredients =
    landing.kind === "industry" ? INGREDIENTS.filter((x) => x.industries.some((i) => i.to === `/${landing.slug}`)) : [];
  // Sector pages (food ingredients, chemicals) link every ingredient page whose grades they list.
  const sectorIngredients =
    landing.kind === "sector"
      ? INGREDIENTS.filter((x) => x.sections.some((s) => s.items.some((i) => gradeIds.includes(i.id))))
      : [];
  const industrySectors = landing.kind === "industry" ? sectorsForItems(gradeIds) : [];

  return (
    <>
      <div className="border-b border-rule">
        <nav aria-label="Breadcrumb" className="mx-auto flex max-w-7xl items-center gap-2 px-5 py-4 text-[15px] lg:px-8">
          <Link to="/" className="flex items-center gap-1 font-semibold text-primary hover:underline">
            <ChevronLeft className="h-4 w-4" aria-hidden /> Home
          </Link>
          <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden />
          {landing.parent && (
            <>
              <Link to={landing.parent.path} className="font-semibold text-primary hover:underline">
                {landing.parent.name}
              </Link>
              <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden />
            </>
          )}
          <span aria-current="page" className="font-semibold text-foreground">
            {landing.name}
          </span>
        </nav>
      </div>

      {/* Hero */}
      <section aria-labelledby="landing-title" className="relative bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-14 pt-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14 lg:px-8 lg:pb-20 lg:pt-16">
          <div>
            <p className="eyebrow flex items-center gap-3 text-[hsl(209_26%_42%)]">
              <span className="h-px w-8 bg-primary/40" aria-hidden />
              {landing.eyebrow}
            </p>
            <h1
              id="landing-title"
              className="mt-6 text-[38px] font-extrabold leading-[1.04] tracking-[-0.03em] text-primary sm:text-[50px] lg:text-[60px]"
            >
              {landing.h1}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/80">{landing.lead}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-[hsl(210_23%_22%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Request a quotation <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center gap-2 rounded-md border border-primary/25 bg-white px-6 py-3.5 text-[15px] font-bold text-primary transition hover:border-primary"
              >
                <Phone className="h-4 w-4" aria-hidden /> <span className="tabular">{CONTACT.phone}</span>
              </a>
              <DocumentRequestButton
                options={gradeIds}
                className="inline-flex items-center gap-2 rounded-md px-2 py-3.5 text-[15px] font-bold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <FileText className="h-4 w-4" aria-hidden /> Request COA / TDS
              </DocumentRequestButton>
            </div>
          </div>

          <figure className="relative hidden lg:block">
            {lead && (
              <img
                src={getProductImage(lead, lead.category)}
                alt={`${itemLabel(lead)}, supplied by Manvanta Essentials${landing.kind === "location" ? ` to manufacturers in ${landing.name}` : ""}`}
                width={1200}
                height={800}
                className="aspect-[5/4] w-full rounded-md bg-paper object-cover"
              />
            )}
            <figcaption className="mt-3 grid grid-cols-2 border-t border-rule pt-3">
              <span>
                <span className="eyebrow block text-[hsl(209_26%_42%)]">Grades</span>
                <span className="tabular font-display text-[32px] font-extrabold leading-none text-primary">{total}</span>
              </span>
              <span className="border-l border-rule pl-5">
                <span className="eyebrow block text-[hsl(209_26%_42%)]">Groups</span>
                <span className="tabular font-display text-[32px] font-extrabold leading-none text-primary">
                  {landing.sections.length}
                </span>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Intro */}
      <section aria-labelledby="overview-title" className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHead index="01" label="Overview" id="overview-title" title={landing.overviewTitle ?? `About our ${landing.name.toLowerCase()}`} />
        <Reveal eager>
          <div className="mt-8 grid gap-6 md:ml-[200px] md:grid-cols-2 lg:ml-[240px]">
            {landing.intro.map((p) => (
              <p key={p.slice(0, 24)} className="text-[17px] leading-relaxed text-foreground/85">
                {p}
              </p>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Range */}
      <section aria-labelledby="range-title" className="mx-auto max-w-7xl px-5 pt-20 lg:px-8">
        <SectionHead
          index="02"
          label="The range"
          id="range-title"
          title="What we supply"
          intro="Open a grade for its overview, applications, typical specifications and, where we hold it, its country of origin."
        />
        <div className="mt-10 space-y-12">
          {landing.sections.map((s) => {
            const expanded = open[s.title] || s.items.length <= SHOWN;
            const items = expanded ? s.items : s.items.slice(0, SHOWN);
            return (
              <Reveal key={s.title}>
                <div className="grid grid-cols-1 gap-6 border-t border-primary pt-6 lg:grid-cols-[320px_1fr] lg:gap-10">
                  <div className="min-w-0">
                    <h3 className="font-display text-[24px] font-bold leading-tight text-primary">{s.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{s.text}</p>
                    <Link to={`/products/${s.family.slug}`} className="group mt-4 inline-flex">
                      <LineLink>
                        {s.family.name} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                      </LineLink>
                    </Link>
                  </div>
                  <div className="min-w-0">
                    <ul className="grid grid-cols-1 sm:grid-cols-2">
                      {items.map((i) => (
                        <li key={i.id} className="flex min-w-0 items-center gap-2 border-b border-rule sm:pr-2">
                          <Link
                            to={`/product/${i.id}`}
                            className="group flex min-w-0 flex-1 items-center justify-between gap-3 py-3 pr-1 transition-colors hover:bg-paper sm:px-2"
                          >
                            <span className="min-w-0">
                              <span className="block truncate font-semibold text-primary">{itemLabel(i)}</span>
                              <span className="block truncate text-[13px] text-muted-foreground">
                                {i.origin ? `Origin: ${i.origin}` : (i.grade ?? "Food grade")}
                              </span>
                            </span>
                            <ArrowUpRight
                              className="h-4 w-4 shrink-0 text-[hsl(209_26%_45%)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                              aria-hidden
                            />
                          </Link>
                          <AddToQuoteButton id={i.id} compact from="landing" className="shrink-0" />
                        </li>
                      ))}
                    </ul>
                    {!expanded && (
                      <button
                        type="button"
                        onClick={() => setOpen((o) => ({ ...o, [s.title]: true }))}
                        className="eyebrow mt-4 text-primary hover:underline"
                      >
                        Show all {s.items.length} grades
                      </button>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Industries */}
      <section aria-labelledby="industries-title" className="mx-auto max-w-7xl px-5 pt-20 lg:px-8">
        <SectionHead index="03" label="Industries" id="industries-title" title={landing.industriesTitle ?? "Industries we serve"} />
        <Reveal>
          <ul className="mt-10 grid border-t border-rule sm:grid-cols-2 lg:grid-cols-3">
            {landing.industries.map((x) => (
              <li key={x.name} className="border-b border-rule py-6 sm:pr-8">
                <h3 className="font-display text-[19px] font-bold text-primary">
                  {x.to ? (
                    <Link to={x.to} className="group inline-flex items-center gap-1.5 hover:underline">
                      {x.name}
                      <ArrowUpRight className="h-4 w-4 text-[hsl(209_26%_45%)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  ) : (
                    x.name
                  )}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{x.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Areas served (location pages) */}
      {landing.areas && (
        <section aria-labelledby="areas-title" className="mx-auto max-w-7xl px-5 pt-20 lg:px-8">
          <SectionHead
            index="04"
            label="Areas"
            id="areas-title"
            title={landing.areas.title}
            intro="We supply from Delhi. Delivery time depends on your location. We confirm it with your quotation."
          />
          <Reveal>
            <ul className="mt-8 flex flex-wrap gap-2.5 md:ml-[200px] lg:ml-[240px]">
              {landing.areas.list.map((a) => (
                <li
                  key={a}
                  className="inline-flex items-center gap-2 rounded-full border border-rule bg-paper px-4 py-2 text-[15px] font-semibold text-primary"
                >
                  <MapPin className="h-4 w-4 text-[hsl(209_26%_45%)]" aria-hidden />
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      )}

      {/* Why us */}
      <section aria-labelledby="why-title" className="mx-auto max-w-7xl px-5 pt-20 lg:px-8">
        <SectionHead
          index={n(4 + step)}
          label="Why Manvanta"
          id="why-title"
          title="Why buy from Manvanta Essentials"
          action={
            <Link to="/why-manvanta" className="group inline-flex">
              <LineLink>
                Our 10 commitments <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </LineLink>
            </Link>
          }
        />
        <Reveal>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-md border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
            {landing.points.map((p, n) => (
              <li key={p.title} className="bg-white p-6">
                <span className="eyebrow tabular text-[hsl(209_26%_42%)]">{String(n + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-[18px] font-bold leading-snug text-primary">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{p.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="mx-auto max-w-7xl px-5 pt-20 lg:px-8">
        <SectionHead index={n(5 + step)} label="Questions" id="faq-title" title="Frequently asked questions" />
        <Reveal>
          <div className="mt-8 border-t border-primary md:ml-[200px] lg:ml-[240px]">
            {landing.faqs.map((f) => (
              <details key={f.q} className="group border-b border-rule">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-[18px] font-bold text-primary [&::-webkit-details-marker]:hidden">
                  <h3>{f.q}</h3>
                  <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <p className="max-w-3xl pb-5 text-[16px] leading-relaxed text-foreground/80">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </section>

      {ingredient && <PageLinks title="Guides, applications and tools" links={reading} className="pt-20" />}
      {(ingredient || landing.kind === "location") && (
        <>
          {!!landing.sources?.length && (
            <section aria-labelledby="sources-title" className="mx-auto max-w-7xl px-5 pt-16 lg:px-8">
              <h2 id="sources-title" className="eyebrow border-t border-rule pt-6 text-[hsl(209_26%_42%)]">
                Official sources
              </h2>
              <ul className="mt-4 space-y-2">
                {landing.sources.map((s) => (
                  <li key={s.url}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[15px] font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      {s.label} <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
                {landing.kind === "location"
                  ? "Industrial areas and food parks on this page are named from these official sources."
                  : "Legal limits and labelling rules are set by FSSAI. Check the current official text for your product category."}
              </p>
            </section>
          )}
        </>
      )}

      {landing.kind === "sector" && (
        <IngredientLinks pages={sectorIngredients} title="Supplier pages by ingredient" className="pt-16" />
      )}

      {landing.kind === "industry" && (
        <IngredientLinks pages={industryIngredients} title={`Ingredient pages for ${landing.name.toLowerCase()}`} className="pt-16" />
      )}

      {landing.kind === "industry" && industrySectors.length > 0 && (
        <section aria-label="Supply ranges" className="mx-auto max-w-7xl px-5 pt-12 lg:px-8">
          <p className="max-w-3xl border-t border-rule pt-6 text-[16px] leading-relaxed text-foreground/80">
            The grades above come from our{" "}
            {industrySectors.map((s, k) => (
              <span key={s.slug}>
                {k > 0 && (k === industrySectors.length - 1 ? " and " : ", ")}
                <Link to={`/${s.slug}`} className="font-semibold text-primary underline-offset-4 hover:underline">
                  {s.name.toLowerCase()}
                </Link>
              </span>
            ))}{" "}
            {industrySectors.length > 1 ? "ranges" : "range"}. Each range page lists every family we supply, with origins,
            documents and how to order from Delhi.
          </p>
        </section>
      )}

      {landing.kind !== "location" && (
        <GuideLinks
          guides={guidesForFamilies(landing.sections.map((s) => s.family.slug))}
          title={`Buyer guides for ${landing.name.toLowerCase()}`}
          className="pt-20"
        />
      )}

      {landing.kind === "industry" && (
        <PageLinks
          title={`Applications in ${landing.name.toLowerCase()}`}
          links={applicationsForIndustry(landing.slug).map((a) => ({
            to: `/applications/${a.slug}`,
            eyebrow: `Application · ${a.topic}`,
            name: a.name,
          }))}
          className="pt-16"
        />
      )}

      {/* Other sectors */}
      <section aria-labelledby="more-title" className="mx-auto max-w-7xl px-5 pt-20 lg:px-8">
        <h2 id="more-title" className="eyebrow border-t border-rule pt-6 text-[hsl(209_26%_42%)]">
          {landing.relatedTitle
            ? landing.relatedTitle
            : landing.kind === "location"
            ? "Nearby locations"
            : landing.kind === "industry"
              ? "Related industries"
              : ingredient
                ? "Related ingredients"
                : "Also from Manvanta Essentials"}
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {others.map((l) => (
            <li key={l.slug}>
              <Link
                to={`/${l.slug}`}
                className={cn(
                  "group flex h-full flex-col justify-between gap-6 rounded-md border border-rule p-6 transition-colors hover:border-primary hover:bg-paper",
                )}
              >
                <span>
                  <span className="block font-display text-[20px] font-bold text-primary">{l.name}</span>
                  <span className="mt-2 block text-[14px] leading-relaxed text-muted-foreground">{l.lead}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 text-[hsl(209_26%_45%)] group-hover:text-primary" aria-hidden />
              </Link>
            </li>
          ))}
          <li>
            <Link
              to={landing.kind === "location" ? "/locations" : landing.kind === "industry" ? "/industries" : ingredient ? "/ingredients" : "/products"}
              className="group flex h-full flex-col justify-between gap-6 rounded-md border border-rule p-6 transition-colors hover:border-primary hover:bg-paper"
            >
              <span>
                <span className="block font-display text-[20px] font-bold text-primary">
                  {landing.kind === "location"
                    ? "All locations"
                    : landing.kind === "industry"
                      ? "All industries"
                      : ingredient
                        ? "All ingredients"
                        : "Full catalogue"}
                </span>
                <span className="mt-2 block text-[14px] leading-relaxed text-muted-foreground">
                  {landing.kind === "location"
                    ? "Every city and state we supply from Delhi."
                    : landing.kind === "industry"
                      ? "Ingredients for bakery, dairy, beverages, sweets, nutrition, plant-based foods, food processing and pharma."
                      : ingredient
                        ? "Every ingredient page, with all the grades we supply of each."
                        : "Search every grade by name, application and origin."}
                </span>
              </span>
              <ArrowUpRight className="h-5 w-5 text-[hsl(209_26%_45%)] group-hover:text-primary" aria-hidden />
            </Link>
          </li>
        </ul>
      </section>

      {/* Closing call to action */}
      <section aria-labelledby="cta-title" className="mx-auto max-w-7xl px-5 pt-16 lg:px-8">
        <div className="flex flex-col gap-5 rounded-md border border-rule bg-paper p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <h2 id="cta-title" className="font-display text-[22px] font-bold leading-snug text-primary">
              Ready to price {landing.name.toLowerCase()}?
            </h2>
            <p className="mt-1.5 text-[15px] text-muted-foreground">
              Tell us the grade and delivery city. We reply within 24 hours with pricing, availability and documents.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-[15px] font-bold text-white transition hover:bg-[hsl(210_23%_22%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Get a quote <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <DocumentRequestButton options={gradeIds} />
          </div>
        </div>
      </section>
    </>
  );
}
