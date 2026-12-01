import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "@tanstack/react-router";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { WhatsAppPicker } from "./WhatsAppPicker";
import { QuoteListSheet } from "./buyer/QuoteList";
import { CompareTray } from "./buyer/Compare";
import { rememberSource } from "@/lib/source";
import { startCmsLive } from "@/lib/cmsLive";
import { track } from "@/lib/track";

export function Layout() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // Wait a frame so the target section has rendered
      const id = decodeURIComponent(hash.slice(1));
      const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "start" }), 60);
      return () => window.clearTimeout(t);
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash]);
  useEffect(() => {
    // How this visit arrived (for the enquiry log) and keeping the page in step with the admin's
    // latest content (both browser-only).
    rememberSource();
    startCmsLive(false);
    // Taps on any email or phone link count as contact intent in GA4 (contact_click).
    const onClick = (ev: MouseEvent) => {
      const a = (ev.target as Element | null)?.closest?.("a[href^='mailto:'], a[href^='tel:']");
      if (a) track("contact_click", { method: a.getAttribute("href")!.startsWith("tel:") ? "phone" : "email" });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Suspense fallback={<div className="min-h-[70vh]" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <SiteFooter />
      <WhatsAppPicker />
      <CompareTray />
      <QuoteListSheet />
    </div>
  );
}
