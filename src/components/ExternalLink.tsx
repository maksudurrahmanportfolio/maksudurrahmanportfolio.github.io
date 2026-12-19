import type { ComponentPropsWithoutRef } from "react";
import styles from "./ExternalLink.module.css";

type ExternalLinkProps = Omit<ComponentPropsWithoutRef<"a">, "target" | "rel"> & {
  href: string;
  /** Show the ↗ marker after the content. Turn off to place <ExternalArrow /> yourself. */
  arrow?: boolean;
};

/** A link to another site: opens in a new tab and says so to screen-reader users. */
export function ExternalLink({ arrow = true, children, ...props }: ExternalLinkProps) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
      {arrow && <ExternalArrow />}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}

/** The decorative ↗ marker for external links. Not underlined, hidden from assistive technology. */
export function ExternalArrow() {
  return (
    <span className={styles.arrow} aria-hidden="true">
      {"\u2009↗"}
    </span>
  );
}
