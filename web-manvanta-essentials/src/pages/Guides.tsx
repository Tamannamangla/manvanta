import { Link } from "@/lib/router";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { BUYER_GUIDES, GUIDE_TOPICS } from "@/data/buyerGuides";
import { PAGE_META } from "@/data/pageMeta";
import { Reveal } from "@/components/motion";
import { useSeo } from "@/lib/seo";

/** Hub listing every buyer guide, grouped by topic. */
export default function Guides() {
  useSeo(PAGE_META.guides);

  return (
    <>
      <div className="border-b border-rule">
        <nav aria-label="Breadcrumb" className="mx-auto flex max-w-7xl items-center gap-2 px-5 py-4 text-[15px] lg:px-8">
          <Link to="/" className="flex items-center gap-1 font-semibold text-primary hover:underline">
            <ChevronLeft className="h-4 w-4" aria-hidden /> Home
          </Link>
          <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden />
          <span aria-current="page" className="font-semibold text-foreground">
            Buyer guides
          </span>
        </nav>
      </div>

      <section aria-labelledby="hub-title" className="bg-white">
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-10 lg:px-8 lg:pb-16 lg:pt-16">
          <p className="eyebrow flex items-center gap-3 text-[hsl(209_26%_42%)]">
            <span className="h-px w-8 bg-primary/40" aria-hidden />
            Buyer guides · {BUYER_GUIDES.length} answers
          </p>
          <h1
            id="hub-title"
            className="mt-6 max-w-4xl text-[38px] font-extrabold leading-[1.04] tracking-[-0.03em] text-primary sm:text-[50px] lg:text-[58px]"
          >
            Food ingredient buyer guides
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80">
            Short, practical answers to the questions purchase, quality and R&amp;D teams ask before choosing a grade:
            preservatives, gums, starches, proteins, polyols, emulsifiers and documents.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-5 lg:px-8">
        {GUIDE_TOPICS.map((t) => (
          <section key={t} aria-label={t}>
            <h2 className="eyebrow border-t border-primary pt-6 text-primary">{t}</h2>
            <Reveal eager>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {BUYER_GUIDES.filter((g) => g.topic === t).map((g) => (
                  <li key={g.slug}>
                    <Link
                      to={`/guides/${g.slug}`}
                      className="group flex h-full flex-col justify-between gap-5 rounded-md border border-rule bg-white p-6 transition-colors hover:border-primary hover:bg-paper"
                    >
                      <span>
                        <span className="block font-display text-[20px] font-bold leading-snug text-primary">{g.name}</span>
                        <span className="mt-2 block text-[14px] leading-relaxed text-muted-foreground">{g.lead}</span>
                      </span>
                      <span className="flex items-center justify-between">
                        <span className="eyebrow text-[hsl(209_26%_42%)]">Read the answer</span>
                        <ArrowUpRight
                          className="h-5 w-5 text-[hsl(209_26%_45%)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                          aria-hidden
                        />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>
        ))}
      </div>

      <section className="mx-auto max-w-7xl px-5 pt-14 lg:px-8">
        <p className="max-w-3xl text-[16px] leading-relaxed text-muted-foreground">
          Need a quick number? Try the{" "}
          <Link to="/tools" className="font-semibold text-primary underline underline-offset-2">
            free formulation tools
          </Link>
          , the{" "}
          <Link to="/technical-faq" className="font-semibold text-primary underline underline-offset-2">
            technical FAQ
          </Link>{" "}
          or the{" "}
          <Link to="/glossary" className="font-semibold text-primary underline underline-offset-2">
            ingredient glossary
          </Link>
          .
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-10 lg:px-8">
        <div className="flex flex-col gap-4 rounded-md border border-rule bg-paper p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-[20px] font-bold text-primary">Not sure which grade fits your product? Ask us.</p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-[hsl(210_23%_22%)]"
          >
            Request a quotation <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
