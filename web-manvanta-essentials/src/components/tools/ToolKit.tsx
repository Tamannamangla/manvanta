import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Readable number: Indian digit grouping, up to `max` decimals, trailing zeros dropped. */
export function fmt(n: number, max = 3): string {
  if (!Number.isFinite(n)) return "–";
  const abs = Math.abs(n);
  const digits = abs !== 0 && abs < 0.01 ? 5 : max;
  return n.toLocaleString("en-IN", { maximumFractionDigits: digits });
}

/** Parses a typed number ("1,000" or "0.5"); NaN when empty or invalid. */
export const num = (s: string) => (s.trim() === "" ? NaN : Number(s.replace(/,/g, "")));

const fieldCls =
  "h-12 w-full rounded-md border border-rule bg-white px-3.5 text-[16px] font-semibold text-primary outline-none transition focus:border-primary focus:ring-2 focus:ring-[hsl(209_74%_74%)]/50";

export function NumberField({
  id,
  label,
  value,
  onChange,
  unit,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  unit?: string;
  hint?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow block text-[hsl(209_26%_42%)]">
        {label}
      </label>
      <div className="relative mt-2">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(fieldCls, unit && "pr-16")}
        />
        {unit && (
          <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-[14px] font-semibold text-muted-foreground">
            {unit}
          </span>
        )}
      </div>
      {hint && <p className="mt-1.5 text-[13px] text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function SelectField({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow block text-[hsl(209_26%_42%)]">
        {label}
      </label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={cn(fieldCls, "mt-2 cursor-pointer")}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/** Segmented choice (two or three modes). */
export function Segmented({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex flex-wrap gap-1 rounded-md border border-rule bg-paper p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "rounded px-4 py-2 text-[14px] font-bold transition-colors",
            value === o.value ? "bg-primary text-white" : "text-primary hover:bg-white",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** The calculator's answer: big figure, caption, optional detail. */
export function Result({ label, value, unit, children }: { label: string; value: string; unit?: string; children?: ReactNode }) {
  return (
    <div aria-live="polite" className="rounded-md bg-primary p-6 text-white">
      <p className="eyebrow text-accent">{label}</p>
      <p className="mt-2 font-display text-[40px] font-extrabold leading-none tracking-[-0.02em] tabular sm:text-[48px]">
        {value}
        {unit && value !== "–" && <span className="ml-2 text-[20px] font-bold text-white/70">{unit}</span>}
      </p>
      {children && <div className="mt-4 text-[15px] leading-relaxed text-white/80">{children}</div>}
    </div>
  );
}

/** White panel holding a calculator. */
export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-md border border-rule bg-white p-5 sm:p-8", className)}>{children}</div>;
}
