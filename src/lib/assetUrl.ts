/** Prefix a public asset path with the Vite base, which always ends in `/`. */
export function assetUrl(path: string): string {
  if (!path || /^(?:[a-z][a-z0-9+.-]*:|\/\/|data:|blob:)/i.test(path)) return path;
  const base = import.meta.env.BASE_URL.endsWith("/")
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}${path.replace(/^\/+/, "")}`;
}
