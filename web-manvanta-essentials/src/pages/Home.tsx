import { Navigate, useSearchParams } from "react-router-dom";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeIntro } from "@/components/home/HomeIntro";
import { FamilyIndex } from "@/components/home/FamilyIndex";
import { FeaturedGrades } from "@/components/home/FeaturedGrades";
import { SourcingSupply } from "@/components/home/SourcingSupply";
import { IndustriesServed } from "@/components/home/IndustriesServed";
import { Differentiators } from "@/components/home/Differentiators";
import { EnquirySection } from "@/components/home/EnquirySection";
import { useSeo } from "@/lib/seo";

/** Catalogue filters used to live on "/"; old shared links are forwarded to /products. */
const LEGACY = ["q", "use", "family", "origin", "view", "item"];

export default function Home() {
  const [params] = useSearchParams();

  useSeo({
    title: "Manvanta Essentials | Food Ingredients Supplier in Delhi, India",
    description:
      "Manvanta Essentials is a Delhi-based B2B supplier of food ingredients across India: dairy proteins, cocoa powder, gums, starch, sweeteners, polyols, emulsifiers, bakery ingredients and food additives.",
    path: "/",
  });

  if (LEGACY.some((k) => params.has(k))) return <Navigate to={`/products?${params}`} replace />;

  return (
    <>
      <HomeHero />
      <HomeIntro />
      <FamilyIndex />
      <FeaturedGrades />
      <SourcingSupply />
      <IndustriesServed />
      <Differentiators />
      <EnquirySection />
    </>
  );
}
