import type { Metadata } from "next";
import { person } from "@/content/profile";
import { asset } from "@/lib/site";
import shared from "@/styles/shared.module.css";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: `Page not found — ${person.name}`,
  // Drop the layout's "index, follow": Next.js adds its own noindex to this page.
  robots: null,
  // A missing page has no canonical address.
  alternates: null,
};

/** Plain links on purpose: next/link would add its client chunk to every page. */

export default function NotFound() {
  return (
    <div className={`${styles.page} surface-dark`}>
      <header className={`wrap ${styles.bar}`}>
        <a className={styles.name} href={asset("/")}>
          {person.name}
        </a>
      </header>
      <main className={`wrap ${styles.main}`} id="main" tabIndex={-1}>
        <h1 className={styles.title}>Page not found.</h1>
        <p className={styles.text}>There is nothing at this address. It may have been mistyped, or the page has moved.</p>
        <p>
          <a className={shared.textLink} href={asset("/")}>
            Go to the homepage
          </a>
        </p>
      </main>
    </div>
  );
}
