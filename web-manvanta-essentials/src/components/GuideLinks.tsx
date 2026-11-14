import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { BuyerGuide } from "@/data/buyerGuides";
import { cn } from "@/lib/utils";

/**
 * Plain crawlable links to related buyer guides (or any short page list), used on product, family,
 * industry and guide pages so every new page is reachable from the pages that are relevant to it.
 */
export function PageLinks({
  title,
  links,
  className,
}: {
  title: string;
  links: { to: string; eyebrow: string; name: string }[];
  className?: string;
}) {
  if (!links.length) return null;
  return (
    <section aria-label={title} className={cn("mx-auto max-w-7xl px-5 lg:px-8", className)}>
      <h2 className="eyebrow border-t border-rule pt-6 text-[hsl(209_26%_42%)]">{title}</h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {links.map((l) => (
          <li key={l.to}>
            <Link
              to={l.to}
              className="group flex h-full items-start justify-between gap-4 rounded-md border border-rule bg-white p-5 transition-colors hover:border-primary hover:bg-paper"
            >
              <span>
                <span className="eyebrow block text-[hsl(209_26%_42%)]">{l.eyebrow}</span>
                <span className="mt-1.5 block font-display text-[18px] font-bold leading-snug text-primary">{l.name}</span>
              </span>
              <ArrowUpRight
                className="mt-1 h-5 w-5 shrink-0 text-[hsl(209_26%_45%)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                aria-hidden
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function GuideLinks({ guides, title = "Buyer guides", className }: { guides: BuyerGuide[]; title?: string; className?: string }) {
  return (
    <PageLinks
      title={title}
      className={className}
      links={guides.map((g) => ({ to: `/guides/${g.slug}`, eyebrow: `Guide · ${g.topic}`, name: g.name }))}
    />
  );
}
