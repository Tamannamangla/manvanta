import { Component, Suspense, lazy, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";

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

// The first sign that a person is using the page (a mouse move, touch, scroll or key press).
const INTERACTION = ["pointermove", "pointerdown", "touchstart", "wheel", "scroll", "keydown"] as const;

/**
 * False on the server and the first browser render (so built HTML matches), then the real answer.
 * The 3D engine is about 1 MB and its animation keeps the processor busy, so it starts only once the
 * page has loaded, the visitor has started using the page and the browser is idle. Until then the
 * static image shows, so the page's text, photos and buttons are ready first.
 */
function useWebGL() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (lightMode()) return;
    let cancelled = false;
    let loaded = document.readyState === "complete";
    let used = false;
    const go = () => {
      if (cancelled || !loaded || !used) return;
      const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
      idle(() => !cancelled && setOk(hasWebGL()));
    };
    const onLoad = () => {
      loaded = true;
      go();
    };
    const onUse = () => {
      used = true;
      INTERACTION.forEach((e) => window.removeEventListener(e, onUse));
      go();
    };
    if (!loaded) window.addEventListener("load", onLoad, { once: true });
    INTERACTION.forEach((e) => window.addEventListener(e, onUse, { passive: true }));
    return () => {
      cancelled = true;
      window.removeEventListener("load", onLoad);
      INTERACTION.forEach((e) => window.removeEventListener(e, onUse));
    };
  }, []);
  return ok;
}

/** True while the scene is on screen and the tab is showing; the 3D scene draws frames only then. */
function useOnScreen(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  const [inView, setInView] = useState(true);
  const [shown, setShown] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    io.observe(el);
    const onVis = () => setShown(document.visibilityState === "visible");
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [ref, enabled]);
  return inView && shown;
}

const sealFallback = (
  <div className="flex h-full items-center justify-center">
    <img src="/images/manvanta-seal-400.webp" alt="" className="w-1/2 max-w-[320px] animate-drift" />
  </div>
);

export function HeroScene3D() {
  const gl = useWebGL();
  const box = useRef<HTMLDivElement>(null);
  const active = useOnScreen(box, gl);
  if (!gl) return sealFallback;
  return (
    <div ref={box} className="h-full w-full">
      <GLBoundary fallback={sealFallback}>
        <Suspense fallback={sealFallback}>
          <HeroSceneLazy active={active} />
        </Suspense>
      </GLBoundary>
    </div>
  );
}

export function ProductJar3D(props: { name: string; brand: string; grade: string; powder: string; image: string }) {
  const fallback = (
    <img src={props.image} alt={props.name} className="h-full w-full rounded-3xl object-cover" />
  );
  const gl = useWebGL();
  const box = useRef<HTMLDivElement>(null);
  const active = useOnScreen(box, gl);
  if (!gl) return fallback;
  return (
    <div ref={box} className="h-full w-full">
      <GLBoundary fallback={fallback}>
        <Suspense fallback={<div className="h-full w-full animate-pulse rounded-3xl bg-secondary/60" />}>
          <ProductJarSceneLazy {...props} active={active} />
        </Suspense>
      </GLBoundary>
    </div>
  );
}
