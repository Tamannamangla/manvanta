import { useEffect } from "react";
import { Navigate, useSearchParams } from "react-router-dom";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeIntro } from "@/components/home/HomeIntro";
import { FamilyIndex } from "@/components/home/FamilyIndex";
import { FeaturedGrades } from "@/components/home/FeaturedGrades";
import { SourcingSupply } from "@/components/home/SourcingSupply";
import { IndustriesServed } from "@/components/home/IndustriesServed";
import { Differentiators } from "@/components/home/Differentiators";
import { EnquirySection } from "@/components/home/EnquirySection";

/** Catalogue filters used to live on "/"; old shared links are forwarded to /products. */
const LEGACY = ["q", "use", "family", "origin", "view", "item"];

export default function Home() {
  const [params] = useSearchParams();

  useEffect(() => {
    document.title = "Manvanta Essentials | Food ingredients for businesses across India";
  }, []);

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
