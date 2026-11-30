import { useLocation } from "@tanstack/react-router";
import { GUIDES_UPDATED, getBuyerGuide, guideFamilies, relatedGuides } from "@/data/buyerGuides";
import { applicationsForGuide } from "@/data/applications";
import { LANDINGS } from "@/data/landings";
import { PageLinks } from "@/components/GuideLinks";
import { IngredientLinks } from "@/components/buyer/IngredientLinks";
import { ingredientsForPath } from "@/data/ingredients";
import { ArticleView } from "@/components/ArticleView";
import { guideMeta } from "@/data/pageMeta";
import { useSeo } from "@/lib/seo";
import NotFound from "./NotFound";

/** A buyer guide (/guides/<slug>): quick answer, comparison table, detail, grades and FAQs. */
export default function GuidePage() {
  const { pathname } = useLocation();
  const guide = getBuyerGuide(pathname.replace(/^\/guides\/|\/$/g, ""));
  useSeo(guide ? guideMeta(guide) : null);

  if (!guide) return <NotFound />;

  // Industry pages that stock this guide's families, best overlap first.
  const fams = guideFamilies(guide);
  const industries = LANDINGS.filter((l) => l.kind === "industry")
    .map((l) => ({ l, score: l.sections.filter((s) => fams.has(s.family.slug)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ l }) => ({ to: `/${l.slug}`, eyebrow: "Industry", name: l.name }));
  const applications = applicationsForGuide(guide.slug).map((a) => ({
    to: `/applications/${a.slug}`,
    eyebrow: "Application",
    name: a.name,
  }));

  return (
    <ArticleView
      article={guide}
      hub={{ to: "/guides", label: "Buyer guides" }}
      eyebrow="Buyer guide"
      updated={GUIDES_UPDATED}
      gradesTitle="Related grades from our catalogue"
      links={
        <>
          <PageLinks title="Industries that use these grades" links={industries} className="pt-16" />
          <PageLinks title="Applications that use these grades" links={applications} className="pt-16" />
          <IngredientLinks pages={ingredientsForPath(`/guides/${guide.slug}`)} title="Ingredient pages" className="pt-16" />
        </>
      }
      more={{
        title: "More buyer guides",
        cards: relatedGuides(guide).map((g) => ({ to: `/guides/${g.slug}`, eyebrow: g.topic, name: g.name })),
        all: { to: "/guides", eyebrow: "All topics", name: "All buyer guides" },
      }}
    />
  );
}
