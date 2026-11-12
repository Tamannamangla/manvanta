import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { CONTACT } from "@/data/products";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "link";

/** Builds the full product catalogue PDF in the browser and downloads it. */
export function DownloadCatalog({ variant = "solid", className, label = "Download catalogue" }: {
  variant?: Variant;
  className?: string;
  label?: string;
}) {
  const [busy, setBusy] = useState(false);

  const onClick = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const { downloadCatalogPdf } = await import("@/lib/catalogPdf");
      await downloadCatalogPdf(CONTACT.websiteHref);
    } catch (e) {
      console.error("Catalogue download failed", e);
      toast.error("Could not create the catalogue. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const Icon = busy ? Loader2 : Download;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-busy={busy}
      className={cn(
        "inline-flex items-center gap-2 font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-70",
        variant === "solid" &&
          "rounded-full bg-accent px-5 py-3 text-accent-foreground shadow-[0_10px_24px_-12px_hsl(210_23%_28%/0.6)] hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0",
        variant === "outline" &&
          "rounded-full border border-primary/25 bg-white px-5 py-3 text-primary hover:border-primary hover:bg-secondary/60",
        variant === "link" && "text-sm font-semibold text-primary underline-offset-4 hover:underline",
        className,
      )}
    >
      <Icon className={cn(variant === "link" ? "h-4 w-4" : "h-5 w-5", busy && "animate-spin")} aria-hidden />
      {busy ? "Preparing PDF…" : label}
      {variant !== "link" && !busy && <span className="text-xs font-semibold opacity-70">PDF</span>}
    </button>
  );
}
