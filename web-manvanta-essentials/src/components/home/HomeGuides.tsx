import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion";
import { BUYER_GUIDES } from "@/data/buyerGuides";
import { LineLink, SectionHead } from "./SectionHead";

const SHOWN = 6;

/** Homepage strip linking the buyer guides: quick answers buyers search for. */
export function HomeGuides() {
  return (
    <section aria-labelledby="guides-title" className="mx-auto max-w-7xl px-5 pt-20 lg:px-8 lg:pt-28">
      <SectionHead
        index="07"
        label="Buyer guides"
        id="guides-title"
        title="Answers before you order"
        intro="Short comparisons for purchase, quality and R&D teams choosing a grade."
        action={
          <Link to="/guides" className="group inline-flex">
            <LineLink>
              All {BUYER_GUIDES.length} guides <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </LineLink>
          </Link>
        }
      />
      <Reveal>
        <ul className="mt-10 grid border-t border-primary sm:grid-cols-2 lg:grid-cols-3">
          {BUYER_GUIDES.slice(0, SHOWN).map((g) => (
            <li key={g.slug} className="border-b border-rule">
              <Link
                to={`/guides/${g.slug}`}
                className="group flex h-full items-start justify-between gap-4 py-5 pr-2 transition-colors hover:bg-paper sm:px-3"
              >
                <span>
                  <span className="eyebrow block text-[hsl(209_26%_42%)]">{g.topic}</span>
                  <span className="mt-1.5 block font-display text-[19px] font-bold leading-snug text-primary">{g.name}</span>
                </span>
                <ArrowUpRight
                  className="mt-1 h-5 w-5 shrink-0 text-[hsl(209_26%_45%)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
