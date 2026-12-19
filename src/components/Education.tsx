import { education } from "@/content/profile";
import { DetailBlock } from "./DetailBlock";
import styles from "./DetailBlock.module.css";

export function Education() {
  return (
    <DetailBlock id="education" title="Education">
      <ul>
        {education.map((entry) => (
          <li className={styles.item} key={entry.institution}>
            <p className={styles.itemTitle}>{entry.institution}</p>
            <p>
              {entry.qualification} · <span className="figures">{entry.period}</span> · {entry.grade.label}{" "}
              <span className="figures">{entry.grade.value}</span>
            </p>
            {entry.note && <p className={styles.itemNote}>{entry.note}</p>}
          </li>
        ))}
      </ul>
    </DetailBlock>
  );
}
