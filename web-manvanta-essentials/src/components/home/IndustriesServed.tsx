import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion";
import { INDUSTRIES } from "@/data/home";
import { LANDINGS } from "@/data/landings";
import { SectionHead } from "./SectionHead";

export function IndustriesServed() {
  return (
    <section aria-labelledby="industries-title" className="mx-auto max-w-7xl px-5 pt-20 lg:px-8 lg:pt-28">
      <SectionHead
        index="05"
        label="Industries served"
        id="industries-title"
        title="Made for the way you produce"
        intro="Pick your industry to see every grade that suits it, with the producer and origin for each."
      />

      <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {INDUSTRIES.map((ind, n) => (
          <li key={ind.use}>
            <Reveal delay={(n % 3) * 0.06}>
              <Link to={`/products?use=${ind.use.toLowerCase()}`} className="group block focus-visible:outline-none">
                <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-paper group-focus-visible:ring-2 group-focus-visible:ring-ring group-focus-visible:ring-offset-2">
                  <img
                    src={ind.image}
                    alt={`${ind.use} application`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-4 grid grid-cols-[1fr_auto] items-baseline gap-3 border-b border-rule pb-4">
                  <div>
                    <h3 className="font-display text-[22px] font-bold text-primary">{ind.use}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{ind.makes}</p>
                  </div>
                  <span className="eyebrow tabular whitespace-nowrap text-primary">{ind.count} grades</span>
                </div>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-primary">
                  View {ind.use.toLowerCase()} grades
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>

      <nav aria-label="Industry pages" className="mt-12 border-t border-rule pt-6">
        <p className="eyebrow text-[hsl(209_26%_42%)]">Ingredient guides by industry</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {LANDINGS.filter((l) => l.kind === "industry").map((l) => (
            <li key={l.slug}>
              <Link
                to={`/${l.slug}`}
                className="inline-flex items-center rounded-full border border-rule bg-white px-4 py-2 text-[14px] font-semibold text-primary transition-colors hover:border-primary hover:bg-paper"
              >
                {l.name}
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="/industries"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[14px] font-bold text-white transition-colors hover:bg-[hsl(210_23%_22%)]"
            >
              All industries <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </li>
        </ul>
      </nav>
    </section>
  );
}
