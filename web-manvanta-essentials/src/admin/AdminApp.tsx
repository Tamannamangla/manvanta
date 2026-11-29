/**
 * The private admin panel at /admin. Loaded only when someone opens /admin, never for visitors.
 * Sign-in is Google (Rork Auth); the admin server decides who is allowed in and what they may do.
 */
import { lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ExternalLink,
  FolderTree,
  Images,
  Inbox,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  MapPinned,
  Menu,
  Package,
  Search,
  SearchCheck,
  Settings as SettingsIcon,
  UsersRound,
} from "lucide-react";
import { Toaster } from "sonner";

import { Button } from "@/components/ui/button";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "@/components/ui/command";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { ApiError, api, errorText } from "./api";
import { AuthProvider, signOut, useAuth } from "./auth";
import { AdminStateProvider, ConfirmHost, useAdmin, useGuardedNavigate } from "./context";
import type { Me } from "./types";
import { Loading } from "./ui";

import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import ProductEdit from "./pages/ProductEdit";
import Categories from "./pages/Categories";
import Suppliers from "./pages/Suppliers";
import Enquiries from "./pages/Enquiries";
import EnquiryDetail from "./pages/EnquiryDetail";
import MediaLibrary from "./pages/Media";
import Settings from "./pages/Settings";
import Admins from "./pages/Admins";
// These read every page of the site to show its defaults, so they load only when opened.
const Seo = lazy(() => import("./pages/Seo"));
const Landings = lazy(() => import("./pages/Landings"));

/** Sign-in only works on the rork.app address (custom domains are not supported for sign-in yet). */
const SIGN_IN_HOST = "https://manvanta-essentials.rork.app";

export default function AdminApp() {
  const custom = typeof location !== "undefined" && /(^|\.)manvantaessentials\.com$/.test(location.hostname);
  useEffect(() => {
    if (custom) location.replace(`${SIGN_IN_HOST}${location.pathname}${location.search}`);
  }, [custom]);
  useAdminDocument();
  if (custom) return <Splash label="Opening the admin panel…" />;
  return (
    <AuthProvider>
      <div className="min-h-screen bg-[#f6f9fc] font-sans text-[#384959] antialiased">
        <Gate />
        <ConfirmHost />
        <Toaster position="top-right" theme="light" richColors={false} toastOptions={{ className: "font-sans rounded-md border-[#dbe6f1]" }} />
      </div>
    </AuthProvider>
  );
}

/** Admin pages are private: never indexed, tighter corners than the public site. */
function useAdminDocument() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Admin · Manvanta Essentials";
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const prevRobots = robots?.content;
    if (!robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      document.head.appendChild(robots);
    }
    robots.content = "noindex, nofollow";
    const root = document.documentElement;
    root.style.setProperty("--radius", "0.4rem");
    document.getElementById("root")?.style.removeProperty("visibility");
    return () => {
      document.title = prevTitle;
      if (robots && prevRobots) robots.content = prevRobots;
      root.style.removeProperty("--radius");
    };
  }, []);
}

function Splash({ label }: { label: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f6f9fc]">
      <Loading label={label} />
    </div>
  );
}

/* ---------- sign-in gate ---------- */

function Gate() {
  const { user, isLoading } = useAuth();
  const me = useQuery({
    queryKey: ["admin", "me", user?.email ?? "signed-out"],
    queryFn: () => api<Me>("GET", "/admin/me"),
    enabled: !isLoading,
    retry: (n, e) => e instanceof ApiError && e.status === 0 && n < 2,
    staleTime: 60_000,
  });

  if (isLoading || me.isLoading) return <Splash label="Checking your sign-in…" />;
  if (me.error) {
    const e = me.error;
    if (e instanceof ApiError && e.status === 401) return <SignIn />;
    if (e instanceof ApiError && e.status === 403)
      return <NotAuthorised email={String(e.body.email ?? user?.email ?? "")} />;
    return (
      <AuthScreen>
        <h1 className="font-display text-2xl font-extrabold">Can't reach the admin server</h1>
        <p className="mt-2 text-sm text-[#5a6b7b]">{errorText(e)}</p>
        <Button className="mt-6" onClick={() => void me.refetch()}>
          Try again
        </Button>
      </AuthScreen>
    );
  }
  if (!me.data) return <Splash label="Loading…" />;
  if (!me.data.imported) return <FirstRun me={me.data} />;
  return (
    <AdminStateProvider me={me.data} fallback={<Splash label="Loading the catalogue…" />}>
      <Shell />
    </AdminStateProvider>
  );
}

