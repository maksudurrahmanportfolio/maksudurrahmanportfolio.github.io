import { Fragment } from "react";
import { doiUrl, publication } from "@/content/profile";
import shared from "@/styles/shared.module.css";
import { CopyCitation } from "./CopyCitation";
import { ExternalLink } from "./ExternalLink";
import styles from "./Publication.module.css";

/** The paper, presented as Project 1: title block, venue, actions, then the account of the work. */
export function Publication() {
  const { account } = publication;
  const titleRest = publication.title.slice(publication.titleLead.length);
  const venue = [publication.conference, publication.location, publication.dates, publication.publisher];

  return (
    <section className={`${styles.publication} surface-light`} id="publication" aria-labelledby="publication-title">
      <div className="wrap">
        <h2 className={shared.sectionTitle} id="publication-title">
          Publication
        </h2>
        <article aria-labelledby="paper-title">
          <div className="grid">
            <div className={shared.metaCol}>
              <p>{publication.kind}</p>
              <p>{publication.venueShort}</p>
              <p>{publication.authorship}</p>
            </div>
            <div className={styles.main}>
              <h3 className={styles.title} id="paper-title">
                <span className={styles.titleLead}>{publication.titleLead}</span>
                {titleRest}
              </h3>
              <p className={styles.authors}>
                {publication.authors.map((author, index) => (
                  <Fragment key={author.name}>
                    {index > 0 && ", "}
                    <span className="nowrap">{author.isSelf ? <strong>{author.name}</strong> : author.name}</span>
                  </Fragment>
                ))}
              </p>
              <p className={styles.venue}>
                {venue.join("\u00a0· ")}
                {"\u00a0· "}
                <span className="nowrap">pp. {publication.pages}</span>
                {"\u00a0· "}
                <span className={styles.doi}>doi:{"\u00a0"}{publication.doi}</span>
              </p>
              <div className={styles.actions}>
                <ExternalLink className={shared.textLink} href={doiUrl(publication.doi)}>
                  Read the paper (DOI)
                </ExternalLink>
                <CopyCitation citation={publication.citation} buttonClassName={shared.textLink} />
              </div>
            </div>
          </div>

          <dl className={styles.account}>
            <div className={`grid ${styles.accountRow}`}>
              <dt>The project</dt>
              <dd className={styles.prose}>{account.project}</dd>
            </div>
            <div className={`grid ${styles.accountRow}`}>
              <dt>What I did</dt>
              <dd className={styles.prose}>{account.contribution}</dd>
            </div>
            <div className={`grid ${styles.accountRow}`}>
              <dt>Stack</dt>
              <dd>{account.stack}</dd>
            </div>
            <div className={`grid ${styles.accountRow}`}>
              <dt>Result</dt>
              <dd>
                <p className={styles.result}>{account.result}</p>
                <p className={styles.resultSource}>{account.resultSource}</p>
              </dd>
            </div>
          </dl>
        </article>
      </div>
    </section>
  );
}
