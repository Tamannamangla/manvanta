import { BrowserRouter } from "react-router-dom";
import { createFileRoute } from "@tanstack/react-router";

import AdminApp from "@/admin/AdminApp";

/**
 * The private admin panel. It is a client-side app (it reads sign-in tokens from localStorage and
 * talks to the private admin server), so it renders only in the browser: the server answers with
 * the page shell and this noindex head. Its own routing (react-router) keeps working unchanged
 * inside its own BrowserRouter.
 */
export const Route = createFileRoute("/admin/$")({
  ssr: false,
  component: () => (
    <BrowserRouter>
      <AdminApp />
    </BrowserRouter>
  ),
  head: () => ({
    meta: [
      { title: "Admin · Manvanta Essentials" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});
