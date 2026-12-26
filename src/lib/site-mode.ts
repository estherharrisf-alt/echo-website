type Env = Record<string, string | undefined>;

/** The site is hidden from search engines unless SITE_MODE is exactly "live". */
export const isIndexable = (env: Env = process.env): boolean => env.SITE_MODE?.trim() === "live";

export function getSiteUrl(env: Env = process.env): URL {
  const own = env.NEXT_PUBLIC_SITE_URL?.trim();
  if (own) return new URL(own);
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL ?? env.VERCEL_URL;
  return new URL(vercel ? `https://${vercel}` : "http://localhost:3000");
}
