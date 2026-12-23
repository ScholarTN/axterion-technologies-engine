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

export default defineConfig({
  nitro,
  tanstackStart: {
    // Use src/server.ts, which wraps the bundled server entry with error handling.
    server: { entry: "server" },
  },
});
