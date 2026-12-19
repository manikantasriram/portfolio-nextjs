import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const out = join(process.cwd(), "out");
const read = (path) => readFileSync(join(out, path), "utf8");
const html = read("index.html");
const sitemap = read("sitemap.xml");
const robots = read("robots.txt");

const assertMatch = (text, pattern, message) =>
  assert.match(text, pattern, message);

assertMatch(html, /<title>[^<]*Manikanta Sriram[^<]*<\/title>/i, "Missing page title");
assertMatch(html, /<meta[^>]+name="description"[^>]+content="[^"]+"/i, "Missing description");
assertMatch(html, /<link[^>]+rel="canonical"[^>]+href="https?:\/\/[^"]+"/i, "Missing canonical URL");
assertMatch(html, /<meta[^>]+property="og:title"[^>]+content="[^"]+"/i, "Missing Open Graph title");
assertMatch(html, /<meta[^>]+name="twitter:card"[^>]+content="summary_large_image"/i, "Missing Twitter card");
assertMatch(html, /<meta[^>]+name="google-site-verification"[^>]+content="[^"]+"/i, "Missing Google verification");

const jsonLdScripts = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
assert.ok(jsonLdScripts.length, "Missing JSON-LD");
const graphs = jsonLdScripts.flatMap((match) => {
  const data = JSON.parse(match[1]);
  return data["@graph"] ?? [data];
});
for (const type of ["Person", "ProfilePage", "WebSite"]) {
  assert.ok(graphs.some((node) => node["@type"] === type && node["@id"]), `Missing structured data: ${type}`);
}
const ids = new Set(graphs.map((node) => node["@id"]));
for (const node of graphs) {
  for (const field of ["mainEntity", "isPartOf", "publisher"]) {
    const ref = node[field]?.["@id"];
    if (ref) assert.ok(ids.has(ref), `Broken JSON-LD reference: ${field} -> ${ref}`);
  }
}
assertMatch(sitemap, /<loc>https?:\/\/[^<]+<\/loc>/, "Sitemap has no URLs");
assertMatch(robots, /Sitemap:\s*https?:\/\/\S+\/sitemap\.xml/i, "Robots sitemap reference missing");
assert.ok(existsSync(join(out, "og.png")), "Open Graph image missing from static output");

console.log("Static SEO checks passed: metadata, JSON-LD, sitemap, robots, and OG image.");
