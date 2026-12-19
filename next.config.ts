import type { NextConfig } from "next";

/**
 * Static export: `npm run build` writes a self-contained site to `out/`,
 * which any static host can serve (GitHub Pages, Netlify, Vercel, Cloudflare Pages).
 *
 * NEXT_PUBLIC_BASE_PATH is only needed when the site lives in a sub-folder,
 * e.g. a GitHub Pages project site at https://<user>.github.io/<repo>/ → "/<repo>".
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, ""); // same rule as src/lib/site.ts

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  ...(basePath ? { basePath } : {}),
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
