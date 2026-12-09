/* Direct Google OAuth 2.0 (PKCE) + API Worker session JWT for the admin panel. */
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

import { BACKEND_URL } from "@/lib/backend";

const ACCESS_TOKEN_KEY = "mv:access_token";
const REFRESH_TOKEN_KEY = "mv:refresh_token";
const CODE_VERIFIER_KEY = "mv:pkce_verifier";
const REDIRECT_URI_KEY = "mv:oauth_redirect_uri";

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

const EXPIRY_MARGIN_MS = 60_000;

interface User {
  id: string;
  email: string;
  name?: string;
  picture?: string;
}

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

const REFRESH_RETRY_MS = 30_000;
const REFRESH_TIMEOUT_MS = 15_000;

let showUser: (user: User | null) => void = () => {};
let refreshInFlight: Promise<string | null> | null = null;
let retryRefreshAfter = 0;

export async function getAccessToken(rejected?: string): Promise<string | null> {
  const accessToken = localStorage.getItem(ACCESS_TOKEN_KEY);
  const usable = accessToken && accessToken !== rejected && userFromToken(accessToken);
  const token = usable ? accessToken : await refreshToken();

  if (token && rejected && userFromToken(token)?.id !== userFromToken(rejected, true)?.id) {
    return null;
  }
  return token;
}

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

  const response = await fetch(`${BACKEND_URL}/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh_token: stored }),
    signal: AbortSignal.timeout(REFRESH_TIMEOUT_MS),
  }).catch(() => null);
  const body = response?.ok ? await response.json().catch(() => null) : null;

  if (localStorage.getItem(REFRESH_TOKEN_KEY) !== stored) {
    return null;
  }

  if (response?.status === 401) {
    signOut();
    return null;
  }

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
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(CODE_VERIFIER_KEY);
  localStorage.removeItem(REDIRECT_URI_KEY);
  showUser(null);
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isSigningIn: boolean;
  error: string | null;
  signIn: (provider: "google" | "apple") => Promise<void>;
  signOut: () => void;
  clearError: () => void;
  exchangeCode: (code: string, state: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => setError(null), []);

  useEffect(() => {
    showUser = setUser;
    void checkAuth();
    return () => {
      showUser = () => {};
    };
  }, []);

  async function checkAuth() {
    try {
      const accessToken = localStorage.getItem(ACCESS_TOKEN_KEY);
      const current = accessToken ? userFromToken(accessToken) : null;
      if (current) {
        setUser(current);
      } else {
        await refreshToken();
      }
    } finally {
      setIsLoading(false);
    }
  }

  async function exchangeCode(code: string, state: string): Promise<boolean> {
    const verifier = localStorage.getItem(CODE_VERIFIER_KEY);
    const redirectUri = localStorage.getItem(REDIRECT_URI_KEY) || `${window.location.origin}/auth/callback`;
    localStorage.removeItem(CODE_VERIFIER_KEY);
    localStorage.removeItem(REDIRECT_URI_KEY);

    if (!verifier || !state) {
      setError("Missing sign-in verifier or state — please sign in again.");
      return false;
    }

    const response = await fetch(`${BACKEND_URL}/auth/google/token`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, state, code_verifier: verifier, redirect_uri: redirectUri }),
    });

    if (!response.ok) {
      const body = (await response.json().catch(() => ({}))) as { error?: string };
      setError(body.error || `Sign in failed (${response.status})`);
      return false;
    }

    const { access_token, refresh_token, user: userData } = (await response.json()) as {
      access_token: string;
      refresh_token: string;
      user: User | null;
    };
    localStorage.setItem(ACCESS_TOKEN_KEY, access_token);
    localStorage.setItem(REFRESH_TOKEN_KEY, refresh_token);
    setUser(userData);
    return true;
  }

  async function signIn(provider: "google" | "apple") {
    if (provider !== "google") {
      setError("Only Google sign-in is enabled.");
      return;
    }
    setIsSigningIn(true);
    setError(null);
    try {
      const verifier = generateCodeVerifier();
      const challenge = await generateCodeChallenge(verifier);
      const redirectUri = `${window.location.origin}/auth/callback`;
      localStorage.setItem(CODE_VERIFIER_KEY, verifier);
      localStorage.setItem(REDIRECT_URI_KEY, redirectUri);

      const response = await fetch(`${BACKEND_URL}/auth/google/initiate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code_challenge: challenge, redirect_uri: redirectUri }),
      });

      if (!response.ok) {
        localStorage.removeItem(CODE_VERIFIER_KEY);
        localStorage.removeItem(REDIRECT_URI_KEY);
        const errorBody = (await response.json().catch(() => ({}))) as { error?: string };
        setError(errorBody.error || `Sign in failed (${response.status})`);
        return;
      }

      const { auth_url } = (await response.json()) as { auth_url: string };
      window.location.href = auth_url;
    } catch (err) {
      console.error("Sign in failed:", err);
      setError(err instanceof Error ? err.message : "Sign in failed");
      localStorage.removeItem(CODE_VERIFIER_KEY);
      localStorage.removeItem(REDIRECT_URI_KEY);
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
