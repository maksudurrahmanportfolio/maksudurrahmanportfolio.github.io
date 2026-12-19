"use client";

import { useEffect, useRef, useState, type FocusEvent } from "react";
import { navigation, person } from "@/content/profile";
import { useHydrated } from "@/lib/useHydrated";
import { DownloadCvLink } from "./DownloadCvLink";
import styles from "./SiteHeader.module.css";

const NAV_ID = "site-nav";
/** Matches the CSS breakpoint above which the full navigation is always shown. */
const WIDE = "(min-width: 1080px)";

/**
 * Sticky bar: transparent over the hero, solid once the page scrolls (the inline script in the
 * root layout sets `scrolled` on <html>, so this works before and without hydration).
 * Below 1080px the links sit behind a Menu disclosure. Without JavaScript, Menu is a plain link
 * to the site index in the footer, so every section stays reachable.
 */
export function SiteHeader() {
  const hydrated = useHydrated();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);

  // While the menu is open: focus its first link; close on Escape, on a tap or click outside the
  // bar, and when the viewport widens to the full navigation.
  useEffect(() => {
    if (!open) return;
    navRef.current?.querySelector("a")?.focus();

    const insideHeader = (node: EventTarget | null) => node instanceof Node && !!headerRef.current?.contains(node);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const focusWasInside = insideHeader(document.activeElement);
      setOpen(false);
      if (focusWasInside) menuRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!insideHeader(event.target)) setOpen(false);
    };
    const wide = window.matchMedia(WIDE);
    const onWide = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  // Keyboard focus leaving the bar closes the menu, so the panel never hides the focused element.
  const onBlur = (event: FocusEvent<HTMLElement>) => {
    if (open && !event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
  };

  // Following a link closes the menu.
  const closeMenu = () => setOpen(false);

  return (
    <header ref={headerRef} className={styles.header} data-open={open || undefined} onBlur={onBlur}>
      <div className={`wrap ${styles.bar}`}>
        <a className={styles.name} href="#top">
          {person.name}
        </a>
        <nav ref={navRef} id={NAV_ID} className={styles.nav} aria-label="Primary">
          <ul className={styles.list}>
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={closeMenu}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <DownloadCvLink variant="nav" />
        {hydrated ? (
          <button
            ref={menuRef}
            className={styles.menu}
            type="button"
            aria-expanded={open}
            aria-controls={NAV_ID}
            onClick={() => setOpen((value) => !value)}
          >
            Menu
          </button>
        ) : (
          <a className={styles.menu} href="#site-index">
            Menu
          </a>
        )}
      </div>
    </header>
  );
}
