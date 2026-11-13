/** Where Google sign-in returns on the published site; finishes sign-in, then opens the admin. */
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

import { AuthProvider, useAuth } from "./auth";

function Finish() {
  const { exchangeCode, error } = useAuth();
  const navigate = useNavigate();
  const ran = useRef(false);
  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    const code = new URLSearchParams(window.location.search).get("code");
    if (!code) {
      navigate("/admin", { replace: true });
      return;
    }
    void exchangeCode(code).then(() => {
      // On failure stay here and show the reason.
      if (localStorage.getItem("rork:refresh_token")) navigate("/admin", { replace: true });
    });
  }, [exchangeCode, navigate]);
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#f6f9fc] font-sans text-[#384959]">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#BDDDFC] border-t-[#384959]" />
      <p className="text-sm">{error ? error : "Signing you in…"}</p>
      {error && (
        <a href="/admin" className="text-sm font-semibold underline">
          Back to sign-in
        </a>
      )}
    </div>
  );
}

export default function AuthCallback() {
  useEffect(() => {
    const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (robots) robots.content = "noindex, nofollow";
  }, []);
  return (
    <AuthProvider>
      <Finish />
    </AuthProvider>
  );
}
