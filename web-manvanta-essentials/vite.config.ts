import fs from "fs";
import path from "path";

import { cloudflare } from "@cloudflare/vite-plugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

/**
 * Refreshes src/data/cms-*.json from the admin database before bundling, so each publish carries the
 * admin's latest content. If the admin server is unreachable or still empty, the committed snapshot
 * is used unchanged. Set CMS_SNAPSHOT=off to skip.
 */
async function syncCmsSnapshot(root: string) {
  if (process.env.CMS_SNAPSHOT === "off") return console.log("[cms] snapshot refresh skipped");
  const base = (process.env.CMS_SOURCE_URL || process.env.VITE_API_URL || "").trim().replace(/\/+$/, "");
  if (!base) return console.log("[cms] using committed src/data/cms-*.json snapshot");
  try {
    const res = await fetch(`${base}/cms/public`, { signal: AbortSignal.timeout(10_000) });
    if (res.ok) {
      const live = (await res.json()) as {
        version?: string;
        catalogue?: { items?: unknown[] };
        details?: { products?: unknown };
        site?: { version?: string };
      };
      if (live.version && live.catalogue?.items?.length && live.details?.products && live.site?.version) {
        const dir = path.join(root, "src/data");
        const write = (f: string, data: unknown, pretty = false) => {
          const next = JSON.stringify(data, null, pretty ? 1 : undefined);
          const file = path.join(dir, f);
          if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== next) fs.writeFileSync(file, next);
        };
        write("cms-catalogue.json", live.catalogue);
        write("cms-details.json", live.details);
        write("cms-site.json", live.site, true);
        console.log(`[cms] snapshot ${live.version} from ${base}: ${live.catalogue.items.length} products`);
        return;
      }
    }
  } catch {
    // fall back to committed snapshot
  }
  console.log("[cms] admin server not reachable or not set up yet; using the committed snapshot");
}

/**
 * Supplier names are confidential: fail the build if any appears anywhere in the public site.
 * The names come from the private server's seed list (web-manvanta-enquiry-api/suppliers.ts); names
 * added later in the admin are checked by the server whenever public content is saved.
 */
function scanForSupplierNames(root: string, outDir: string) {
  const file = path.resolve(root, "../web-manvanta-enquiry-api/suppliers.ts");
  if (!fs.existsSync(file)) return console.log("[suppliers] private list not available here; scan skipped");
  const names = new Set<string>();
  for (const m of fs.readFileSync(file, "utf8").matchAll(/":\s*"([^"]+)"/g))
    for (const n of m[1].split(" / ")) if (n.trim() && !/^source to confirm$/i.test(n.trim())) names.add(n.trim());
  const esc = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const patterns = [...names].map((n) => ({ n, re: new RegExp(`(?<![A-Za-z0-9])${esc(n)}(?![A-Za-z0-9])`, n.length <= 4 ? "" : "i") }));
  const walk = (d: string): string[] =>
    fs.readdirSync(d).flatMap((f) => {
      const p = path.join(d, f);
      return fs.statSync(p).isDirectory() ? walk(p) : [p];
    });
  const hits: string[] = [];
  for (const f of walk(outDir).filter((f) => /\.(html|txt|xml|json|js|webmanifest)$/.test(f))) {
    const text = fs.readFileSync(f, "utf8");
    for (const { n, re } of patterns) if (re.test(text)) hits.push(`${path.relative(outDir, f)} contains a supplier name (${n.length} letters)`);
  }
  if (hits.length) throw new Error(`[suppliers] confidential names found in the public site:\n${hits.slice(0, 20).join("\n")}`);
  console.log(`[suppliers] ${names.size} confidential names checked: none in the public site`);
}

/** Build-time data plumbing: refresh the admin snapshot, then scan the output for confidential names. */
function buildChecks(): Plugin {
  let root = process.cwd();
  return {
    name: "manvanta-build-checks",
    apply: "build",
    configResolved(c) {
      root = c.root;
    },
    buildStart() {
      return syncCmsSnapshot(root);
    },
    closeBundle() {
      const outDir = path.resolve(root, "dist");
      if (fs.existsSync(outDir)) scanForSupplierNames(root, outDir);
    },
  };
}

// https://tanstack.com/start/latest/docs/framework/react/guide/hosting#cloudflare-workers
// The app builds to one Cloudflare Worker (server rendering, server functions, API routes) plus its
// static files. tanstackStart() must come before react().
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
    allowedHosts: [".loca.lt", ".trycloudflare.com", ".ngrok-free.app", ".ngrok.io"],
    hmr: {
      overlay: false,
    },
  },
  plugins: [cloudflare({ viteEnvironment: { name: "ssr" } }), tanstackStart(), react(), buildChecks()],
  environments: {
    ssr: { build: { minify: true, rolldownOptions: { output: { keepNames: true } } } },
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  // Expose both VITE_* (Vite default) and EXPO_PUBLIC_* (Rork's cross-platform
  // public-env convention, written by tools like getOrCreateAuthConfig).
  envPrefix: ["VITE_", "EXPO_PUBLIC_"],
});
