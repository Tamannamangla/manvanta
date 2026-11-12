import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion";

/** Catalogue-style section heading: a hairline, a numbered label and a left-aligned title. */
export function SectionHead({
  index,
  label,
  title,
  intro,
  action,
  dark,
  id,
}: {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  dark?: boolean;
  id?: string;
}) {
  return (
    <Reveal>
      <div
        className={cn(
          "grid gap-5 border-t pt-6 md:gap-x-0 md:grid-cols-[200px_1fr] lg:grid-cols-[240px_1fr]",
          dark ? "border-white/20" : "border-rule",
        )}
      >
        <p className={cn("eyebrow pt-1.5", dark ? "text-accent" : "text-[hsl(209_26%_42%)]")}>
          <span className="tabular">{index}</span>
          <span className="mx-2 opacity-50">/</span>
          {label}
        </p>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h2
              id={id}
              className={cn(
                "text-[30px] font-extrabold leading-[1.08] tracking-[-0.02em] md:text-[40px]",
                dark ? "text-white" : "text-primary",
              )}
            >
              {title}
            </h2>
            {intro && (
              <p className={cn("mt-4 max-w-2xl text-[17px] leading-relaxed", dark ? "text-white/75" : "text-muted-foreground")}>
                {intro}
              </p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      </div>
    </Reveal>
  );
}

/** Text link with an underline that draws in on hover. */
export function LineLink({ children, dark, className }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border-b pb-1 text-[15px] font-bold transition-colors",
        dark ? "border-white/40 text-white group-hover:border-accent" : "border-primary/30 text-primary group-hover:border-primary",
        className,
      )}
    >
      {children}
    </span>
  );
}
