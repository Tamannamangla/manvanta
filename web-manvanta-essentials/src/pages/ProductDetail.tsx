import { Link, Navigate } from "@/lib/router";
import { useParams } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Leaf, Truck, Coins, Headset } from "lucide-react";
import { CATEGORIES, getCategory, isRetired } from "@/data/products";
import { ProductJar3D } from "@/components/three/Lazy3D";
import { QuickQuote } from "@/components/QuoteForm";
import { TrustStrip } from "@/components/TrustStrip";
import { ProductCard } from "@/components/ProductCard";
import { Catalog } from "@/components/Catalog";
import { Reveal } from "@/components/motion";
import { BuyingGuide } from "@/components/BuyingGuide";
import { GuideLinks } from "@/components/GuideLinks";
import { guidesForFamilies } from "@/data/buyerGuides";
import { ingredientsForFamily } from "@/data/ingredients";
import { IngredientLinks } from "@/components/buyer/IngredientLinks";
import { DocumentRequestButton } from "@/components/buyer/DocumentRequest";
import { useSeo } from "@/lib/seo";
import { familyMeta } from "@/data/pageMeta";
import { FAMILY_SEO, familyInsLine } from "@/data/keywords";
import NotFound from "./NotFound";

export default function ProductDetail() {
  const { slug } = useParams({ strict: false });
  const category = getCategory(slug);

  useSeo(category ? familyMeta(category) : null);

  if (!category) return isRetired(slug) ? <Navigate to="/products" replace /> : <NotFound />;

  const origins = [...new Set(category.items.flatMap((i) => (i.origin ? i.origin.split(/,\s*/) : [])))];
  const others = CATEGORIES.filter((c) => c.slug !== category.slug).slice(0, 4);
  const seo = FAMILY_SEO[category.slug];
  const insLine = familyInsLine(category);

  return (
    <>
      <div className="border-b border-border bg-secondary/60">
        <nav aria-label="Breadcrumb" className="mx-auto flex max-w-7xl items-center gap-2 px-5 py-4 text-[15px] lg:px-8">
          <Link to="/products" className="flex items-center gap-1 font-semibold text-primary hover:underline">
            <ChevronLeft className="h-4 w-4" aria-hidden /> Products
          </Link>
          <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden />
          <span aria-current="page" className="font-semibold text-foreground">
            {category.name}
          </span>
        </nav>
      </div>

      <section className="hero-wash">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-10 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-12">
          <div className="relative order-2 h-[320px] md:h-[400px] lg:order-1">
            <ProductJar3D
              name={category.name.replace(" Ingredients", "")}
              brand="Manvanta Essentials"
              grade={`${category.items.length} grades`}
              powder={category.powder}
              image={category.image}
            />
          </div>

          <Reveal eager className="order-1 lg:order-2">
            {seo && <p className="eyebrow mb-3 text-[hsl(209_26%_42%)]">{seo.eyebrow}</p>}
            <h1 className="text-4xl font-extrabold leading-tight text-primary md:text-5xl">{category.name}</h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-foreground/85">{category.summary}</p>
            {seo?.note && <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground">{seo.note}</p>}
            {insLine && (
              <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-muted-foreground">
                <span className="font-semibold text-primary">INS numbers:</span> {insLine}
              </p>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground">
                <Leaf className="h-4 w-4" aria-hidden /> {category.items.length} grades · Food grade
              </span>
              <span className="inline-flex items-center rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-primary">
                Origins: {origins.join(", ") || "On request"}
              </span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Detailed specifications and documentation available on request.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="grades-title" className="mx-auto max-w-7xl px-5 pt-10 lg:px-8">
        <h2 id="grades-title" className="text-2xl font-extrabold text-primary md:text-3xl">
          All {category.name.toLowerCase()} grades
        </h2>
        <p className="mt-1 text-muted-foreground">Search by name or filter by application. Every grade shows where it is used.</p>
        <div className="mt-2">
          <Catalog family={category} />
        </div>
      </section>

      <div className="mt-14">
        <BuyingGuide category={category} />
      </div>

      <GuideLinks guides={guidesForFamilies([category.slug])} title={`${category.name}: buyer guides`} className="pt-12" />

      <IngredientLinks pages={ingredientsForFamily(category.slug)} title="Ingredient pages with these grades" className="pt-12" />

      <section aria-label="Request a quote" className="mx-auto max-w-3xl px-5 py-14 lg:px-8">
        <QuickQuote category={category} />
        <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-sm text-muted-foreground">
          Need the spec sheet first?
          <DocumentRequestButton
            options={category.items.map((i) => i.id)}
            className="font-bold text-primary underline underline-offset-4 hover:no-underline"
          >
            Request COA / TDS / MSDS
          </DocumentRequestButton>
        </p>
      </section>

      <TrustStrip
        items={[
          { icon: Leaf, label: "Purity assured", green: true },
          { icon: Coins, label: "Reliable prices" },
          { icon: Truck, label: "Timely supply" },
          { icon: Headset, label: "Good service", green: true },
        ]}
      />

      <section aria-labelledby="more-title" className="mx-auto max-w-7xl px-5 pt-14 lg:px-8">
        <h2 id="more-title" className="text-2xl font-extrabold text-primary md:text-3xl">
          More product families
        </h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((c) => (
            <li key={c.slug}>
              <ProductCard category={c} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
