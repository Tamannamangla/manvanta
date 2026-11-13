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

/** False on the server and the first browser render (so built HTML matches), then the real answer. */
function useWebGL() {
  const [ok, setOk] = useState(false);
  useEffect(() => setOk(hasWebGL()), []);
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
