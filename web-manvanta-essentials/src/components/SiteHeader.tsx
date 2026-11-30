import { useEffect, useState } from "react";
import { Link } from "@/lib/router";
import { useLocation } from "@tanstack/react-router";
import { ArrowRight, Menu, Star, X } from "lucide-react";
import { CONTACT } from "@/data/products";
import { cn } from "@/lib/utils";
import { QuoteListButton } from "./buyer/QuoteList";

const LINKS = [
  { to: "/products", label: "Products", match: (p: string) => p.startsWith("/products") || p.startsWith("/product/") },
  { to: "/guides", label: "Guides", match: (p: string) => p.startsWith("/guides") },
  { to: "/applications", label: "Applications", match: (p: string) => p.startsWith("/applications") },
  { to: "/why-manvanta", label: "Why Manvanta", match: (p: string) => p.startsWith("/why") },
  { to: "/about", label: "About", match: (p: string) => p.startsWith("/about") },
  { to: "/contact", label: "Contact", match: (p: string) => p.startsWith("/contact") },
  { to: "/visiting-card", label: "Visiting Card", match: (p: string) => p.startsWith("/visiting-card") },
];

export function SiteHeader() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const quoteHref = pathname === "/" ? "/#enquiry" : "/contact";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-colors",
        scrolled ? "border-rule" : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
        <Link to="/" aria-label="Manvanta Essentials home" className="shrink-0">
          <img
            src="/images/manvanta-logo-640.webp"
            alt="Manvanta Essentials"
            className="h-11 w-auto md:h-12"
            width={1280}
            height={420}
          />
        </Link>

        <nav aria-label="Main" className="hidden h-full items-stretch gap-5 lg:flex xl:gap-7">
          {LINKS.map((l) => {
            const active = l.match(pathname);
            return (
              <Link
                key={l.to}
                to={l.to}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex items-center text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  "after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:bg-primary after:transition-transform after:duration-300",
                  active
                    ? "text-primary after:scale-x-100"
                    : "text-foreground/75 after:scale-x-0 hover:text-primary hover:after:scale-x-100",
                )}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={CONTACT.googleReviewHref}
            target="_blank"
            rel="noreferrer"
            title="Happy with Manvanta Essentials? A quick Google rating helps other buyers find us. Thank you!"
            className="group hidden items-center gap-2 rounded-md border border-primary/25 px-4 py-2.5 text-[15px] font-semibold text-primary transition-colors hover:border-primary hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 lg:inline-flex"
          >
            <Star className="h-4 w-4 transition-transform group-hover:scale-110" aria-hidden />
            Rate us
          </a>
          <QuoteListButton />
          <Link
            to={quoteHref}
            className="group hidden items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-[hsl(210_23%_22%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:inline-flex"
          >
            Get a quote
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-primary hover:bg-paper lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="border-t border-rule bg-white px-5 pb-5 lg:hidden">
          <ul className="divide-y divide-rule">
            {LINKS.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className={cn(
                    "flex items-center justify-between py-3.5 text-base font-semibold",
                    l.match(pathname) ? "text-primary" : "text-foreground/80",
                  )}
                >
                  {l.label}
                  {l.match(pathname) && <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to={quoteHref}
            onClick={() => setOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 font-semibold text-white"
          >
            Get a quote <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <a
            href={CONTACT.googleReviewHref}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            title="Happy with Manvanta Essentials? A quick Google rating helps other buyers find us. Thank you!"
            className="mt-2 flex items-center justify-center gap-2 rounded-md border border-primary/25 px-5 py-3 font-semibold text-primary"
          >
            <Star className="h-4 w-4" aria-hidden /> Rate us on Google
          </a>
        </nav>
      )}
    </header>
  );
}
