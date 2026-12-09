/** Where Google sign-in returns; finishes sign-in, then opens the admin. */
import { useEffect, useRef, useState } from "react";

import { AuthProvider, useAuth } from "./auth";

function Finish() {
  const { exchangeCode, error } = useAuth();
  const [oauthError, setOauthError] = useState<string | null>(null);
  const ran = useRef(false);
  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    const params = new URLSearchParams(window.location.search);
    const errParam = params.get("error");
    if (errParam) {
      setOauthError(errParam === "access_denied" ? "Google sign-in was cancelled." : `Google sign-in error: ${errParam}`);
      return;
    }
    const code = params.get("code");
    const state = params.get("state") || "";
    if (!code) {
      window.location.replace("/admin");
      return;
    }
    void exchangeCode(code, state).then((ok) => {
      if (ok) window.location.replace("/admin");
    });
  }, [exchangeCode]);
  const msg = oauthError || error;
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#f6f9fc] font-sans text-[#384959]">
      {!msg && <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#BDDDFC] border-t-[#384959]" />}
      <p className="max-w-md px-4 text-center text-sm">{msg ? msg : "Signing you in…"}</p>
      {msg && (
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
