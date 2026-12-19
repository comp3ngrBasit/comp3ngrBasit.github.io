/** Sub-path the site is served from ("" at a domain root, "/repo" on GitHub Pages project sites). */
export const BASE = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
/** Prefix a root-relative file path (public/ assets) with the base path. */
export const asset = (path: string) => `${BASE}${path}`;
