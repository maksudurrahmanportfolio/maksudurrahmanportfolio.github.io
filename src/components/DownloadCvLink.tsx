import { asset, CV } from "@/lib/site";
import styles from "./DownloadCvLink.module.css";

type Variant = "nav" | "hero" | "contact";

interface DownloadCvLinkProps {
  variant: Variant;
}

/**
 * The CV download, wherever it is offered. On screen it says only "Download CV"; the accessible
 * name adds the format and size for screen readers, e.g. "Download CV (PDF, 60 KB)".
 */
export function DownloadCvLink({ variant }: DownloadCvLinkProps) {
  const label = "Download CV";
  return (
    <a className={variant === "nav" ? styles.nav : styles.primary} href={asset(CV.href)} download={CV.downloadName} type="application/pdf">
      {variant === "nav" ? label : <span className={styles.label}>{label}</span>}
      <span className="visually-hidden">
        {" "}
        ({CV.format}, {CV.sizeLabel})
      </span>
    </a>
  );
}
