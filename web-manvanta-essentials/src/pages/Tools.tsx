import { Link } from "@/lib/router";
import { ArrowRight, ArrowUpRight, Calculator, ChevronLeft, ChevronRight, Droplets, FlaskConical, Hash, Layers, Scale } from "lucide-react";
import { TOOLS } from "@/data/tools";
import { PAGE_META } from "@/data/pageMeta";
import { Reveal } from "@/components/motion";
import { useSeo } from "@/lib/seo";

const ICONS: Record<string, typeof Hash> = {
  "ins-number-lookup": Hash,
  "sweetener-equivalence-calculator": Scale,
  "dosage-calculator": FlaskConical,
  "unit-converter": Calculator,
  "brix-dilution-calculator": Droplets,
  "stabiliser-selector": Layers,
};

/** Hub listing the free calculators. */
export default function Tools() {
  useSeo(PAGE_META.tools);

  return (
    <>
      <div className="border-b border-rule">
        <nav aria-label="Breadcrumb" className="mx-auto flex max-w-7xl items-center gap-2 px-5 py-4 text-[15px] lg:px-8">
          <Link to="/" className="flex items-center gap-1 font-semibold text-primary hover:underline">
            <ChevronLeft className="h-4 w-4" aria-hidden /> Home
          </Link>
          <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden />
          <span aria-current="page" className="font-semibold text-foreground">
            Tools
          </span>
        </nav>
      </div>

      <section aria-labelledby="hub-title" className="bg-white">
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-10 lg:px-8 lg:pb-16 lg:pt-16">
          <p className="eyebrow flex items-center gap-3 text-[hsl(209_26%_42%)]">
            <span className="h-px w-8 bg-primary/40" aria-hidden />
            Tools · {TOOLS.length} free calculators
          </p>
          <h1
            id="hub-title"
            className="mt-6 max-w-4xl text-[38px] font-extrabold leading-[1.04] tracking-[-0.03em] text-primary sm:text-[50px] lg:text-[58px]"
          >
            Free food formulation tools
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80">
            Quick calculators for formulators, QA and purchase teams. They run in your browser, with nothing to sign up for:
            look up an INS number, convert a dose into grams, match a sweetener to sugar or dilute a syrup to a target Brix.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal eager>
          <ul className="grid gap-4 border-t border-primary pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS.map((t) => {
              const Icon = ICONS[t.slug] ?? Calculator;
              return (
                <li key={t.slug}>
                  <Link
                    to={`/tools/${t.slug}`}
                    className="group flex h-full flex-col justify-between gap-5 rounded-md border border-rule bg-white p-6 transition-colors hover:border-primary hover:bg-paper"
                  >
                    <span>
                      <span className="flex h-11 w-11 items-center justify-center rounded-md bg-[hsl(209_83%_86%)] text-primary transition-transform group-hover:-rotate-6">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <span className="mt-5 block font-display text-[20px] font-bold leading-snug text-primary">{t.name}</span>
                      <span className="mt-2 block text-[14px] leading-relaxed text-muted-foreground">{t.lead}</span>
                    </span>
                    <span className="flex items-center justify-between">
                      <span className="eyebrow text-[hsl(209_26%_42%)]">Open the tool</span>
                      <ArrowUpRight
                        className="h-5 w-5 text-[hsl(209_26%_45%)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                        aria-hidden
                      />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <p className="mt-10 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
          The tools do the arithmetic; they do not set legal limits. For permitted additives and maximum levels, see{" "}
          <Link to="/guides/fssai-food-additive-rules" className="font-semibold text-primary underline underline-offset-2">
            FSSAI food additive rules explained
          </Link>
          . Want quick answers instead? Try the{" "}
          <Link to="/technical-faq" className="font-semibold text-primary underline underline-offset-2">
            technical FAQ
          </Link>{" "}
          or the{" "}
          <Link to="/glossary" className="font-semibold text-primary underline underline-offset-2">
            ingredient glossary
          </Link>
          .
        </p>
      </div>

      <section className="mx-auto max-w-7xl px-5 pt-16 lg:px-8">
        <div className="flex flex-col gap-4 rounded-md border border-rule bg-paper p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-[20px] font-bold text-primary">Worked out what you need? Get a quotation and documents.</p>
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
