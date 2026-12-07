import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { Link, Navigate } from "@/lib/router";
import { useNavigate, useParams } from "@tanstack/react-router";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { motion, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  ChevronLeft,
  ChevronRight,
  Factory,
  FileCheck2,
  Globe2,
  Hash,
  HelpCircle,
  Layers,
  Link2,
  Maximize2,
  Package,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { CONTACT, getItem, isRetired, itemLabel, type Category, type Item } from "@/data/products";
import { WhatsAppButton } from "@/components/WhatsAppPicker";
import { getProductDetail, type ProductDetail } from "@/data/productDetails";
import { getProductImage, mediaUrl, phoneUrl } from "@/data/productImages";
import { insOf } from "@/data/keywords";
import { productFaqs } from "@/data/productFaq";
import { getProductNote, type NoteTable, type ProductNote } from "@/data/productNotes";
import { specTableRows } from "@/data/productSpecs";
import { USE_ICONS } from "@/components/UseFilter";
import { QuickQuote } from "@/components/QuoteForm";
import { GuideLinks } from "@/components/GuideLinks";
import { guidesForItem } from "@/data/buyerGuides";
import { ingredientsForItem } from "@/data/ingredients";
import { IngredientLinks } from "@/components/buyer/IngredientLinks";
import { AddToQuoteButton } from "@/components/buyer/QuoteList";
import { CompareToggle } from "@/components/buyer/Compare";
import { DocumentRequestButton } from "@/components/buyer/DocumentRequest";
import { Reveal } from "@/components/motion";
import { MiniCard } from "@/components/ProductMiniCard";
import { cn } from "@/lib/utils";
import { useSeo } from "@/lib/seo";
import { track } from "@/lib/track";
import { itemMeta } from "@/data/pageMeta";
import NotFound from "./NotFound";

type Row = Item & { category: Category };

/** Full page for one grade: big photo, the story, specs, and a quote form ready to send. */
export default function ProductPage() {
  const { id } = useParams({ strict: false });
  const item = getItem(id);
  const navigate = useNavigate();

  const siblings = item ? item.category.items : [];
  const idx = item ? siblings.findIndex((s) => s.id === item.id) : -1;
  const prev = idx > 0 ? siblings[idx - 1] : undefined;
  const next = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : undefined;

  useSeo(item ? itemMeta(item, getProductDetail(item, item.category)) : null);

  useEffect(() => {
    if (!item) return;
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [item]);

  // GA4 product view, so enquiries can be compared with how often each product is seen.
  useEffect(() => {
    if (item) track("view_item", { items: [{ item_id: item.id, item_name: itemLabel(item), item_category: item.category.name }] });
  }, [item?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // ← / → step through the family
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && /^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowLeft" && prev) navigate({ to: `/product/${prev.id}` });
      if (e.key === "ArrowRight" && next) navigate({ to: `/product/${next.id}` });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next, navigate]);

  if (!item) return isRetired(id) ? <Navigate to="/products" replace /> : <NotFound />;
  // Merged or renamed grades: send old links to the current page
  if (item.id !== id) return <Navigate to={`/product/${item.id}`} replace />;

  const cat = item.category;
  const d = getProductDetail(item, cat);
  const image = getProductImage(item, cat);

  const goQuote = () => {
    const el = document.getElementById("quote");
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => document.getElementById("qq-qty")?.focus({ preventScroll: true }), 600);
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
        await navigator.share({ title: itemLabel(item), url });
        return;
      }
      await navigator.clipboard.writeText(url);
      toast.success("Link copied", { description: "Share this product page with your team." });
    } catch {
      /* user cancelled */
    }
  };

  return (
    <>
      <div className="border-b border-border bg-secondary/60">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto whitespace-nowrap px-5 py-4 text-[15px] lg:px-8"
        >
          <Link to="/products" className="flex items-center gap-1 font-semibold text-primary hover:underline">
            <ChevronLeft className="h-4 w-4" aria-hidden /> Products
          </Link>
          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
          <Link to={`/products/${cat.slug}`} className="font-semibold text-primary hover:underline">
            {cat.name}
          </Link>
          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
          <span aria-current="page" className="truncate font-semibold text-foreground">
            {item.name}
          </span>
        </nav>
      </div>

      {/* Hero */}
      <section className="hero-wash">
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-8 px-5 py-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:px-8 lg:py-12">
          <motion.div
            key={item.id}
            initial={{ scale: 0.97 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0"
          >
            <Gallery item={item} main={image} />
          </motion.div>

          <motion.div
            key={`${item.id}-info`}
            initial={{ y: 16 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-w-0 flex-col"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-[hsl(209_26%_45%)]">
              {cat.name}
              {item.group && ` · ${item.group}`}
            </p>
            <h1 className="mt-2 text-4xl font-extrabold leading-[1.08] text-primary md:text-5xl">
              {item.name}
              {item.isNew && (
                <span className="ml-3 inline-block rounded-full bg-accent px-2.5 py-1 align-middle text-xs font-extrabold uppercase tracking-wider text-accent-foreground">
                  New
                </span>
              )}
            </h1>
            {item.purpose && <p className="mt-2 text-lg font-semibold text-primary/80">{item.purpose}</p>}
            {getProductNote(item.id)?.answer && (
              <p data-testid="product-answer" className="mt-4 max-w-xl text-[16px] leading-relaxed text-foreground/85">
                {getProductNote(item.id)?.answer}
              </p>
            )}

            <dl className="mt-5 grid grid-cols-2 gap-3">
              <Fact icon={Globe2} label="Origin" value={item.origin ?? "On request"} />
              <Fact icon={Factory} label="Family" value={item.category.name} />
              <Fact icon={ShieldCheck} label="Grade" value={item.grade ?? "Food grade"} />
              <Fact icon={FileCheck2} label="Documents" value={item.documents?.length ? `${item.documents.join(", ")} on request` : "On request"} />
              {item.form && <Fact icon={Layers} label="Form" value={item.form} />}
              {item.purity && <Fact icon={CheckCircle2} label="Purity" value={item.purity} />}
              {item.pack && <Fact icon={Package} label="Standard pack" value={item.pack} />}
              {insOf(item) && <Fact icon={Hash} label="INS number" value={`INS ${insOf(item)}`} />}
            </dl>

            <div className="mt-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">Used in</p>
              <ul className="flex flex-wrap gap-2">
                {item.uses.map((u) => {
                  const Icon = USE_ICONS[u];
                  return (
                    <li key={u}>
                      <Link
                        to={`/products?use=${u.toLowerCase()}`}
                        className="group inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-2 text-sm font-semibold text-primary transition hover:-translate-y-0.5 hover:border-leaf hover:shadow-md active:scale-95"
                      >
                        <Icon className="h-4 w-4 text-leaf transition group-hover:scale-110" aria-hidden /> {u}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {!!item.downloads?.length && (
              <div className="mt-6">
                <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">Downloads</p>
                <ul className="flex flex-wrap gap-2">
                  {item.downloads.map((f) => (
                    <li key={f.src}>
                      <a
                        href={mediaUrl(f.src)}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-2 text-sm font-semibold text-primary transition hover:-translate-y-0.5 hover:border-leaf hover:shadow-md active:scale-95"
                      >
                        <Download className="h-4 w-4 text-leaf" aria-hidden /> {f.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={goQuote}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-display text-base font-bold text-accent-foreground shadow-[0_14px_30px_-14px_hsl(210_23%_28%/0.6)] transition hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex-none"
              >
                Get a quote <ArrowRight className="h-5 w-5" aria-hidden />
              </button>
              <WhatsAppButton preselect={[item.id]} />
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/20 bg-white px-5 py-3.5 text-sm font-bold text-primary transition hover:border-primary active:scale-[0.98]"
              >
                <Phone className="h-4 w-4 text-leaf" aria-hidden /> {CONTACT.phone}
              </a>
              <button
                type="button"
                onClick={share}
                aria-label="Copy link to this product"
                className="inline-flex h-[50px] w-[50px] items-center justify-center rounded-full border border-primary/20 bg-white text-primary transition hover:border-primary active:scale-95"
              >
                <Link2 className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2" data-testid="product-buyer-actions">
              <AddToQuoteButton id={item.id} from="product" className="px-4 py-2.5 text-sm" />
              <DocumentRequestButton
                productId={item.id}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-primary/25 bg-white px-4 py-2.5 text-sm font-bold text-primary transition hover:border-primary/50 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <FileCheck2 className="h-4 w-4" aria-hidden /> Request COA / TDS
              </DocumentRequestButton>
              <CompareToggle id={item.id} label="Compare grades" className="py-2.5 text-sm" />
            </div>

            {/* Prev / next in this family */}
            <div className="mt-auto flex items-stretch gap-3 pt-8">
              <StepLink to={prev} dir="prev" />
              <StepLink to={next} dir="next" />
            </div>
            <p className="mt-2 hidden text-xs text-muted-foreground lg:block">
              Grade {idx + 1} of {siblings.length} in {cat.name}. Tip: use your ← → keys.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Details + quote */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-[1fr_400px] lg:px-8">
        <DetailTabs key={item.id} item={item} detail={d} />
        <div className="lg:sticky lg:top-[96px] lg:self-start">
          <QuickQuote key={item.id} id="quote" category={cat} initial={item.id} />
          <p className="mt-3 text-center text-sm text-muted-foreground">
            Delivered across India · {CONTACT.reply.toLowerCase()}
          </p>
        </div>
      </section>

      <SpecsAndOrdering item={item} detail={d} />

      <BuyerNotes item={item} />

      <ProductFaqs item={item} detail={d} />

      <GuideLinks guides={guidesForItem(item)} title="Choosing a grade? Read the buyer guide" className="pb-12" />

      <IngredientLinks pages={ingredientsForItem(item.id)} title="Every grade of this ingredient" className="pb-12" />

      <Related item={item} />
    </>
  );
}

/* ------------------------------------------------------------------ */

/** Main photo, plus thumbnails when the admin added more photos. */
function Gallery({ item, main }: { item: Row; main: string }) {
  const photos = [{ src: main, alt: `${itemLabel(item)} in use` }, ...(item.images ?? []).map((p) => ({ src: mediaUrl(p.src), alt: p.alt }))];
  const [shown, setShown] = useState(0);
  const cur = photos[shown] ?? photos[0];
  if (photos.length === 1) return <ZoomPhoto src={main} alt={`${itemLabel(item)} in use`} />;
  return (
    <div>
      <ZoomPhoto src={cur.src} alt={cur.alt} />
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {photos.map((p, n) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setShown(n)}
            aria-label={`Show photo ${n + 1}: ${p.alt}`}
            aria-pressed={n === shown}
            className={cn(
              "h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-white transition active:scale-95",
              n === shown ? "border-accent" : "border-transparent opacity-75 hover:opacity-100",
            )}
          >
            <img src={p.src} alt="" loading="lazy" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

function ZoomPhoto({ src, alt }: { src: string; alt: string }) {
  const reduce = useReducedMotion();
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const [open, setOpen] = useState(false);

  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Trigger asChild>
        <button
          type="button"
          aria-label="View photo full screen"
          onPointerEnter={(e) => e.pointerType === "mouse" && !reduce && setZoom(true)}
          onPointerLeave={() => setZoom(false)}
          onPointerMove={onMove}
          className="group relative block aspect-[3/2] w-full cursor-zoom-in overflow-hidden rounded-[28px] border border-white bg-secondary shadow-[0_40px_80px_-40px_hsl(210_23%_20%/0.55)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/40"
        >
          {/* The largest thing on the page: fetched first, and phones get the 800 px copy. */}
          <picture>
            {phoneUrl(src) && <source media="(max-width: 767px)" srcSet={phoneUrl(src)} type="image/webp" />}
            <img
              src={src}
              alt={alt}
              fetchPriority="high"
              className="h-full w-full object-cover transition-transform duration-300 ease-out"
              style={{ transform: zoom ? "scale(1.7)" : "scale(1)", transformOrigin: origin }}
            />
          </picture>
          <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-primary shadow-md backdrop-blur transition group-hover:opacity-0">
            <Maximize2 className="h-3.5 w-3.5" aria-hidden /> Enlarge
          </span>
        </button>
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-primary/85 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content className="fixed inset-0 z-50 flex items-center justify-center p-4 outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 sm:p-10">
          <DialogPrimitive.Title className="sr-only">{alt}</DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">Full-size product photo</DialogPrimitive.Description>
          <DialogPrimitive.Close asChild>
            <img src={src} alt={alt} className="max-h-full max-w-full cursor-zoom-out rounded-2xl object-contain shadow-2xl" />
          </DialogPrimitive.Close>
          <DialogPrimitive.Close className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-primary shadow-lg transition hover:scale-105">
            <X className="h-5 w-5" aria-hidden />
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

function Fact({ icon: Icon, label, value }: { icon: typeof Globe2; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white bg-white/75 px-3.5 py-3 shadow-sm backdrop-blur">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary">
        <Icon className="h-[18px] w-[18px] text-leaf" aria-hidden />
      </span>
      <div className="min-w-0">
        <dt className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{label}</dt>
        <dd className="text-sm font-bold leading-snug text-primary [overflow-wrap:anywhere]">{value}</dd>
      </div>
    </div>
  );
}

function StepLink({ to, dir }: { to: Item | undefined; dir: "prev" | "next" }) {
  if (!to) return <div className="flex-1" />;
  const Icon = dir === "prev" ? ArrowLeft : ArrowRight;
  return (
    <Link
      to={`/product/${to.id}`}
      className={cn(
        "group flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-border bg-white/80 px-4 py-3 transition hover:border-leaf hover:bg-white hover:shadow-md active:scale-[0.98]",
        dir === "next" && "flex-row-reverse text-right",
      )}
    >
      <Icon
        className={cn(
          "h-5 w-5 shrink-0 text-leaf transition",
          dir === "prev" ? "group-hover:-translate-x-1" : "group-hover:translate-x-1",
        )}
        aria-hidden
      />
      <span className="min-w-0">
        <span className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          {dir === "prev" ? "Previous" : "Next"}
        </span>
        <span className="block truncate text-sm font-bold text-primary">{to.name}</span>
      </span>
    </Link>
  );
}

/* ------------------------------------------------------------------ */

type TabId = "overview" | "benefits" | "applications" | "industries" | "specs";

/** Links a buyer type to the matching industry page, when there is one. Order matters. */
const INDUSTRY_LINKS: [RegExp, string][] = [
  [/ice cream|kulfi|frozen dessert|frozen yoghurt|soft-serve/i, "ice-cream"],
  [/sugar-free|diabetic|keto|tabletop sweetener/i, "sugar-free"],
  [/plant-based|vegan|meat analogue/i, "plant-based"],
  [/chocolate|cocoa/i, "chocolate"],
  [/mithai|indian sweets/i, "indian-sweets"],
  [/pharma|tablet|syrup/i, "pharma"],
  [/nutrition|nutraceutical|supplement|protein powder|health drink/i, "nutrition"],
  [/bak|bread|biscuit|cookie|cake|rusk|pastr|\bbun|pav|pizza base/i, "bakery"],
  [/dairy|yoghurt|dahi|cheese|paneer|milk|lassi|ghee|butter/i, "dairy"],
  [/confection|candy|toffee|chewing gum|jelly|gumm/i, "confectionery"],
  [/beverage|drink|juice|squash|sharbat|tea|coffee/i, "beverages"],
  [/sauce|ketchup|mayonnaise|dressing|soup|snack|namkeen|meat|ready meal|ready-to-eat|seasoning|noodle|frozen food|pickle|jam/i, "food-processing"],
];
const industryLink = (s: string) => {
  const hit = INDUSTRY_LINKS.find(([re]) => re.test(s));
  return hit ? `/industries/${hit[1]}` : undefined;
};

function DetailTabs({ item, detail }: { item: Row; detail: ProductDetail | undefined }) {
  const tabs: { id: TabId; label: string }[] = [
    { id: "overview", label: "Overview" },
    ...(detail?.benefits ? [{ id: "benefits" as const, label: "Benefits" }] : []),
    ...(detail?.applications ? [{ id: "applications" as const, label: "Applications" }] : []),
    ...(detail?.industries?.length ? [{ id: "industries" as const, label: "Industries" }] : []),
    ...(detail?.specs ? [{ id: "specs" as const, label: "Specifications" }] : []),
  ];
  const [tab, setTabState] = useState<TabId>("overview");
  const [touched, setTouched] = useState(false);
  const setTab = (t: TabId) => {
    setTouched(true);
    setTabState(t);
  };
  const listRef = useRef<HTMLDivElement>(null);

  const onKey = (e: ReactKeyboardEvent) => {
    const i = tabs.findIndex((t) => t.id === tab);
    let n = i;
    if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
    else return;
    e.preventDefault();
    e.stopPropagation();
    setTab(tabs[n].id);
    listRef.current?.querySelectorAll<HTMLButtonElement>("[role=tab]")[n]?.focus();
  };

  const panel = (tab: TabId) => (
    <>
        {tab === "overview" && (
          <div className="space-y-6">
            <div className="space-y-4 text-[17px] leading-relaxed text-foreground/90">
              {(detail?.overview ?? [item.category.summary]).map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
            {detail?.grades && (
              <Block title="Grades available">
                <ul className="flex flex-wrap gap-2">
                  {detail.grades.map((g) => (
                    <li
                      key={g}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-white px-3 py-1.5 text-sm font-semibold text-primary"
                    >
                      <Layers className="h-4 w-4 text-leaf" aria-hidden /> {g}
                    </li>
                  ))}
                </ul>
              </Block>
            )}
            {tabs.length > 1 && (
              <div className="flex flex-wrap gap-2">
                {tabs.slice(1).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className="inline-flex items-center gap-1 rounded-full bg-secondary px-4 py-2 text-sm font-bold text-primary transition hover:bg-accent active:scale-95"
                  >
                    See {t.label.toLowerCase()} <ChevronRight className="h-4 w-4" aria-hidden />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "benefits" && detail?.benefits && (
          <ul className="grid gap-3 sm:grid-cols-2">
            {detail.benefits.map((b, n) => (
              <motion.li
                key={b}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: n * 0.04 }}
                className="card-raised flex gap-3 p-4 text-[15px] leading-snug text-foreground"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-leaf" aria-hidden /> {b}
              </motion.li>
            ))}
          </ul>
        )}

        {tab === "applications" && detail?.applications && (
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {detail.applications.map((a, n) => (
              <motion.li
                key={a}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: n * 0.03 }}
                className="flex items-center gap-3 rounded-2xl border border-border bg-white px-4 py-3 text-[15px] font-semibold text-primary"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden /> {a}
              </motion.li>
            ))}
          </ul>
        )}

        {tab === "industries" && detail?.industries && (
          <div className="space-y-4">
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              Industries, manufacturing units and businesses across India that typically buy and use{" "}
              {item.name}.
            </p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {detail.industries.map((s, n) => {
                const to = industryLink(s);
                const inner = (
                  <>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                      <Factory className="h-[18px] w-[18px]" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">{s}</span>
                    {to && <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5" aria-hidden />}
                  </>
                );
                const cls =
                  "group flex items-center gap-3 rounded-2xl border border-border bg-white px-4 py-3 text-[15px] font-semibold leading-snug text-primary";
                return (
                  <motion.li
                    key={s}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: n * 0.03 }}
                  >
                    {to ? (
                      <Link to={to} className={cn(cls, "transition hover:border-accent hover:shadow-sm active:scale-[0.99]")}>
                        {inner}
                      </Link>
                    ) : (
                      <div className={cls}>{inner}</div>
                    )}
                  </motion.li>
                );
              })}
            </ul>
          </div>
        )}

        {tab === "specs" && detail?.specs && (
          <div className="space-y-4">
            {detail.specs.map((t, n) => (
              <div key={t.title ?? n} className="card-raised overflow-hidden">
                {t.title && (
                  <p className="bg-secondary/70 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-primary">{t.title}</p>
                )}
                <table className="w-full text-[15px]">
                  <tbody>
                    {t.rows.map(([k, v]) => (
                      <tr key={k} className="border-t border-border transition-colors first:border-t-0 hover:bg-secondary/40">
                        <th scope="row" className="w-1/2 px-5 py-2.5 text-left font-medium text-muted-foreground">
                          {k}
                        </th>
                        <td className="px-5 py-2.5 font-semibold text-foreground">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
            <p className="text-sm text-muted-foreground">
              Typical values for guidance. We share the full specification sheet and COA with every quote.
            </p>
          </div>
        )}
    </>
  );

  return (
    <div className="min-w-0">
      <div
        ref={listRef}
        role="tablist"
        aria-label="Product information"
        onKeyDown={onKey}
        className="flex gap-1 overflow-x-auto rounded-2xl bg-secondary/70 p-1.5"
      >
        {tabs.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={active}
              aria-controls={`panel-${t.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setTab(t.id)}
              className={cn(
                "relative shrink-0 flex-1 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active ? "text-primary" : "text-primary/65 hover:text-primary",
              )}
            >
              {active && (
                <motion.span
                  layoutId="tab-pill"
                  className="absolute inset-0 rounded-xl bg-white shadow-[0_6px_16px_-8px_hsl(210_23%_28%/0.45)]"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative">{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Every panel stays in the page (inactive ones hidden), so search engines read all of it. */}
      {tabs.map((t) =>
        t.id === tab ? (
          <motion.div
            key={t.id}
            role="tabpanel"
            id={`panel-${t.id}`}
            aria-labelledby={`tab-${t.id}`}
            initial={touched ? { opacity: 0, y: 10 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="pt-7"
          >
            {panel(t.id)}
          </motion.div>
        ) : (
          <div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden className="pt-7">
            {panel(t.id)}
          </div>
        ),
      )}
    </div>
  );
}

/** One plain table per product: identity, origin, pack, documents and the owner's ordering terms. */
function SpecsAndOrdering({ item, detail }: { item: Row; detail: ProductDetail | undefined }) {
  const rows = specTableRows(item, detail);
  const tables = getProductNote(item.id)?.tables ?? [];
  return (
    <section aria-labelledby="specs-ordering-title" className="mx-auto max-w-7xl px-5 pb-12 lg:px-8">
      <div className="border-t border-primary pt-8">
        <p className="eyebrow text-[hsl(209_26%_42%)]">At a glance</p>
        <h2 id="specs-ordering-title" className="mt-2 font-display text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
          Specifications and ordering
        </h2>
        <div className="mt-6 max-w-4xl overflow-x-auto">
          <table className="w-full border-collapse text-left text-[15px]" data-testid="specs-ordering-table">
            <caption className="sr-only">Specifications and ordering: {itemLabel(item)}</caption>
            <tbody>
              {rows.map(([k, v]) => (
                <tr key={k} className="border-b border-rule align-top">
                  <th scope="row" className="w-[34%] py-2.5 pr-4 font-semibold text-primary">
                    {k}
                  </th>
                  <td className="py-2.5 leading-snug text-foreground/85">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {tables.map((t) => (
          <DataTable key={t.id} table={t} />
        ))}
      </div>
    </section>
  );
}

function DataTable({ table }: { table: NoteTable }) {
  return (
    <div className="mt-10 max-w-4xl">
      <h3 id={table.id} className="font-display text-xl font-extrabold tracking-tight text-primary">
        {table.caption}
      </h3>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-left text-[15px]" aria-labelledby={table.id}>
          <thead>
            <tr className="border-b-2 border-primary">
              {table.head.map((h) => (
                <th key={h} scope="col" className="py-2.5 pr-4 font-display text-xs font-bold uppercase tracking-widest text-primary">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((r) => (
              <tr key={r.join("|")} className="border-b border-rule align-top">
                {r.map((c, k) =>
                  k === 0 ? (
                    <th key={k} scope="row" className="py-2.5 pr-4 font-semibold text-primary">
                      {c}
                    </th>
                  ) : (
                    <td key={k} className="py-2.5 pr-4 leading-snug text-foreground/85">
                      {c}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && <p className="mt-3 text-[14px] leading-relaxed text-foreground/75">{table.note}</p>}
      {table.source && (
        <p className="mt-2 text-[14px] text-foreground/75">
          Source:{" "}
          <a href={table.source.url} target="_blank" rel="noopener" className="font-semibold text-primary underline underline-offset-2">
            {table.source.label}
          </a>
        </p>
      )}
    </div>
  );
}

/** "Buying X: what to specify" — written notes for grades whose catalogue entry is short (productNotes.ts). */
function BuyerNotes({ item }: { item: Row }) {
  const note: ProductNote | undefined = getProductNote(item.id);
  if (!note) return null;
  const name = itemLabel(item);
  return (
    <section aria-labelledby="buyer-notes-title" className="mx-auto max-w-7xl px-5 pb-12 lg:px-8">
      <div className="border-t border-primary pt-8">
        <p className="eyebrow text-[hsl(209_26%_42%)]">Buyer notes</p>
        <h2 id="buyer-notes-title" className="mt-2 font-display text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
          Buying {name}: what to specify
        </h2>
        <div className="mt-6 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="max-w-3xl space-y-4">
            {note.about.map((t) => (
              <p key={t.slice(0, 32)} className="text-[16px] leading-relaxed text-foreground/85">
                {t}
              </p>
            ))}
            {note.storage && (
              <p className="text-[15px] leading-relaxed text-foreground/80">
                <span className="font-bold text-primary">Storage: </span>
                {note.storage}
              </p>
            )}
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
            <NoteList title="Put this in your enquiry" items={note.specify} />
            <NoteList title="Check on the COA and TDS" items={note.check} />
          </div>
        </div>
        {note.links && note.links.length > 0 && (
          <nav aria-label={`Related to ${name}`} className="mt-8">
            <h3 className="font-display text-xs font-bold uppercase tracking-widest text-primary">Related pages</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {note.links.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="inline-flex items-center gap-1.5 rounded-md border border-rule bg-white px-3 py-1.5 text-[14px] font-semibold text-primary transition hover:border-primary hover:bg-paper"
                  >
                    {l.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </section>
  );
}

function NoteList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="font-display text-xs font-bold uppercase tracking-widest text-primary">{title}</h3>
      <ul className="mt-3 border-t border-rule">
        {items.map((t) => (
          <li key={t} className="flex gap-2.5 border-b border-rule py-2.5 text-[15px] leading-snug text-foreground/85">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(209_26%_45%)]" aria-hidden />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Plain-language buyer questions, visible on the page and mirrored in the FAQPage schema. */
function ProductFaqs({ item, detail }: { item: Row; detail: ProductDetail | undefined }) {
  const faqs = productFaqs(item, detail);
  if (!faqs.length) return null;
  return (
    <section aria-labelledby="product-faq-title" className="mx-auto max-w-7xl px-5 pb-12 lg:px-8">
      <h2 id="product-faq-title" className="font-display text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
        Questions buyers ask about {itemLabel(item)}
      </h2>
      <dl className="mt-6 grid items-start gap-4 md:grid-cols-2">
        {faqs.map((f) => (
          <div key={f.q} className="card-raised p-5">
            <dt className="flex gap-2.5 text-[16px] font-bold leading-snug text-primary">
              <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden /> {f.q}
            </dt>
            <dd className="mt-2 pl-[30px] text-[15px] leading-relaxed text-foreground/85">{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 font-display text-xs font-bold uppercase tracking-widest text-primary">{title}</h2>
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Related({ item }: { item: Row }) {
  const cat = item.category;
  const others = cat.items.filter((i) => i.id !== item.id);
  // Same sub-family first, then the rest of the family
  const sorted = [...others.filter((i) => item.group && i.group === item.group), ...others.filter((i) => !item.group || i.group !== item.group)];
  const rail = useRef<HTMLUListElement>(null);
  if (!sorted.length) return null;

  const scroll = (dir: 1 | -1) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section aria-labelledby="related-title" className="border-t border-border bg-secondary/40 py-12">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="flex items-end justify-between gap-4">
          <div>
            <h2 id="related-title" className="text-2xl font-extrabold text-primary md:text-3xl">
              More in {cat.name}
            </h2>
            <p className="mt-1 text-muted-foreground">{sorted.length} more grades from the same family.</p>
          </div>
          <div className="hidden gap-2 sm:flex">
            {([-1, 1] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => scroll(d)}
                aria-label={d < 0 ? "Scroll back" : "Scroll forward"}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 bg-white text-primary transition hover:border-primary active:scale-90"
              >
                {d < 0 ? <ChevronLeft className="h-5 w-5" aria-hidden /> : <ChevronRight className="h-5 w-5" aria-hidden />}
              </button>
            ))}
          </div>
        </Reveal>
        <ul
          ref={rail}
          className="-mx-5 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] lg:-mx-8 lg:px-8"
        >
          {sorted.map((r) => (
            <li key={r.id} className="w-[72%] shrink-0 snap-start sm:w-[300px]">
              <MiniCard item={r} category={cat} />
            </li>
          ))}
        </ul>
        <Link
          to={`/products/${cat.slug}`}
          className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
        >
          Compare every {cat.name.toLowerCase()} grade <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
