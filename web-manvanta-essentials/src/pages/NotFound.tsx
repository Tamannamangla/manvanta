import { Link } from "react-router-dom";

const NotFound = () => (
  <section className="hero-wash flex min-h-[60vh] items-center justify-center px-5">
    <div className="text-center">
      <img src="/images/manvanta-seal.png" alt="" className="mx-auto h-24 w-24" />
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

export default NotFound;
