import { navigation, person } from "@/content/profile";
import styles from "./SiteFooter.module.css";

/**
 * Name and year on one quiet line. The site index below is shown only without JavaScript, where it
 * is what the header's Menu link leads to.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.inner}`}>
        <p className={styles.name}>{person.name}</p>
        <p>© {year}</p>
        <nav className={styles.index} id="site-index" aria-label="Site index">
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
