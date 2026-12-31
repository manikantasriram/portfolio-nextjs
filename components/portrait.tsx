import { site } from "@/content/site";

/** Variants are made by scripts/images.mjs before each build. */
export function Portrait({ sizes = "(width < 48rem) 80vw, 27vw", lazy = false }: { sizes?: string; lazy?: boolean }) {
  const set = (ext: string) => [360, 720].map((w) => `/images/generated/portrait-${w}.${ext} ${w}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img src={site.photo} alt={site.photoAlt} width={site.photoSize} height={site.photoSize} loading={lazy ? "lazy" : undefined} decoding="async" />
    </picture>
  );
}
