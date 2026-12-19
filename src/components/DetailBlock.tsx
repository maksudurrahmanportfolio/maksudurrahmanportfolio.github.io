import type { ReactNode } from "react";
import styles from "./DetailBlock.module.css";

interface DetailBlockProps {
  id: string;
  title: string;
  children: ReactNode;
}

/** One half-width block of the compact ivory section (Skills, Education, Leadership, Awards). */
export function DetailBlock({ id, title, children }: DetailBlockProps) {
  return (
    <section className={styles.block} id={id} aria-labelledby={`${id}-title`}>
      <h2 className={styles.title} id={`${id}-title`}>
        {title}
      </h2>
      {children}
    </section>
  );
}
