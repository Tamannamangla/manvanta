import { Navigate } from "@/lib/router";
import { useSearchParams } from "@/lib/useSearchParams";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeIntro } from "@/components/home/HomeIntro";
import { FamilyIndex } from "@/components/home/FamilyIndex";
import { FeaturedGrades } from "@/components/home/FeaturedGrades";
import { SourcingSupply } from "@/components/home/SourcingSupply";
import { IndustriesServed } from "@/components/home/IndustriesServed";
import { Differentiators } from "@/components/home/Differentiators";
import { EnquirySection } from "@/components/home/EnquirySection";
import { HomeGuides } from "@/components/home/HomeGuides";
import { IngredientLinks } from "@/components/buyer/IngredientLinks";
import { INGREDIENTS } from "@/data/ingredients";
import { useSeo } from "@/lib/seo";
import { PAGE_META } from "@/data/pageMeta";

/** Catalogue filters used to live on "/"; old shared links are forwarded to /products. */
const LEGACY = ["q", "use", "family", "origin", "view", "item"];

export default function Home() {
  const [params] = useSearchParams();

  useSeo(PAGE_META.home);

  if (LEGACY.some((k) => params.has(k))) return <Navigate to="/products" search={Object.fromEntries(params.entries())} replace />;

  return (
    <>
      <HomeHero />
      <HomeIntro />
      <FamilyIndex />
      <FeaturedGrades />
      <SourcingSupply />
      <IndustriesServed />
      <Differentiators />
      <HomeGuides />
      <IngredientLinks pages={INGREDIENTS} title="Supplier pages by ingredient" className="pt-16" />
      <EnquirySection />
    </>
  );
}
