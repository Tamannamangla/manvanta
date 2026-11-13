import { Link, Navigate, useLocation } from "react-router-dom";
import { cmsRedirectFor } from "@/data/cms";
import { useSeo } from "@/lib/seo";

const NotFound = () => {
  const { pathname, search } = useLocation();
  // Addresses changed in the admin forward straight away; the next publish makes them true 301s.
  const moved = cmsRedirectFor(pathname.replace(/\/$/, "") || "/");
  useSeo(moved ? null : { title: "Page not found | Manvanta Essentials", description: "This page doesn't exist.", path: pathname, noindex: true });
  if (moved) return <Navigate to={`${moved}${search}`} replace />;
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
