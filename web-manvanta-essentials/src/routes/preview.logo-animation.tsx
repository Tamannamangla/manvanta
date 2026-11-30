import { createFileRoute } from "@tanstack/react-router";
import { RotateCcw } from "lucide-react";
import { useState } from "react";

import { LogoAssemble, type LogoVariant } from "@/components/brand/LogoAssemble";

// Private preview of the logo animation for the owner to choose from. Not linked, not in the sitemap,
// noindex, and outside the public layout (no analytics).
export const Route = createFileRoute("/preview/logo-animation")({
  ssr: false,
  component: LogoPreview,
  head: () => ({
    meta: [
      { title: "Logo animation preview · Manvanta Essentials" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

const OPTIONS: { id: LogoVariant; label: string; name: string; blurb: string }[] = [
  {
    id: "powder",
    label: "Option A",
    name: "Powder settles",
    blurb: "Fine grains in the logo's own colours pour in and settle into shape, the way an ingredient fills a mould. The ring spirals into place, the M fills from below, the leaf drifts in and the name settles last.",
  },
  {
    id: "parts",
    label: "Option B",
    name: "Parts assemble",
    blurb: "A calmer build: the silver ring draws itself, the M rises into it, the leaf grows out of the M, then MANVANTA and ESSENTIALS wipe in.",
  },
];

function LogoPreview() {
  const [keys, setKeys] = useState<Record<LogoVariant, number>>({ powder: 0, parts: 0 });
  const replay = (id: LogoVariant) => setKeys((k) => ({ ...k, [id]: k[id] + 1 }));
  const replayAll = () => setKeys((k) => ({ powder: k.powder + 1, parts: k.parts + 1 }));

  return (
    <main className="min-h-screen bg-white text-foreground">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">Private preview · not on the live site</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
          <h1 className="font-display text-3xl font-extrabold text-primary sm:text-4xl">Logo animation</h1>
          <button
            type="button"
            onClick={replayAll}
            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            data-testid="replay-all"
          >
            <RotateCcw className="h-4 w-4" aria-hidden /> Replay both
          </button>
        </div>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-foreground/85">
          Both options are cut from your real logo file, so the final logo is exactly the same. Nothing is redrawn. Visitors who turn off motion on their device see the plain logo.
        </p>

        <div className="mt-10 space-y-14">
          {OPTIONS.map((o) => (
            <section key={o.id} aria-labelledby={`h-${o.id}`} className="border-t border-border pt-6" data-testid={`option-${o.id}`}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-xl">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">{o.label}</p>
                  <h2 id={`h-${o.id}`} className="mt-1 font-display text-2xl font-extrabold text-primary">{o.name}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-foreground/85">{o.blurb}</p>
                </div>
                <button
                  type="button"
                  onClick={() => replay(o.id)}
                  className="inline-flex items-center gap-2 rounded-md border border-primary/25 px-4 py-2.5 text-sm font-bold text-primary hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden /> Replay
                </button>
              </div>

              {/* Large stage, as on a homepage intro */}
              <div className="mt-6 flex items-center justify-center overflow-hidden rounded-md border border-border bg-[#F5F8FB] px-6 py-16 sm:py-24">
                <LogoAssemble variant={o.id} playKey={keys[o.id]} className="w-full max-w-[560px]" />
              </div>

              {/* In context: header bar and the round seal */}
              <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_auto]">
                <div className="overflow-hidden rounded-md border border-border">
                  <p className="border-b border-border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">In the header</p>
                  <div className="flex items-center justify-between gap-4 bg-white px-4 py-3">
                    <LogoAssemble variant={o.id} playKey={keys[o.id]} className="w-[150px] sm:w-[170px]" />
                    <div className="hidden items-center gap-5 text-sm font-semibold text-primary md:flex">
                      <span>Products</span>
                      <span>Why Manvanta</span>
                      <span>About</span>
                      <span>Contact</span>
                    </div>
                    <span className="rounded-md bg-primary px-3 py-2 text-xs font-bold text-white">Get a quote</span>
                  </div>
                </div>
                <div className="overflow-hidden rounded-md border border-border">
                  <p className="border-b border-border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Seal only</p>
                  <div className="flex items-center justify-center bg-white px-8 py-6">
                    <LogoAssemble variant={o.id} mark="seal" playKey={keys[o.id]} className="w-[120px]" />
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
