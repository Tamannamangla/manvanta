import { useEffect } from "react";
import type { Category } from "@/data/products";
import { GUIDES } from "@/data/guides";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "@/components/motion";
import { SITE_URL } from "@/lib/seo";

/** Per-family buying guide: how to choose, applications and FAQs (with FAQ structured data for Google). */
export function BuyingGuide({ category }: { category: Category }) {
  const guide = GUIDES[category.slug];

  useEffect(() => {
    if (!guide) return;
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.dataset.seo = "family";
    el.text = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "FAQPage",
          mainEntity: guide.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Products", item: `${SITE_URL}/products` },
            { "@type": "ListItem", position: 2, name: category.name, item: `${SITE_URL}/products/${category.slug}` },
          ],
        },
      ],
    });
    document.head.appendChild(el);
    return () => el.remove();
  }, [guide, category.name, category.slug]);

  if (!guide) return null;
  const noun = category.name.toLowerCase();

  return (
    <section aria-labelledby="guide-title" className="border-y border-[hsl(var(--rule))] bg-secondary/40">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <Reveal>
          <p className="eyebrow text-[hsl(209_26%_42%)]">Buying guide</p>
          <h2 id="guide-title" className="mt-2 text-2xl font-extrabold text-primary md:text-3xl">
            Choosing {noun} for your product
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-foreground/85">{guide.intro}</p>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <h3 className="eyebrow text-[hsl(209_26%_42%)]">How to choose</h3>
            <ol className="mt-4 border-t border-[hsl(var(--rule))]">
              {guide.choose.map((c, i) => (
                <li key={c.title} className="grid grid-cols-[2.5rem_1fr] gap-2 border-b border-[hsl(var(--rule))] py-4">
                  <span className="tabular font-mono text-sm text-[hsl(209_26%_42%)]">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="font-semibold text-primary">{c.title}</p>
                    <p className="mt-1 text-foreground/80">{c.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal>
            <h3 className="eyebrow text-[hsl(209_26%_42%)]">Where it is used</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {guide.applications.map((a) => (
                <li key={a} className="rounded-md border border-[hsl(var(--rule))] bg-white px-3 py-1.5 text-sm font-medium text-primary">
                  {a}
                </li>
              ))}
            </ul>

            <h3 className="eyebrow mt-10 text-[hsl(209_26%_42%)]">Common questions</h3>
            <Accordion type="single" collapsible className="mt-2">
              {guide.faqs.map((f) => (
                <AccordionItem key={f.q} value={f.q} className="border-[hsl(var(--rule))]">
                  <AccordionTrigger className="text-left font-semibold text-primary">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-foreground/80">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
