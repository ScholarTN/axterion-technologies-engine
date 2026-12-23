/** Address of a file in `public`, correct when the site is served from a sub-path. */
export const asset = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, "")}${path}`;

/** True for the preview on GitHub Pages, which has no server (see `npm run build:pages`). */
export const isStaticPreview = import.meta.env["VITE_STATIC_PREVIEW"] === "true";
