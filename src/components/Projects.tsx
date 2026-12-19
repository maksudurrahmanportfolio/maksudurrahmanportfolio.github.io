import { projects, type RichText } from "@/content/profile";
import shared from "@/styles/shared.module.css";
import { ProjectTimeline } from "./ProjectTimeline";
import styles from "./Projects.module.css";

function Rich({ text }: { text: RichText }) {
  return text.map((part, index) =>
    typeof part === "string" ? (
      part
    ) : (
      <a className={shared.link} href={part.href} key={index}>
        {part.label}
      </a>
    ),
  );
}

/**
 * Problem-led entries on a timeline: the problem as the headline, with a point on the line beside it,
 * then what it is, his part and the stack.
 */
export function Projects() {
  return (
    <section className={`${styles.projects} surface-light`} id="projects" aria-labelledby="projects-title">
      <div className="wrap">
        <h2 className={shared.sectionTitle} id="projects-title">
          Projects
        </h2>
        <ProjectTimeline className={styles.timeline}>
          {projects.map((project) => (
            <li className={["grid", styles.project, project.secondary && styles.secondary].filter(Boolean).join(" ")} key={project.name}>
              <p className={shared.metaCol}>
                <span className={styles.name}>{project.name}</span>
                {project.tags.join("\u00a0· ")}
              </p>
              <div className={styles.body}>
                <h3 className={styles.problem}>
                  <span className={styles.point} data-point aria-hidden="true" />
                  {project.problem}
                </h3>
                <div className={styles.text}>
                  <p>
                    <Rich text={project.summary} />
                  </p>
                  {(project.contribution || project.stack) && (
                    <dl className={styles.facts}>
                      {project.contribution && (
                        <div>
                          <dt>Contribution</dt>
                          <dd>{project.contribution}</dd>
                        </div>
                      )}
                      {project.stack && (
                        <div>
                          <dt>Stack</dt>
                          <dd>{project.stack}</dd>
                        </div>
                      )}
                    </dl>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ProjectTimeline>
      </div>
    </section>
  );
}
