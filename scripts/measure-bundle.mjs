import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { gzipSync } from "node:zlib";

const root = join(process.cwd(), "out", "_next", "static");
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const path = join(dir, entry.name);
  return entry.isDirectory() ? walk(path) : entry.name.endsWith(".js") ? [path] : [];
});
const files = walk(root).map((path) => {
  const source = readFileSync(path);
  return { file: relative(root, path), rawKB: +(source.length / 1024).toFixed(1), gzipKB: +(gzipSync(source).length / 1024).toFixed(1) };
}).sort((a, b) => b.gzipKB - a.gzipKB);
const total = files.reduce((sum, f) => sum + f.gzipKB, 0);
const report = { note: "Total static JS inventory, NOT per-route transferred bytes; Lighthouse audits actual page transfer.", files: files.length, totalGzipKB: +total.toFixed(1), largest: files.slice(0, 20) };
writeFileSync("bundle-report.json", JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify(report, null, 2));
