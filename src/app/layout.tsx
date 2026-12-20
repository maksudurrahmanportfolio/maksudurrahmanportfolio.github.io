import type { Metadata, Viewport } from "next";
import { Commissioner, Spectral } from "next/font/google";
import { hero, site } from "@/content/profile";
import { THEME_COLOR } from "@/lib/site";
import { absoluteUrl } from "@/lib/urls";
import "@/styles/tokens.css";
import "./globals.css";

/** Spectral: light weights for statements and headings (200, 300), 400 for smaller serif text. */
const spectral = Spectral({
  subsets: ["latin"],
  weight: ["200", "300", "400"],
  display: "swap",
  variable: "--font-spectral",
});

/** Commissioner (variable): body and interface. */
const commissioner = Commissioner({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-commissioner",
});

export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl("/")),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.siteName,
    title: site.title,
    description: site.description,
    locale: "en_GB",
    // The portrait alone: the title and description beside it carry the words. A new file name, so apps
    // that saved the old picture (with "Software engineer.") fetch this one.
    images: [{ url: "/link-preview.jpg", width: 1200, height: 630, alt: hero.portraitAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [{ url: "/link-preview.jpg", alt: hero.portraitAlt }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: THEME_COLOR,
};

/**
 * Runs before first paint, independent of the React bundle:
 * - swaps "no-js" for "js" on <html>, so the header and hero use the transparent-bar layout without a shift;
 * - keeps "scrolled" on <html> while the page is scrolled, which turns the sticky bar solid;
 * - keeps "past-hero" on <html> once the first screen is scrolled past, which shows the back-to-top link.
 * Without JavaScript the "no-js" fallbacks stay (a solid bar in the flow).
 */
const JS_FLAG =
  '(()=>{const d=document.documentElement;d.classList.replace("no-js","js");' +
  'const f=()=>{d.classList.toggle("scrolled",scrollY>12);d.classList.toggle("past-hero",scrollY>innerHeight)};' +
  'f();addEventListener("scroll",f,{passive:true})})()';

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${spectral.variable} ${commissioner.variable} no-js`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
      </head>
      <body id="top">
        {/* "#top" is where the name in the bar and the back-to-top link lead: the next Tab then reaches the skip link. */}
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
