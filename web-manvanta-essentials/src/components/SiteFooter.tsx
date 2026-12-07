import { Link } from "@/lib/router";
import { useLocation } from "@tanstack/react-router";
import { ArrowRight, Building2, Globe2, Linkedin, Mail, MapPin, Phone, Star, Store } from "lucide-react";
import { CATEGORIES, CONTACT } from "@/data/products";
import { INDUSTRIES } from "@/data/landings";
import { MAIN_LOCATIONS } from "@/data/locations";
import { cn } from "@/lib/utils";
import { DownloadCatalog } from "./DownloadCatalog";

const COMPANY = [
  { to: "/food-ingredients", label: "Food ingredients" },
  { to: "/industrial-chemicals", label: "Industrial & food chemicals" },
  { to: "/specialty-materials", label: "Specialty materials" },
  { to: "/ingredients", label: "Ingredients A–Z" },
  { to: "/guides", label: "Buyer guides" },
  { to: "/applications", label: "Applications" },
  { to: "/tools", label: "Free tools" },
  { to: "/technical-faq", label: "Technical FAQ" },
  { to: "/glossary", label: "Glossary" },
  { to: "/why-manvanta", label: "Why Manvanta" },
  { to: "/about", label: "About us" },
  { to: "/contact", label: "Contact" },
  { to: "/visiting-card", label: "Visiting card" },
  { to: "/products", label: "Full catalogue" },
];

function ColHead({ children }: { children: string }) {
  return <h2 className="eyebrow border-b border-white/15 pb-3 text-accent">{children}</h2>;
}

const link = "text-white/75 transition-colors hover:text-white";

export function SiteFooter() {
  const { pathname } = useLocation();
  const home = pathname === "/";

  return (
    <footer className={cn("bg-primary text-white", !home && "mt-24")}>
      {/* CTA band */}
      <div className="border-b border-white/15">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-12 lg:grid-cols-[1fr_auto] lg:items-end lg:px-8">
          <div>
            <p className="eyebrow text-accent">Start an order</p>
            <p className="mt-3 max-w-2xl text-[28px] font-extrabold leading-[1.1] tracking-[-0.02em] md:text-[36px]">
              Trusted ingredients. <span className="font-semibold text-accent">Reliable partners.</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center gap-2 rounded-md border border-white/30 px-5 py-3 text-[15px] font-semibold transition-colors hover:border-white hover:bg-white/5"
            >
              <Phone className="h-4 w-4 text-accent" aria-hidden />
              <span className="tabular">{CONTACT.phone}</span>
            </a>
            <Link
              to={home ? "/#enquiry" : "/contact"}
              className="group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-[15px] font-bold text-primary transition-colors hover:bg-[hsl(210_80%_80%)]"
            >
              Send an enquiry
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>
        </div>
      </div>

      {/* Columns */}
      <div className="mx-auto grid max-w-7xl gap-x-8 gap-y-12 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_0.8fr_0.8fr_1.2fr] lg:px-8">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="inline-block rounded-md bg-white px-4 py-3">
            <img
              src="/images/manvanta-logo-640.webp"
              alt="Manvanta Essentials"
              className="h-11 w-auto"
              width={640}
              height={210}
              loading="lazy"
            />
          </div>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/75">
            Food ingredients for manufacturers across India: proteins, sweeteners, starches, flavours,
            stabilisers and more, sourced from established producers with full documentation.
          </p>
          <DownloadCatalog
            variant="link"
            label="Download PDF catalogue"
            className="mt-5 text-accent hover:text-white"
          />
        </div>

        <nav aria-label="Product families">
          <ColHead>Product families</ColHead>
          <ul className="mt-4 space-y-2.5 text-[14px]">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link to={`/products/${c.slug}`} className={link}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Industries">
          <ColHead>Industries</ColHead>
          <ul className="mt-4 space-y-2.5 text-[14px]">
            {INDUSTRIES.map((l) => (
              <li key={l.slug}>
                <Link to={`/${l.slug}`} className={link}>
                  {l.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/industries" className={cn(link, "font-semibold text-accent")}>
                All industries
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Company">
          <ColHead>Company</ColHead>
          <ul className="mt-4 space-y-2.5 text-[14px]">
            {COMPANY.map((c) => (
              <li key={c.to}>
                <Link to={c.to} className={link}>
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <ColHead>Contact</ColHead>
          <address className="mt-4 space-y-3 text-[14px] not-italic">
            <p className="font-semibold text-white">{CONTACT.name}</p>
            <a href={`mailto:${CONTACT.email}`} className={cn(link, "flex items-center gap-2 break-all")}>
              <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden />
              {CONTACT.email}
            </a>
            <a href={CONTACT.phoneHref} className={cn(link, "flex items-center gap-2")}>
              <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden />
              <span className="tabular">{CONTACT.phone}</span>
            </a>
            <a href={CONTACT.websiteHref} className={cn(link, "flex items-center gap-2")}>
              <Globe2 className="h-4 w-4 shrink-0 text-accent" aria-hidden />
              {CONTACT.website}
            </a>
            <a href={CONTACT.linkedinHref} target="_blank" rel="noreferrer" className={cn(link, "flex items-center gap-2")}>
              <Linkedin className="h-4 w-4 shrink-0 text-accent" aria-hidden />
              {CONTACT.linkedinLabel}
            </a>
            <a href={CONTACT.googleReviewHref} target="_blank" rel="noreferrer" className={cn(link, "flex items-center gap-2")}>
              <Star className="h-4 w-4 shrink-0 text-accent" aria-hidden />
              Rate us on Google
            </a>
            <a href={CONTACT.mapsHref} target="_blank" rel="noreferrer" className={cn(link, "flex items-center gap-2")}>
              <Building2 className="h-4 w-4 shrink-0 text-accent" aria-hidden />
              Google Business Profile
            </a>
            <a href={CONTACT.indiamartHref} target="_blank" rel="noreferrer" className={cn(link, "flex items-center gap-2")}>
              <Store className="h-4 w-4 shrink-0 text-accent" aria-hidden />
              IndiaMART
            </a>
            <a href={CONTACT.mapsHref} target="_blank" rel="noreferrer" className={cn(link, "flex items-start gap-2")}>
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
              <span>
                {CONTACT.addressLines[0]}
                <br />
                {CONTACT.addressLines[1]}
              </span>
            </a>
            <p className="text-white/60">{CONTACT.reply}</p>
          </address>
        </div>
      </div>

      {/* Locations served */}
      <nav aria-label="Locations" className="border-t border-white/15">
        <div className="mx-auto max-w-7xl px-5 py-6 lg:px-8">
          <p className="eyebrow text-accent">Supplying across India</p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[13px]">
            {MAIN_LOCATIONS.map((l) => (
              <li key={l.slug}>
                <Link to={`/${l.slug}`} className={link}>
                  {l.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/locations" className={cn(link, "font-semibold text-accent")}>
                All locations
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Bottom row */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 font-mono text-[11px] uppercase tracking-[0.12em] text-white/55 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>
            © {new Date().getFullYear()} Manvanta Essentials ·{" "}
            <a href="https://manvantaessentials.com/" className="normal-case hover:text-white">
              manvantaessentials.com
            </a>
          </p>
          <p>
            <Link to="/privacy-policy" className="normal-case hover:text-white">
              Privacy policy
            </Link>{" "}
            ·{" "}
            <Link to="/terms-of-business" className="normal-case hover:text-white">
              Terms of business
            </Link>
          </p>
          <p>Business-to-business supply only</p>
        </div>
      </div>
    </footer>
  );
}
