import photoFiles from "@/content/moments.json";
import { collage, moments, type CollagePhoto, type CollageSet } from "@/content/profile";
import { asset } from "@/lib/site";
import shared from "@/styles/shared.module.css";
import { MomentsGallery, type GalleryPhoto, type GalleryRow } from "./MomentsGallery";
import styles from "./Moments.module.css";

/** The copies of a photo in public/img/moments, as make_moments.py records them in moments.json. */
interface PhotoFiles {
  width: number;
  height: number;
  widths: number[];
}

const FILES: Record<string, PhotoFiles> = photoFiles;

/** The collage's columns: twelve on a computer or tablet, six on a phone. */
const COLUMNS = 12;
const PHONE_COLUMNS = 6;

const file = (slug: string, width: number): string => asset(`/img/moments/${slug}-${width}.webp`);

const round = (n: number): number => Math.round(n * 10000) / 10000;

/**
 * The width a photo is drawn at, for choosing which copy to load: its share of the content's
 * width, which is 1560px at most, 93.2vw from 700px (margins of 3.4vw) and the viewport less 40px
 * on phones.
 */
function sizes(share: number, phoneShare: number): string {
  return [
    `(min-width: 1674px) ${Math.round(1560 * share)}px`,
    `(min-width: 700px) calc(100vw * ${round(0.932 * share)})`,
    `calc((100vw - 40px) * ${round(phoneShare)})`,
  ].join(", ");
}

const isSet = (tile: CollagePhoto | CollageSet): tile is CollageSet => "photos" in tile;

/**
 * The collage's rows, checked: every photo appears once, each row spans the twelve columns and has a
 * height or a single set to give it one, and on phones each row fills whole lines of six, with the
 * photos on a line alike in width and frame and a set on a line of its own. A mistake stops the
 * build and names the row or photo.
 */
function galleryRows(): GalleryRow[] {
  const used = new Set<string>();
  let index = 0;

  const filesOf = (slug: string): PhotoFiles => {
    const files = FILES[slug];
    if (!moments[slug]) throw new Error(`The collage lists "${slug}", which is not in moments (profile.ts)`);
    if (!files) throw new Error(`No photo files for "${slug}": run .tools/moments/make_moments.py`);
    return files;
  };
  const shape = (slug: string): number => round(filesOf(slug).width / filesOf(slug).height);

  /** share: the photo's part of the collage's width; phoneShare: on phones. */
  const photo = (slug: string, share: number, phoneShare: number): GalleryPhoto => {
    const files = filesOf(slug);
    if (used.has(slug)) throw new Error(`The collage lists "${slug}" twice`);
    used.add(slug);
    const { alt, caption, focus } = moments[slug];
    const { widths } = files;
    return {
      index: index++,
      alt,
      caption,
      focus,
      ratio: shape(slug),
      width: files.width,
      height: files.height,
      src: file(slug, widths[Math.min(1, widths.length - 1)]),
      full: file(slug, widths[widths.length - 1]),
      srcSet: widths.map((w) => `${file(slug, w)} ${w}w`).join(", "),
      sizes: sizes(share, phoneShare),
    };
  };

  const rows = collage.map((row, r): GalleryRow => {
    const name = `Collage row ${r + 1}`;
    const spanned = row.tiles.reduce((sum, tile) => sum + tile.columns, 0);
    if (spanned !== COLUMNS) throw new Error(`${name} spans ${spanned} columns, not ${COLUMNS}`);

    let line: CollagePhoto[] = [];
    for (const tile of row.tiles) {
      if (isSet(tile)) {
        if (line.length) throw new Error(`${name}: on phones, a set must start a line of its own`);
        continue;
      }
      const first = line[0] ?? tile;
      if (tile.phone.columns !== first.phone.columns || tile.phone.ratio !== first.phone.ratio)
        throw new Error(`${name}: on phones, "${tile.photo}" differs from "${first.photo}" beside it`);
      line = [...line, tile];
      const filled = line.length * tile.phone.columns;
      if (filled > PHONE_COLUMNS) throw new Error(`${name}: on phones, "${tile.photo}" runs past the six columns`);
      if (filled === PHONE_COLUMNS) line = [];
    }
    if (line.length) throw new Error(`${name}: on phones, its last line does not fill the six columns`);

    // The row's height: (a columns + b gaps) ÷ ratio. A set's photos are whole at the height that
    // fits their own shapes, side by side with a gap between each, into its columns.
    const sets = row.tiles.filter(isSet);
    let height: Pick<GalleryRow, "a" | "b" | "ratio">;
    if (sets.length === 1 && !row.height) {
      const [set] = sets;
      const total = set.photos.reduce((sum, s) => sum + shape(s), 0);
      height = { a: set.columns, b: set.columns - set.photos.length, ratio: round(total) };
    } else if (sets.length === 0 && row.height) {
      height = { a: row.height.columns, b: row.height.columns - 1, ratio: row.height.ratio };
    } else {
      throw new Error(`${name} needs either a height or a single set to give it one`);
    }

    return {
      ...height,
      tiles: row.tiles.map((tile) => {
        if (!isSet(tile)) {
          const { columns, phone } = tile;
          return {
            columns,
            phoneColumns: phone.columns,
            phoneRatio: phone.ratio,
            photo: photo(tile.photo, columns / COLUMNS, phone.columns / PHONE_COLUMNS),
          };
        }
        const total = tile.photos.reduce((sum, s) => sum + shape(s), 0);
        return {
          columns: tile.columns,
          ratio: round(total),
          photos: tile.photos.map((s) => photo(s, (tile.columns / COLUMNS) * (shape(s) / total), shape(s) / total)),
        };
      }),
    };
  });

  const unused = Object.keys(moments).filter((slug) => !used.has(slug));
  if (unused.length) throw new Error(`Photos in moments but not in the collage: ${unused.join(", ")}`);
  return rows;
}

const ROWS = galleryRows();

/** My moments: his photos as one collage, after Awards. Each opens in a larger view. */
export function Moments() {
  return (
    <section id="moments" className={`surface-light ${styles.moments}`} aria-labelledby="moments-title">
      <div className="wrap">
        <h2 className={shared.sectionTitle} id="moments-title">
          My moments
        </h2>
        <MomentsGallery rows={ROWS} />
      </div>
    </section>
  );
}
