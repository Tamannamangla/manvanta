import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion";
import { CONTACT } from "@/data/products";
import { SectionHead, LineLink } from "./SectionHead";

const WHAT_WE_DO = [
  ["Source", "Grades from established producers, matched to your specification."],
  ["Document", "Specification sheet and COA with every order."],
  ["Supply", "Quotes for your volume and city, with deliveries on agreed dates."],
];

export function HomeIntro() {
  return (
    <section aria-labelledby="intro-title" className="mx-auto max-w-7xl px-5 pt-20 lg:px-8 lg:pt-28">
      <SectionHead index="01" label="The company" id="intro-title" title="About Manvanta Essentials" />

      <div className="mt-10 grid gap-10 md:gap-x-0 md:grid-cols-[200px_1fr] lg:grid-cols-[240px_1fr]">
        <div className="hidden md:block" />
        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <Reveal>
            <p className="font-display text-[24px] font-semibold leading-[1.35] tracking-[-0.01em] text-primary md:text-[30px]">
              We are a food ingredient supplier for manufacturers in India. One relationship covers your proteins,
              cocoa, hydrocolloids, starches, flavours and sweeteners.
            </p>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted-foreground">
              Our customers are bakeries, beverage plants, dairies, confectioners and sauce makers. They come to us for
              grades that meet their specification, honest commercial terms and someone who answers the phone. We
              work with producers from Germany, Belgium, Spain, Turkey, the USA and beyond, and coordinate supply to your site anywhere in the
              country.
            </p>
            <Link to="/about" className="group mt-7 inline-flex">
              <LineLink>
                More about us <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </LineLink>
            </Link>
          </Reveal>

          <Reveal delay={0.08}>
            <ol className="border-t border-rule">
              {WHAT_WE_DO.map(([k, v], n) => (
                <li key={k} className="grid grid-cols-[44px_1fr] gap-3 border-b border-rule py-5">
                  <span className="eyebrow tabular pt-1 text-[hsl(209_26%_42%)]">{String(n + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="font-display text-lg font-bold text-primary">{k}</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{v}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex items-center gap-4">
              <img
                loading="lazy"
                decoding="async"
                src="/images/manvanta-seal-400.webp"
                alt=""
                aria-hidden
                className="h-12 w-12 shrink-0 object-contain"
                width={96}
                height={96}
              />
              <div className="text-sm leading-snug">
                <p className="font-bold text-primary">{CONTACT.name}</p>
                <p className="text-muted-foreground">
                  {CONTACT.brand} ·{" "}
                  <a href={CONTACT.phoneHref} className="tabular hover:text-primary hover:underline">
                    {CONTACT.phone}
                  </a>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
