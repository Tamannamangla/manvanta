/* Rork Auth (Google sign-in) for the admin panel, following .rork/skills/auth/web.md. */
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

const AUTH_URL = import.meta.env.EXPO_PUBLIC_RORK_AUTH_URL as string;
const APP_KEY = import.meta.env.EXPO_PUBLIC_RORK_APP_KEY as string;

const ACCESS_TOKEN_KEY = "rork:access_token";
const REFRESH_TOKEN_KEY = "rork:refresh_token";
const CODE_VERIFIER_KEY = "rork:pkce_verifier";

function generateCodeVerifier(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

async function generateCodeChallenge(verifier: string): Promise<string> {
  const data = new TextEncoder().encode(verifier);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return btoa(String.fromCharCode(...new Uint8Array(hash)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

// A token this close to expiring is refreshed first, so a request never leaves with one about to die.
const EXPIRY_MARGIN_MS = 60_000;

interface User {
  id: string;
  email: string;
  name?: string;
  picture?: string;
}

/**
 * Decode the JWT payload to extract user info. A token that has expired, or will within a minute,
 * gives null, unless `allowExpired` asks who the stored session belongs to.
 */
function userFromToken(token: string, allowExpired = false): User | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;

    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));

    if (!allowExpired && payload.exp && payload.exp * 1000 < Date.now() + EXPIRY_MARGIN_MS) {
      return null;
    }

    return {
      id: payload.sub,
      email: payload.email ?? "",
      name: payload.name,
      picture: payload.picture,
    };
  } catch {
    return null;
  }
}

// How long to wait before asking Rork again after a refresh that could not be answered.
const REFRESH_RETRY_MS = 30_000;

// A refresh that takes longer than this counts as not answered, so nothing waits on it forever.
const REFRESH_TIMEOUT_MS = 15_000;

// Shows the signed-in user in the UI. AuthProvider sets it; the session functions below call it.
let showUser: (user: User | null) => void = () => {};
let refreshInFlight: Promise<string | null> | null = null;
let retryRefreshAfter = 0;

/**
 * A valid access token for a request to your backend, refreshed first when it has expired or is
 * about to. Pass `rejected`, the token your backend just answered 401 for, to get a new one.
 * Null when signed out, or when Rork cannot be reached right now.
 */
export async function getAccessToken(rejected?: string): Promise<string | null> {
  const accessToken = localStorage.getItem(ACCESS_TOKEN_KEY);
  const usable = accessToken && accessToken !== rejected && userFromToken(accessToken);
  const token = usable ? accessToken : await refreshToken();

  // A request is only retried for the user it was made for: after an account switch there is no
  // new token for it.
  if (token && rejected && userFromToken(token)?.id !== userFromToken(rejected, true)?.id) {
    return null;
  }
  return token;
}

// Components that load together share one refresh instead of each sending the refresh token.
function refreshToken(): Promise<string | null> {
  refreshInFlight ??= requestRefresh().finally(() => {
    refreshInFlight = null;
  });
  return refreshInFlight;
}

