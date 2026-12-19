import { contact, person, profiles, type ExternalProfile } from "@/content/profile";
import shared from "@/styles/shared.module.css";
import { DownloadCvLink } from "./DownloadCvLink";
import { ExternalArrow, ExternalLink } from "./ExternalLink";
import styles from "./Contact.module.css";

/**
 * The CV on the left; email and profiles on the right, the email on the CV's baseline. Each profile
 * shows its address under its name, so the names and the addresses each line up on one edge.
 */
export function Contact() {
  const links: readonly ExternalProfile[] = [profiles.linkedin, profiles.github, profiles.scholar];
  const [local, domain] = person.email.split("@");

  return (
    <section className={`${styles.contact} surface-dark`} id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 className={shared.sectionTitle} id="contact-title">
          Contact
        </h2>
        <p className={styles.lede}>{contact.lede}</p>

        <div className={`grid ${styles.grid}`}>
          <div className={styles.cv}>
            <DownloadCvLink variant="contact" />
          </div>

          <div className={styles.direct}>
            <a className={styles.email} href={`mailto:${person.email}`}>
              {local}
              <wbr />@{domain}
            </a>
            <ul className={styles.profiles}>
              {links.map((profile) => (
                <li key={profile.href}>
                  <ExternalLink className={styles.profile} href={profile.href} arrow={false}>
                    <span className={styles.profileLabel}>
                      {profile.label}
                      <ExternalArrow />
                    </span>
                    {/* Word joiners after hyphens: the address never breaks at "maksudur-rahman-bd". */}
                    <span className={styles.profileUrl}>{profile.display.replaceAll("-", "-\u2060")}</span>
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
