/**
 * Site-wide settings. Content (experience, projects, …) lives in src/content/profile.ts.
 */

/** Public URL of the deployed site, without a trailing slash (see .env.example). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://maksudurrahmanportfolio.github.io").replace(/\/+$/, "");

/** Sub-folder the site is served from, e.g. "/portfolio" on a GitHub Pages project site; "" otherwise. */
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");

/**
 * Prefix a root-relative path to a file in /public with the base path.
 * next/link and next/image do this automatically; plain <a>, <img> and <source> do not.
 */
export function asset(path: string): string {
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Forest green: browser UI colour (theme-color) and the manifest's theme and background. */
export const THEME_COLOR = "#243B2A";

/**
 * The downloadable CV: his CV with the phone number removed, saved by browsers as "Maksudur Rahman.pdf".
 * To publish a new version, replace the file in public/cv/ and update the size here.
 */
export const CV = {
  href: "/cv/Maksudur-Rahman.pdf",
  downloadName: "Maksudur Rahman.pdf",
  format: "PDF",
  pages: 2,
  sizeLabel: "60 KB",
} as const;
