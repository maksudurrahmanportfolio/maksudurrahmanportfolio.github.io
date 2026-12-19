import { Fragment } from "react";
import { experience, type Role } from "@/content/profile";
import shared from "@/styles/shared.module.css";
import styles from "./Experience.module.css";

/**
 * Organisation · place, each kept whole; breaks fall only after a dot. The engagement type is not
 * repeated here: the group (Industry, Research) and the title ("… Intern") already say it.
 */
function RoleMeta({ role }: { role: Role }) {
  const parts = [role.organisation, role.location];
  return (
    <p className={styles.meta}>
      {parts.map((part, index) => (
        <Fragment key={part}>
          {(index > 0 || role.compact) && (
            <>
              <span className={shared.sep} aria-hidden="true">
                {"\u00a0·"}
              </span>{" "}
            </>
          )}
          <span className="unit">{part}</span>
        </Fragment>
      ))}
    </p>
  );
}

/** Dates at body size in columns 1–3; role, organisation and detail from column 4. */
export function Experience() {
  return (
    <section className={`${styles.experience} surface-dark`} id="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <h2 className={shared.sectionTitle} id="experience-title">
          Work experience
        </h2>

        {experience.map((group) => (
          <div className={styles.group} key={group.title}>
            <div className="grid">
              <h3 className={styles.groupTitle}>{group.title}</h3>
            </div>
            <ol>
              {group.roles.map((role) => (
                <li
                  className={["grid", styles.entry, role.compact && styles.compact].filter(Boolean).join(" ")}
                  key={`${role.period} ${role.title}`}
                >
                  <p className={styles.period}>{role.period}</p>
                  <div className={styles.body}>
                    <h4 className={styles.role}>{role.title}</h4>
                    <RoleMeta role={role} />
                    {role.details?.map((detail) => (
                      <p className={styles.detail} key={detail}>
                        {detail}
                      </p>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
