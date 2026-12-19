"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import shared from "@/styles/shared.module.css";
import styles from "./Moments.module.css";

export interface GalleryPhoto {
  /** Position in the collage, from 0: the larger view steps through photos in this order. */
  index: number;
  alt: string;
  caption: string;
  /** The point its frame keeps in view when it crops the photo (CSS object-position). */
  focus?: string;
  /** Width ÷ height. */
  ratio: number;
  width: number;
  height: number;
  /** The tile's fallback copy, the largest copy, and all copies. */
  src: string;
  full: string;
  srcSet: string;
  /** The tile's drawn width, for choosing a copy. */
  sizes: string;
}

/** A photo's frame: columns of twelve; on phones, columns of six and width ÷ height. */
export interface GalleryTile {
  columns: number;
  phoneColumns: number;
  phoneRatio: number;
  photo: GalleryPhoto;
}

/** Photos shown whole, side by side in `columns`; `ratio` is the sum of their shapes. */
export interface GallerySet {
  columns: number;
  ratio: number;
  photos: GalleryPhoto[];
}

/** A row, (a columns + b gaps) ÷ ratio tall. */
export interface GalleryRow {
  a: number;
  b: number;
  ratio: number;
  tiles: (GalleryTile | GallerySet)[];
}

/** A swipe moves this far sideways (px), mostly sideways; a tap moves less than TAP. */
const SWIPE = 40;
const TAP = 8;

/**
 * The collage and its larger view: a modal <dialog> with Previous, Next and Close. The arrow keys
 * and a sideways swipe also step through the photos; Esc, Close or a tap beside the photo closes
 * it, and focus goes back to the photo's tile.
 */
export function MomentsGallery({ rows }: { rows: GalleryRow[] }) {
  const photos = rows.flatMap((row) => row.tiles.flatMap((tile) => ("photos" in tile ? tile.photos : [tile.photo])));
  const [current, setCurrent] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);
  const press = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (current !== null && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [current]);

  const step = (by: number) =>
    setCurrent((index) => (index === null ? null : (index + by + photos.length) % photos.length));
  const close = () => dialog.current?.close();
  const shown = current === null ? null : photos[current];

  const renderPhoto = (photo: GalleryPhoto, style: CSSProperties) => (
    <figure className={styles.tile} style={style} key={photo.index}>
      <button
        type="button"
        className={styles.open}
        aria-haspopup="dialog"
        ref={(element) => {
          tiles.current[photo.index] = element;
        }}
        onClick={() => setCurrent(photo.index)}
      >
        <span className="visually-hidden">View larger: </span>
        {/* eslint-disable-next-line @next/next/no-img-element -- pre-made WebP copies; the site is a static export */}
        <img
          src={photo.src}
          srcSet={photo.srcSet}
          sizes={photo.sizes}
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          style={photo.focus ? { objectPosition: photo.focus } : undefined}
        />
      </button>
      <figcaption className={styles.tag}>{photo.caption}</figcaption>
    </figure>
  );

  return (
    <>
      <div className={styles.collage}>
        {rows.map((row, r) => (
          <div className={styles.row} style={{ "--ra": row.a, "--rb": row.b, "--rr": row.ratio } as CSSProperties} key={r}>
            {row.tiles.map((tile) =>
              "photos" in tile ? (
                <div
                  className={styles.set}
                  style={{ "--c": tile.columns, "--n": tile.photos.length, "--sr": tile.ratio } as CSSProperties}
                  key={`set-${tile.photos[0].index}`}
                >
                  {tile.photos.map((photo) => renderPhoto(photo, { "--r": photo.ratio } as CSSProperties))}
                </div>
              ) : (
                renderPhoto(tile.photo, {
                  "--c": tile.columns,
                  "--pc": tile.phoneColumns,
                  "--pr": tile.phoneRatio,
                } as CSSProperties)
              ),
            )}
          </div>
        ))}
      </div>

      <dialog
        ref={dialog}
        className={`surface-dark ${styles.viewer}`}
        aria-labelledby="moment-viewer-caption"
        onClose={() => {
          if (current !== null) tiles.current[current]?.focus();
          setCurrent(null);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            step(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        {shown && (
          <>
            <div className={styles.viewerBar}>
              <p className={styles.counter}>
                <span className="visually-hidden">Photo </span>
                {shown.index + 1}
                <span aria-hidden="true"> / </span>
                <span className="visually-hidden"> of </span>
                {photos.length}
              </p>
              <button type="button" className={`${shared.textLink} ${styles.control}`} onClick={close}>
                Close
              </button>
            </div>
            <div
              className={styles.stage}
              onPointerDown={(event) => {
                press.current = { x: event.clientX, y: event.clientY };
              }}
              onPointerCancel={() => {
                press.current = null;
              }}
              onPointerUp={(event) => {
                const start = press.current;
                press.current = null;
                if (!start) return;
                const dx = event.clientX - start.x;
                const dy = event.clientY - start.y;
                if (Math.abs(dx) > SWIPE && Math.abs(dx) > 1.5 * Math.abs(dy)) step(dx < 0 ? 1 : -1);
                else if (Math.abs(dx) < TAP && Math.abs(dy) < TAP && event.target === event.currentTarget) close();
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- pre-made WebP copies; the site is a static export */}
              <img
                key={shown.index}
                className={styles.viewerImage}
                src={shown.full}
                srcSet={shown.srcSet}
                sizes={`min(100vw, ${Math.round(shown.ratio * 80)}vh)`}
                width={shown.width}
                height={shown.height}
                alt={shown.alt}
                draggable={false}
                // As large as the stage allows (cq units: the stage's own size), but never past the file's own size.
                style={{ width: `min(100cqw, calc(100cqh * ${shown.ratio}), ${shown.width}px)` }}
              />
            </div>
            <div className={styles.viewerFoot}>
              <p className={styles.viewerCaption} id="moment-viewer-caption">
                {shown.caption}
              </p>
              <div className={styles.viewerNav}>
                <button type="button" className={`${shared.textLink} ${styles.control}`} onClick={() => step(-1)}>
                  Previous
                </button>
                <button type="button" className={`${shared.textLink} ${styles.control}`} onClick={() => step(1)}>
                  Next
                </button>
              </div>
            </div>
            <p className="visually-hidden" aria-live="polite">
              {`Photo ${shown.index + 1} of ${photos.length}. ${shown.caption}. ${shown.alt}`}
            </p>
          </>
        )}
      </dialog>
    </>
  );
}
