import { awards } from "@/content/profile";
import { DetailBlock } from "./DetailBlock";
import styles from "./DetailBlock.module.css";

export function Awards() {
  return (
    <DetailBlock id="awards" title="Awards & certifications">
      <dl>
        {awards.map(({ term, detail }) => (
          <div className={styles.row} key={term}>
            <dt>{term}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>
    </DetailBlock>
  );
}
