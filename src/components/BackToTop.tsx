import styles from "./BackToTop.module.css";

/**
 * Back to top: a small square in band 5 of the research tone bands, at the right edge of the content.
 * It appears once the first screen is scrolled past and comes to rest above the footer at the end.
 * A plain link to #top (the <body>), so it works without JavaScript, and after it the next Tab
 * starts again from the top of the page.
 */
export function BackToTop() {
  return (
    <div className={`wrap ${styles.dock}`}>
      <a className={styles.link} href="#top">
        <svg className={styles.icon} viewBox="0 0 20 20" aria-hidden="true">
          <path d="M10 16.5V4M4.5 9.5 10 4l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span className="visually-hidden">Back to top</span>
      </a>
    </div>
  );
}
