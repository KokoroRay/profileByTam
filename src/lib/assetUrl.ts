/**
 * Resolves static assets in `public/` relative to Vite's active BASE_URL,
 * ensuring images load cleanly on both root domains (/) and GitHub Pages subpaths (/repo/).
 */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\/+/, '')}`;
}
