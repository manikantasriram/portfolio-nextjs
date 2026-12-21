import { createHash, randomBytes } from "node:crypto";
import { globSync, readFileSync, writeFileSync } from "node:fs";

// Next emits route-specific inline bootstrap scripts. Authorize exactly those bytes,
// keeping the charset first and the policy ahead of every executable element.
let pages = 0;
for (const file of globSync("out/**/*.html")) {
  const html = readFileSync(file, "utf8");
  if (!html.includes("<script")) continue;
  const charset = /<head><meta charset="utf-8"\s*\/?>/i.exec(html);
  if (!charset || charset.index > html.indexOf("<script")) throw new Error("Unexpected head in " + file);
  const hashes = new Set();
  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\bsrc=|application\/ld\+json/i.test(attrs)) continue;
    const digest = createHash("sha256").update(body.replace(/\r\n?/g, "\n")).digest("base64");
    hashes.add("'sha256-" + digest + "'");
  }
  if (!hashes.size) throw new Error("Missing bootstrap scripts in " + file);
  const policy = "script-src 'self' " + [...hashes].join(" ") + "; script-src-attr 'none'";
  const meta = '<meta http-equiv="Content-Security-Policy" content="' + policy + '"/>';
  writeFileSync(file, html.replace(charset[0], charset[0] + meta));
  pages++;
}
if (!pages) throw new Error("No exported pages found");
console.log("Applied inline script hashes to " + pages + " pages");

// Derive the ownership file location from the published profile, independent of hosting IDs.
// Rotate the verification key on each build without committing it or logging its value.
if (process.env.VERCEL_ENV !== "preview") {
  const digest = createHash("sha256").update(readFileSync("out/llms.txt")).digest("hex");
  writeFileSync(`out/indexnow-${digest}.txt`, randomBytes(24).toString("hex"));
}
