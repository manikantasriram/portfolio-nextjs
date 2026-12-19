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

// Verify every discoverable photography page has its own indexable metadata and image schema.
const photoUrls = [...sitemap.matchAll(/<loc>(https?:\\/\\/[^<]+\\/photos\\/[^<]+)<\\/loc>/g)].map((m) => new URL(m[1]));
assert.ok(photoUrls.length > 0, "Sitemap is missing photography detail pages");
for (const url of photoUrls) {
  const slug = url.pathname.split("/").filter(Boolean).at(-1);
  const path = join("photos", slug, "index.html");
  const fallback = join("photos", slug + ".html");
  const page = read(existsSync(join(out, path)) ? path : fallback);
  assertMatch(page, /<title>[^<]+<\\/title>/i, `Missing title for ${slug}`);
  assert.ok(page.includes(`rel="canonical" href="${url.href}"`), `Incorrect canonical for ${slug}`);
  assertMatch(page, /property="og:image" content="https?:\\/\\/[^"]+"/i, `Missing OG image for ${slug}`);
  const scripts = [...page.matchAll(/<script[^>]*type="application\\/ld\\+json"[^>]*>([\\s\\S]*?)<\\/script>/gi)];
  assert.ok(scripts.some((match) => {
    const data = JSON.parse(match[1]);
    return data["@type"] === "ImageObject" && data.contentUrl && data.creator?.name;
  }), `Missing ImageObject schema for ${slug}`);
}
console.log(`Static SEO checks passed: homepage metadata, structured data, sitemap, robots, OG image, and ${photoUrls.length} photography pages.`);
