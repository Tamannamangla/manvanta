import { useEffect, useState, type FormEvent } from "react";
import { Link } from "@/lib/router";
import { useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { DownloadCatalog } from "@/components/DownloadCatalog";
import { FACTS, HERO_ITEMS, imageOf } from "@/data/home";

const SLIDE_MS = 5200;

export function HomeHero() {
  const reduce = useReducedMotion();
  const navigate = useNavigate();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [q, setQ] = useState("");
  const n = HERO_ITEMS.length;
  const item = HERO_ITEMS[i];

  useEffect(() => {
    if (reduce || paused || n < 2) return;
    const t = window.setTimeout(() => setI((v) => (v + 1) % n), SLIDE_MS);
    return () => window.clearTimeout(t);
  }, [i, paused, reduce, n]);

  const go = (d: number) => setI((v) => (v + d + n) % n);
  const search = (e: FormEvent) => {
    e.preventDefault();
    navigate({ to: "/products", search: q.trim() ? { q: q.trim() } : {}, hash: "catalog" });
  };

  return (
    <section aria-labelledby="hero-title" className="relative bg-white">
      {/* faint technical grid, only behind the text column */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[58%] opacity-[0.5] lg:block"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--rule) / 0.45) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--rule) / 0.45) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "linear-gradient(90deg, black 0%, transparent 95%)",
          WebkitMaskImage: "linear-gradient(90deg, black 0%, transparent 95%)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 pb-12 pt-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:px-8 lg:pb-16 lg:pt-16">
        <div className="flex flex-col">
          {/* One H1 for search engines: the keyword line only, visible from the first paint (only a
              slide, no fade) so it counts as the page's main content straight away. The tagline is a
              plain paragraph below it, not part of the H1. */}
          <p className="eyebrow flex items-center gap-3 text-[hsl(209_26%_42%)]">
            <span className="h-px w-8 bg-primary/40" aria-hidden />
            Delhi, India
          </p>
          <motion.h1
            id="hero-title"
            initial={reduce ? false : { y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-[34px] font-extrabold leading-[1.06] tracking-[-0.03em] text-primary sm:text-[48px] lg:text-[60px]"
          >
            Food Ingredients &amp; Chemicals
            <br />
            <span className="font-semibold text-[hsl(209_26%_45%)]">Supplier in Delhi, India</span>
          </motion.h1>
          <motion.p
            initial={reduce ? false : { y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-2xl font-semibold text-primary/70 sm:text-3xl"
          >
            Trusted ingredients. Reliable partners.
          </motion.p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/80">
            Manvanta Essentials is a Delhi-based wholesale supplier of{" "}
            <Link to="/food-ingredients" className="font-semibold text-primary underline-offset-4 hover:underline">
              food ingredients
            </Link>
            ,{" "}
            <Link to="/industrial-chemicals" className="font-semibold text-primary underline-offset-4 hover:underline">
              food chemicals
            </Link>{" "}
            and{" "}
            <Link to="/specialty-materials" className="font-semibold text-primary underline-offset-4 hover:underline">
              specialty materials
            </Link>
            : dairy and plant proteins, cocoa, gums, starches, flavours and sweeteners from established producers to
            food manufacturers across India, with documents, clear terms and one point of contact.
          </p>

          <motion.div
            initial={reduce ? false : { y: 12 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#enquiry"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-[hsl(210_23%_22%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Send an enquiry <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-md border border-primary/25 bg-white px-6 py-3.5 text-[15px] font-bold text-primary transition hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Browse the catalogue
            </Link>
            <DownloadCatalog variant="link" label="Download PDF catalogue" className="ml-1" />
          </motion.div>

          <motion.form
            initial={reduce ? false : { y: 8 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, delay: 0.26 }}
            role="search"
            onSubmit={search}
            className="mt-10 flex max-w-xl items-center gap-3 border-b-2 border-primary/20 pb-2 transition-colors focus-within:border-primary"
          >
            <Search className="h-5 w-5 shrink-0 text-[hsl(209_26%_45%)]" aria-hidden />
            <label htmlFor="home-search" className="sr-only">
              Search the catalogue
            </label>
            <input
              id="home-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search a grade: pectin, WPC 80, xanthan…"
              className="min-w-0 flex-1 bg-transparent py-2 text-[16px] text-foreground outline-none placeholder:text-muted-foreground"
            />
            <button type="submit" className="eyebrow shrink-0 text-primary hover:underline">
              Search ↵
            </button>
          </motion.form>
        </div>

        {/* Photograph plate */}
        <figure
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <Link
            to={`/product/${item.id}`}
            className="group relative block aspect-[4/3] overflow-hidden rounded-md bg-paper sm:aspect-[5/4] lg:aspect-[4/5]"
            aria-label={`View ${item.name}`}
          >
            <AnimatePresence initial={false} mode="sync">
              <motion.img
                key={item.id}
                src={imageOf(item)}
                alt={`${item.name} — ${item.category.name}`}
                initial={reduce ? false : { opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </AnimatePresence>
            <span className="eyebrow absolute left-3 top-3 rounded-sm bg-white/90 px-2 py-1 text-primary">
              {item.category.name}
            </span>
          </Link>

          <figcaption className="mt-3 grid grid-cols-[1fr_auto] items-start gap-4 border-t border-rule pt-3">
            <div className="min-w-0">
              <p className="eyebrow tabular text-[hsl(209_26%_42%)]">
                Fig. {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
              </p>
              <p className="mt-1 truncate font-display text-[17px] font-bold text-primary">{item.name}</p>
              <p className="text-sm text-muted-foreground">
                {item.origin ? `Origin: ${item.origin}` : item.category.name}
                {item.purpose ? ` · ${item.purpose}` : ""}
              </p>
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous photo"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-rule text-primary transition hover:border-primary hover:bg-paper"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next photo"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-rule text-primary transition hover:border-primary hover:bg-paper"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </figcaption>
          {/* slide timer */}
          <div className="mt-3 grid gap-1" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }} aria-hidden>
            {HERO_ITEMS.map((h, k) => (
              <span key={h.id} className="h-[2px] overflow-hidden bg-rule">
                {k === i && !reduce && !paused ? (
                  <motion.span
                    key={`${h.id}-${i}`}
                    className="block h-full bg-primary"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: SLIDE_MS / 1000, ease: "linear" }}
                  />
                ) : (
                  <span className={k <= i ? "block h-full w-full bg-primary" : "block h-full w-0"} />
                )}
              </span>
            ))}
          </div>
        </figure>
      </div>

      {/* Ledger of counted facts */}
      <div className="border-y border-rule bg-paper">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 px-5 lg:grid-cols-4 lg:px-8">
          {FACTS.map((f, k) => (
            <div
              key={f.label}
              className={
                "py-6 pr-4 " +
                (k % 2 === 1 ? "border-l border-rule pl-5 " : "") +
                (k >= 2 ? "border-t border-rule lg:border-t-0 " : "") +
                (k === 2 ? "lg:border-l lg:pl-5" : "")
              }
            >
              <dt className="eyebrow text-[hsl(209_26%_42%)]">{f.label}</dt>
              <dd className="tabular mt-1 font-display text-[34px] font-extrabold leading-none tracking-[-0.03em] text-primary md:text-[40px]">
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
