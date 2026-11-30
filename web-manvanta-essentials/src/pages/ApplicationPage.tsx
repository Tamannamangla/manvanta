import { useLocation } from "@tanstack/react-router";
import { BUYER_GUIDES } from "@/data/buyerGuides";
import { APPLICATIONS_UPDATED, getApplication, relatedApplications } from "@/data/applications";
import { LANDINGS } from "@/data/landings";
import { PageLinks } from "@/components/GuideLinks";
import { IngredientLinks } from "@/components/buyer/IngredientLinks";
import { ingredientsForPath } from "@/data/ingredients";
import { ArticleView } from "@/components/ArticleView";
import { applicationMeta } from "@/data/pageMeta";
import { useSeo } from "@/lib/seo";
import NotFound from "./NotFound";

/** An application page (/applications/<slug>): how and where ingredients do one job, with grades, guides and industries. */
export default function ApplicationPage() {
  const { pathname } = useLocation();
  const app = getApplication(pathname.replace(/^\/applications\/|\/$/g, ""));
  useSeo(app ? applicationMeta(app) : null);

  if (!app) return <NotFound />;

  const industries = app.industries
    .map((s) => LANDINGS.find((l) => l.slug === s))
    .filter((l) => !!l)
    .map((l) => ({ to: `/${l.slug}`, eyebrow: "Industry", name: l.name }));
  const guides = app.guides
    .map((s) => BUYER_GUIDES.find((g) => g.slug === s))
    .filter((g) => !!g)
    .map((g) => ({ to: `/guides/${g.slug}`, eyebrow: `Guide · ${g.topic}`, name: g.name }));

  return (
    <ArticleView
      article={app}
      hub={{ to: "/applications", label: "Applications" }}
      eyebrow="Application"
      updated={APPLICATIONS_UPDATED}
      gradesTitle="Grades for this application"
      links={
        <>
          <PageLinks title="Industries" links={industries} className="pt-16" />
          <PageLinks title="Buyer guides that go deeper" links={guides} className="pt-16" />
          <IngredientLinks pages={ingredientsForPath(`/applications/${app.slug}`)} title="Ingredient pages" className="pt-16" />
        </>
      }
      more={{
        title: "More applications",
        cards: relatedApplications(app).map((a) => ({ to: `/applications/${a.slug}`, eyebrow: a.topic, name: a.name })),
        all: { to: "/applications", eyebrow: "All topics", name: "All applications" },
      }}
    />
  );
}
