import { Link, Navigate } from "@/lib/router";
import { useLocation } from "@tanstack/react-router";
import { cmsRedirectFor } from "@/data/cms";
import { useSeo } from "@/lib/seo";

const searchOf = (search: unknown) => {
  try {
    const qs = new URLSearchParams((search ?? {}) as Record<string, string>).toString();
    return qs ? `?${qs}` : "";
  } catch {
    return "";
  }
};

const NotFound = () => {
  const location = useLocation();
  const { pathname } = location;
  const search = searchOf(location.search);
  // Addresses changed in the admin forward straight away; the server does the same for the first load.
  const moved = cmsRedirectFor(pathname.replace(/\/$/, "") || "/");
  useSeo({ title: "Page not found | Manvanta Essentials", description: "This page doesn't exist.", path: pathname, noindex: true });
  if (moved)
    return (
      <Navigate
        to={moved}
        search={Object.fromEntries(new URLSearchParams(search.replace(/^\?/, "")).entries())}
        replace
      />
    );
  return (
  <section className="hero-wash flex min-h-[60vh] items-center justify-center px-5">
    <div className="text-center">
      <img src="/images/manvanta-seal-400.webp" alt="" className="mx-auto h-24 w-24" />
      <h1 className="mt-6 text-4xl font-extrabold text-primary">Page not found</h1>
      <p className="mt-2 text-muted-foreground">The page you're looking for doesn't exist.</p>
      <Link
        to="/"
        className="mt-6 inline-flex rounded-full bg-accent px-6 py-3 font-semibold text-accent-foreground hover:brightness-110"
      >
        Browse products
      </Link>
    </div>
  </section>
  );
};

export default NotFound;
