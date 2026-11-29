import { createFileRoute } from "@tanstack/react-router";

import AuthCallback from "@/admin/AuthCallback";

// Where Google sign-in returns; finishes sign-in in the browser and moves on to /admin.
export const Route = createFileRoute("/auth/callback")({
  ssr: false,
  component: AuthCallback,
  head: () => ({
    meta: [
      { title: "Signing in…" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});
