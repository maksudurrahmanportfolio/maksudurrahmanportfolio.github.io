import { type CSSProperties, Fragment } from "react";
import { hero, person, profiles } from "@/content/profile";
import shared from "@/styles/shared.module.css";
import { ContactIcon } from "./ContactIcon";
import { DownloadCvLink } from "./DownloadCvLink";
import { ExternalLink } from "./ExternalLink";
import { Portrait } from "./Portrait";
import styles from "./Hero.module.css";

/**
 * Full-viewport forest with one soft top-left light. Statement bottom-left, the photograph as a
 * tall window just right of centre, affiliations and actions bottom-right.
 */
export function Hero() {
  const linkClass = `${shared.textLink} ${styles.elsewhereLink}`;
  /* The statement's phrases for the opening animation: split at ordinary spaces only, so each phrase that
     keep() holds together rises as one piece and the lines break exactly where they did before. */
  const phrases = hero.statement.split(" ");

  return (
    <section className={`${styles.hero} surface-dark`} aria-labelledby="hero-name">
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.lead}>
          {/* The name stays the page's heading for screen readers and search, but isn't shown here: the
              bar above already shows it (he asked for it to go, 19 Dec 2026). */}
          <h1 className="visually-hidden" id="hero-name">
            {person.name}
          </h1>
          <p className={styles.statement}>
            {/* Screen readers read the statement once, whole; the phrases are only the animation's pieces. */}
            <span className="visually-hidden">{hero.statement}</span>
            <span aria-hidden="true">
              {phrases.map((phrase, index) => (
                <Fragment key={index}>
                  {index > 0 && " "}
                  <span className={styles.phrase} style={{ "--i": index } as CSSProperties}>
                    <span className={styles.phraseText}>{phrase}</span>
                  </span>
                </Fragment>
              ))}
            </span>
          </p>
        </div>

        <figure className={styles.window}>
          <Portrait alt={hero.portraitAlt} />
        </figure>

        <div className={styles.aside}>
          <div className={styles.facts}>
            {hero.facts.map((line) => (
              <p className={styles.factLine} key={line.join(" ")}>
                {line.map((fact, index) => (
                  <Fragment key={fact}>
                    {index > 0 && (
                      <>
                        <span className={`${shared.sep} ${styles.factSep}`} aria-hidden="true">
                          {"\u00a0·"}
                        </span>{" "}
                      </>
                    )}
                    <span className={`unit ${styles.fact}`}>{fact}</span>
                  </Fragment>
                ))}
              </p>
            ))}
          </div>

          <div className={styles.actions}>
            <DownloadCvLink variant="hero" />
          </div>

          <ul className={styles.elsewhere} aria-label="Contact">
            <li>
              <a className={linkClass} href={`mailto:${person.email}`}>
                <ContactIcon name="email" />
                Email
              </a>
            </li>
            <li>
              <ExternalLink className={linkClass} href={profiles.linkedin.href} arrow={false}>
                <ContactIcon name="linkedin" />
                {profiles.linkedin.label}
              </ExternalLink>
            </li>
            <li>
              <ExternalLink className={linkClass} href={profiles.github.href} arrow={false}>
                <ContactIcon name="github" />
                {profiles.github.label}
              </ExternalLink>
            </li>
            <li>
              <ExternalLink className={linkClass} href={profiles.scholar.href} arrow={false}>
                <ContactIcon name="scholar" />
                {profiles.scholar.label}
              </ExternalLink>
            </li>
          </ul>

          <a className={`${shared.textLink} ${styles.researchLink}`} href={hero.researchLink.href}>
            {hero.researchLink.label}
            <span aria-hidden="true">{" ↓"}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
