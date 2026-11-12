import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { motion } from "framer-motion";
import { ALL_ITEMS, CATEGORIES, USES } from "@/data/products";
import { Catalog } from "@/components/Catalog";
import { DownloadCatalog } from "@/components/DownloadCatalog";
import { TrustStrip } from "@/components/TrustStrip";
import { FloatingShapes, Reveal } from "@/components/motion";
import { HeroScene3D } from "@/components/three/Lazy3D";
import { useSeo } from "@/lib/seo";

export default function Products() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");

  useSeo({
    title: "Food Ingredients Catalogue | Manvanta Essentials, India",
    description: `Browse ${ALL_ITEMS.length} food ingredient grades across ${CATEGORIES.length} families: ${CATEGORIES.map((c) => c.name.toLowerCase()).join(", ")}. B2B supply across India.`,
    path: "/products",
  });

  return (
    <>
      <section className="hero-wash relative overflow-hidden">
        <FloatingShapes />
        <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-5 pb-10 pt-12 lg:grid-cols-[1.05fr_1fr] lg:px-8 lg:pb-14 lg:pt-16">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-[44px] font-extrabold leading-[1.02] text-primary sm:text-6xl lg:text-[68px]"
            >
              Pure ingredients.
              <br />
              Reliable supply.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12 }}
              className="mt-5 text-lg text-foreground/85 md:text-xl"
            >
              Trusted by food businesses across India
            </motion.p>
            <motion.form
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.22 }}
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                const next = new URLSearchParams(params);
                if (query.trim()) next.set("q", query.trim());
                else next.delete("q");
                setParams(next, { replace: true, preventScrollReset: true });
                document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="mt-8 flex max-w-xl items-center gap-2 rounded-2xl border border-border bg-white p-2 pl-4 shadow-[0_12px_30px_-14px_hsl(210_23%_28%/0.3)] focus-within:ring-2 focus-within:ring-ring"
            >
              <Search className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
              <label htmlFor="product-search" className="sr-only">
                Search products
              </label>
              <input
                id="product-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search (e.g., Pectin, Cocoa, Whey Protein, Xanthan)"
                className="min-w-0 flex-1 bg-transparent py-2 text-[15px] outline-none placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                aria-label="Search"
                className="flex h-11 w-12 items-center justify-center rounded-xl bg-primary text-white transition hover:bg-leaf"
              >
                <Search className="h-5 w-5" aria-hidden />
              </button>
            </motion.form>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.32 }}
              className="mt-5"
            >
              <DownloadCatalog variant="outline" label="Download full catalogue" />
            </motion.div>
          </div>

          <div className="relative h-[340px] sm:h-[420px] lg:h-[460px]">
            <HeroScene3D />
          </div>
        </div>
      </section>

      <TrustStrip />

      <section id="catalog" aria-labelledby="catalog-title" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-14 lg:px-8">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
          <h2 id="catalog-title" className="text-3xl font-extrabold text-primary md:text-4xl">
            Find your ingredient
          </h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Search by name, or pick what you make — bakery, beverages, dairy and more — to see every grade that suits it.
            {" "}
            <span className="font-semibold text-primary">
              {ALL_ITEMS.length} grades · {CATEGORIES.length} product families · {USES.length} applications
            </span>
          </p>
          </div>
          <DownloadCatalog className="shrink-0 self-start md:self-auto" />
        </Reveal>
        <div className="mt-4">
          <Catalog />
        </div>

      </section>
    </>
  );
}
