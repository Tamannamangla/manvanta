import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Category, Use } from "@/data/products";
import { TiltCard } from "./motion";

/** A product family card (e.g. Gums) showing how many grades match the chosen use. */
export function ProductCard({ category, use = "All" }: { category: Category; use?: Use | "All" }) {
  const matching = use === "All" ? category.items : category.items.filter((i) => i.uses.includes(use));
  const groups = [...new Set(matching.map((i) => i.group ?? i.name))];
  const preview = groups.slice(0, 3).join(" · ") + (groups.length > 3 ? ` +${groups.length - 3}` : "");
  return (
    <TiltCard className="rounded-2xl">
      <Link
        to={`/products/${category.slug}${use === "All" ? "" : `?use=${use.toLowerCase()}`}`}
        className="card-raised flex h-full flex-col overflow-hidden transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
          <img
            src={category.image}
            alt={category.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-primary shadow-sm backdrop-blur">
            {matching.length} {matching.length === 1 ? "grade" : "grades"}
            {use !== "All" && ` for ${use}`}
          </span>
        </div>
        <div className="flex flex-1 items-center justify-between gap-3 p-5" style={{ transform: "translateZ(30px)" }}>
          <div className="min-w-0">
            <h3 className="font-display text-[18px] font-bold leading-snug text-foreground">{category.name}</h3>
            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{preview}</p>
          </div>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary transition group-hover:bg-primary group-hover:text-white">
            <ArrowRight className="h-4 w-4" aria-hidden />
          </span>
        </div>
      </Link>
    </TiltCard>
  );
}
