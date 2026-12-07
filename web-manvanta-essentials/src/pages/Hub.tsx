import { Link } from "@/lib/router";
import { useLocation } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { INDUSTRIES, INGREDIENTS, type Landing } from "@/data/landings";
import { CITY_PAGES, LOCATIONS, LOCATIONS_HUB, REGIONS, STATE_PAGES } from "@/data/locations";
import { PAGE_META } from "@/data/pageMeta";
import { Reveal } from "@/components/motion";
import { useSeo } from "@/lib/seo";

const HUBS = {
  "/industries": {
    meta: PAGE_META.industries,
    name: "Industries",
    eyebrow: "Industries",
    h1: "Industries we supply",
    lead: "Each page gathers the real grades one industry buys from us, across every product family, with origin shown for each.",
    pages: INDUSTRIES,
  },
  "/locations": {
    meta: PAGE_META.locations,
    name: "Locations",
    eyebrow: "Locations · India only",
    h1: LOCATIONS_HUB.h1,
    lead: LOCATIONS_HUB.lead,
    pages: LOCATIONS,
  },
  "/ingredients": {
    meta: PAGE_META.ingredients,
    name: "Ingredients",
    eyebrow: "Ingredients",
    h1: "Food ingredients by name: every grade we supply",
    lead: "Each page brings together every grade of one ingredient we stock, with origin, applications, documents and answers to common buyer questions.",
    pages: INGREDIENTS,
  },
} as const;

/** Hub pages listing every industry or location page. */
export default function Hub() {
  const { pathname } = useLocation();
  const hub = HUBS[pathname.replace(/\/$/, "") as keyof typeof HUBS] ?? HUBS["/industries"];
  useSeo(hub.meta);

  const groups = [...new Set(hub.pages.map((p) => p.group ?? ""))];
  const blocks: { title: string; pages: Landing[] }[] =
    pathname.replace(/\/$/, "") === "/locations"
      ? locationBlocks()
      : groups.map((g) => ({ title: g, pages: hub.pages.filter((p) => (p.group ?? "") === g) }));
  const isLocations = hub === HUBS["/locations"];

  return (
    <>
      <div className="border-b border-rule">
        <nav aria-label="Breadcrumb" className="mx-auto flex max-w-7xl items-center gap-2 px-5 py-4 text-[15px] lg:px-8">
          <Link to="/" className="flex items-center gap-1 font-semibold text-primary hover:underline">
            <ChevronLeft className="h-4 w-4" aria-hidden /> Home
          </Link>
          <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden />
          <span aria-current="page" className="font-semibold text-foreground">
            {hub.name}
          </span>
        </nav>
      </div>

      <section aria-labelledby="hub-title" className="bg-white">
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-10 lg:px-8 lg:pb-16 lg:pt-16">
          <p className="eyebrow flex items-center gap-3 text-[hsl(209_26%_42%)]">
            <span className="h-px w-8 bg-primary/40" aria-hidden />
            {hub.eyebrow}
          </p>
          <h1
            id="hub-title"
            className="mt-6 max-w-4xl text-[38px] font-extrabold leading-[1.04] tracking-[-0.03em] text-primary sm:text-[50px] lg:text-[58px]"
          >
            {hub.h1}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80">{hub.lead}</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-5 lg:px-8">
        {blocks.map(({ title: g, pages }) => (
          <section key={g || "all"} aria-label={g || hub.name}>
            {g && <h2 className="eyebrow border-t border-primary pt-6 text-primary">{g}</h2>}
            <Reveal eager>
              <ul className={g ? "mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" : "grid gap-4 border-t border-primary pt-8 sm:grid-cols-2 lg:grid-cols-3"}>
                {pages.map((p) => (
                  <HubCard key={p.slug} page={p} />
                ))}
              </ul>
            </Reveal>
          </section>
        ))}
        {isLocations && (
          <section aria-labelledby="other-regions">
            <h2 id="other-regions" className="eyebrow border-t border-primary pt-6 text-primary">
              {LOCATIONS_HUB.otherTitle}
            </h2>
            <p className="mt-6 max-w-3xl text-[16px] leading-relaxed text-foreground/80">{LOCATIONS_HUB.otherText}</p>
            <p className="mt-4 max-w-4xl text-[16px] leading-relaxed text-primary">
              {REGIONS.filter((r) => !r.page)
                .map((r) => r.name)
                .join(" · ")}
            </p>
          </section>
        )}
      </div>

      <section className="mx-auto max-w-7xl px-5 pt-16 lg:px-8">
        <div className="flex flex-col gap-4 rounded-md border border-rule bg-paper p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-[20px] font-bold text-primary">Not listed? We supply businesses anywhere in India.</p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-[hsl(210_23%_22%)]"
          >
            Request a quotation <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}

/** /locations: states (with Delhi NCR and Chandigarh), then city pages by region. */
function locationBlocks(): { title: string; pages: Landing[] }[] {
  const ut = CITY_PAGES.filter((p) => p.slug === "locations/delhi" || p.slug === "locations/chandigarh");
  const cities = CITY_PAGES.filter((p) => !ut.includes(p));
  const regions = [...new Set(cities.map((p) => p.group ?? ""))];
  return [
    { title: LOCATIONS_HUB.statesTitle, pages: [...STATE_PAGES, ...ut].sort((a, b) => a.name.localeCompare(b.name)) },
    ...regions.map((r) => ({ title: `${LOCATIONS_HUB.citiesTitle} · ${r}`, pages: cities.filter((p) => p.group === r) })),
  ];
}

function HubCard({ page }: { page: Landing }) {
  const grades = page.sections.reduce((n, s) => n + s.items.length, 0);
  return (
    <li>
      <Link
        to={`/${page.slug}`}
        className="group flex h-full flex-col justify-between gap-5 rounded-md border border-rule bg-white p-6 transition-colors hover:border-primary hover:bg-paper"
      >
        <span>
          <span className="flex items-center gap-2 font-display text-[20px] font-bold text-primary">
            {page.kind === "location" && <MapPin className="h-4 w-4 text-[hsl(209_26%_45%)]" aria-hidden />}
            {page.name}
          </span>
          <span className="mt-2 block text-[14px] leading-relaxed text-muted-foreground">
            {page.kind === "location" ? page.areas?.list.slice(0, 4).join(" · ") : page.lead}
          </span>
        </span>
        <span className="flex items-center justify-between">
          <span className="eyebrow tabular text-[hsl(209_26%_42%)]">{grades} grades</span>
          <ArrowUpRight className="h-5 w-5 text-[hsl(209_26%_45%)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden />
        </span>
      </Link>
    </li>
  );
}
