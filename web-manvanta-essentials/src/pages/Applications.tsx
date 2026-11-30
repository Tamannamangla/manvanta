import { Link } from "@/lib/router";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { APPLICATIONS, APPLICATION_TOPICS } from "@/data/applications";
import { PAGE_META } from "@/data/pageMeta";
import { Reveal } from "@/components/motion";
import { useSeo } from "@/lib/seo";

/** Hub listing every application page, grouped by topic. */
export default function Applications() {
  useSeo(PAGE_META.applications);

  return (
    <>
      <div className="border-b border-rule">
        <nav aria-label="Breadcrumb" className="mx-auto flex max-w-7xl items-center gap-2 px-5 py-4 text-[15px] lg:px-8">
          <Link to="/" className="flex items-center gap-1 font-semibold text-primary hover:underline">
            <ChevronLeft className="h-4 w-4" aria-hidden /> Home
          </Link>
          <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden />
          <span aria-current="page" className="font-semibold text-foreground">
            Applications
          </span>
        </nav>
      </div>

      <section aria-labelledby="hub-title" className="bg-white">
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-10 lg:px-8 lg:pb-16 lg:pt-16">
          <p className="eyebrow flex items-center gap-3 text-[hsl(209_26%_42%)]">
            <span className="h-px w-8 bg-primary/40" aria-hidden />
            Applications · {APPLICATIONS.length} jobs ingredients do
          </p>
          <h1
            id="hub-title"
            className="mt-6 max-w-4xl text-[38px] font-extrabold leading-[1.04] tracking-[-0.03em] text-primary sm:text-[50px] lg:text-[58px]"
          >
            Food ingredient applications
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80">
            Where and how ingredients work in real products: what each one does, which grades fit, and the rules to check
            before you launch. From bread improvers and eggless cakes to sugar-free mithai and protein drinks.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-5 lg:px-8">
        {APPLICATION_TOPICS.map((t) => (
          <section key={t} aria-label={t}>
            <h2 className="eyebrow border-t border-primary pt-6 text-primary">{t}</h2>
            <Reveal eager>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {APPLICATIONS.filter((a) => a.topic === t).map((a) => (
                  <li key={a.slug}>
                    <Link
                      to={`/applications/${a.slug}`}
                      className="group flex h-full flex-col justify-between gap-5 rounded-md border border-rule bg-white p-6 transition-colors hover:border-primary hover:bg-paper"
                    >
                      <span>
                        <span className="block font-display text-[20px] font-bold leading-snug text-primary">{a.name}</span>
                        <span className="mt-2 block text-[14px] leading-relaxed text-muted-foreground">{a.lead}</span>
                      </span>
                      <span className="flex items-center justify-between">
                        <span className="eyebrow text-[hsl(209_26%_42%)]">See how it works</span>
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

      <section className="mx-auto max-w-7xl px-5 pt-16 lg:px-8">
        <div className="flex flex-col gap-4 rounded-md border border-rule bg-paper p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-[20px] font-bold text-primary">Working on a new product? Tell us what it needs to do.</p>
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
