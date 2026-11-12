import { useState } from "react";
import { FileCheck2, FileText, MapPin, Package } from "lucide-react";
import { Reveal } from "@/components/motion";
import { ORIGINS } from "@/data/home";
import { cn } from "@/lib/utils";
import { SectionHead } from "./SectionHead";

const STEPS = [
  { t: "Enquiry", d: "Share the product or application, target specification, volume and delivery city." },
  { t: "Specification", d: "We propose suitable grades and share the specification sheet. Samples on request." },
  { t: "Quotation", d: "Price, lead time and terms confirmed in writing for your volume and location." },
  { t: "Dispatch", d: "Delivery coordinated to the agreed schedule, with the COA and updates until it arrives." },
];

const DOCS = [
  { icon: FileText, t: "Specification sheet" },
  { icon: FileCheck2, t: "Certificate of analysis" },
  { icon: Package, t: "Original sealed packing" },
  { icon: MapPin, t: "Delivery anywhere in India" },
];

const PREVIEW = 8;

export function SourcingSupply() {
  const [all, setAll] = useState(false);
  const list = all ? ORIGINS : ORIGINS.slice(0, PREVIEW);

  return (
    <section aria-labelledby="supply-title" className="mx-auto max-w-7xl px-5 pt-20 lg:px-8 lg:pt-28">
      <div>
        <SectionHead
          index="04"
          label="Sourcing & supply"
          id="supply-title"
          title={
            <>
              Sourced from trusted origins.
              <br className="hidden md:block" /> Supplied across India.
            </>
          }
          intro={`Every grade in our catalogue has a known country of origin. Today that is ${ORIGINS.length} countries. Here is how an order moves from your first message to your receiving bay.`}
        />

        {/* Process */}
        <Reveal className="mt-12">
          <ol className="grid gap-px overflow-hidden rounded-md border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, n) => (
              <li key={s.t} className="group relative bg-paper p-6 transition-colors hover:bg-white">
                <span
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100"
                  aria-hidden
                />
                <div className="flex items-center gap-3">
                  <span className="eyebrow tabular text-[hsl(209_26%_42%)]">Step {String(n + 1).padStart(2, "0")}</span>
                  <span className="h-px flex-1 bg-rule transition-colors group-hover:bg-primary/40" aria-hidden />
                </div>
                <p className="mt-5 font-display text-xl font-bold text-primary">{s.t}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{s.d}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[280px_1fr]">
          <Reveal>
            <p className="eyebrow text-[hsl(209_26%_42%)]">With every order</p>
            <ul className="mt-4 divide-y divide-rule border-y border-rule">
              {DOCS.map((d) => (
                <li key={d.t} className="flex items-center gap-3 py-3.5 text-[15px] font-semibold text-primary">
                  <d.icon className="h-[18px] w-[18px] shrink-0 text-leaf" strokeWidth={1.75} aria-hidden />
                  {d.t}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="flex items-baseline justify-between gap-4">
              <p className="eyebrow text-[hsl(209_26%_42%)]">Where our grades come from</p>
              <p className="eyebrow tabular text-muted-foreground">
                {list.length} of {ORIGINS.length}
              </p>
            </div>
            <table className="mt-4 w-full border-t border-primary text-left text-[14px]">
              <thead className="sr-only">
                <tr>
                  <th>Country</th>
                  <th>Supplies</th>
                  <th>Grades</th>
                </tr>
              </thead>
              <tbody>
                {list.map((p) => (
                  <tr key={p.country} className="border-b border-rule transition-colors hover:bg-paper">
                    <td className="py-2.5 pl-1 pr-3 font-semibold text-primary">{p.country}</td>
                    <td className="py-2.5 pr-3 text-muted-foreground">{p.families.join(", ")}</td>
                    <td className="tabular py-2.5 pr-1 text-right font-mono text-[12px] text-primary">
                      {String(p.grades).padStart(2, "0")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {ORIGINS.length > PREVIEW && (
              <button
                type="button"
                onClick={() => setAll((v) => !v)}
                aria-expanded={all}
                className={cn(
                  "mt-5 border-b pb-1 text-[15px] font-bold transition-colors",
                  "border-primary/30 text-primary hover:border-primary",
                )}
              >
                {all ? "Show fewer" : `Show all ${ORIGINS.length} countries`}
              </button>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
