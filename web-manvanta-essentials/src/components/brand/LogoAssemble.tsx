import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * The logo assembling from its own material. Every piece is cut from the real logo file by colour
 * (silver ring, blue M, green leaf, blue MANVANTA, green ESSENTIALS), so nothing is redrawn; the real
 * image takes over at the end. Server render and reduced motion show the plain logo.
 *
 * - "powder": grains in the logo's own colours drift in like a poured ingredient and settle into shape.
 * - "parts": the ring draws itself, the M rises, the leaf grows from its stem, the wordmark wipes in.
 */
export type LogoVariant = "powder" | "parts";

type Props = {
  variant: LogoVariant;
  /** "lockup" = seal + wordmark, "seal" = round mark only. */
  mark?: "lockup" | "seal";
  /** Change it to play again. */
  playKey?: number;
  className?: string;
  /** Total length in ms (default 2600 powder, 2400 parts). */
  duration?: number;
  onDone?: () => void;
  /** Another copy of the same logo file (e.g. the smaller WebP for the header). */
  src?: string;
  /** Extra classes for the final <img>. */
  imgClassName?: string;
};

const SRC = { lockup: "/images/manvanta-logo.png", seal: "/images/manvanta-seal.png" } as const;
const RATIO = { lockup: 1280 / 420, seal: 512 / 506 } as const;

type Layer = "ring" | "m" | "leaf" | "word" | "sub";

type Cut = {
  w: number;
  h: number;
  data: Uint8ClampedArray;
  layer: Uint8Array; // 0 none, 1 ring, 2 m, 3 leaf, 4 word, 5 sub
  cx: number;
  cy: number;
  r: number;
  ringRight: number;
};

const LAYER_IDS: Layer[] = ["ring", "m", "leaf", "word", "sub"];

function cutLogo(img: HTMLImageElement, w: number, h: number): Cut {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const x = c.getContext("2d", { willReadFrequently: true })!;
  x.drawImage(img, 0, 0, w, h);
  const data = x.getImageData(0, 0, w, h).data;
  const kind = new Uint8Array(w * h); // 1 grey, 2 blue, 3 green
  // Columns and rows holding solid silver pixels, to find the ring without the letters' soft edges.
  const colN = new Uint32Array(w), rowN = new Uint32Array(h);
  let gn = 0;
  for (let i = 0, p = 0; p < w * h; p++, i += 4) {
    const a = data[i + 3];
    if (a < 24) continue;
    const r = data[i], g = data[i + 1], b = data[i + 2];
    let k: number;
    if (g > r + 12 && g >= b) k = 3;
    else if (b > r + 12) k = 2;
    else k = 1;
    kind[p] = k;
    if (k === 1 && a > 200 && Math.max(r, g, b) - Math.min(r, g, b) < 24 && r < 230) {
      colN[p % w]++;
      rowN[(p / w) | 0]++;
      gn++;
    }
  }
  // Trim the outer 0.5% so a few stray pixels can't stretch the ring.
  const span = (arr: Uint32Array) => {
    const cut = gn * 0.005;
    let lo = 0, hi = arr.length - 1, s = 0;
    while (lo < hi && (s += arr[lo]) <= cut) lo++;
    s = 0;
    while (hi > lo && (s += arr[hi]) <= cut) hi--;
    return [lo, hi] as const;
  };
  const [gMinX, gMaxX] = span(colN);
  const [gMinY, gMaxY] = span(rowN);
  const cx = gn ? (gMinX + gMaxX) / 2 : w / 2;
  const cy = gn ? (gMinY + gMaxY) / 2 : h / 2;
  const r = gn ? Math.max(gMaxX - gMinX, gMaxY - gMinY) / 2 : Math.min(w, h) / 2;
  // The name starts well clear of the ring (about 0.3 of its radius in the lockup).
  const ringRight = cx + r * 1.12;
  const layer = new Uint8Array(w * h);
  for (let p = 0; p < w * h; p++) {
    const k = kind[p];
    if (!k) continue;
    const px = p % w;
    const inSeal = px <= ringRight;
    if (k === 1) layer[p] = inSeal ? 1 : 4; // stray grey edge pixels in the wordmark go with it
    else if (k === 2) layer[p] = inSeal ? 2 : 4;
    else layer[p] = inSeal ? 3 : 5;
  }
  return { w, h, data, layer, cx, cy, r, ringRight };
}

