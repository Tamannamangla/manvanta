import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@/lib/router";
import { TECH_FAQ, TECH_FAQ_UPDATED } from "@/data/technicalFaq";
import { PAGE_META } from "@/data/pageMeta";
import { Reveal } from "@/components/motion";
import { useSeo } from "@/lib/seo";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Technical FAQ hub: short answers grouped by topic, each linking to the guide or tool that goes deeper. */
export default function TechnicalFaq() {
  useSeo(PAGE_META.technicalFaq);
  const count = TECH_FAQ.reduce((n, t) => n + t.items.length, 0);

  return (
    <>
      <div className="border-b border-rule">
        <nav aria-label="Breadcrumb" className="mx-auto flex max-w-7xl items-center gap-2 px-5 py-4 text-[15px] lg:px-8">
          <Link to="/" className="flex items-center gap-1 font-semibold text-primary hover:underline">
            <ChevronLeft className="h-4 w-4" aria-hidden /> Home
          </Link>
          <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden />
          <span aria-current="page" className="font-semibold text-foreground">
            Technical FAQ
          </span>
        </nav>
      </div>

      <section aria-labelledby="hub-title" className="bg-white">
        <div className="mx-auto max-w-7xl px-5 pb-10 pt-10 lg:px-8 lg:pb-14 lg:pt-16">
          <p className="eyebrow flex items-center gap-3 text-[hsl(209_26%_42%)]">
            <span className="h-px w-8 bg-primary/40" aria-hidden />
            Technical FAQ · {count} answers · Updated {TECH_FAQ_UPDATED}
          </p>
          <h1
            id="hub-title"
            className="mt-6 max-w-4xl text-[38px] font-extrabold leading-[1.04] tracking-[-0.03em] text-primary sm:text-[50px] lg:text-[58px]"
          >
            Food ingredient technical FAQ
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80">
            Short answers to what formulators, QA and purchase teams ask us most: documents, FSSAI rules, dosing maths,
            choosing ingredients and storage. Each answer links to the guide or tool that goes deeper.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {TECH_FAQ.map((t) => (
              <li key={t.topic}>
                <a
                  href={`#${slug(t.topic)}`}
                  className="inline-block rounded-full border border-rule bg-white px-4 py-2 text-[14px] font-semibold text-primary transition-colors hover:border-primary hover:bg-paper"
                >
                  {t.topic}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-5 lg:px-8">
        {TECH_FAQ.map((t) => (
          <section key={t.topic} id={slug(t.topic)} aria-label={t.topic} className="scroll-mt-28">
            <h2 className="eyebrow border-t border-primary pt-6 text-primary">{t.topic}</h2>
            <Reveal>
              <div className="mt-2">
                {t.items.map((f) => (
                  <details key={f.q} className="group border-b border-rule py-4">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-[18px] font-bold text-primary sm:text-[20px]">
                      <h3>{f.q}</h3>
                      <span className="mt-1 text-[20px] leading-none transition-transform group-open:rotate-45" aria-hidden>
                        +
                      </span>
                    </summary>
                    <p className="mt-3 max-w-3xl text-[16px] leading-relaxed text-foreground/80">{f.a}</p>
                    {f.more && (
                      <Link
                        to={f.more.to}
                        className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary underline-offset-2 hover:underline"
                      >
                        {f.more.label} <ArrowUpRight className="h-4 w-4" aria-hidden />
                      </Link>
                    )}
                  </details>
                ))}
              </div>
            </Reveal>
          </section>
        ))}
      </div>

      <section className="mx-auto max-w-7xl px-5 pt-16 lg:px-8">
        <div className="flex flex-col gap-4 rounded-md border border-rule bg-paper p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-[20px] font-bold text-primary">Question not here? Ask us directly.</p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-[hsl(210_23%_22%)]"
          >
            Contact us <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
