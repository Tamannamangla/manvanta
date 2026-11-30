import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@/lib/router";
import { GLOSSARY } from "@/data/glossary";
import { PAGE_META } from "@/data/pageMeta";
import { useSeo } from "@/lib/seo";

/** Ingredient glossary: A–Z terms with plain definitions and links to the pages that go deeper. */
export default function Glossary() {
  useSeo(PAGE_META.glossary);
  const letters = [...new Set(GLOSSARY.map((g) => g.term[0].toUpperCase()))].sort();

  return (
    <>
      <div className="border-b border-rule">
        <nav aria-label="Breadcrumb" className="mx-auto flex max-w-7xl items-center gap-2 px-5 py-4 text-[15px] lg:px-8">
          <Link to="/" className="flex items-center gap-1 font-semibold text-primary hover:underline">
            <ChevronLeft className="h-4 w-4" aria-hidden /> Home
          </Link>
          <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden />
          <span aria-current="page" className="font-semibold text-foreground">
            Glossary
          </span>
        </nav>
      </div>

      <section aria-labelledby="hub-title" className="bg-white">
        <div className="mx-auto max-w-7xl px-5 pb-10 pt-10 lg:px-8 lg:pb-14 lg:pt-16">
          <p className="eyebrow flex items-center gap-3 text-[hsl(209_26%_42%)]">
            <span className="h-px w-8 bg-primary/40" aria-hidden />
            Glossary · {GLOSSARY.length} terms
          </p>
          <h1
            id="hub-title"
            className="mt-6 max-w-4xl text-[38px] font-extrabold leading-[1.04] tracking-[-0.03em] text-primary sm:text-[50px] lg:text-[58px]"
          >
            Food ingredient glossary
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80">
            Plain definitions of the terms on specifications, COAs and labels, from assay and Brix to viscosity. Where a term
            has its own guide or tool, the link takes you there.
          </p>
          <nav aria-label="Letters" className="mt-8 flex flex-wrap gap-1.5">
            {letters.map((l) => (
              <a
                key={l}
                href={`#letter-${l}`}
                className="flex h-10 w-10 items-center justify-center rounded-md border border-rule bg-white font-display text-[16px] font-bold text-primary transition-colors hover:border-primary hover:bg-paper"
              >
                {l}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-5 lg:px-8">
        {letters.map((l) => (
          <section key={l} id={`letter-${l}`} aria-label={`Terms starting with ${l}`} className="scroll-mt-28">
            <h2 className="border-t border-primary pt-5 font-display text-[32px] font-extrabold text-primary">{l}</h2>
            <dl className="mt-2 grid gap-x-10 md:grid-cols-2">
              {GLOSSARY.filter((g) => g.term[0].toUpperCase() === l).map((g) => (
                <div key={g.id} id={g.id} className="scroll-mt-28 border-b border-rule py-4">
                  <dt className="font-display text-[19px] font-bold text-primary">{g.term}</dt>
                  <dd className="mt-1.5 text-[16px] leading-relaxed text-foreground/80">
                    {g.def}
                    {g.more && (
                      <>
                        {" "}
                        <Link to={g.more.to} className="inline-flex items-center gap-1 font-semibold text-primary underline-offset-2 hover:underline">
                          {g.more.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                        </Link>
                      </>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>

      <section className="mx-auto max-w-7xl px-5 pt-16 lg:px-8">
        <div className="flex flex-col gap-4 rounded-md border border-rule bg-paper p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-[20px] font-bold text-primary">
            More answers in the{" "}
            <Link to="/technical-faq" className="underline underline-offset-4">
              technical FAQ
            </Link>
            , or ask us for a quotation.
          </p>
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
