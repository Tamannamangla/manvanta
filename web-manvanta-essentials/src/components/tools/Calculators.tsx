import { useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { Link } from "@/lib/router";
import { ALL_ITEMS, itemLabel } from "@/data/products";
import { SWEETENERS, STABILISER_USES, FSSAI_REGS_URL } from "@/data/tools";
import { getApplication } from "@/data/applications";
import { fmt, num, NumberField, Panel, Result, Segmented, SelectField } from "./ToolKit";

const FssaiNote = ({ children }: { children?: React.ReactNode }) => (
  <p className="mt-5 border-l-2 border-[hsl(209_74%_74%)] pl-4 text-[14px] leading-relaxed text-muted-foreground">
    {children ?? "This is arithmetic, not a legal limit."} Check the permitted additives and maximum levels for your food category in the{" "}
    <a href={FSSAI_REGS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-2">
      FSSAI food additive regulations
    </a>
    .
  </p>
);

const GradeLink = ({ id, label, extra }: { id: string; label: string; extra?: string }) => (
  <Link
    to={`/product/${id}`}
    className="group flex items-center justify-between gap-3 rounded-md border border-rule bg-white px-4 py-3 transition-colors hover:border-primary hover:bg-paper"
  >
    <span className="min-w-0">
      <span className="block font-semibold leading-snug text-primary">{label}</span>
      {extra && <span className="mt-0.5 block text-[13px] text-muted-foreground">{extra}</span>}
    </span>
    <ArrowUpRight className="h-4 w-4 shrink-0 text-[hsl(209_26%_45%)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
  </Link>
);

/* ---------- INS number lookup ---------- */

const INS_ITEMS = () =>
  ALL_ITEMS.filter((i) => i.ins)
    .map((i) => ({ id: i.id, ins: i.ins!, label: itemLabel(i), family: i.category.name, uses: i.uses }))
    .sort((a, b) => parseFloat(a.ins) - parseFloat(b.ins) || a.ins.localeCompare(b.ins));

export function InsLookup() {
  const [q, setQ] = useState("");
  const all = useMemo(INS_ITEMS, []);
  const raw = q.trim().toLowerCase();
  // "E415", "INS 211", "ins-330" → the number; plain words ("emulsifier") are searched as typed.
  const query = raw.replace(/^(ins|e)\s*-?\s*(?=\d)/, "");
  const compact = query.replace(/\s/g, "");
  const isNumber = /^\d/.test(compact);
  const rows = query
    ? all.filter((r) =>
        isNumber
          ? r.ins.toLowerCase().replace(/\s/g, "").startsWith(compact)
          : r.label.toLowerCase().includes(raw) || r.family.toLowerCase().includes(raw) || r.uses.some((u) => u.toLowerCase().includes(raw)),
      )
    : all;
  return (
    <Panel>
      <label htmlFor="ins-q" className="eyebrow block text-[hsl(209_26%_42%)]">
        INS / E number or ingredient name
      </label>
      <div className="relative mt-2">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <input
          id="ins-q"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="e.g. 211, E415 or citric"
          autoComplete="off"
          className="h-12 w-full rounded-md border border-rule bg-white pl-11 pr-3.5 text-[16px] font-semibold text-primary outline-none transition placeholder:font-normal focus:border-primary focus:ring-2 focus:ring-[hsl(209_74%_74%)]/50"
        />
      </div>
      <p className="mt-3 text-[14px] text-muted-foreground" aria-live="polite">
        {rows.length} {rows.length === 1 ? "additive" : "additives"} {query ? "match" : "in our catalogue"}
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[520px] border-t border-primary text-left text-[15px]">
          <thead>
            <tr className="border-b border-rule text-[13px] uppercase tracking-wider text-muted-foreground">
              <th scope="col" className="py-3 pr-4 font-bold">INS</th>
              <th scope="col" className="py-3 pr-4 font-bold">Additive</th>
              <th scope="col" className="py-3 pr-4 font-bold">Family</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-rule align-top transition-colors hover:bg-paper">
                <td className="whitespace-nowrap py-3 pr-4 font-display font-extrabold text-primary tabular">{r.ins}</td>
                <td className="py-3 pr-4">
                  <Link to={`/product/${r.id}`} className="font-semibold text-primary underline-offset-2 hover:underline">
                    {r.label}
                  </Link>
                  <span className="block text-[13px] text-muted-foreground">{r.uses.join(", ")}</span>
                </td>
                <td className="py-3 pr-4 text-muted-foreground">{r.family}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && (
          <p className="py-6 text-[15px] text-muted-foreground">
            Not in our catalogue yet.{" "}
            <Link to="/contact" className="font-semibold text-primary underline">
              Ask us
            </Link>{" "}
            and we will check whether we can source it.
          </p>
        )}
      </div>
    </Panel>
  );
}

/* ---------- Sweetener equivalence ---------- */

export function SweetenerCalc() {
  const [sugar, setSugar] = useState("1");
  const [unit, setUnit] = useState("kg");
  const [key, setKey] = useState("sucralose");
  const s = SWEETENERS.find((x) => x.key === key) ?? SWEETENERS[0];
  const grams = num(sugar) * (unit === "kg" ? 1000 : 1);
  const lo = grams / s.high;
  const hi = grams / s.low;
  const show = (g: number) => (g >= 1000 ? `${fmt(g / 1000)} kg` : `${fmt(g)} g`);
  const value = Number.isFinite(grams) && grams > 0 ? (s.low === s.high ? show(lo) : `${show(lo)} – ${show(hi)}`) : "–";
  const product = ALL_ITEMS.find((i) => i.id === s.productId);
  return (
    <Panel>
      <div className="grid gap-5 sm:grid-cols-[1fr_auto]">
        <NumberField id="sw-sugar" label="Sugar in your recipe" value={sugar} onChange={setSugar} unit={unit} />
        <div className="self-end">
          <Segmented label="Unit" value={unit} onChange={setUnit} options={[{ value: "kg", label: "kg" }, { value: "g", label: "g" }]} />
        </div>
      </div>
      <div className="mt-5">
        <SelectField
          id="sw-type"
          label="Replace with"
          value={key}
          onChange={setKey}
          options={SWEETENERS.map((x) => ({ value: x.key, label: `${x.name}${x.ins ? ` (INS ${x.ins})` : ""}` }))}
        />
      </div>
      <div className="mt-6">
        <Result label={`${s.name} for the same sweetness`} value={value}>
          Relative sweetness {s.low === s.high ? `about ${fmt(s.low)}` : `about ${fmt(s.low)} to ${fmt(s.high)}`} × sugar. {s.note}
        </Result>
      </div>
      {product && (
        <div className="mt-4">
          <GradeLink id={product.id} label={itemLabel(product)} extra="See the grade we supply" />
        </div>
      )}
      <FssaiNote>Sweetness estimates only: confirm with a bench trial and taste panel.</FssaiNote>
    </Panel>
  );
}

/* ---------- Dosage ---------- */

export function DosageCalc() {
  const [mode, setMode] = useState("dose");
  const [batch, setBatch] = useState("100");
  const [dose, setDose] = useState("1000");
  const [doseUnit, setDoseUnit] = useState("ppm");
  const [grams, setGrams] = useState("100");
  const kg = num(batch);
  const ppmPer = doseUnit === "%" ? 10000 : 1;
  const d = num(dose);
  const added = num(grams);
  // A dose above 100% (1,000,000 ppm) or a negative figure is not a real recipe.
  const okDose = kg > 0 && d >= 0 && d * ppmPer <= 1_000_000;
  const okBack = kg > 0 && added >= 0 && added <= kg * 1000;
  const g = okDose ? (kg * d * ppmPer) / 1000 : NaN;
  const ppm = okBack ? (added * 1000) / kg : NaN;
  return (
    <Panel>
      <Segmented
        label="What do you want to work out?"
        value={mode}
        onChange={setMode}
        options={[
          { value: "dose", label: "Grams to add" },
          { value: "back", label: "ppm of what I add" },
        ]}
      />
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <NumberField id="ds-batch" label="Finished batch size" value={batch} onChange={setBatch} unit="kg" />
        {mode === "dose" ? (
          <div className="grid grid-cols-[1fr_auto] items-end gap-3">
            <NumberField id="ds-dose" label="Dose" value={dose} onChange={setDose} unit={doseUnit === "%" ? "%" : "ppm"} />
            <Segmented label="Dose unit" value={doseUnit} onChange={setDoseUnit} options={[{ value: "ppm", label: "ppm" }, { value: "%", label: "%" }]} />
          </div>
        ) : (
          <NumberField id="ds-grams" label="Amount you add" value={grams} onChange={setGrams} unit="g" />
        )}
      </div>
      <div className="mt-6">
        {mode === "dose" ? (
          <Result label="Weigh out" value={Number.isFinite(g) ? fmt(g) : "–"} unit="g">
            {Number.isFinite(g)
              ? `That is ${fmt(g / kg)} g per kg of finished product (${fmt(d * ppmPer)} ppm, ${fmt((d * ppmPer) / 10000, 4)}%).`
              : !(kg > 0)
                ? "Enter a batch size above zero."
                : "Enter a dose between 0 and 100% (1,000,000 ppm)."}
          </Result>
        ) : (
          <Result label="Level in the finished product" value={Number.isFinite(ppm) ? fmt(ppm, 1) : "–"} unit="ppm">
            {Number.isFinite(ppm)
              ? `That is ${fmt(ppm / 10000, 4)}%, or ${fmt(ppm)} mg per kg.`
              : !(kg > 0)
                ? "Enter a batch size above zero."
                : "Enter an amount from 0 up to the batch weight."}
          </Result>
        )}
      </div>
      <FssaiNote />
    </Panel>
  );
}

/* ---------- Unit converter ---------- */

const UNITS = [
  { key: "pct", label: "Percent", unit: "%", perPpm: 1 / 10000 },
  { key: "gkg", label: "Grams per kg", unit: "g/kg", perPpm: 1 / 1000 },
  { key: "ppm", label: "Parts per million", unit: "ppm", perPpm: 1 },
  { key: "mgkg", label: "Milligrams per kg", unit: "mg/kg", perPpm: 1 },
] as const;

export function UnitConverter() {
  const [ppm, setPpm] = useState(1000);
  const [editing, setEditing] = useState<{ key: string; text: string } | null>(null);
  return (
    <Panel>
      <div className="grid gap-5 sm:grid-cols-2">
        {UNITS.map((u) => (
          <NumberField
            key={u.key}
            id={`uc-${u.key}`}
            label={u.label}
            unit={u.unit}
            value={editing?.key === u.key ? editing.text : Number.isFinite(ppm) ? String(+(ppm * u.perPpm).toPrecision(10)) : ""}
            onChange={(text) => {
              setEditing({ key: u.key, text });
              const v = num(text);
              setPpm(v >= 0 ? v / u.perPpm : NaN);
            }}
          />
        ))}
      </div>
      {!Number.isFinite(ppm) && (
        <p role="alert" className="mt-4 text-[14px] font-semibold text-[hsl(0_60%_42%)]">
          Enter a number of zero or more.
        </p>
      )}
      <p className="mt-6 rounded-md bg-paper p-4 text-[15px] leading-relaxed text-primary">
        <strong>1% = 10 g/kg = 10,000 ppm = 10,000 mg/kg.</strong> 1 ppm = 1 mg/kg = 0.0001%.
      </p>
    </Panel>
  );
}

/* ---------- Brix ---------- */

export function BrixCalc() {
  const [mode, setMode] = useState("dilute");
  const [mass, setMass] = useState("100");
  const [from, setFrom] = useState("65");
  const [to, setTo] = useState("12");
  const m = num(mass);
  const b1 = num(from);
  const b2 = num(to);
  const okDilute = m > 0 && b1 > 0 && b1 <= 100 && b2 > 0 && b2 < b1;
  const water = okDilute ? m * (b1 / b2 - 1) : NaN;
  const okMake = m > 0 && b2 > 0 && b2 < 100;
  const sugar = okMake ? (m * b2) / 100 : NaN;
  return (
    <Panel>
      <Segmented
        label="What do you want to work out?"
        value={mode}
        onChange={setMode}
        options={[
          { value: "dilute", label: "Dilute a syrup" },
          { value: "make", label: "Make a syrup" },
        ]}
      />
      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        <NumberField id="bx-mass" label={mode === "dilute" ? "Syrup you have" : "Syrup to make"} value={mass} onChange={setMass} unit="kg" />
        {mode === "dilute" && <NumberField id="bx-from" label="Its Brix" value={from} onChange={setFrom} unit="°Bx" />}
        <NumberField id="bx-to" label="Target Brix" value={to} onChange={setTo} unit="°Bx" />
      </div>
      <div className="mt-6">
        {mode === "dilute" ? (
          <Result label="Water to add" value={okDilute ? fmt(water, 2) : "–"} unit="kg">
            {okDilute
              ? `You will have ${fmt(m + water, 2)} kg at ${fmt(b2)} °Brix, with the same ${fmt((m * b1) / 100, 2)} kg of sugar.`
              : !(m > 0)
                ? "Enter how much syrup you have."
                : !(b1 > 0 && b1 <= 100)
                  ? "Enter a starting Brix between 0 and 100."
                  : "The target Brix must be above 0 and lower than the starting Brix."}
          </Result>
        ) : (
          <Result label="Sugar to dissolve" value={okMake ? fmt(sugar, 2) : "–"} unit="kg">
            {okMake
              ? `Plus ${fmt(m - sugar, 2)} kg of water, for ${fmt(m, 2)} kg of syrup at ${fmt(b2)} °Brix. Allow for water lost to evaporation if you heat it.`
              : !(m > 0)
                ? "Enter how much syrup to make."
                : "Enter a target Brix above 0 and below 100."}
          </Result>
        )}
      </div>
      <p className="mt-5 border-l-2 border-[hsl(209_74%_74%)] pl-4 text-[14px] leading-relaxed text-muted-foreground">
        Brix is sugar by weight. Refractometer readings match only for pure sucrose solutions; acids and other solids shift them.
      </p>
    </Panel>
  );
}

/* ---------- Stabiliser selector ---------- */

const gradesFor = (patterns: [string, RegExp][]) => {
  const seen = new Set<string>();
  return patterns.flatMap(([fam, re]) =>
    ALL_ITEMS.filter((i) => i.category.slug === fam && re.test(`${i.group ?? ""} ${i.name}`) && !seen.has(i.id) && seen.add(i.id)),
  );
};

export function StabiliserSelector() {
  const [key, setKey] = useState(STABILISER_USES[0].key);
  const use = STABILISER_USES.find((u) => u.key === key) ?? STABILISER_USES[0];
  const grades = useMemo(() => gradesFor(use.grades), [use]);
  const app = use.application ? getApplication(use.application) : undefined;
  return (
    <Panel>
      <p className="eyebrow text-[hsl(209_26%_42%)]" id="ss-label">
        What are you making?
      </p>
      <div role="radiogroup" aria-labelledby="ss-label" className="mt-3 flex flex-wrap gap-2">
        {STABILISER_USES.map((u) => (
          <button
            key={u.key}
            type="button"
            role="radio"
            aria-checked={u.key === key}
            onClick={() => setKey(u.key)}
            className={
              u.key === key
                ? "rounded-full border border-primary bg-primary px-4 py-2 text-[14px] font-bold text-white"
                : "rounded-full border border-rule bg-white px-4 py-2 text-[14px] font-semibold text-primary transition-colors hover:border-primary hover:bg-paper"
            }
          >
            {u.name}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="font-display text-[22px] font-bold text-primary">What usually works</h3>
          <ul className="mt-4 border-t border-primary">
            {use.picks.map((p) => (
              <li key={p.name} className="border-b border-rule py-3.5">
                <span className="block font-semibold text-primary">{p.name}</span>
                <span className="mt-1 block text-[15px] leading-relaxed text-muted-foreground">{p.why}</span>
              </li>
            ))}
          </ul>
          {app && (
            <p className="mt-4 text-[15px]">
              Read more:{" "}
              <Link to={`/applications/${app.slug}`} className="font-semibold text-primary underline underline-offset-2">
                {app.name}
              </Link>
            </p>
          )}
        </div>
        <div>
          <h3 className="font-display text-[22px] font-bold text-primary">Grades we supply</h3>
          <ul className="mt-4 grid gap-2">
            {grades.map((i) => (
              <li key={i.id}>
                <GradeLink id={i.id} label={itemLabel(i)} extra={i.ins ? `INS ${i.ins} · ${i.category.name}` : i.category.name} />
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            className="mt-4 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-[15px] font-bold text-white transition hover:bg-[hsl(210_23%_22%)]"
          >
            Ask for samples <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
      <FssaiNote>A starting point, not a formulation: trial with samples first.</FssaiNote>
    </Panel>
  );
}

export const CALCULATORS: Record<string, () => React.JSX.Element> = {
  "ins-number-lookup": InsLookup,
  "sweetener-equivalence-calculator": SweetenerCalc,
  "dosage-calculator": DosageCalc,
  "unit-converter": UnitConverter,
  "brix-dilution-calculator": BrixCalc,
  "stabiliser-selector": StabiliserSelector,
};
