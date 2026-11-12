import { Fragment, useEffect, useMemo, useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { useSeo } from "@/lib/seo";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  ClipboardList,
  Coins,
  FileCheck2,
  FileSearch,
  FileText,
  Handshake,
  Headset,
  MapPin,
  Microscope,
  Package,
  Scale,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/motion";
import { SectionHead } from "@/components/home/SectionHead";
import { PROMISES } from "@/data/promises";
import { FACTS, ORIGINS } from "@/data/home";
import { ALL_ITEMS } from "@/data/products";
import { cn } from "@/lib/utils";

const ICONS: LucideIcon[] = [
  BadgeCheck,
  Workflow,
  Coins,
  FileSearch,
  CalendarCheck,
  Headset,
  ClipboardList,
  Scale,
  Handshake,
  Microscope,
];

const pad = (n: number) => String(n).padStart(2, "0");

/** Renders the promise text with its key phrases emphasised. */
function Emphasised({ text, bold }: { text: string; bold: string[] }) {
  if (!bold.length) return <>{text}</>;
  const re = new RegExp(`(${bold.map((b) => b.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");
  return (
    <>
      {text.split(re).map((part, i) =>
        bold.includes(part) ? (
          <strong key={i} className="font-semibold text-primary">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/** Small corner ticks, like registration marks on a technical drawing. */
function Ticks({ className }: { className?: string }) {
  const t = "absolute h-3 w-3 border-current";
  return (
    <span aria-hidden className={cn("pointer-events-none absolute inset-0", className)}>
      <span className={cn(t, "left-0 top-0 border-l border-t")} />
      <span className={cn(t, "right-0 top-0 border-r border-t")} />
      <span className={cn(t, "bottom-0 left-0 border-b border-l")} />
      <span className={cn(t, "bottom-0 right-0 border-b border-r")} />
    </span>
  );
}

/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section aria-labelledby="why-hero" className="relative isolate overflow-hidden bg-primary text-white">
      <img
        src="/images/why_warehouse.webp"
        alt=""
        className="absolute inset-0 -z-10 h-full w-full object-cover"
        fetchPriority="high"
      />
      {/* Readability: solid slate on the text side, photo shows through on the right */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,hsl(210_23%_22%/0.96)_0%,hsl(210_23%_22%/0.88)_42%,hsl(210_23%_22%/0.35)_100%)]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,hsl(210_23%_18%/0.9)_0%,transparent_45%)]" />

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex items-center justify-between border-b border-white/15 py-4">
          <p className="eyebrow text-accent">Why Manvanta / Operating standards</p>
          <p className="eyebrow tabular hidden text-white/50 sm:block">Doc. MV-01 · {PROMISES.length} commitments</p>
        </div>

        <div className="max-w-3xl pb-16 pt-16 md:pb-24 md:pt-24">
          <Reveal>
            <h1
              id="why-hero"
              className="text-[44px] font-extrabold leading-[1.02] tracking-[-0.025em] sm:text-6xl lg:text-[72px]"
            >
              Built on trust,
              <br />
              <span className="font-semibold text-accent">delivered on time.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              Everything we do is designed to make ingredient buying simple and dependable for your business. These
              are the standards we hold ourselves to on every order, from the first quotation to the receiving bay.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#standards"
                className="group inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 text-[15px] font-bold text-primary transition-colors hover:bg-[hsl(210_80%_80%)]"
              >
                Read the standards
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-white/30 px-6 py-3.5 text-[15px] font-semibold transition-colors hover:border-white hover:bg-white/5"
              >
                Request a quotation
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Facts ledger */}
        <dl className="grid grid-cols-2 border-t border-white/20 md:grid-cols-4">
          {FACTS.map((f, i) => (
            <div
              key={f.label}
              className={cn(
                "py-6 pr-4 md:py-8",
                i % 2 === 1 && "border-l border-white/15 pl-5",
                i >= 2 && "border-t border-white/15 md:border-t-0",
                i === 2 && "md:border-l md:pl-5",
              )}
            >
              <dt className="eyebrow text-white/55">{f.label}</dt>
              <dd className="tabular mt-2 font-display text-4xl font-extrabold md:text-5xl">{pad(f.value)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Standards() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const p = PROMISES[active];
  const Icon = ICONS[active];

  const N = PROMISES.length;
  const prevIdx = (active - 1 + N) % N;
  const nextIdx = (active + 1) % N;

  /** Left/Right on the Previous/Next controls steps through commitments without moving focus. */
  const onStepKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") setActive(prevIdx);
    else if (e.key === "ArrowRight" || e.key === "ArrowDown") setActive(nextIdx);
    else if (e.key === "Home") setActive(0);
    else if (e.key === "End") setActive(N - 1);
    else return;
    e.preventDefault();
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const k = e.key;
    let next = active;
    if (k === "ArrowDown" || k === "ArrowRight") next = (active + 1) % PROMISES.length;
    else if (k === "ArrowUp" || k === "ArrowLeft") next = (active - 1 + PROMISES.length) % PROMISES.length;
    else if (k === "Home") next = 0;
    else if (k === "End") next = PROMISES.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    document.getElementById(`std-tab-${next}`)?.focus();
  };

  return (
    <section id="standards" aria-labelledby="std-title" className="mx-auto max-w-7xl scroll-mt-20 px-5 pt-20 lg:px-8 lg:pt-28">
      <SectionHead
        index="01"
        label="The standards"
        id="std-title"
        title="Ten commitments behind every order"
        intro="Select a commitment to see what it means in practice when you buy from us."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
        {/* Register */}
        <div role="tablist" aria-orientation="vertical" aria-label="Commitments" aria-describedby="std-hint" className="border-t border-primary">
          {PROMISES.map((item, i) => {
            const on = i === active;
            return (
              <button
                key={item.title}
                id={`std-tab-${i}`}
                role="tab"
                type="button"
                aria-selected={on}
                aria-controls="std-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={onKey}
                className={cn(
                  "group relative grid w-full grid-cols-[44px_1fr_auto] items-center gap-3 border-b border-rule py-4 pl-3 pr-2 text-left transition-colors focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring focus-visible:bg-secondary/40",
                  on ? "bg-paper" : "hover:bg-paper/60",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-y-0 left-0 w-[3px] origin-top bg-primary transition-transform duration-300",
                    on ? "scale-y-100" : "scale-y-0",
                  )}
                />
                <span className={cn("eyebrow tabular", on ? "text-primary" : "text-[hsl(209_26%_42%)]")}>{pad(i + 1)}</span>
                <span className={cn("font-display text-[17px] font-bold leading-snug", on ? "text-primary" : "text-foreground/80 group-hover:text-primary")}>
                  {item.title}
                </span>
                <ArrowRight
                  aria-hidden
                  className={cn(
                    "h-4 w-4 transition-all duration-300",
                    on ? "translate-x-0 text-primary opacity-100" : "-translate-x-1 text-muted-foreground opacity-0 group-hover:opacity-60",
                  )}
                />
              </button>
            );
          })}
        </div>

        {/* Detail panel */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div
            id="std-panel"
            role="tabpanel"
            aria-labelledby={`std-tab-${active}`}
            aria-live="polite"
            tabIndex={0}
            className="relative overflow-hidden rounded-md border border-rule bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <div className="flex items-center justify-between border-b border-rule bg-paper px-6 py-3">
              <span className="eyebrow tabular text-[hsl(209_26%_42%)]">
                Commitment {pad(active + 1)} / {pad(PROMISES.length)}
              </span>
              <span className="eyebrow text-[hsl(209_26%_42%)]">Applies to every order</span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="relative px-6 pb-8 pt-8 md:px-10 md:pb-10"
              >
                <span
                  aria-hidden
                  className="tabular pointer-events-none absolute -right-2 -top-6 font-display text-[160px] font-extrabold leading-none text-primary/[0.05]"
                >
                  {pad(active + 1)}
                </span>
                <div className="relative inline-flex h-14 w-14 items-center justify-center text-primary">
                  <Ticks className="text-leaf" />
                  <Icon className="h-7 w-7" strokeWidth={1.6} aria-hidden />
                </div>
                <h3 className="relative mt-6 text-[28px] font-extrabold leading-tight tracking-[-0.015em] text-primary md:text-[34px]">
                  {p.title}
                </h3>
                <p className="relative mt-4 text-[17px] leading-relaxed text-foreground/85">
                  <Emphasised text={p.text} bold={p.bold} />
                </p>
                <div className="relative mt-8 border-t border-rule pt-5">
                  <p className="eyebrow text-[hsl(209_26%_42%)]">In practice</p>
                  <p className="mt-2 text-[15px] font-semibold leading-relaxed text-primary">{p.detail}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Progress rail */}
            <div className="grid grid-cols-10 gap-px border-t border-rule bg-rule" aria-hidden>
              {PROMISES.map((_, i) => (
                <span key={i} className={cn("h-1.5 transition-colors duration-300", i <= active ? "bg-primary" : "bg-paper")} />
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-4 text-sm">
            <button
              type="button"
              aria-controls="std-panel"
              aria-label={`Previous commitment: ${pad(prevIdx + 1)} ${PROMISES[prevIdx].title}`}
              onClick={() => setActive(prevIdx)}
              onKeyDown={onStepKey}
              className="rounded-sm border-b border-primary/30 px-1 pb-0.5 font-bold text-primary hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Previous
            </button>
            <span id="std-hint" className="eyebrow hidden text-center text-muted-foreground sm:block">
              Keys: ↑ ↓ to move · Home / End
            </span>
            <button
              type="button"
              aria-controls="std-panel"
              aria-label={`Next commitment: ${pad(nextIdx + 1)} ${PROMISES[nextIdx].title}`}
              onClick={() => setActive(nextIdx)}
              onKeyDown={onStepKey}
              className="rounded-sm border-b border-primary/30 px-1 pb-0.5 font-bold text-primary hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const DOSSIER = [
  { code: "D-01", icon: FileText, t: "Specification sheet", d: "The technical specification for the exact grade quoted." },
  { code: "D-02", icon: FileCheck2, t: "Certificate of analysis", d: "Batch-wise COA shared with the dispatch." },
  { code: "D-03", icon: ClipboardList, t: "Written terms", d: "Price, lead time and terms confirmed in writing before dispatch." },
  { code: "D-04", icon: Package, t: "Original sealed packing", d: "Supplied in the original sealed packing." },
  { code: "D-05", icon: MapPin, t: "Delivery updates", d: "Delivery date agreed upfront, with updates until it arrives anywhere in India." },
];

function OrderDossier() {
  return (
    <section aria-labelledby="dossier-title" className="mx-auto max-w-7xl px-5 pt-20 lg:px-8 lg:pt-28">
      <SectionHead
        index="02"
        label="Order controls"
        id="dossier-title"
        title="What arrives with every order"
        intro="Standards only count when you can check them. Each order comes with the paperwork your quality and purchase teams need."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Reveal>
          <figure className="relative h-full overflow-hidden rounded-md bg-paper">
            <img
              src="/images/why_qc.webp"
              alt="A powder sample being checked against a specification sheet"
              loading="lazy"
              className="h-full min-h-[280px] w-full object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-[linear-gradient(0deg,hsl(210_23%_18%/0.85),transparent)] px-5 pb-4 pt-10">
              <span className="eyebrow text-white/85">Fig. 02 · Checked against specification</span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.06}>
          <ol className="border-t border-primary">
            {DOSSIER.map((d) => (
              <li
                key={d.code}
                className="group grid grid-cols-[56px_1fr] gap-4 border-b border-rule py-5 transition-colors hover:bg-paper/70 sm:grid-cols-[56px_200px_1fr]"
              >
                <span className="eyebrow tabular pl-1 pt-1 text-[hsl(209_26%_42%)]">{d.code}</span>
                <span className="flex items-center gap-2.5 font-display text-[17px] font-bold text-primary">
                  <d.icon className="h-[18px] w-[18px] shrink-0 text-leaf" strokeWidth={1.75} aria-hidden />
                  {d.t}
                </span>
                <span className="col-start-2 text-[15px] leading-relaxed text-muted-foreground sm:col-start-3">{d.d}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function SourcingNetwork() {
  const origins = ORIGINS;
  const max = Math.max(...origins.map((o) => o.grades));

  return (
    <section aria-labelledby="network-title" className="mx-auto max-w-7xl px-5 pt-20 lg:px-8 lg:pt-28">
      <SectionHead
        index="03"
        label="Sourcing network"
        id="network-title"
        title="Known origins. Traceable grades."
        intro={`Every grade we supply is traceable to its country of origin. Today our ${ALL_ITEMS.length} grades come from ${origins.length} countries, counted directly from our catalogue.`}
        action={
          <Link to="/products" className="group inline-flex">
            <span className="inline-flex items-center gap-2 border-b border-primary/30 pb-1 text-[15px] font-bold text-primary group-hover:border-primary">
              View the catalogue <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
          </Link>
        }
      />

      <div className="mt-10 md:ml-[200px] lg:ml-[240px]">
        <div className="grid grid-cols-[minmax(110px,160px)_1fr_64px] gap-x-4 border-b border-primary pb-2">
          <span className="eyebrow text-[hsl(209_26%_42%)]">Origin</span>
          <span className="eyebrow text-[hsl(209_26%_42%)]">Share of grades</span>
          <span className="eyebrow text-right text-[hsl(209_26%_42%)]">Grades</span>
        </div>
        <ul>
          {origins.map((o, i) => (
            <li key={o.country} className="grid grid-cols-[minmax(110px,160px)_1fr_64px] items-center gap-x-4 border-b border-rule py-2.5">
              <span className="truncate text-[15px] font-semibold text-primary">{o.country}</span>
              <span className="relative h-2 bg-paper" aria-hidden>
                <motion.span
                  className="absolute inset-y-0 left-0 bg-primary"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(o.grades / max) * 100}%` }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.8, delay: Math.min(i, 10) * 0.04, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
              <span className="tabular text-right font-mono text-[13px] text-primary">{pad(o.grades)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[13px] text-muted-foreground">
          Grades with more than one origin are counted under each. Delivered to customers in India only.
        </p>
      </div>
    </section>
  );
}

export default function WhyManvanta() {
  useSeo({
    title: "Why Manvanta | Reliable Food Ingredient Supplier in India",
    description:
      "Why food businesses choose Manvanta Essentials: purity, transparent pricing, technical documents and timely supply of food ingredients across India.",
    path: "/why-manvanta",
  });

  return (
    <>
      <Hero />
      <Standards />
      <OrderDossier />
      <SourcingNetwork />
    </>
  );
}
