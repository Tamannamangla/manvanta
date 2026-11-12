import { Leaf, Coins, Truck, Headset, type LucideIcon } from "lucide-react";
import { Reveal } from "./motion";

type Item = { icon: LucideIcon; label: string; green?: boolean };

const DEFAULT: Item[] = [
  { icon: Leaf, label: "Purity assured", green: true },
  { icon: Coins, label: "Fair prices" },
  { icon: Truck, label: "On-time delivery" },
  { icon: Headset, label: "Dedicated support", green: true },
];

export function TrustStrip({ items = DEFAULT }: { items?: Item[] }) {
  return (
    <section aria-label="Our promises" className="border-y border-border bg-white">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-y-6 px-5 py-7 lg:grid-cols-4 lg:px-8">
        {items.map((it, i) => (
          <li
            key={it.label}
            className="flex items-center justify-center gap-3 lg:border-r lg:border-border lg:last:border-r-0"
          >
            <Reveal delay={i * 0.08} className="flex items-center gap-3">
              <it.icon
                className={it.green ? "h-8 w-8 text-leaf" : "h-8 w-8 text-primary"}
                strokeWidth={1.6}
                aria-hidden
              />
              <span className="font-display text-[15px] font-bold text-foreground md:text-lg">{it.label}</span>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
