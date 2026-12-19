import { leadership } from "@/content/profile";
import { DetailBlock } from "./DetailBlock";
import styles from "./DetailBlock.module.css";

export function Leadership() {
  return (
    <DetailBlock id="leadership" title="Leadership & volunteering">
      <ul>
        {leadership.map((entry) => (
          <li className={styles.item} key={entry.role}>
            <p className={styles.itemTitle}>
              {entry.role}
              <span className={styles.itemNote}>
                {"\u00a0·"} <span className="figures">{entry.period}</span>
              </span>
            </p>
            <p>{entry.description}</p>
          </li>
        ))}
      </ul>
    </DetailBlock>
  );
}
