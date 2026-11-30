import { Fragment, useMemo } from "react";
import { Link, Navigate } from "@/lib/router";
import { useNavigate } from "@tanstack/react-router";
import { useSearchParams } from "@/lib/useSearchParams";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BadgeCheck, ChevronDown, ChevronRight, Globe2, Hash, Images, LayoutGrid, List, Search, X, type LucideIcon } from "lucide-react";
import { ALL_ITEMS, CATEGORIES, ORIGINS, USES, itemLabel, originsOf, type Category, type Item, type Use } from "@/data/products";
import { thumbUrl } from "@/data/productImages";
import { Ic, IconSprite, USE_ICONS, UseChips, useFromParam } from "./UseFilter";
import { MiniCard } from "./ProductMiniCard";
import { cn } from "@/lib/utils";
import { fuzzyMatch } from "@/lib/fuzzy";
import { AddToQuoteButton } from "./buyer/QuoteList";
import { CompareToggle } from "./buyer/Compare";

type Row = Item & { category: Category };

const quoteHref = (i: Item) => `/contact?product=${encodeURIComponent(i.id)}`;

/** "Food grade / USP 36" → ["Food grade", "USP"]: the grade standards a product is offered in. */
const gradesOf = (i: Item): string[] =>
  (i.grade ?? "")
    .split("/")
    .map((g) => g.trim().replace(/^(IP|BP|USP)\b.*$/i, (m, s: string) => s.toUpperCase()))
    .filter(Boolean);

const insNum = (s: string) => parseFloat(s) || 0;

/** A compact select used for the origin, grade and INS filters. */
function FilterSelect({
  id,
  label,
  Icon,
  value,
  allLabel,
  options,
  onChange,
}: {
  id: string;
  label: string;
  Icon: LucideIcon;
  value: string;
  allLabel: string;
  options: { value: string; label: string; n: number }[];
  onChange: (v: string | null) => void;
}) {
  const active = value !== "all";
  return (
    <div className="relative sm:w-56 xl:w-44">
      <Icon
        className={cn("pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2", active ? "text-white" : "text-leaf")}
        aria-hidden
      />
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value === "all" ? null : e.target.value)}
        className={cn(
          "w-full cursor-pointer appearance-none rounded-xl border py-3 pl-11 pr-10 text-[15px] font-semibold outline-none transition focus:ring-2 focus:ring-ring/30",
          active ? "border-primary bg-primary text-white" : "border-input bg-white text-foreground hover:border-leaf",
        )}
      >
        <option value="all">{allLabel}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value} disabled={o.n === 0 && value !== o.value}>
            {o.label} ({o.n})
          </option>
        ))}
      </select>
      <ChevronDown
        className={cn("pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2", active ? "text-white" : "text-muted-foreground")}
        aria-hidden
      />
    </div>
  );
}

/**
 * The product finder: search by name, filter by application and product family,
 * and read every grade with the applications it is used in.
 * Filters live in the URL (?q=, ?use=, ?family=, ?origin=, ?grade=, ?ins=) so links can be shared;
 * filtered views keep the hub's canonical and are not in the sitemap.
 */
