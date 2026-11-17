import { type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus, type LucideIcon } from "lucide-react";
import type { Commitment } from "@/data/promises";

/** Wraps the promise's key phrases in <strong>. */
function emphasise(text: string, phrases: string[]): ReactNode[] {
  if (!phrases.length) return [text];
  const esc = phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return text.split(new RegExp(`(${esc.join("|")})`)).map((part, i) =>
    phrases.includes(part) ? (
      <strong key={i} className="font-semibold">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export function PromiseCard({
  promise: p,
  index,
  icon: Icon,
  open,
  onToggle,
}: {
  promise: Commitment;
  index: number;
  icon: LucideIcon;
  open: boolean;
  onToggle: () => void;
}) {
  const reduce = useReducedMotion();
  const num = String(index + 1).padStart(2, "0");
  const detailId = `promise-detail-${index}`;
  const dark = !!p.feature;

  const toggle = () => {
    onToggle();
    if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate?.(8);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-expanded={open}
      aria-controls={detailId}
      className={
        "promise-card group/card relative flex h-full w-full flex-col overflow-hidden rounded-2xl text-left transition-[box-shadow,border-color,transform] duration-300 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 " +
        (dark
          ? "bg-primary p-6 text-white shadow-[0_18px_40px_-18px_hsl(209_23%_29%/0.75)] md:p-8 "
          : "border bg-white p-6 shadow-[0_10px_30px_-18px_hsl(209_23%_29%/0.45)] hover:shadow-[0_22px_44px_-20px_hsl(209_23%_29%/0.5)] ") +
        (dark ? "" : open ? "border-accent" : "border-border hover:border-accent/70")
      }
    >
      {/* top accent bar that grows on hover / open */}
      <span
        aria-hidden
        className={
          "absolute inset-x-0 top-0 h-1 origin-left bg-accent transition-transform duration-500 ease-out " +
          (open ? "scale-x-100" : "scale-x-0 group-hover/card:scale-x-100")
        }
      />
      {/* soft colour wash behind the icon */}
      <span
        aria-hidden
        className={
          "pointer-events-none absolute -left-10 -top-10 h-44 w-44 rounded-full blur-2xl transition-opacity duration-500 " +
          (dark ? "bg-accent/25 " : "bg-secondary ") +
          (open ? "opacity-100" : "opacity-60 group-hover/card:opacity-100")
        }
      />

      <div className={"relative flex gap-5 " + (dark ? "items-center md:gap-7" : "flex-col sm:flex-row sm:items-start")}>
        <motion.span
          animate={open && !reduce ? { rotate: [0, -8, 6, 0], scale: [1, 1.08, 1] } : { rotate: 0, scale: 1 }}
          transition={{ duration: 0.5 }}
          className={
            "relative flex shrink-0 items-center justify-center rounded-[22px] transition-transform duration-300 group-hover/card:-translate-y-1 group-hover/card:rotate-[-4deg] " +
            (dark
              ? "h-20 w-20 bg-accent text-accent-foreground shadow-[0_12px_28px_-10px_hsl(210_80%_74%/0.8)] md:h-24 md:w-24"
              : "h-20 w-20 bg-gradient-to-br from-secondary to-[hsl(210_80%_94%)] text-primary shadow-[inset_0_0_0_1px_hsl(210_80%_86%)]")
          }
          style={{ transform: "translateZ(40px)" }}
        >
          <Icon className={dark ? "h-10 w-10 md:h-12 md:w-12" : "h-10 w-10"} strokeWidth={1.5} aria-hidden />
        </motion.span>

        <div className="relative min-w-0 flex-1" style={{ transform: "translateZ(24px)" }}>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p
                className={
                  "text-xs font-bold tracking-[0.16em] " + (dark ? "text-accent" : "text-[hsl(209_26%_45%)]")
                }
              >
                {num}
              </p>
              <h3
                className={
                  "mt-1 font-extrabold leading-tight " +
                  (dark ? "text-2xl text-white md:text-3xl" : "text-xl text-foreground")
                }
              >
                {p.title}
              </h3>
            </div>
            <motion.span
              aria-hidden
              animate={{ rotate: open ? 45 : 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className={
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors " +
                (dark
                  ? "bg-white/15 text-white group-hover/card:bg-accent group-hover/card:text-accent-foreground"
                  : open
                    ? "bg-accent text-accent-foreground"
                    : "bg-secondary text-primary group-hover/card:bg-accent group-hover/card:text-accent-foreground")
              }
            >
              <Plus className="h-4 w-4" strokeWidth={2.4} />
            </motion.span>
          </div>
          <p
            className={
              "mt-2 leading-relaxed " +
              (dark
                ? "max-w-2xl text-base text-white/85 [&_strong]:text-white"
                : "text-[15px] text-muted-foreground [&_strong]:text-foreground")
            }
          >
            {emphasise(p.text, p.bold)}
          </p>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={detailId}
            key="detail"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden"
          >
            <motion.p
              initial={reduce ? false : { y: 8 }}
              animate={{ y: 0 }}
              className={
                "mt-4 flex gap-3 rounded-xl px-4 py-3 text-sm font-medium leading-relaxed " +
                (dark ? "bg-white/10 text-white" : "bg-secondary/60 text-primary")
              }
            >
              <span
                aria-hidden
                className={"mt-[7px] h-2 w-2 shrink-0 rounded-full " + (dark ? "bg-accent" : "bg-leaf")}
              />
              {p.detail}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}
