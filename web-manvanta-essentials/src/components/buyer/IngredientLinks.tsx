import { PageLinks } from "@/components/GuideLinks";
import type { Landing } from "@/data/landingKit";

/** Links to the ingredient pages (all grades of one ingredient) that cover this page's topic. */
export function IngredientLinks({
  pages,
  title = "All grades of this ingredient",
  className,
}: {
  pages: Landing[];
  title?: string;
  className?: string;
}) {
  return (
    <PageLinks
      title={title}
      links={pages.map((l) => ({ to: `/${l.slug}`, eyebrow: "Ingredient", name: l.name }))}
      className={className}
    />
  );
}