export function Catalog({ family }: { family?: Category }) {
  const [params, setParams] = useSearchParams();
  const use = useFromParam(params.get("use"));
  const q = params.get("q") ?? "";
  const famParam = family?.slug ?? params.get("family") ?? "all";
  const originParam = params.get("origin");
  const origin = ORIGINS.find((o) => o.toLowerCase() === originParam?.toLowerCase()) ?? "all";
  const scope = family ? ALL_ITEMS.filter((i) => i.category.slug === family.slug) : ALL_ITEMS;
  const gradesHere = [...new Set(scope.flatMap(gradesOf))];
  const insHere = [...new Set(scope.map((i) => i.ins).filter((x): x is string => !!x))].sort((a, b) => insNum(a) - insNum(b) || a.localeCompare(b));
  const gradeParam = params.get("grade");
  const grade = gradesHere.find((g) => g.toLowerCase() === gradeParam?.toLowerCase()) ?? "all";
  const insParam = params.get("ins");
  const ins = insParam === "any" ? "any" : (insHere.find((x) => x.toLowerCase() === insParam?.toLowerCase()) ?? "all");

  const set = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (!value) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  const navigate = useNavigate();
  const legacyItem = ALL_ITEMS.find((i) => i.id === params.get("item"));
  const open = (i: Row) => navigate({ to: `/product/${i.id}` });
  const view = params.get("view") === "gallery" ? "gallery" : "list";

  const query = q.trim().toLowerCase();
  const matchesQuery = (i: Row) =>
    !query ||
    fuzzyMatch(
      query,
      `${i.category.name} ${i.group ?? ""} ${i.name} ${i.purpose ?? ""} ${i.origin ?? ""} ${i.ins ?? ""} ${i.uses.join(" ")}`,
    );
  const matchesUse = (i: Row) => use === "All" || i.uses.includes(use);
  const matchesOrigin = (i: Row) => origin === "all" || originsOf(i).includes(origin);
  const matchesFam = (i: Row) => famParam === "all" || i.category.slug === famParam;
  const gradeIs = (g: string) => (i: Row) => g === "all" || gradesOf(i).includes(g);
  const insIs = (x: string) => (i: Row) => x === "all" || (x === "any" ? !!i.ins : i.ins === x);
  const matchesGrade = gradeIs(grade);
  const matchesIns = insIs(ins);
  const matchesExtra = (i: Row) => matchesGrade(i) && matchesIns(i);

  const rows = useMemo(
    () => scope.filter((i) => matchesUse(i) && matchesQuery(i) && matchesFam(i) && matchesOrigin(i) && matchesExtra(i)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [scope, use, query, famParam, origin, grade, ins],
  );

  const useCount = (u: Use | "All") =>
    scope.filter((i) => (u === "All" || i.uses.includes(u)) && matchesQuery(i) && matchesFam(i) && matchesOrigin(i) && matchesExtra(i)).length;
  const famCount = (slug: string) =>
    ALL_ITEMS.filter((i) => i.category.slug === slug && matchesUse(i) && matchesQuery(i) && matchesOrigin(i) && matchesExtra(i)).length;
  const originCount = (o: string) =>
    scope.filter((i) => (o === "all" || originsOf(i).includes(o)) && matchesUse(i) && matchesQuery(i) && matchesFam(i) && matchesExtra(i)).length;
  const others = (i: Row) => matchesUse(i) && matchesQuery(i) && matchesFam(i) && matchesOrigin(i);
  const gradeCount = (g: string) => scope.filter((i) => gradeIs(g)(i) && matchesIns(i) && others(i)).length;
  const insCount = (x: string) => scope.filter((i) => insIs(x)(i) && matchesGrade(i) && others(i)).length;
  const originsHere = ORIGINS.filter((o) => scope.some((i) => originsOf(i).includes(o)));

  const groups = CATEGORIES.map((c) => ({ cat: c, items: rows.filter((r) => r.category.slug === c.slug) })).filter(
    (g) => g.items.length,
  );
  const filtered =
    use !== "All" || !!query || origin !== "all" || grade !== "all" || ins !== "all" || (!family && famParam !== "all");

  // Old ?item= links (from the side panel) now open the full product page
  if (legacyItem) return <Navigate to={`/product/${legacyItem.id}`} replace />;

  return (
    <div>
      <IconSprite />
      {/* Toolbar: search + applications */}
      <div className="sticky top-[72px] z-30 -mx-5 border-b border-border bg-white/90 px-5 py-4 backdrop-blur-xl lg:-mx-8 lg:px-8">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
          <div className="flex flex-col gap-3 sm:flex-row xl:shrink-0">
          <div className="relative sm:flex-1 xl:w-72 xl:flex-none">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <label htmlFor="catalog-search" className="sr-only">
              Search products by name
            </label>
            <input
              id="catalog-search"
              type="search"
              value={q}
              onChange={(e) => set("q", e.target.value || null)}
              placeholder={family ? `Search ${family.name.toLowerCase()}…` : "Search by name, e.g. Pectin, WPC 80"}
              className="w-full rounded-xl border border-input bg-white py-3 pl-11 pr-4 text-[15px] outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/30"
            />
          </div>
          {originsHere.length > 1 && (
            <div className="relative sm:w-56 xl:w-52">
              <Globe2
                className={cn(
                  "pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2",
                  origin !== "all" ? "text-white" : "text-leaf",
                )}
                aria-hidden
              />
              <label htmlFor="catalog-origin" className="sr-only">
                Filter by origin
              </label>
              <select
                id="catalog-origin"
                value={origin}
                onChange={(e) => set("origin", e.target.value === "all" ? null : e.target.value.toLowerCase())}
                className={cn(
                  "w-full cursor-pointer appearance-none rounded-xl border py-3 pl-11 pr-10 text-[15px] font-semibold outline-none transition focus:ring-2 focus:ring-ring/30",
                  origin !== "all"
                    ? "border-primary bg-primary text-white"
                    : "border-input bg-white text-foreground hover:border-leaf",
                )}
              >
                <option value="all">All origins ({originCount("all")})</option>
                {originsHere.map((o) => (
                  <option key={o} value={o} disabled={originCount(o) === 0 && origin !== o}>
                    {o} ({originCount(o)})
                  </option>
                ))}
              </select>
              <ChevronDown
                className={cn(
                  "pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2",
                  origin !== "all" ? "text-white" : "text-muted-foreground",
                )}
                aria-hidden
              />
            </div>
          )}
          {gradesHere.length > 0 && (
            <FilterSelect
              id="catalog-grade"
              label="Filter by grade"
              Icon={BadgeCheck}
              value={grade}
              allLabel={`All grades (${gradeCount("all")})`}
              options={gradesHere.map((g) => ({ value: g, label: g, n: gradeCount(g) }))}
              onChange={(v) => set("grade", v && v.toLowerCase())}
            />
          )}
          {insHere.length > 0 && (
            <FilterSelect
              id="catalog-ins"
              label="Filter by INS number"
              Icon={Hash}
              value={ins}
              allLabel={`All INS (${insCount("all")})`}
              options={[
                { value: "any", label: "Has an INS number", n: insCount("any") },
                ...insHere.map((x) => ({ value: x, label: `INS ${x}`, n: insCount(x) })),
              ]}
              onChange={(v) => set("ins", v && v.toLowerCase())}
            />
          )}
          </div>
          <div role="group" aria-label="Filter by application" className="-mx-1 flex min-w-0 gap-2 overflow-x-auto px-1 pb-1 xl:pb-0">
            {(["All", ...USES] as (Use | "All")[]).map((u) => {
              const Icon = u === "All" ? LayoutGrid : USE_ICONS[u];
              const active = use === u;
              const n = useCount(u);
              return (
                <button
                  key={u}
                  type="button"
                  aria-pressed={active}
                  onClick={() => set("use", u === "All" ? null : u.toLowerCase())}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "border-primary bg-primary text-white shadow-[0_8px_18px_-10px_hsl(210_23%_28%/0.8)]"
                      : "border-border bg-white text-foreground hover:border-leaf hover:text-primary",
                    !active && n === 0 && "opacity-50",
                  )}
                >
                  <Icon className={cn("h-4 w-4", active ? "text-accent" : "text-leaf")} aria-hidden />
                  {u === "All" ? "All uses" : u}
                  <span className={cn("rounded-full px-1.5 text-xs", active ? "bg-white/15" : "bg-secondary text-primary")}>{n}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className={cn("mt-8 gap-8", !family && "lg:grid lg:grid-cols-[240px_1fr]")}>
        {/* Product families */}
        {!family && (
          <nav aria-label="Product families" className="lg:sticky lg:top-[156px] lg:self-start xl:top-[100px]">
            <p className="mb-3 hidden font-display text-xs font-bold uppercase tracking-widest text-muted-foreground lg:block">
              Products
            </p>
            <ul className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 lg:mx-0 lg:max-h-[calc(100vh-11.5rem)] lg:flex-col lg:gap-1 lg:overflow-y-auto lg:overflow-x-hidden lg:px-0 lg:[scrollbar-width:thin] xl:max-h-[calc(100vh-8.5rem)]">
              {[{ slug: "all", name: "All products", image: "" }, ...CATEGORIES].map((c) => {
                const active = famParam === c.slug;
                const n = c.slug === "all" ? ALL_ITEMS.filter((i) => matchesUse(i) && matchesQuery(i) && matchesOrigin(i)).length : famCount(c.slug);
                return (
                  <li key={c.slug} className="shrink-0">
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => set("family", c.slug === "all" ? null : c.slug)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl border px-2.5 py-2 text-left text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:border-transparent",
                        active ? "border-primary bg-secondary text-primary lg:border-transparent" : "border-border bg-white text-foreground hover:bg-secondary/60",
                        n === 0 && !active && "opacity-50",
                      )}
                    >
                      {c.image ? (
                        <img src={thumbUrl(c.image)} alt="" className="h-9 w-9 shrink-0 rounded-lg object-cover" />
                      ) : (
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-white">
                          <LayoutGrid className="h-4 w-4" aria-hidden />
                        </span>
                      )}
                      <span className="flex-1 whitespace-nowrap">{c.name}</span>
                      <span className="text-xs font-bold text-muted-foreground">{n}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}

        {/* Results */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[15px] text-muted-foreground" aria-live="polite">
              Showing <strong className="text-primary">{rows.length}</strong> of {scope.length} products
              {use !== "All" && (
                <>
                  {" "}
                  used in <strong className="text-primary">{use}</strong>
                </>
              )}
              {origin !== "all" && (
                <>
                  {" "}
                  from <strong className="text-primary">{origin}</strong>
                </>
              )}
              {grade !== "all" && (
                <>
                  {" "}
                  in <strong className="text-primary">{grade}</strong> grade
                </>
              )}
              {ins !== "all" && (
                <>
                  {" "}
                  with <strong className="text-primary">{ins === "any" ? "an INS number" : `INS ${ins}`}</strong>
                </>
              )}
              {query && (
                <>
                  {" "}
                  matching <strong className="text-primary">“{q.trim()}”</strong>
                </>
              )}
            </p>
            <div className="flex items-center gap-2">
              {filtered && (
                <button
                  type="button"
                  onClick={() => {
                    const next = new URLSearchParams();
                    if (view === "gallery") next.set("view", "gallery");
                    setParams(next, { replace: true, preventScrollReset: true });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-primary hover:bg-secondary"
                >
                  <X className="h-4 w-4" aria-hidden /> Clear filters
                </button>
              )}
              <div role="group" aria-label="Display" className="flex rounded-full bg-secondary/80 p-1">
                {([
                  { id: "list", label: "List", Icon: List },
                  { id: "gallery", label: "Photos", Icon: Images },
                ] as const).map(({ id, label, Icon }) => {
                  const active = view === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => set("view", id === "list" ? null : id)}
                      className={cn(
                        "relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        active ? "text-primary" : "text-primary/60 hover:text-primary",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId={`view-pill-${family?.slug ?? "all"}`}
                          className="absolute inset-0 rounded-full bg-white shadow-sm"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        />
                      )}
                      <Icon className="relative h-4 w-4" aria-hidden />
                      <span className="relative">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <AnimatePresence mode="popLayout" initial={false}>
            {groups.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 rounded-2xl border border-dashed border-border bg-secondary/40 p-10 text-center"
              >
                <p className="font-display text-lg font-bold text-primary">No products match these filters</p>
                <p className="mt-1 text-sm text-muted-foreground">Try another name or application, or ask us — we can help.</p>
              </motion.div>
            ) : (
              groups.map(({ cat, items }) => (
                <motion.section
                  key={cat.slug}
                  layout="position"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  aria-labelledby={`fam-${cat.slug}`}
                  className="mt-6"
                >
                  {!family && (
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <h3 id={`fam-${cat.slug}`} className="flex items-center gap-3 font-display text-lg font-extrabold text-primary">
                        <img src={thumbUrl(cat.image)} alt="" className="h-10 w-10 rounded-xl object-cover" />
                        {cat.name}
                        <span className="text-sm font-semibold text-muted-foreground">{items.length}</span>
                      </h3>
                      <Link
                        to={`/products/${cat.slug}`}
                        className="hidden items-center gap-1 text-sm font-semibold text-primary hover:underline sm:inline-flex"
                      >
                        Open {cat.name} <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                    </div>
                  )}
                  {family && <h3 id={`fam-${cat.slug}`} className="sr-only">{cat.name}</h3>}
                  {view === "gallery" ? (
                    <Gallery items={items} />
                  ) : (
                    <>
                      <MatrixTable items={items} use={use} onOpen={open} />
                      <CardList items={items} use={use} onOpen={open} />
                    </>
                  )}
                </motion.section>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/** Desktop: product name + origin, then a column per application, like a spec sheet. */
function MatrixTable({ items, use, onOpen }: { items: Row[]; use: Use | "All"; onOpen: (i: Row) => void }) {
  let lastGroup: string | undefined;
  return (
    <div className="card-raised hidden overflow-clip md:block">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-border bg-secondary/70">
            <th scope="col" className="px-5 py-3 text-xs font-bold uppercase tracking-wider text-primary">
              Product
            </th>
            <th scope="col" className="hidden px-3 py-3 text-xs font-bold uppercase tracking-wider text-primary lg:table-cell">
              Origin
            </th>
            {USES.map((u) => {
              const Icon = USE_ICONS[u];
              return (
                <th
                  key={u}
                  scope="col"
                  className={cn(
                    "w-[74px] px-1 py-3 text-center text-[11px] font-bold text-primary",
                    use === u && "bg-accent/40",
                  )}
                >
                  <Icon className="mx-auto mb-1 h-4 w-4 text-leaf" aria-hidden />
                  {u === "Confectionery" ? "Confect." : u}
                </th>
              );
            })}
            <th scope="col" className="w-[150px] px-3 py-3">
              <span className="sr-only">Quote and compare</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((i) => {
            const showGroup = i.group && i.group !== lastGroup;
            lastGroup = i.group;
            return (
              <Fragment key={i.id}>
                {showGroup && (
                  <tr className="border-b border-border bg-white">
                    <th
                      colSpan={USES.length + 3}
                      scope="colgroup"
                      className="px-5 pb-1.5 pt-4 text-xs font-bold uppercase tracking-widest text-[hsl(209_26%_45%)]"
                    >
                      {i.group}
                    </th>
                  </tr>
                )}
                <tr onClick={() => onOpen(i)} className="group mx-row">
                  <th scope="row" className="mx-th">
                    <div className="flex items-center gap-3.5">
                    <Thumb item={i} className="h-12 w-[72px]" />
                    <div className="min-w-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpen(i);
                      }}
                      aria-label={`View details for ${itemLabel(i)}`}
                      className="mx-name"
                    >
                      {i.name} {i.isNew && <NewBadge />}
                    </button>
                    {i.purpose && <span className="mx-sub">{i.purpose}</span>}
                    {i.origin && <span className="mx-xs lg:hidden">Origin: {i.origin}</span>}
                    </div>
                    </div>
                  </th>
                  <td className="mx-otd">
                    <span className="mx-o">
                      <Ic id="globe" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-leaf" /> {i.origin ?? "On request"}
                    </span>
                  </td>
                  {USES.map((u) => {
                    const on = i.uses.includes(u);
                    return (
                      <td key={u} className={cn("mx-c", use === u && "bg-accent/20")}>
                        {on ? (
                          <span className={cn("mx-on", use === u && "bg-primary")}>
                            <Ic id="check" className="h-4 w-4" />
                            <span className="sr-only">Used in {u}</span>
                          </span>
                        ) : (
                          <span className="mx-off" aria-hidden />
                        )}
                      </td>
                    );
                  })}
                  <td className="px-3 py-3.5 text-right align-middle" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-1.5">
                      <AddToQuoteButton id={i.id} from="catalogue" compact />
                      <Link to={quoteHref(i)} aria-label={`Get a quote for ${itemLabel(i)}`} className="mx-q">
                        Quote
                      </Link>
                    </div>
                    <CompareToggle id={i.id} label="Compare" className="mt-1.5 justify-end" />
                  </td>
                </tr>
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Mobile: one compact card per product with application chips. */
function CardList({ items, use, onOpen }: { items: Row[]; use: Use | "All"; onOpen: (i: Row) => void }) {
  return (
    <ul className="card-raised divide-y divide-border overflow-hidden md:hidden">
      {items.map((i) => (
        <li key={i.id} className="p-4">
          {i.group && (
            <p className="text-[11px] font-bold uppercase tracking-widest text-[hsl(209_26%_45%)]">{i.group}</p>
          )}
          <div className="flex items-start justify-between gap-3">
            <button type="button" tabIndex={-1} aria-hidden onClick={() => onOpen(i)} className="shrink-0 active:scale-95">
              <Thumb item={i} className="h-16 w-16" />
            </button>
            <button
              type="button"
              onClick={() => onOpen(i)}
              aria-label={`View details for ${itemLabel(i)}`}
              className="min-w-0 flex-1 rounded text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:opacity-70"
            >
              <span className="block font-display text-base font-bold leading-snug text-foreground">
                {i.name} {i.isNew && <NewBadge />}
              </span>
              {i.purpose && <span className="block text-sm text-muted-foreground">{i.purpose}</span>}
              {i.origin && <span className="mx-xs">Origin: {i.origin}</span>}
              <span className="mt-1.5 inline-flex items-center gap-0.5 text-xs font-bold text-primary">
                View details <ChevronRight className="h-3.5 w-3.5" aria-hidden />
              </span>
            </button>
            <Link
              to={quoteHref(i)}
              aria-label={`Get a quote for ${itemLabel(i)}`}
              className="shrink-0 rounded-full border border-primary/20 px-3 py-1.5 text-xs font-bold text-primary"
            >
              Quote
            </Link>
          </div>
          <div className="mt-2.5">
            <UseChips uses={i.uses} highlight={use} sprite />
          </div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <CompareToggle id={i.id} label="Compare" />
            <AddToQuoteButton id={i.id} from="catalogue" compact />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Small product photo that zooms gently when its row is hovered. */
function Thumb({ item, className }: { item: Row; className?: string }) {
  return (
    <span className={cn("mx-thumb", className)}>
      <img src={thumbUrl(item.image || item.category.image)} alt="" loading="lazy" />
    </span>
  );
}

/** Photo grid: one card per grade. */
function Gallery({ items }: { items: Row[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-3">
      {items.map((i, n) => (
        <motion.li
          key={i.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: Math.min(n, 8) * 0.04 }}
        >
          <MiniCard item={i} category={i.category} />
        </motion.li>
      ))}
    </ul>
  );
}

function NewBadge() {
  return (
    <span className="ml-1 inline-block rounded-full bg-accent px-2 py-0.5 align-middle text-[10px] font-extrabold uppercase tracking-wider text-accent-foreground">
      New
    </span>
  );
}