function AuthScreen({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <aside className="relative hidden overflow-hidden bg-[#384959] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{ backgroundImage: "linear-gradient(#BDDDFC 1px, transparent 1px), linear-gradient(90deg, #BDDDFC 1px, transparent 1px)", backgroundSize: "44px 44px" }}
        />
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[#88BDF2] opacity-20 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white p-1">
            <img src="/images/manvanta-seal.png" alt="" className="h-full w-full object-contain" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#BDDDFC]">Admin panel</span>
        </div>
        <div className="relative">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#88BDF2]">Manvanta Essentials</p>
          <p className="mt-4 max-w-md font-display text-4xl font-extrabold leading-[1.1]">Trusted ingredients. Reliable partners.</p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#BDDDFC]">
            Products, categories, SEO, enquiries and media for manvantaessentials.com, in one private place.
          </p>
        </div>
        <p className="relative font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#6A89A7]">Private · not indexed</p>
      </aside>
      <main className="flex items-center justify-center bg-white px-6 py-16">
        <div className="w-full max-w-sm">
          <img src="/images/manvanta-logo.png" alt="Manvanta Essentials" className="mb-10 h-11 w-auto" />
          {children}
        </div>
      </main>
    </div>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function SignIn() {
  const { signIn, isSigningIn, error, clearError } = useAuth();
  return (
    <AuthScreen>
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6A89A7]">Admin sign-in</p>
      <h1 className="mt-2 font-display text-[28px] font-extrabold leading-tight">Welcome back</h1>
      <p className="mt-2 text-sm text-[#5a6b7b]">Sign in with the Google account that has been given admin access.</p>
      {error && (
        <div className="mt-5 flex items-start justify-between gap-3 rounded-md border border-[#f0d2d2] bg-[#fdf6f6] px-3 py-2.5 text-sm text-[#8a2a2a]">
          <span>{error}</span>
          <button onClick={clearError} className="shrink-0 underline">
            Dismiss
          </button>
        </div>
      )}
      <button
        onClick={() => void signIn("google")}
        disabled={isSigningIn}
        className="mt-7 flex h-12 w-full items-center justify-center gap-3 rounded-md border border-[#cfdbe7] bg-white text-[15px] font-semibold text-[#384959] transition hover:border-[#88BDF2] hover:shadow-[0_0_0_3px_#BDDDFC] active:scale-[0.99] disabled:opacity-60"
      >
        <GoogleMark />
        {isSigningIn ? "Opening Google…" : "Sign in with Google"}
      </button>
      <p className="mt-6 text-xs leading-relaxed text-[#7d8fa0]">
        Passwords and two-step verification are handled by Google. Only approved email addresses can open the panel.
      </p>
    </AuthScreen>
  );
}

function NotAuthorised({ email }: { email: string }) {
  const qc = useQueryClient();
  return (
    <AuthScreen>
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6A89A7]">Not authorised</p>
      <h1 className="mt-2 font-display text-[28px] font-extrabold leading-tight">This account can't open the admin</h1>
      <p className="mt-3 text-sm text-[#5a6b7b]">
        You're signed in as <strong className="text-[#384959]">{email || "an unknown account"}</strong>. Ask the owner to add this email under Admins, or
        sign in with a different Google account.
      </p>
      <Button
        className="mt-7"
        variant="outline"
        onClick={() => {
          signOut();
          void qc.invalidateQueries({ queryKey: ["admin"] });
        }}
      >
        Use a different account
      </Button>
    </AuthScreen>
  );
}

/** The very first owner sign-in copies the website's current catalogue into the admin database. */
function FirstRun({ me }: { me: Me }) {
  const qc = useQueryClient();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const run = async () => {
    setBusy(true);
    setErr("");
    try {
      const [catalogue, details, site] = await Promise.all([
        import("@/data/cms-catalogue.json"),
        import("@/data/cms-details.json"),
        import("@/data/cms-site.json"),
      ]);
      await api("POST", "/admin/import", { catalogue: catalogue.default, details: details.default, site: site.default });
      await qc.invalidateQueries({ queryKey: ["admin"] });
    } catch (e) {
      setErr(errorText(e));
      setBusy(false);
    }
  };
  return (
    <AuthScreen>
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6A89A7]">One-time setup</p>
      <h1 className="mt-2 font-display text-[28px] font-extrabold leading-tight">Set up the admin database</h1>
      {me.role === "owner" ? (
        <>
          <p className="mt-3 text-sm leading-relaxed text-[#5a6b7b]">
            This copies everything on the live website into the admin: all products with their descriptions, specifications, origins and images, the 13
            categories and buying guides, page SEO, landing page text and the existing redirects. Supplier names are linked privately. Web addresses don't
            change.
          </p>
          {err && <p className="mt-4 rounded-md border border-[#f0d2d2] bg-[#fdf6f6] px-3 py-2.5 text-sm text-[#8a2a2a]">{err}</p>}
          <Button className="mt-7 h-11 w-full" onClick={() => void run()} disabled={busy}>
            {busy ? "Copying the catalogue…" : "Copy the catalogue into the admin"}
          </Button>
        </>
      ) : (
        <p className="mt-3 text-sm text-[#5a6b7b]">The owner needs to sign in once to set up the catalogue. Try again after that.</p>
      )}
    </AuthScreen>
  );
}

/* ---------- panel layout ---------- */

interface NavItem {
  to: string;
  label: string;
  icon: typeof Package;
  ownerOnly?: boolean;
  badge?: number;
  note?: string;
}

function useNav(): NavItem[][] {
  const { state } = useAdmin();
  return [
    [
      { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
      { to: "/admin/enquiries", label: "Enquiries", icon: Inbox, badge: state.newEnquiries },
    ],
    [
      { to: "/admin/products", label: "Products", icon: Package },
      { to: "/admin/categories", label: "Categories", icon: FolderTree },
      { to: "/admin/suppliers", label: "Suppliers", icon: LockKeyhole, note: "Private" },
      { to: "/admin/media", label: "Media", icon: Images },
    ],
    [
      { to: "/admin/landings", label: "Landing pages", icon: MapPinned },
      { to: "/admin/seo", label: "SEO & redirects", icon: SearchCheck },
    ],
    [
      { to: "/admin/settings", label: "Settings", icon: SettingsIcon, ownerOnly: true },
      { to: "/admin/admins", label: "Admins & activity", icon: UsersRound, ownerOnly: true },
    ],
  ];
}

const GROUPS = ["Overview", "Catalogue", "Pages", "Account"];

function NavList({ onGo }: { onGo?: () => void }) {
  const { isOwner } = useAdmin();
  const go = useGuardedNavigate();
  const { pathname } = useLocation();
  const nav = useNav();
  const active = (to: string) => (to === "/admin" ? pathname === "/admin" || pathname === "/admin/" : pathname.startsWith(to));
  return (
    <nav className="space-y-6">
      {nav.map((group, gi) => {
        const items = group.filter((i) => !i.ownerOnly || isOwner);
        if (!items.length) return null;
        return (
          <div key={gi}>
            <p className="mb-1.5 px-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#88a3bd]">{GROUPS[gi]}</p>
            <ul className="space-y-0.5">
              {items.map((i) => {
                const on = active(i.to);
                return (
                  <li key={i.to}>
                    <a
                      href={i.to}
                      onClick={(e) => {
                        e.preventDefault();
                        onGo?.();
                        void go(i.to);
                      }}
                      className={cn(
                        "group relative flex items-center gap-3 rounded-[5px] px-3 py-2 text-[14px] transition-colors",
                        on ? "bg-white/[0.11] font-semibold text-white" : "text-[#d3e4f5] hover:bg-white/[0.06] hover:text-white",
                      )}
                    >
                      <span className={cn("absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r bg-[#88BDF2] transition-opacity", on ? "opacity-100" : "opacity-0")} />
                      <i.icon className={cn("h-[17px] w-[17px] shrink-0", on ? "text-[#88BDF2]" : "text-[#9db8d2] group-hover:text-[#BDDDFC]")} strokeWidth={1.8} />
                      <span className="flex-1">{i.label}</span>
                      {i.note && <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#88a3bd]">{i.note}</span>}
                      {!!i.badge && <span className="min-w-[20px] rounded-[3px] bg-[#88BDF2] px-1.5 text-center font-mono text-[11px] font-medium text-[#1f2d3a]">{i.badge}</span>}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}

function SidebarBody({ onGo }: { onGo?: () => void }) {
  const { me } = useAdmin();
  const qc = useQueryClient();
  return (
    <div className="flex h-full flex-col bg-[#384959] text-white">
      <div className="flex items-center gap-3 border-b border-white/10 px-5 py-5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white p-1 shadow-[0_0_0_3px_rgba(136,189,242,0.35)]">
          <img src="/images/manvanta-seal.png" alt="" className="h-full w-full object-contain" />
        </span>
        <div className="min-w-0 leading-tight">
          <p className="font-display text-[15px] font-extrabold tracking-tight">Manvanta</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#88BDF2]">Admin panel</p>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-3 py-5">
        <button
          onClick={() => {
            onGo?.();
            openSearch();
          }}
          className="mb-5 flex w-full items-center gap-2.5 rounded-[5px] border border-white/15 bg-white/[0.05] px-3 py-2 text-left text-[13.5px] text-[#BDDDFC] transition-colors hover:border-[#88BDF2]/60 hover:bg-white/[0.09]"
        >
          <Search className="h-4 w-4 shrink-0" />
          <span className="flex-1">Find anything</span>
          <kbd className="hidden rounded-[3px] border border-white/15 px-1.5 font-mono text-[10px] text-[#9db8d2] lg:inline">{shortcutLabel()}</kbd>
        </button>
        <NavList onGo={onGo} />
      </div>
      <div className="space-y-3 border-t border-white/10 px-5 py-4">
        <a href="/" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[13px] text-[#BDDDFC] hover:text-white">
          <ExternalLink className="h-3.5 w-3.5" /> View website
        </a>
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-[13px] text-white">{me.email}</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#88BDF2]">{me.role}</p>
          </div>
          <button
            onClick={() => {
              signOut();
              void qc.invalidateQueries({ queryKey: ["admin"] });
            }}
            className="rounded-[5px] p-2 text-[#BDDDFC] hover:bg-white/10 hover:text-white"
            aria-label="Sign out on this device"
            title="Sign out on this device"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function Shell() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { state } = useAdmin();
  // Braces matter: newer browsers return a Promise from scrollTo, which React would call as a cleanup.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <div className="min-h-screen lg:pl-64">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">
        <SidebarBody />
      </aside>
      <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-white/10 bg-[#384959] px-4 text-white lg:hidden">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white p-0.5">
            <img src="/images/manvanta-seal.png" alt="" className="h-full w-full object-contain" />
          </span>
          <span className="font-display text-[15px] font-extrabold">Admin</span>
          {state.newEnquiries > 0 && <span className="rounded-[3px] bg-[#88BDF2] px-1.5 font-mono text-[11px] text-[#1f2d3a]">{state.newEnquiries} new</span>}
        </div>
        <div className="flex items-center gap-1">
          <button onClick={openSearch} className="rounded-[5px] p-2 hover:bg-white/10" aria-label="Find anything">
            <Search className="h-5 w-5" />
          </button>
          <button onClick={() => setOpen(true)} className="rounded-[5px] p-2 hover:bg-white/10" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-72 border-0 p-0 [&>button]:text-white">
          <SheetTitle className="sr-only">Admin menu</SheetTitle>
          <SidebarBody onGo={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
      <QuickSearch />
      <main className="mx-auto w-full max-w-[1240px] px-4 py-6 sm:px-6 lg:px-10 lg:py-9">
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route index element={<Dashboard />} />
            <Route path="products" element={<Products />} />
            <Route path="products/new" element={<ProductEdit />} />
            <Route path="products/:key" element={<ProductEdit />} />
            <Route path="categories" element={<Categories />} />
            <Route path="suppliers" element={<Suppliers />} />
            <Route path="landings" element={<Landings />} />
            <Route path="seo" element={<Seo />} />
            <Route path="enquiries" element={<Enquiries />} />
            <Route path="enquiries/:id" element={<EnquiryDetail />} />
            <Route path="media" element={<MediaLibrary />} />
            <Route path="settings" element={<Settings />} />
            <Route path="admins" element={<Admins />} />
            <Route path="*" element={<NotFoundInAdmin />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}

/* ---------- quick search (Ctrl/⌘ K) ---------- */

const SEARCH_EVENT = "manvanta-admin:search";
const openSearch = () => window.dispatchEvent(new Event(SEARCH_EVENT));
const shortcutLabel = () => (typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘K" : "Ctrl K");

/** Jump straight to any admin page, product or category by typing part of its name, INS number or address. */
function QuickSearch() {
  const [open, setOpen] = useState(false);
  const { state, isOwner } = useAdmin();
  const go = useGuardedNavigate();
  const nav = useNav().flat().filter((i) => !i.ownerOnly || isOwner);
  const catName = new Map(state.categories.map((c) => [c.slug, c.name]));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(SEARCH_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(SEARCH_EVENT, onOpen);
    };
  }, []);

  const pick = (to: string) => {
    setOpen(false);
    void go(to);
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Search products, INS numbers, categories or admin pages…" />
      <CommandList className="max-h-[60vh]">
        <CommandEmpty>Nothing matches that.</CommandEmpty>
        <CommandGroup heading="Admin pages">
          {nav.map((i) => (
            <CommandItem key={i.to} value={`page ${i.label}`} onSelect={() => pick(i.to)}>
              <i.icon className="mr-2 h-4 w-4 text-[#6A89A7]" />
              {i.label}
              {!!i.badge && <CommandShortcut>{i.badge} new</CommandShortcut>}
            </CommandItem>
          ))}
          <CommandItem value="page new product add" onSelect={() => pick("/admin/products/new")}>
            <Package className="mr-2 h-4 w-4 text-[#6A89A7]" />
            Add a new product
          </CommandItem>
        </CommandGroup>
        <CommandGroup heading="Categories">
          {state.categories.map((c) => (
            <CommandItem key={c.slug} value={`category ${c.name} ${c.slug}`} onSelect={() => pick("/admin/categories")}>
              <FolderTree className="mr-2 h-4 w-4 text-[#6A89A7]" />
              {c.name}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Products">
          {state.products.map((p) => (
            <CommandItem
              key={p.key}
              value={`${p.data.name} ${p.data.purpose ?? ""} ${p.data.ins ? `ins ${p.data.ins}` : ""} ${p.id} ${p.key}`}
              onSelect={() => pick(`/admin/products/${encodeURIComponent(p.key)}`)}
            >
              <Package className="mr-2 h-4 w-4 shrink-0 text-[#6A89A7]" />
              <span className="min-w-0 flex-1 truncate">
                {p.data.name}
                {p.data.purpose && <span className="text-[#7d8fa0]"> · {p.data.purpose}</span>}
              </span>
              <CommandShortcut className="tracking-normal">
                {!p.published ? "Hidden" : catName.get(p.category) ?? ""}
              </CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

function NotFoundInAdmin() {
  const go = useGuardedNavigate();
  return (
    <div className="py-20 text-center">
      <p className="font-display text-xl font-extrabold">This admin page doesn't exist</p>
      <Button className="mt-5" variant="outline" onClick={() => void go("/admin")}>
        Back to the dashboard
      </Button>
    </div>
  );
}
