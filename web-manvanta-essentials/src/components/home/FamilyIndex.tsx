import { useState } from "react";
import { Link } from "@/lib/router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion";
import { FAMILIES } from "@/data/home";
import { SectionHead, LineLink } from "./SectionHead";

/** Table-of-contents style index of product families with a photo preview that follows the hovered row. */
export function FamilyIndex() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const f = FAMILIES[active];

  return (
    <section aria-labelledby="families-title" className="mx-auto max-w-7xl px-5 pt-20 lg:px-8 lg:pt-28">
      <SectionHead
        index="02"
        label="Product families"
        id="families-title"
        title="What we supply"
        intro="Thirteen ingredient families, each with grades of known origin. Open a family to compare its grades by application."
        action={
          <Link to="/products" className="group inline-flex">
            <LineLink>
              Full catalogue <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </LineLink>
          </Link>
        }
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_400px]">
        <Reveal>
          <ol className="border-t border-primary">
            {FAMILIES.map(({ category: c, image, origins, count }, n) => (
              <li key={c.slug}>
                <Link
                  to={`/products/${c.slug}`}
                  onMouseEnter={() => setActive(n)}
                  onFocus={() => setActive(n)}
                  className="group grid grid-cols-[56px_1fr_auto] items-center gap-4 border-b border-rule py-4 transition-colors hover:bg-paper focus-visible:bg-paper focus-visible:outline-none md:grid-cols-[48px_minmax(0,1.1fr)_minmax(0,1fr)_88px_28px] md:py-5 md:pl-2"
                >
                  <img
                    src={image}
                    alt=""
                    aria-hidden
                    loading="lazy"
                    className="h-14 w-14 rounded-sm object-cover md:hidden"
                  />
                  <span className="eyebrow tabular hidden text-[hsl(209_26%_42%)] md:block">
                    {String(n + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[19px] font-bold leading-tight text-primary transition-transform duration-300 group-hover:translate-x-1 md:text-[22px]">
                      {c.name}
                    </span>
                    <span className="mt-0.5 block truncate text-[13px] text-muted-foreground md:hidden">
                      {count} {count === 1 ? "grade" : "grades"} · {origins.slice(0, 2).join(", ")}
                      {origins.length > 2 ? ` +${origins.length - 2}` : ""}
                    </span>
                  </span>
                  <span className="hidden truncate text-sm text-muted-foreground md:block">
                    {origins.slice(0, 3).join(", ")}
                    {origins.length > 3 ? ` +${origins.length - 3}` : ""}
                  </span>
                  <span className="eyebrow tabular hidden text-right text-primary md:block">
                    {String(count).padStart(2, "0")} {count === 1 ? "grade" : "grades"}
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 justify-self-end text-[hsl(209_26%_45%)] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="hidden lg:block">
          <div className="sticky top-28">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-paper">
              <AnimatePresence initial={false}>
                <motion.img
                  key={f.category.slug}
                  src={f.image}
                  alt={f.category.name}
                  initial={reduce ? false : { opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>
            <div className="mt-3 border-t border-rule pt-3">
              <p className="eyebrow tabular text-[hsl(209_26%_42%)]">
                {String(active + 1).padStart(2, "0")} · {f.category.name}
              </p>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{f.category.summary}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
