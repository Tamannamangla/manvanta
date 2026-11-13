import { createRoot, hydrateRoot } from "react-dom/client";

import App from "./App.tsx";
import "./index.css";

const root = document.getElementById("root")!;

// Built pages already contain the real markup (src/entry-server.tsx): take it over instead of redrawing.
// Pages with only the plain crawler copy (or none, in development) are drawn from scratch.
if (root.firstElementChild && !document.getElementById("prerender")) {
  hydrateRoot(root, <App />, {
    // A mismatch is repaired by redrawing that part; log it quietly so it can be spotted and fixed.
    onRecoverableError: (e) => console.warn("[hydration]", e instanceof Error ? e.message : e),
  });
} else {
  createRoot(root).render(<App />);
}
