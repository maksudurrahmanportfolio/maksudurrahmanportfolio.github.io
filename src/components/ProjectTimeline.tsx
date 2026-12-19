"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** The reading line: where the timeline has reached, as a share of the screen's height from the top. */
const READING_LINE = 0.55;

/**
 * The projects list as a timeline (styles in Projects.module.css). The line runs from the first point
 * to the last. While the page scrolls, it fills down to the reading line, and each project whose point
 * it has passed is marked data-reached, the last of them data-current, so the points fill one by one.
 * Until this runs, and with reduced motion, the CSS shows the line and every point complete.
 */
export function ProjectTimeline({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const live = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(list.children) as HTMLElement[];
    const points = items
      .map((item) => item.querySelector<HTMLElement>("[data-point]"))
      .filter((point): point is HTMLElement => point !== null);
    if (points.length === 0 || points.length !== items.length) return;

    let centres: number[] = [];
    let frame = 0;

    const update = () => {
      frame = 0;
      const reading = innerHeight * READING_LINE - list.getBoundingClientRect().top;
      const first = centres[0];
      const last = centres[centres.length - 1];
      list.style.setProperty("--fill", `${Math.min(Math.max(reading - first, 0), last - first)}px`);
      const reached = centres.filter((centre) => centre <= reading).length;
      items.forEach((item, index) => {
        item.toggleAttribute("data-reached", index < reached);
        item.toggleAttribute("data-current", index === reached - 1);
      });
    };

    // The points' centres, from the top of the list; the line runs from the first to the last.
    const measure = () => {
      const top = list.getBoundingClientRect().top;
      centres = points.map((point) => {
        const box = point.getBoundingClientRect();
        return box.top + box.height / 2 - top;
      });
      list.style.setProperty("--rail-top", `${centres[0]}px`);
      list.style.setProperty("--rail-bottom", `${list.offsetHeight - centres[centres.length - 1]}px`);
      if (!live) return;
      update();
      list.setAttribute("data-live", "");
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(list);
    if (live) {
      addEventListener("scroll", schedule, { passive: true });
      addEventListener("resize", schedule);
    }
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <ol className={className} ref={ref}>
      {children}
    </ol>
  );
}
