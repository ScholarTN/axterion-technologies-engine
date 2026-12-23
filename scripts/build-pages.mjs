// Builds the site as plain files for GitHub Pages, into dist/client.
// PAGES_BASE is the path it is served from, for example "/my-repository/".
import { spawnSync } from "node:child_process";
import { existsSync, writeFileSync } from "node:fs";

const base = `/${(process.env.PAGES_BASE ?? "/").replace(/^\/+|\/+$/g, "")}/`.replace("//", "/");
const output = "dist/client";

const build = spawnSync("npx", ["vite", "build"], {
  stdio: "inherit",
  shell: process.platform === "win32",
  env: { ...process.env, PAGES_BASE: base, VITE_STATIC_PREVIEW: "true" },
});
if (build.status !== 0) process.exit(build.status ?? 1);
if (!existsSync(`${output}/index.html`)) {
  console.error(`No homepage was written to ${output}.`);
  process.exit(1);
}

writeFileSync(`${output}/.nojekyll`, "");
writeFileSync(
  `${output}/404.html`,
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <title>Page not found | Axterion</title>
    <style>
      body { margin: 0; min-height: 100vh; display: grid; place-content: center; padding: 24px;
        background: #0b1f3a; color: #fff; font: 1.125rem/1.6 system-ui, sans-serif; }
      a { color: #fff; }
    </style>
  </head>
  <body>
    <h1>Page not found</h1>
    <p>The page may have moved, or the address may be mistyped.</p>
    <p><a href="${base}">Go to the homepage</a></p>
  </body>
</html>
`,
);
