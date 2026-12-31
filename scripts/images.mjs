// Responsive portrait variants. The original stays untouched.
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const source = new URL("../public/images/manikanta-sriram.webp", import.meta.url).pathname;
const target = new URL("../public/images/generated/", import.meta.url).pathname;
await mkdir(target, { recursive: true });

await Promise.all(
  [360, 720].flatMap((width) => {
    const image = sharp(source).resize(width);
    return [
      image.clone().avif({ quality: 55 }).toFile(`${target}portrait-${width}.avif`),
      image.clone().webp({ quality: 78 }).toFile(`${target}portrait-${width}.webp`),
    ];
  }),
);
