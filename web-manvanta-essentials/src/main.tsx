import { createRoot, hydrateRoot } from "react-dom/client";

import App from "./App.tsx";
import { startCmsLive } from "./lib/cmsLive";
import { rememberSource } from "./lib/source";
import "./index.css";

const root = document.getElementById("root")!;
const here = location.pathname.replace(/\/+$/, "") || "/";
const isAdmin = /^\/(admin|auth)(\/|$)/.test(here);
// Each ready-made page names the address it was built for. Addresses without their own page (the
// admin, sign-in, products added since the last publish) get the host's fallback page instead,
// which must be replaced, not taken over.
const builtFor = document.querySelector('meta[name="prerender-path"]')?.getAttribute("content");
const matches = builtFor === here;

if (!isAdmin) rememberSource();

// Built pages already contain the real markup (src/entry-server.tsx): take it over instead of redrawing.
if (!isAdmin && matches && root.firstElementChild && !document.getElementById("prerender")) {
  hydrateRoot(root, <App />, {
    // A mismatch is repaired by redrawing that part; log it quietly so it can be spotted and fixed.
    onRecoverableError: (e) => console.warn("[hydration]", e instanceof Error ? e.message : e),
  });
} else {
  root.replaceChildren();
  createRoot(root).render(<App />);
}
document.documentElement.classList.remove("cms-swap");

if (!isAdmin) startCmsLive(!matches);
