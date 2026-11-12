import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { USES, type Use } from "@/data/products";
import { featuredFor, imageOf } from "@/data/home";
import { cn } from "@/lib/utils";
import { SectionHead, LineLink } from "./SectionHead";

const TABS: (Use | "All")[] = ["All", ...USES];

export function FeaturedGrades() {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState<Use | "All">("All");
  const items = featuredFor(tab);

  return (
    <section aria-labelledby="featured-title" className="mx-auto max-w-7xl px-5 pt-20 lg:px-8 lg:pt-28">
      <SectionHead
        index="03"
        label="Featured grades"
        id="featured-title"
        title="A selection from the catalogue"
        intro="Grades our customers ask for most often. Filter by what you make."
        action={
          <Link to={tab === "All" ? "/products" : `/products?use=${tab.toLowerCase()}`} className="group inline-flex">
            <LineLink>
              {tab === "All" ? "See all grades" : `All ${tab.toLowerCase()} grades`}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </LineLink>
          </Link>
        }
      />

      <div className="mt-8 md:ml-[200px] lg:ml-[240px]">
        <div
          role="tablist"
          aria-label="Filter featured grades by application"
          className="-mx-5 flex gap-6 overflow-x-auto border-b border-rule px-5 md:mx-0 md:px-0"
        >
          {TABS.map((t) => (
            <button
              key={t}
              role="tab"
              type="button"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={cn(
                "relative shrink-0 pb-3 pt-1 text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:text-primary",
                tab === t ? "text-primary" : "text-muted-foreground hover:text-primary",
              )}
            >
              {t}
              {tab === t && (
                <motion.span
                  layoutId="featured-tab"
                  className="absolute inset-x-0 -bottom-px h-[2px] bg-primary"
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <motion.ul layout className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((it, n) => (
            <motion.li
              key={it.id}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, delay: reduce ? 0 : n * 0.03 }}
            >
              <Link to={`/product/${it.id}`} className="group block focus-visible:outline-none">
                <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-paper ring-offset-2 group-focus-visible:ring-2 group-focus-visible:ring-ring">
                  <img
                    src={imageOf(it)}
                    alt={it.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <p className="eyebrow mt-3 truncate text-[hsl(209_26%_42%)]">
                  {it.category.name}
                  {it.origin ? ` · ${it.origin}` : ""}
                </p>
                <h3 className="mt-1 font-display text-[16px] font-bold leading-snug text-primary underline-offset-4 group-hover:underline md:text-[17px]">
                  {it.name}
                </h3>
                <p className="mt-0.5 line-clamp-1 text-sm text-muted-foreground">
                  {it.purpose ?? it.group ?? it.category.name}
                </p>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}
