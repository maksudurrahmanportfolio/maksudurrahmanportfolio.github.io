import { about } from "@/content/profile";
import styles from "./About.module.css";

/** His own words: one large statement, then the rest in Commissioner. */
export function About() {
  return (
    <section className={`${styles.about} surface-dark`} id="about" aria-labelledby="about-title">
      <div className="wrap grid">
        <h2 className="visually-hidden" id="about-title">
          About
        </h2>
        <p className={styles.lead}>{about.lead}</p>
        <div className={styles.body}>
          {about.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
