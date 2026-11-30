import { useLocation } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@/lib/router";
import { BUYER_GUIDES } from "@/data/buyerGuides";
import { TOOLS, TOOLS_UPDATED, getTool } from "@/data/tools";
import { toolMeta } from "@/data/pageMeta";
import { PageLinks } from "@/components/GuideLinks";
import { IngredientLinks } from "@/components/buyer/IngredientLinks";
import { ingredientsForPath } from "@/data/ingredients";
import { CALCULATORS } from "@/components/tools/Calculators";
import { SectionHead } from "@/components/home/SectionHead";
import { Reveal } from "@/components/motion";
import { useSeo } from "@/lib/seo";
import NotFound from "./NotFound";

/** One calculator (/tools/<slug>): the tool, how it works, FAQs and related guides. */
export default function ToolPage() {
  const { pathname } = useLocation();
  const tool = getTool(pathname.replace(/^\/tools\/|\/$/g, ""));
  useSeo(tool ? toolMeta(tool) : null);

  if (!tool) return <NotFound />;
  const Calc = CALCULATORS[tool.slug];

  const guides = tool.guides
    .map((s) => BUYER_GUIDES.find((g) => g.slug === s))
    .filter((g) => !!g)
    .map((g) => ({ to: `/guides/${g.slug}`, eyebrow: `Guide · ${g.topic}`, name: g.name }));
  const others = TOOLS.filter((t) => t.slug !== tool.slug).map((t) => ({ to: `/tools/${t.slug}`, eyebrow: "Tool", name: t.name }));

  return (
    <>
      <div className="border-b border-rule">
        <nav aria-label="Breadcrumb" className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-5 py-4 text-[15px] lg:px-8">
          <Link to="/tools" className="flex items-center gap-1 font-semibold text-primary hover:underline">
            <ChevronLeft className="h-4 w-4" aria-hidden /> Tools
          </Link>
          <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden />
          <span aria-current="page" className="font-semibold text-foreground">
            {tool.name}
          </span>
        </nav>
      </div>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 pb-10 pt-10 lg:px-8 lg:pt-14">
          <p className="eyebrow flex items-center gap-3 text-[hsl(209_26%_42%)]">
            <span className="h-px w-8 bg-primary/40" aria-hidden />
            Free tool · Updated {TOOLS_UPDATED}
          </p>
          <h1 className="mt-6 max-w-4xl text-[34px] font-extrabold leading-[1.06] tracking-[-0.03em] text-primary sm:text-[46px] lg:text-[52px]">
            {tool.h1}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground/80">{tool.lead}</p>
        </div>
      </section>

      <section aria-label={tool.name} className="mx-auto max-w-5xl px-5 lg:px-8">
        {Calc && <Calc />}
      </section>

      <section aria-labelledby="how-title" className="mx-auto max-w-7xl px-5 pt-20 lg:px-8">
        <SectionHead index="01" label="Method" id="how-title" title="How it works" />
        <Reveal>
          <div className="mt-6 max-w-3xl space-y-4 text-[17px] leading-relaxed text-foreground/85 md:ml-[200px] lg:ml-[240px]">
            {tool.how.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="faq-title" className="mx-auto max-w-7xl px-5 pt-20 lg:px-8">
        <SectionHead index="02" label="Questions" id="faq-title" title="Frequently asked questions" />
        <div className="mt-6 border-t border-primary md:ml-[200px] lg:ml-[240px]">
          {tool.faqs.map((f) => (
            <details key={f.q} className="group border-b border-rule py-4">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-[18px] font-bold text-primary">
                <h3>{f.q}</h3>
                <span className="mt-1 text-[20px] leading-none transition-transform group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-3xl text-[16px] leading-relaxed text-foreground/80">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <PageLinks title="Buyer guides that go deeper" links={guides} className="pt-20" />
      <IngredientLinks pages={ingredientsForPath(`/tools/${tool.slug}`)} title="Ingredient pages" className="pt-16" />
      <PageLinks title="More free tools" links={others} className="pt-16" />

      <section className="mx-auto max-w-7xl px-5 pt-16 lg:px-8">
        <div className="flex flex-col gap-4 rounded-md border border-rule bg-paper p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-[20px] font-bold text-primary">Need the ingredient itself? Ask for a quotation, COA or samples.</p>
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
