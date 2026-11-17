import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion";
import { PROMISES } from "@/data/promises";
import { SectionHead, LineLink } from "./SectionHead";

export function Differentiators() {
  return (
    <section aria-labelledby="why-title" className="mx-auto max-w-7xl px-5 pt-20 lg:px-8 lg:pt-28">
      <SectionHead
        index="06"
        label="Why Manvanta"
        id="why-title"
        title="Seven commitments behind every order"
        intro="This is how we work with every customer, whether it is the first trial order or the fiftieth repeat."
        action={
          <Link to="/why-manvanta" className="group inline-flex">
            <LineLink>
              In detail <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </LineLink>
          </Link>
        }
      />

      <ol className="mt-10 grid border-t border-primary sm:grid-cols-2 md:ml-[200px] lg:ml-[240px]">
        {PROMISES.map((p, n) => (
          <li
            key={p.title}
            className="group border-b border-rule sm:[&:nth-child(odd)]:border-r sm:[&:nth-child(odd)]:pr-8 sm:[&:nth-child(even)]:pl-8"
          >
            <Reveal delay={(n % 2) * 0.05} className="grid grid-cols-[40px_1fr] gap-3 py-6">
              <span className="eyebrow tabular pt-1 text-[hsl(209_26%_42%)] transition-colors group-hover:text-primary">
                {String(n + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-[18px] font-bold leading-snug text-primary">{p.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
