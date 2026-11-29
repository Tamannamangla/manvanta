import { Link } from "@/lib/router";
import { useLocation } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Phone } from "lucide-react";
import { CONTACT, itemLabel } from "@/data/products";
import { GUIDES_AUTHOR, GUIDES_UPDATED, getBuyerGuide, guideFamilies, guideGrades, relatedGuides } from "@/data/buyerGuides";
import { LANDINGS } from "@/data/landings";
import { PageLinks } from "@/components/GuideLinks";
import { guideMeta } from "@/data/pageMeta";
import { Reveal } from "@/components/motion";
import { SectionHead } from "@/components/home/SectionHead";
import { useSeo } from "@/lib/seo";
import NotFound from "./NotFound";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const [yy, mm, dd] = GUIDES_UPDATED.split("-").map(Number);
// Written out by hand so the build and the browser always print the same date.
const updated = `${dd} ${MONTHS[mm - 1]} ${yy}`;

/** A buyer guide (/guides/<slug>): quick answer, comparison table, detail, grades and FAQs. */
export default function GuidePage() {
  const { pathname } = useLocation();
  const guide = getBuyerGuide(pathname.replace(/^\/guides\/|\/$/g, ""));
  useSeo(guide ? guideMeta(guide) : null);

  if (!guide) return <NotFound />;

  const grades = guideGrades(guide);
  const more = relatedGuides(guide);
  // Industry pages that stock this guide's families, best overlap first.
  const fams = guideFamilies(guide);
  const industries = LANDINGS.filter((l) => l.kind === "industry")
    .map((l) => ({ l, score: l.sections.filter((s) => fams.has(s.family.slug)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ l }) => ({ to: `/${l.slug}`, eyebrow: "Industry", name: l.name }));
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
          <Link to="/guides" className="shrink-0 whitespace-nowrap font-semibold text-primary hover:underline">
            Buyer guides
          </Link>
          <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden />
          <span aria-current="page" className="min-w-0 truncate font-semibold text-foreground">
            {guide.name}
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
                Buyer guide · {guide.topic}
              </p>
              <h1
                id="guide-title"
                className="mt-6 text-[34px] font-extrabold leading-[1.06] tracking-[-0.03em] text-primary sm:text-[44px] lg:text-[52px]"
              >
                {guide.h1}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/80">{guide.lead}</p>
              <p className="mt-6 text-[14px] text-muted-foreground">
                By <span className="font-semibold text-foreground">{GUIDES_AUTHOR}</span>, Manvanta Essentials ·{" "}
                Updated <time dateTime={GUIDES_UPDATED}>{updated}</time>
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
              <p className="mt-4 text-[18px] leading-relaxed text-white/95">{guide.answer}</p>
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
          <SectionHead index="01" label="Compared" id="compare-title" title={guide.table.caption} />
          <Reveal eager>
            <div className="mt-8 overflow-x-auto rounded-md border border-rule md:ml-[200px] lg:ml-[240px]">
              <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
                <caption className="sr-only">{guide.table.caption}</caption>
                <thead>
                  <tr className="bg-paper">
                    {guide.table.head.map((h, k) => (
                      <th key={k} scope="col" className="border-b border-rule px-4 py-3 font-display font-bold text-primary">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {guide.table.rows.map((r) => (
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

        {/* Detail */}
        {guide.sections.map((s) => (
          <section key={s.title} aria-label={s.title} className="mx-auto max-w-7xl px-5 pt-20 lg:px-8">
            <SectionHead index={n()} label={guide.topic} title={s.title} />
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

        {/* Grades */}
        {grades.length > 0 && (
          <section aria-labelledby="grades-title" className="mx-auto max-w-7xl px-5 pt-20 lg:px-8">
            <SectionHead
              index={n()}
              label="Grades we supply"
              id="grades-title"
              title="Related grades from our catalogue"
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
              {guide.faqs.map((f) => (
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

      <PageLinks title="Industries that use these grades" links={industries} className="pt-16" />

      {/* More guides */}
      <section aria-labelledby="more-title" className="mx-auto max-w-7xl px-5 pt-16 lg:px-8">
        <h2 id="more-title" className="eyebrow border-t border-rule pt-6 text-[hsl(209_26%_42%)]">
          More buyer guides
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-4">
          {more.map((g) => (
            <li key={g.slug}>
              <Link
                to={`/guides/${g.slug}`}
                className="group flex h-full flex-col justify-between gap-6 rounded-md border border-rule p-6 transition-colors hover:border-primary hover:bg-paper"
              >
                <span>
                  <span className="eyebrow block text-[hsl(209_26%_42%)]">{g.topic}</span>
                  <span className="mt-2 block font-display text-[19px] font-bold leading-snug text-primary">{g.name}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 text-[hsl(209_26%_45%)] group-hover:text-primary" aria-hidden />
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/guides"
              className="group flex h-full flex-col justify-between gap-6 rounded-md border border-rule p-6 transition-colors hover:border-primary hover:bg-paper"
            >
              <span>
                <span className="eyebrow block text-[hsl(209_26%_42%)]">All topics</span>
                <span className="mt-2 block font-display text-[19px] font-bold leading-snug text-primary">All buyer guides</span>
              </span>
              <ArrowUpRight className="h-5 w-5 text-[hsl(209_26%_45%)] group-hover:text-primary" aria-hidden />
            </Link>
          </li>
        </ul>
      </section>
    </>
  );
}
