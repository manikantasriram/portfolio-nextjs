/** Generate responsive WebP variants for the portrait without modifying the original. */
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import sharp from "sharp";

const root = fileURLToPath(new URL("../public/images/", import.meta.url));

for (const width of [240, 480]) {
  await sharp(join(root, "manikanta-sriram.webp"))
    .resize(width)
    .webp({ quality: 80 })
    .toFile(join(root, `manikanta-sriram-portrait-${width}.webp`));
}
console.log("portrait variants ok");