async function requestRefresh(): Promise<string | null> {
  const stored = localStorage.getItem(REFRESH_TOKEN_KEY);
  if (!stored) {
    showUser(null);
    return null;
  }
  if (Date.now() < retryRefreshAfter) {
    return null;
  }

  const response = await fetch(`${AUTH_URL}/oauth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ app_key: APP_KEY, refresh_token: stored }),
    // Covers reading the answer too.
    signal: AbortSignal.timeout(REFRESH_TIMEOUT_MS),
  }).catch(() => null);
  const body = response?.ok ? await response.json().catch(() => null) : null;

  // The user signed out, or signed in again, while Rork was answering: this answer is for a
  // session that is gone, so it must not sign anyone out or back in. Checked after the whole
  // answer is read, right before it is used.
  if (localStorage.getItem(REFRESH_TOKEN_KEY) !== stored) {
    return null;
  }

  // Only a 401 says the session is over. Sign out, so the app stops sending a dead token.
  if (response?.status === 401) {
    signOut();
    return null;
  }

  // No network, a timeout, a 429, a 5xx or an unreadable answer says nothing about the session:
  // keep both tokens, stay signed in as the stored user, and wait before asking again.
  const access_token: unknown = (body as Record<string, unknown> | null)?.access_token;
  if (typeof access_token !== "string") {
    retryRefreshAfter = Date.now() + REFRESH_RETRY_MS;
    const staleToken = localStorage.getItem(ACCESS_TOKEN_KEY);
    if (staleToken) {
      showUser(userFromToken(staleToken, true));
    }
    return null;
  }

  localStorage.setItem(ACCESS_TOKEN_KEY, access_token);
  showUser(userFromToken(access_token));
  return access_token;
}

export function signOut() {
  const stored = localStorage.getItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(CODE_VERIFIER_KEY);
  showUser(null);

  // End the session on Rork too. Sign-out never waits for it or fails because of it.
  if (stored) {
    fetch(`${AUTH_URL}/oauth/revoke`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ app_key: APP_KEY, refresh_token: stored }),
      keepalive: true,
    }).catch(() => {});
  }
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isSigningIn: boolean;
  error: string | null;
  signIn: (provider: "google" | "apple") => Promise<void>;
  signOut: () => void;
  clearError: () => void;
  /**
   * Exchanges a `code` for tokens. The `/auth/callback` route calls this when
   * a top-level redirect returns from Rork OAuth in production.
   */
  exchangeCode: (code: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messageListenerRef = useRef<((event: MessageEvent) => void) | null>(null);

  const clearError = useCallback(() => setError(null), []);

  useEffect(() => {
    showUser = setUser;
    void checkAuth();
    return () => {
      showUser = () => {};
    };
  }, []);

  useEffect(() => {
    // Detach any popup listener when the provider unmounts.
    return () => {
      if (messageListenerRef.current) {
        window.removeEventListener("message", messageListenerRef.current);
        messageListenerRef.current = null;
      }
    };
  }, []);

  async function checkAuth() {
    try {
      const accessToken = localStorage.getItem(ACCESS_TOKEN_KEY);
      const current = accessToken ? userFromToken(accessToken) : null;
      if (current) {
        setUser(current);
      } else {
        // No usable access token — try refresh.
        await refreshToken();
      }
    } finally {
      setIsLoading(false);
    }
  }

  async function exchangeCode(code: string) {
    const verifier = localStorage.getItem(CODE_VERIFIER_KEY);
    if (!verifier) {
      setError("Missing PKCE verifier — sign in again.");
      return;
    }
    localStorage.removeItem(CODE_VERIFIER_KEY);

    const response = await fetch(`${AUTH_URL}/oauth/token`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ app_key: APP_KEY, code, code_verifier: verifier }),
    });

    if (!response.ok) {
      const body = (await response.json().catch(() => ({}))) as { error?: string };
      setError(body.error || `Sign in failed (${response.status})`);
      return;
    }

    const { access_token, refresh_token, user: userData } = (await response.json()) as { access_token: string; refresh_token: string; user: User | null };
    localStorage.setItem(ACCESS_TOKEN_KEY, access_token);
    localStorage.setItem(REFRESH_TOKEN_KEY, refresh_token);
    setUser(userData);
  }

  async function signIn(provider: "google" | "apple") {
    setIsSigningIn(true);
    setError(null);
    try {
      const verifier = generateCodeVerifier();
      const challenge = await generateCodeChallenge(verifier);
      // Persist across the OAuth roundtrip: in preview the popup loses its
      // reference to in-memory state when it closes; in production the
      // top-level redirect navigates away and back.
      localStorage.setItem(CODE_VERIFIER_KEY, verifier);

      // Preview = inside Rork's iframe, or the preview address opened in its own tab. A production
      // redirect from the preview would land on the published site instead of this build.
      const isPreview = window.parent !== window || location.hostname.endsWith(".rork.live");
      const body: Record<string, unknown> = {
        app_key: APP_KEY,
        provider,
        code_challenge: challenge,
        target: "web",
        env: isPreview ? "preview" : "production",
      };
      // Must be this app's folder: it picks the preview address (<project>-<folder>.rork.live) that
      // receives the sign-in. "web" pointed at an address that does not exist (page not found).
      if (isPreview) body.app_path = "web-manvanta-essentials";

      const response = await fetch(`${AUTH_URL}/oauth/initiate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        localStorage.removeItem(CODE_VERIFIER_KEY);
        const errorBody = (await response.json().catch(() => ({}))) as { error?: string };
        setError(errorBody.error || `Sign in failed (${response.status})`);
        return;
      }

      const { auth_url } = (await response.json()) as { auth_url: string };

      if (isPreview) {
        // Preview iframe: open a popup; Rork's /oauth/callback posts the code
        // back to this window when OAuth completes.
        const popup = window.open(auth_url, "_blank", "width=500,height=650");
        if (!popup) {
          setError("Popup blocked — please allow popups for this site.");
          localStorage.removeItem(CODE_VERIFIER_KEY);
          return;
        }

        await new Promise<void>((resolve) => {
          const onMessage = async (event: MessageEvent) => {
            if (event.data?.type !== "rork_auth_callback") return;
            window.removeEventListener("message", onMessage);
            messageListenerRef.current = null;
            clearInterval(pollTimer);
            const code = event.data.code;
            if (code) {
              await exchangeCode(code);
            }
            resolve();
          };
          messageListenerRef.current = onMessage;
          window.addEventListener("message", onMessage);

          // Detect manual popup close so the sign-in spinner clears.
          const pollTimer = setInterval(() => {
            if (popup.closed) {
              clearInterval(pollTimer);
              window.removeEventListener("message", onMessage);
              messageListenerRef.current = null;
              localStorage.removeItem(CODE_VERIFIER_KEY);
              resolve();
            }
          }, 500);
        });
      } else {
        // Production: top-level redirect. The /auth/callback route picks up
        // the returned `?code=` and calls exchangeCode().
        window.location.href = auth_url;
      }
    } catch (err) {
      console.error("Sign in failed:", err);
      setError(err instanceof Error ? err.message : "Sign in failed");
      localStorage.removeItem(CODE_VERIFIER_KEY);
    } finally {
      setIsSigningIn(false);
    }
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, isSigningIn, error, signIn, signOut, clearError, exchangeCode }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

/** fetch with the signed-in admin's token; a refused token is renewed and the request retried once. */
export async function fetchWithAuth(url: string, options: RequestInit = {}) {
  const send = (accessToken: string | null) => {
    const headers = new Headers(options.headers);
    if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`);
    return fetch(url, { ...options, headers });
  };
  const accessToken = await getAccessToken();
  const response = await send(accessToken);
  if (response.status !== 401 || !accessToken) return response;
  const renewed = await getAccessToken(accessToken);
  return renewed ? send(renewed) : response;
}
