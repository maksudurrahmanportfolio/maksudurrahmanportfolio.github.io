"use client";

import { useEffect, useRef, useState } from "react";
import { useHydrated } from "@/lib/useHydrated";
import styles from "./CopyCitation.module.css";

type Status = "idle" | "copied" | "failed";

const MESSAGES: Record<Status, string> = {
  idle: "",
  copied: "Copied",
  failed: "Copy is not available here. The citation is selected below.",
};

/** Copies with the Clipboard API, or the older execCommand route where that is unavailable. */
async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Permission refused or unsupported: fall through to the older route.
    }
  }

  const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.top = "0";
  field.style.opacity = "0";
  document.body.appendChild(field);
  field.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }
  field.remove();
  previousFocus?.focus();
  return copied;
}

interface CopyCitationProps {
  citation: string;
  buttonClassName?: string;
}

/**
 * "Copy citation" with its result announced politely. Rendered only once JavaScript runs,
 * so it never appears as a button that does nothing. If copying fails, the citation is
 * shown and selected so it can be copied by hand.
 */
export function CopyCitation({ citation, buttonClassName }: CopyCitationProps) {
  const hydrated = useHydrated();
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<number | undefined>(undefined);
  const fallbackRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (status === "failed" && fallbackRef.current) {
      window.getSelection()?.selectAllChildren(fallbackRef.current);
    }
  }, [status]);

  if (!hydrated) return null;

  const onCopy = async () => {
    window.clearTimeout(timer.current);
    // Clear the status first, so a second copy is announced again.
    setStatus("idle");
    const copied = await copyText(citation);
    timer.current = window.setTimeout(() => {
      setStatus(copied ? "copied" : "failed");
      if (copied) timer.current = window.setTimeout(() => setStatus("idle"), 2600);
    }, 100);
  };

  return (
    <>
      <button className={buttonClassName} type="button" onClick={onCopy}>
        Copy citation
      </button>
      <span className={styles.status} role="status">
        {MESSAGES[status]}
      </span>
      {status === "failed" && (
        <p className={styles.fallback} ref={fallbackRef}>
          {citation}
        </p>
      )}
    </>
  );
}
