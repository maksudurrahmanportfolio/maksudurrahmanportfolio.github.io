import { research } from "@/content/profile";
import shared from "@/styles/shared.module.css";
import styles from "./Research.module.css";

/**
 * Research interests on the tone bands: a thin ink band opens the run, then each interest has a
 * full-width band of its own, stepping towards ivory. The last interest always takes band 6, so the
 * ivory Publication section below completes the run as the seventh band.
 */
export function Research() {
  return (
    <section className={`${styles.research} surface-dark`} id="research" aria-labelledby="research-title">
      <div className="wrap">
        <h2 className={shared.sectionTitle} id="research-title">
          Research
        </h2>
      </div>
      <div className={styles.edge} aria-hidden="true" />
      <ul className={styles.bands} aria-label="Research interests">
        {research.interests.map((interest, index) => (
          <li className={styles.band} key={interest}>
            <div className={`wrap grid ${styles.row}`}>
              {index === 0 && (
                <span className={styles.label} aria-hidden="true">
                  Interests
                </span>
              )}
              <span className={styles.interest}>{interest}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
