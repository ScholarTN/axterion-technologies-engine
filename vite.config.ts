// This preset already registers TanStack Start, React, Tailwind, tsconfig paths and Nitro.
// Do not add those plugins again here: duplicates break the build.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

type PresetNitroOptions = Exclude<
  NonNullable<Parameters<typeof defineConfig>[0]>["nitro"],
  boolean | undefined
>;

// The preset passes every Nitro option through, but its types only list a few of them.
const nitro = {
  preset: "vercel",
  routeRules: {
    "/**": {
      headers: {
        "x-content-type-options": "nosniff",
        "referrer-policy": "strict-origin-when-cross-origin",
        "permissions-policy": "camera=(), microphone=(), geolocation=()",
      },
    },
    "/fonts/**": { headers: { "cache-control": "public, max-age=31536000, immutable" } },
  },
} as PresetNitroOptions;

// Set by scripts/build-pages.mjs: write plain files for GitHub Pages instead of a Vercel server.
const pagesBase = process.env["PAGES_BASE"];

export default defineConfig({
  nitro: pagesBase ? false : nitro,
  ...(pagesBase && { vite: { base: pagesBase } }),
  tanstackStart: {
    ...(pagesBase && {
      router: { basepath: pagesBase },
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
        // Links such as /contact?service=… are the same file as /contact.
        filter: ({ path }: { path: string }) => !path.includes("?"),
      },
    }),
    // Use src/server.ts, which wraps the bundled server entry with error handling.
    server: { entry: "server" },
  },
});
