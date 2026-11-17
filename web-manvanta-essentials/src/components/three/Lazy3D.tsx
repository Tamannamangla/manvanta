import { Component, Suspense, lazy, useEffect, useState, type ReactNode } from "react";

const HeroSceneLazy = lazy(() => import("./HeroScene"));
const ProductJarSceneLazy = lazy(() => import("./ProductJarScene"));

/** Falls back to a static image if WebGL is unavailable. */
class GLBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Data-saver or a 2G-class connection: keep the static image instead of downloading the 3D engine. */
function lightMode() {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return !!c?.saveData || /(^|-)2g$/.test(c?.effectiveType ?? "");
}

/**
 * False on the server and the first browser render (so built HTML matches), then the real answer.
 * The 3D engine is about 1 MB, so it starts only once the page has loaded and the browser is idle
 * (on phones, after a further short pause), and it never competes with the page's text and photos.
 */
function useWebGL() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (lightMode()) return;
    let cancelled = false;
    const phone = window.matchMedia("(max-width: 767px)").matches;
    const start = () => {
      const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
      window.setTimeout(() => idle(() => !cancelled && setOk(hasWebGL())), phone ? 1500 : 0);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", start);
    };
  }, []);
  return ok;
}

const sealFallback = (
  <div className="flex h-full items-center justify-center">
    <img src="/images/manvanta-seal-400.webp" alt="" className="w-1/2 max-w-[320px] animate-drift" />
  </div>
);

export function HeroScene3D() {
  const gl = useWebGL();
  if (!gl) return sealFallback;
  return (
    <GLBoundary fallback={sealFallback}>
      <Suspense fallback={sealFallback}>
        <HeroSceneLazy />
      </Suspense>
    </GLBoundary>
  );
}

export function ProductJar3D(props: { name: string; brand: string; grade: string; powder: string; image: string }) {
  const fallback = (
    <img src={props.image} alt={props.name} className="h-full w-full rounded-3xl object-cover" />
  );
  const gl = useWebGL();
  if (!gl) return fallback;
  return (
    <GLBoundary fallback={fallback}>
      <Suspense fallback={<div className="h-full w-full animate-pulse rounded-3xl bg-secondary/60" />}>
        <ProductJarSceneLazy {...props} />
      </Suspense>
    </GLBoundary>
  );
}
