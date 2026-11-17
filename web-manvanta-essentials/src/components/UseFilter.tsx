import { Candy, Check, Croissant, CupSoda, Globe2, Milk, Pill, Sandwich, Soup, type LucideIcon } from "lucide-react";
import { USES, type Use } from "@/data/products";
import { cn } from "@/lib/utils";

export const USE_ICONS: Record<Use, LucideIcon> = {
  Bakery: Croissant,
  Beverages: CupSoda,
  Confectionery: Candy,
  Dairy: Milk,
  Savoury: Soup,
  Spreads: Sandwich,
  Pharma: Pill,
};

export const useFromParam = (v: string | null): Use | "All" =>
  (USES.find((u) => u.toLowerCase() === v?.toLowerCase()) as Use | undefined) ?? "All";

const SPRITE: [string, LucideIcon, number?][] = [
  ["check", Check, 3],
  ["globe", Globe2],
  ...USES.map((u): [string, LucideIcon] => [u.toLowerCase(), USE_ICONS[u]]),
];

/**
 * Draws each repeated icon once; long lists then point to it with <Ic>, which is a few bytes
 * instead of a full icon per row. Render once per page, above the lists that use it.
 */
export function IconSprite() {
  return (
    <svg aria-hidden width="0" height="0" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
      <defs>
        {SPRITE.map(([id, Icon, sw]) => (
          <symbol key={id} id={`mvi-${id}`} viewBox="0 0 24 24">
            <Icon strokeWidth={sw} />
          </symbol>
        ))}
      </defs>
    </svg>
  );
}

export function Ic({ id, className }: { id: string; className?: string }) {
  return (
    <svg className={className} aria-hidden>
      <use href={`#mvi-${id}`} />
    </svg>
  );
}

/** Small pill chips listing where an ingredient is used. `sprite` uses <IconSprite> icons (long lists). */
export function UseChips({ uses, highlight, sprite }: { uses: Use[]; highlight?: Use | "All"; sprite?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Used in">
      {uses.map((u) => {
        const Icon = USE_ICONS[u];
        const hot = highlight === u;
        return (
          <li
            key={u}
            className={cn("use-chip", hot ? "bg-accent text-accent-foreground" : "bg-secondary text-primary")}
          >
            {sprite ? <Ic id={u.toLowerCase()} className="h-3.5 w-3.5" /> : <Icon className="h-3.5 w-3.5" aria-hidden />} {u}
          </li>
        );
      })}
    </ul>
  );
}
