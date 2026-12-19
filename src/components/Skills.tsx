import { skills } from "@/content/profile";
import { DetailBlock } from "./DetailBlock";
import styles from "./DetailBlock.module.css";

export function Skills() {
  return (
    <DetailBlock id="skills" title="Skills">
      <dl>
        {skills.map(({ area, items }) => (
          <div className={styles.row} key={area}>
            <dt>{area}</dt>
            <dd>{items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </DetailBlock>
  );
}