/** One canvas per layer, holding only that layer's exact pixels. */
function layerCanvases(cut: Cut) {
  const out = {} as Record<Layer, HTMLCanvasElement>;
  LAYER_IDS.forEach((id, idx) => {
    const c = document.createElement("canvas");
    c.width = cut.w;
    c.height = cut.h;
    const x = c.getContext("2d")!;
    const img = x.createImageData(cut.w, cut.h);
    for (let p = 0, i = 0; p < cut.w * cut.h; p++, i += 4) {
      if (cut.layer[p] !== idx + 1) continue;
      img.data[i] = cut.data[i];
      img.data[i + 1] = cut.data[i + 1];
      img.data[i + 2] = cut.data[i + 2];
      img.data[i + 3] = cut.data[i + 3];
    }
    x.putImageData(img, 0, 0);
    out[id] = c;
  });
  return out;
}

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeBack = (t: number) => {
  const c1 = 1.4, c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
/** Seeded random so every replay looks the same. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function LogoAssemble({ variant, mark = "lockup", playKey = 0, className, duration, onDone, src, imgClassName }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<"static" | "playing" | "done">("static");
  const doneRef = useRef(onDone);
  useEffect(() => {
    doneRef.current = onDone;
  }, [onDone]);
  const file = src ?? SRC[mark];

  useEffect(() => {
    const el = wrap.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      doneRef.current?.();
      return;
    }
    let raf = 0;
    let cancelled = false;
    const img = new Image();
    img.decoding = "async";
    img.src = file;

    const start = () => {
      if (cancelled) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = el.clientWidth;
      const cssH = cssW / RATIO[mark];
      const w = Math.max(1, Math.round(cssW * dpr));
      const h = Math.max(1, Math.round(cssH * dpr));
      // Room around the logo for the incoming material.
      const padX = Math.round(w * 0.1);
      const padY = Math.round(h * 0.35);
      cv.width = w + padX * 2;
      cv.height = h + padY * 2;
      cv.style.width = `${(w + padX * 2) / dpr}px`;
      cv.style.height = `${(h + padY * 2) / dpr}px`;
      cv.style.left = `${-padX / dpr}px`;
      cv.style.top = `${-padY / dpr}px`;
      const ctx = cv.getContext("2d")!;
      const cut = cutLogo(img, w, h);
      setPhase("playing");
      const total = duration ?? (variant === "powder" ? 2600 : 2400);
      const t0 = performance.now();
      const finish = () => {
        ctx.clearRect(0, 0, cv.width, cv.height);
        setPhase("done");
        doneRef.current?.();
      };

      if (variant === "powder") {
        // Grains: one per step×step block of the logo, coloured by that block.
        const step = Math.max(2, Math.round(2.2 * dpr));
        const rand = rng(7);
        type G = { tx: number; ty: number; sx: number; sy: number; col: number; d: number; ring: boolean; a0: number; a1: number; r0: number; r1: number; wob: number };
        const grains: G[] = [];
        const littleEndian = new Uint8Array(new Uint32Array([1]).buffer)[0] === 1;
        for (let y = 0; y < h; y += step) {
          for (let x = 0; x < w; x += step) {
            const p = y * w + x;
            const L = cut.layer[p];
            if (!L) continue;
            const i = p * 4;
            const r = cut.data[i], g = cut.data[i + 1], b = cut.data[i + 2];
            const col = littleEndian ? (255 << 24) | (b << 16) | (g << 8) | r : (r << 24) | (g << 16) | (b << 8) | 255;
            const tx = x + padX, ty = y + padY;
            const cx = cut.cx + padX, cy = cut.cy + padY;
            // Each part arrives in its own beat and from its own side.
            let d: number, sx: number, sy: number;
            const ring = L === 1;
            let a1 = 0, a0 = 0, r1 = 0, r0 = 0;
            if (ring) {
              a1 = Math.atan2(ty - cy, tx - cx);
              r1 = Math.hypot(tx - cx, ty - cy);
              a0 = a1 - Math.PI * (0.9 + rand() * 0.5);
              r0 = r1 * (1.35 + rand() * 0.5);
              sx = cx + Math.cos(a0) * r0;
              sy = cy + Math.sin(a0) * r0;
              d = 0.0 + rand() * 0.18;
            } else if (L === 2) {
              // M: poured up from below, like powder filling a mould.
              sx = tx + (rand() - 0.5) * w * 0.12;
              sy = cv.height + rand() * padY;
              d = 0.12 + (1 - (ty - padY) / h) * 0.18 + rand() * 0.1;
            } else if (L === 3) {
              // Leaf: drifts in from the upper right.
              sx = tx + w * (0.08 + rand() * 0.18);
              sy = -rand() * padY;
              d = 0.34 + rand() * 0.14;
            } else {
              // Wordmark: settles from a loose cloud to its right, left to right.
              const along = (tx - padX - cut.ringRight) / Math.max(1, w - cut.ringRight);
              sx = tx + w * (0.04 + rand() * 0.1);
              sy = ty + (rand() - 0.5) * h * 1.1;
              d = 0.3 + along * 0.22 + (L === 5 ? 0.08 : 0) + rand() * 0.08;
            }
            grains.push({ tx, ty, sx, sy, col, d, ring, a0, a1, r0, r1, wob: rand() * Math.PI * 2 });
          }
        }
        const W = cv.width, H = cv.height;
        const frame = ctx.createImageData(W, H);
        const buf = new Uint32Array(frame.data.buffer);
        const flight = 0.48; // share of the run each grain spends moving
        const settleEnd = 0.84;
        const tick = (now: number) => {
          if (cancelled) return;
          const t = clamp((now - t0) / total);
          buf.fill(0);
          const cx = cut.cx + padX, cy = cut.cy + padY;
          for (let k = 0; k < grains.length; k++) {
            const g = grains[k];
            const u = clamp((t - g.d) / flight);
            if (u <= 0 && t < g.d - 0.12) continue; // not poured yet
            const e = easeOut(u);
            let x: number, y: number;
            if (g.ring) {
              const a = g.a0 + (g.a1 - g.a0) * e;
              const r = g.r0 + (g.r1 - g.r0) * easeInOut(u);
              x = cx + Math.cos(a) * r;
              y = cy + Math.sin(a) * r;
            } else {
              const wob = (1 - e) * 6 * dpr;
              x = g.sx + (g.tx - g.sx) * e + Math.sin(g.wob + t * 14) * wob;
              y = g.sy + (g.ty - g.sy) * e + Math.cos(g.wob + t * 11) * wob;
            }
            const size = u >= 1 ? step : Math.max(1, Math.round(step * (0.55 + 0.45 * e)));
            const xi = x | 0, yi = y | 0;
            for (let yy = 0; yy < size; yy++) {
              const row = yi + yy;
              if (row < 0 || row >= H) continue;
              const base = row * W;
              for (let xx = 0; xx < size; xx++) {
                const col = xi + xx;
                if (col < 0 || col >= W) continue;
                buf[base + col] = g.col;
              }
            }
          }
          ctx.putImageData(frame, 0, 0);
          // The real logo resolves over the settled grains.
          const f = clamp((t - settleEnd) / (1 - settleEnd));
          if (f > 0) {
            ctx.save();
            ctx.globalAlpha = easeInOut(f);
            ctx.drawImage(img, padX, padY, w, h);
            ctx.restore();
          }
          if (t < 1) raf = requestAnimationFrame(tick);
          else finish();
        };
        raf = requestAnimationFrame(tick);
        return;
      }

      // "parts"
      const L = layerCanvases(cut);
      const cx = cut.cx + padX, cy = cut.cy + padY;
      // The ring's gap sits at the upper right where the leaf breaks through; start drawing just after it.
      const gapAngle = -Math.PI / 4;
      // Leaf grows from where its stem meets the M.
      let lMinX = w, lMaxX = 0, lMinY = h, lMaxY = 0;
      for (let p = 0; p < w * h; p++) {
        if (cut.layer[p] !== 3) continue;
        const x = p % w, y = (p / w) | 0;
        if (x < lMinX) lMinX = x;
        if (x > lMaxX) lMaxX = x;
        if (y < lMinY) lMinY = y;
        if (y > lMaxY) lMaxY = y;
      }
      const stemX = lMinX + padX, stemY = lMaxY + padY;
      const leafReach = Math.hypot(lMaxX - lMinX, lMaxY - lMinY) * 1.05;
      const wordLeft = cut.ringRight + padX;
      const wordW = w + padX - wordLeft;
      const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
      const tick = (now: number) => {
        if (cancelled) return;
        const t = clamp((now - t0) / total);
        ctx.clearRect(0, 0, cv.width, cv.height);
        // 1. Ring draws itself around the M.
        const ringT = easeInOut(seg(t, 0, 0.42));
        if (ringT > 0) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.arc(cx, cy, cut.r * 1.2, gapAngle, gapAngle - Math.PI * 2 * ringT, true);
          ctx.closePath();
          ctx.clip();
          ctx.drawImage(L.ring, padX, padY);
          ctx.restore();
        }
        // 2. M rises into place with a small settle.
        const mT = seg(t, 0.16, 0.5);
        if (mT > 0) {
          ctx.save();
          ctx.globalAlpha = clamp(mT * 2.2);
          const lift = (1 - easeBack(mT)) * h * 0.22;
          ctx.drawImage(L.m, padX, padY + lift);
          ctx.restore();
        }
        // 3. Leaf grows out of the M.
        const leafT = easeOut(seg(t, 0.42, 0.72));
        if (leafT > 0) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(stemX, stemY, Math.max(0.1, leafReach * leafT), 0, Math.PI * 2);
          ctx.clip();
          ctx.translate(stemX, stemY);
          const s = 0.7 + 0.3 * easeBack(seg(t, 0.42, 0.78));
          ctx.scale(s, s);
          ctx.translate(-stemX, -stemY);
          ctx.drawImage(L.leaf, padX, padY);
          ctx.restore();
        }
        // 4. Wordmark wipes in left to right, ESSENTIALS a beat later.
        const wipe = (canvasEl: HTMLCanvasElement, a: number, b: number) => {
          const k = easeInOut(seg(t, a, b));
          if (k <= 0) return;
          ctx.save();
          ctx.beginPath();
          ctx.rect(wordLeft, 0, wordW * k, cv.height);
          ctx.clip();
          ctx.globalAlpha = clamp(k * 1.6);
          ctx.drawImage(canvasEl, padX - (1 - easeOut(k)) * 14 * dpr, padY);
          ctx.restore();
        };
        wipe(L.word, 0.5, 0.82);
        wipe(L.sub, 0.62, 0.92);
        // Hand over to the crisp original.
        const f = seg(t, 0.92, 1);
        if (f > 0) {
          ctx.save();
          ctx.globalAlpha = f;
          ctx.drawImage(img, padX, padY, w, h);
          ctx.restore();
        }
        if (t < 1) raf = requestAnimationFrame(tick);
        else finish();
      };
      raf = requestAnimationFrame(tick);
    };

    if (img.complete && img.naturalWidth) start();
    else img.onload = start;
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      img.onload = null;
    };
  }, [variant, mark, playKey, duration, file]);

  return (
    <div ref={wrap} className={cn("relative", className)} style={{ aspectRatio: String(RATIO[mark]) }}>
      <img
        src={file}
        alt="Manvanta Essentials"
        width={mark === "lockup" ? 1280 : 512}
        height={mark === "lockup" ? 420 : 506}
        className={cn("absolute inset-0 h-full w-full", imgClassName, phase === "done" || phase === "static" ? "opacity-100" : "opacity-0")}
        style={phase === "static" ? { opacity: 0 } : undefined}
      />
      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute" />
    </div>
  );
}
