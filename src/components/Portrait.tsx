import { asset } from "@/lib/site";
import styles from "./Portrait.module.css";

type Crop = "2x3" | "4x5";
type Format = "avif" | "webp" | "jpg";

/** Pre-optimised files in public/img: portrait-<crop>-<width>.<format>. */
const CROPS = {
  /** Tall window from 700px up (900 × 1350 native). */
  "2x3": { widths: [480, 720, 900], width: 900, height: 1350 },
  /** Shorter crop for phones (1000 × 1250 native). */
  "4x5": { widths: [480, 800, 1000], width: 1000, height: 1250 },
} as const;

const PHONE = "(max-width: 699px)";

/**
 * Rendered widths. The tall window is narrower than the image's 2:3 ratio, so the image is
 * scaled to the window's height and drawn about 1.2 × the window's width (≈ 25vw on desktop).
 */
const SIZES = {
  "2x3": "(min-width: 1200px) min(30vw, 550px), 54vw",
  "4x5": "calc(100vw - 40px)",
} as const;

const TYPES: Record<Format, string> = { avif: "image/avif", webp: "image/webp", jpg: "image/jpeg" };

function srcSet(crop: Crop, format: Format): string {
  return CROPS[crop].widths.map((w) => `${asset(`/img/portrait-${crop}-${w}.${format}`)} ${w}w`).join(", ");
}

/** The hero photograph: art-directed (4:5 on phones), AVIF/WebP/JPEG, loaded with high priority. */
export function Portrait({ alt }: { alt: string }) {
  const tall = CROPS["2x3"];
  const phone = CROPS["4x5"];

  return (
    <picture>
      {(["avif", "webp", "jpg"] as const).map((format) => (
        <source
          key={`4x5-${format}`}
          media={PHONE}
          type={TYPES[format]}
          srcSet={srcSet("4x5", format)}
          sizes={SIZES["4x5"]}
          width={phone.width}
          height={phone.height}
        />
      ))}
      {(["avif", "webp"] as const).map((format) => (
        <source
          key={`2x3-${format}`}
          type={TYPES[format]}
          srcSet={srcSet("2x3", format)}
          sizes={SIZES["2x3"]}
          width={tall.width}
          height={tall.height}
        />
      ))}
      <img
        className={styles.image}
        src={asset("/img/portrait-2x3-900.jpg")}
        srcSet={srcSet("2x3", "jpg")}
        sizes={SIZES["2x3"]}
        width={tall.width}
        height={tall.height}
        alt={alt}
        fetchPriority="high"
      />
    </picture>
  );
}
