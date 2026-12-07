import type { ReactNode } from "react";
import { Link } from "@/lib/router";
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Phone } from "lucide-react";
import { CONTACT, itemLabel } from "@/data/products";
import { GUIDES_AUTHOR, guideGrades, type BuyerGuide } from "@/data/buyerGuides";
import { ingredientsForItem } from "@/data/ingredients";
import { sectorsForItems } from "@/data/landings";
import type { CatItem } from "@/data/landingKit";
import { AddToQuoteButton } from "@/components/buyer/QuoteList";
import { Reveal } from "@/components/motion";
import { SectionHead } from "@/components/home/SectionHead";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/** Written out by hand so the build and the browser always print the same date. */
const longDate = (iso: string) => {
  const [yy, mm, dd] = iso.split("-").map(Number);
  return `${dd} ${MONTHS[mm - 1]} ${yy}`;
};

export interface MoreCard {
  to: string;
  eyebrow: string;
  name: string;
}

/**
 * Shared layout for buyer guides and application pages: breadcrumb, quick answer, table, detail,
 * grades, FAQs, enquiry CTA, then the page's own link sections and a "more" grid.
 */
export function ArticleView({
  article,
  hub,
  eyebrow,
  updated,
  gradesTitle,
  links,
  more,
}: {
  article: BuyerGuide;
  hub: { to: string; label: string };
  eyebrow: string;
  updated: string;
  gradesTitle: string;
  /** Link sections between the CTA and the "more" grid (industries, guides, applications). */
  links: ReactNode;
  more: { title: string; cards: MoreCard[]; all: MoreCard };
}) {
  const grades = guideGrades(article);
  let idx = 1;
  const n = () => String(++idx).padStart(2, "0");

  return (
    <>
      <div className="border-b border-rule">
        <nav aria-label="Breadcrumb" className="mx-auto flex max-w-7xl items-center gap-2 px-5 py-4 text-[15px] lg:px-8">
          <Link to="/" className="flex shrink-0 items-center gap-1 font-semibold text-primary hover:underline">
            <ChevronLeft className="h-4 w-4" aria-hidden /> Home
          </Link>
          <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden />
          <Link to={hub.to} className="shrink-0 whitespace-nowrap font-semibold text-primary hover:underline">
            {hub.label}
          </Link>
          <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden />
          <span aria-current="page" className="min-w-0 truncate font-semibold text-foreground">
            {article.name}
          </span>
        </nav>
      </div>

      <article>
        {/* Hero + quick answer */}
        <section aria-labelledby="guide-title" className="bg-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-14 pt-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:px-8 lg:pb-20 lg:pt-16">
            <div>
              <p className="eyebrow flex items-center gap-3 text-[hsl(209_26%_42%)]">
                <span className="h-px w-8 bg-primary/40" aria-hidden />
                {eyebrow} · {article.topic}
              </p>
              <h1
                id="guide-title"
                className="mt-6 text-[34px] font-extrabold leading-[1.06] tracking-[-0.03em] text-primary sm:text-[44px] lg:text-[52px]"
              >
                {article.h1}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/80">{article.lead}</p>
              <p className="mt-6 text-[14px] text-muted-foreground">
                By <span className="font-semibold text-foreground">{GUIDES_AUTHOR}</span>, Manvanta Essentials ·{" "}
                Updated <time dateTime={updated}>{longDate(updated)}</time>
              </p>
            </div>

            <aside
              aria-labelledby="answer-title"
              className="relative self-start overflow-hidden rounded-md bg-primary p-7 text-white lg:p-9"
            >
              <span className="absolute inset-y-0 left-0 w-1.5 bg-accent" aria-hidden />
              <h2 id="answer-title" className="eyebrow text-accent">
                Quick answer
              </h2>
              <p className="mt-4 text-[18px] leading-relaxed text-white/95">{article.answer}</p>
              <Link
                to="/contact"
                className="group mt-7 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-[15px] font-bold text-primary transition-colors hover:bg-[hsl(210_80%_80%)]"
              >
                Ask for a grade suggestion
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </aside>
          </div>
        </section>

        {/* Comparison table */}
        <section aria-labelledby="compare-title" className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHead index="01" label="Compared" id="compare-title" title={article.table.caption} />
          <Reveal eager>
            <div className="mt-8 overflow-x-auto rounded-md border border-rule md:ml-[200px] lg:ml-[240px]">
              <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
                <caption className="sr-only">{article.table.caption}</caption>
                <thead>
                  <tr className="bg-paper">
                    {article.table.head.map((h, k) => (
                      <th key={k} scope="col" className="border-b border-rule px-4 py-3 font-display font-bold text-primary">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {article.table.rows.map((r) => (
                    <tr key={r[0]} className="border-b border-rule last:border-b-0">
                      {r.map((c, k) =>
                        k === 0 ? (
                          <th key={k} scope="row" className="px-4 py-3 align-top font-semibold text-primary">
                            {c}
                          </th>
                        ) : (
                          <td key={k} className="px-4 py-3 align-top text-foreground/85">
                            {c}
                          </td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </section>

        <SourceBox grades={grades} from={`guide:${article.slug}`} />

        {/* Step-by-step method */}
        {article.howTo && (
          <section aria-labelledby="howto-title" className="mx-auto max-w-7xl px-5 pt-20 lg:px-8">
            <SectionHead index={n()} label="Step by step" id="howto-title" title={article.howTo.name} />
            <Reveal>
              <ol className="mt-8 max-w-3xl space-y-5 md:ml-[200px] lg:ml-[240px]" data-testid="guide-howto">
                {article.howTo.steps.map((st, k) => (
                  <li key={st.name} className="flex gap-4">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-display text-[15px] font-bold text-white"
                      aria-hidden
                    >
                      {k + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-[17px] font-bold text-primary">{st.name}</h3>
                      <p className="mt-1 text-[16px] leading-relaxed text-foreground/85">{st.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </section>
        )}

        {/* Detail */}
        {article.sections.map((s) => (
          <section key={s.title} aria-label={s.title} className="mx-auto max-w-7xl px-5 pt-20 lg:px-8">
            <SectionHead index={n()} label={article.topic} title={s.title} />
            <Reveal>
              <div className="mt-8 max-w-3xl space-y-5 md:ml-[200px] lg:ml-[240px]">
                {s.paras.map((p) => (
                  <p key={p.slice(0, 24)} className="text-[17px] leading-relaxed text-foreground/85">
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>
          </section>
        ))}

        {/* Official sources */}
        {article.sources && article.sources.length > 0 && (
          <section aria-labelledby="sources-title" className="mx-auto max-w-7xl px-5 pt-20 lg:px-8">
            <SectionHead
              index={n()}
              label="Check the source"
              id="sources-title"
              title="Official sources"
              intro="Rules change. Always confirm against the current official text."
            />
            <Reveal>
              <ul className="mt-8 border-t border-primary md:ml-[200px] lg:ml-[240px]">
                {article.sources.map((s) => (
                  <li key={s.url}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 border-b border-rule py-3 pr-1 font-semibold text-primary transition-colors hover:bg-paper sm:px-2"
                    >
                      <span className="min-w-0">{s.label}</span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[hsl(209_26%_45%)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>
        )}

        {/* Grades */}
        {grades.length > 0 && (
          <section id="grades" aria-labelledby="grades-title" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-20 lg:px-8">
            <SectionHead
              index={n()}
              label="Grades we supply"
              id="grades-title"
              title={gradesTitle}
              intro="Each grade shows its country of origin. Specifications are shared on request."
            />
            <Reveal>
              <ul className="mt-8 grid grid-cols-1 border-t border-primary sm:grid-cols-2 md:ml-[200px] lg:ml-[240px]">
                {grades.map((i) => (
                  <li key={i.id} className="min-w-0">
                    <Link
                      to={`/product/${i.id}`}
                      className="group flex items-center justify-between gap-3 border-b border-rule py-3 pr-1 transition-colors hover:bg-paper sm:px-2"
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
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>
        )}

        {/* FAQ */}
        <section aria-labelledby="faq-title" className="mx-auto max-w-7xl px-5 pt-20 lg:px-8">
          <SectionHead index={n()} label="Questions" id="faq-title" title="Frequently asked questions" />
          <Reveal>
            <div className="mt-8 border-t border-primary md:ml-[200px] lg:ml-[240px]">
              {article.faqs.map((f) => (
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
      </article>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 pt-16 lg:px-8">
        <div className="flex flex-col gap-4 rounded-md border border-rule bg-paper p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-[20px] font-bold text-primary">Need a quotation or specifications for these grades?</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center gap-2 rounded-md border border-primary/25 bg-white px-5 py-3 text-[15px] font-bold text-primary transition hover:border-primary"
            >
              <Phone className="h-4 w-4" aria-hidden /> <span className="tabular">{CONTACT.phone}</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-[15px] font-bold text-white transition hover:bg-[hsl(210_23%_22%)]"
            >
              Request a quotation <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {links}

      {/* More */}
      <section aria-labelledby="more-title" className="mx-auto max-w-7xl px-5 pt-16 lg:px-8">
        <h2 id="more-title" className="eyebrow border-t border-rule pt-6 text-[hsl(209_26%_42%)]">
          {more.title}
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-4">
          {[...more.cards, more.all].map((c) => (
            <li key={c.to}>
              <Link
                to={c.to}
                className="group flex h-full flex-col justify-between gap-6 rounded-md border border-rule p-6 transition-colors hover:border-primary hover:bg-paper"
              >
                <span>
                  <span className="eyebrow block text-[hsl(209_26%_42%)]">{c.eyebrow}</span>
                  <span className="mt-2 block font-display text-[19px] font-bold leading-snug text-primary">{c.name}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 text-[hsl(209_26%_45%)] group-hover:text-primary" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

/**
 * "Source this ingredient": straight after the comparison table, the first few grades the article
 * covers, each with its product page, a one-click enquiry prefilled with that grade and the quote
 * list, plus the ingredient pages that hold every grade.
 */
function SourceBox({ grades, from }: { grades: CatItem[]; from: string }) {
  if (!grades.length) return null;
  const shown = grades.slice(0, 4);
  const pages = [...new Map(shown.flatMap((i) => ingredientsForItem(i.id)).map((l) => [l.slug, l])).values()].slice(0, 3);
  const sector = sectorsForItems(grades.map((i) => i.id))[0];
  return (
    <section aria-labelledby="source-title" className="mx-auto max-w-7xl px-5 pt-12 lg:px-8">
      <div className="rounded-md border border-rule bg-paper p-5 sm:p-6 md:ml-[200px] lg:ml-[240px]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 id="source-title" className="eyebrow text-[hsl(209_26%_42%)]">
            Source this ingredient
          </h2>
          <p className="text-[14px] text-muted-foreground">Supplied across India · written quotation within 24 hours</p>
        </div>
        <ul className="mt-4 border-t border-primary">
          {shown.map((i) => (
            <li key={i.id} className="flex flex-col gap-3 border-b border-rule py-3 sm:flex-row sm:items-center sm:justify-between">
              <Link to={`/product/${i.id}`} className="group min-w-0">
                <span className="block truncate font-semibold text-primary group-hover:underline">{itemLabel(i)}</span>
                <span className="block truncate text-[13px] text-muted-foreground">
                  {[i.category.name, i.origin ? `Origin: ${i.origin}` : i.grade].filter(Boolean).join(" · ")}
                </span>
              </Link>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <Link
                  to={`/contact?product=${encodeURIComponent(i.id)}`}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-primary px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[hsl(210_23%_22%)]"
                >
                  Enquire about this grade <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
                <AddToQuoteButton id={i.id} from={from} compact />
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px]">
          {grades.length > shown.length && (
            <a href="#grades" className="font-bold text-primary hover:underline">
              See all {grades.length} grades
            </a>
          )}
          {pages.map((l) => (
            <Link key={l.slug} to={`/${l.slug}`} className="inline-flex items-center gap-1 font-bold text-primary hover:underline">
              Supplier page: {l.name} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          ))}
        </div>
        {sector && (
          <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
            These grades are part of our{" "}
            <Link to={`/${sector.slug}`} className="font-semibold text-primary underline-offset-4 hover:underline">
              {sector.name.toLowerCase()} supply
            </Link>
            , with every family, origin and document in one place.
          </p>
        )}
      </div>
    </section>
  );
}
