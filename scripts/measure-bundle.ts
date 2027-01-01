import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { gzipSync } from "node:zlib";

const root = join(process.cwd(), "out", "_next", "static");
const walk = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const path = join(dir, entry.name);
  return entry.isDirectory() ? walk(path) : entry.name.endsWith(".js") ? [path] : [];
});
const files = walk(root).map((path) => {
  const source = readFileSync(path);
  return { file: relative(root, path), rawKiB: +(source.length / 1024).toFixed(1), gzipKiB: +(gzipSync(source).length / 1024).toFixed(1) };
}).sort((a, b) => b.gzipKiB - a.gzipKiB);
const total = files.reduce((sum, f) => sum + f.gzipKiB, 0);
console.log(`Static JavaScript inventory: ${files.length} chunks, ${total.toFixed(1)} KiB gzip including deferred code`);
console.table(files.slice(0, 10));
