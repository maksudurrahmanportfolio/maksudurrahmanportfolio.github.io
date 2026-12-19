import { BASE_PATH, SITE_URL } from "./site";

/**
 * Absolute URL of a page or file on the deployed site, including the base path, e.g.
 * absoluteUrl("/sitemap.xml") → "https://<user>.github.io/<repo>/sitemap.xml".
 * Works whether or not NEXT_PUBLIC_SITE_URL already ends with the base path.
 */
export function absoluteUrl(path = "/"): string {
  const origin = BASE_PATH && SITE_URL.endsWith(BASE_PATH) ? SITE_URL.slice(0, -BASE_PATH.length) : SITE_URL;
  return `${origin}${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
