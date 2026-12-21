import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import sharp from "sharp";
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
const profile = graphs.find(node => node["@type"] === "ProfilePage");
const person = graphs.find(node => node["@type"] === "Person");
assert.equal(profile.mainEntity["@id"], person["@id"]);
assert.equal(person.mainEntityOfPage["@id"], profile["@id"]);
assert.equal(person.name, "Manikanta Sriram");
assert.match(read("indexnow.txt"), /^[a-f0-9]{48}$/, "Invalid IndexNow ownership file");
const summary = read("llms.txt");
const portrait = graphs.find(node => node["@type"] === "ImageObject" && node["@id"] === person.image["@id"]);
assert.ok(portrait && portrait.contentUrl, "Missing profile portrait");
assert.equal(profile.primaryImageOfPage["@id"], portrait["@id"]);
assert.equal(portrait.about["@id"], person["@id"]);
assert.ok(sitemap.includes(`<image:loc>${portrait.contentUrl}</image:loc>`));
assert.ok(html.includes(`src="${new URL(portrait.contentUrl).pathname}"`));
assert.ok(html.includes(`property="og:image" content="${portrait.contentUrl}"`));
assert.match(html, /name="robots" content="[^"]*max-image-preview:large/);
const photo = await sharp(join(out, new URL(portrait.contentUrl).pathname)).metadata();
assert.deepEqual([photo.width, photo.height, photo.format], [portrait.width, portrait.height, "webp"]);
assert.ok(photo.width >= 1200 && photo.width === photo.height);
const card = await sharp(join(out, "og.png")).metadata();
assert.deepEqual([card.width, card.height, card.format], [1200, 630, "png"]);
assert.equal(summary.split("\n")[0], `# ${person.name}`);
assert.ok(summary.includes(person.description) && summary.includes(portrait.contentUrl));
assert.deepEqual(person.sameAs.map(url => new URL(url).hostname), ["www.linkedin.com", "github.com", "www.instagram.com"]);
for (const url of person.sameAs) {
  const tag = html.match(/<a\s[^>]*>/g).find(a => a.includes(`href="${url}"`));
  assert.ok(tag?.includes('rel="noopener noreferrer me"') && summary.includes(`(${url})`), `Inconsistent social link: ${url}`);
}
assert.ok(summary.includes(`(${person.url})`));
const homeTitle = html.match(/<title>([^<]+)<\/title>/i)?.[1];
for (const role of ["React Developer", "Python Full Stack Developer"]) {
  assert.ok(homeTitle.includes(role) && person.jobTitle.includes(role), `Missing portfolio role: ${role}`);
}
assert.ok(profile.mentions.some(work => work.codeRepository), "Missing linked project repositories");
for (const work of profile.mentions) {
  assert.equal(work.author["@id"], person["@id"]);
  for (const link of [work.url, work.codeRepository].filter(Boolean)) {
    assert.ok(html.includes(`href="${link}"`), `Project URL missing from page: ${link}`);
  }
}
const ids = new Set(graphs.map((node) => node["@id"]));
for (const node of graphs) {
  for (const field of ["mainEntity", "isPartOf", "publisher", "author", "image", "about", "primaryImageOfPage"]) {
    const ref = node[field]?.["@id"];
    if (ref) assert.ok(ids.has(ref), `Broken JSON-LD reference: ${field} -> ${ref}`);
  }
}
assertMatch(sitemap, /<loc>https?:\/\/[^<]+<\/loc>/, "Sitemap has no URLs");
assertMatch(robots, /Sitemap:\s*https?:\/\/\S+\/sitemap\.xml/i, "Robots sitemap reference missing");
assert.ok(existsSync(join(out, "og.png")), "Open Graph image missing from static output");

// Validate indexable photo detail pages and their image structured data.
const photoUrls = [...sitemap.matchAll(/<loc>(https?:\/\/[^<]+\/photos\/[^<]+)<\/loc>/g)].map((m) => new URL(m[1]));
assert.ok(photoUrls.length > 0, "Sitemap is missing photography detail pages");
// The public directory ships as-is. Reject missing or orphaned portfolio assets.
const slugs = photoUrls.map(url => url.pathname.split("/").at(-1));
const checkFiles = (folder, names) => {
  assert.deepEqual(readdirSync(join(out, folder)).sort(), [...new Set(names)].sort(), `Unexpected files in ${folder}`);
};
checkFiles("images/photos/full", slugs.map(slug => `${slug}.jpg`));
checkFiles("images/photos/view", slugs.map(slug => `${slug}.webp`));
checkFiles("images/photos/reel", slugs.flatMap(slug => [`${slug}-560.webp`, `${slug}-1080.webp`]));
checkFiles("skills", [...html.matchAll(/src="\/skills\/([\w-]+\.svg)"/g)].map(match => match[1]));
for (const url of photoUrls) {
  const slug = url.pathname.split("/").filter(Boolean).at(-1);
  const path = join("photos", slug, "index.html");
  const fallback = join("photos", slug + ".html");
  const page = read(existsSync(join(out, path)) ? path : fallback);
  assertMatch(page, /<title>[^<]+<\/title>/i, `Missing title for ${slug}`);
  assert.ok(page.includes(`rel="canonical" href="${url.href}"`), `Incorrect canonical for ${slug}`);
  assertMatch(page, /property="og:image" content="https?:\/\/[^"]+"/i, `Missing OG image for ${slug}`);
  const scripts = [...page.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  assert.ok(scripts.some((match) => {
    const data = JSON.parse(match[1]);
    return data["@type"] === "ImageObject" && data.contentUrl && data.creator?.name === person.name && data.creator["@id"] === person["@id"] && data.license?.endsWith("/photography-license") && data.acquireLicensePage?.endsWith("/photography-license");
  }), `Missing ImageObject schema for ${slug}`);
}
// Verify every sitemap URL resolves to an exported page with crawlable metadata.
const licensePage = read("photography-license.html");
assertMatch(licensePage, /<title>[^<]*Photography Licensing[^<]*<\/title>/i, "Licensing page title missing");
assertMatch(licensePage, /<link[^>]+rel="canonical"[^>]+href="[^"]*\/photography-license"/i, "Licensing page canonical missing");
const sitemapUrls = [...sitemap.matchAll(/<loc>(https?:\/\/[^<]+)<\/loc>/g)].map((m) => new URL(m[1]));
assert.ok(sitemapUrls.length >= photoUrls.length + 1, "Sitemap missing homepage or photo URLs");
const canonicalSet = new Set();
const titles = new Set();
const origin = new URL(robots.match(/Sitemap:\s*(\S+)/i)[1]).origin;
assert.ok(sitemapUrls.some(url => url.href === origin + "/"));
for (const [, src] of sitemap.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)) {
  const image = new URL(src);
  assert.equal(image.origin, origin);
  assert.ok(existsSync(join(out, image.pathname)), `Missing sitemap image: ${src}`);
}
for (const url of sitemapUrls) {
  assert.equal(url.protocol, "https:", `Non-HTTPS sitemap URL: ${url.href}`);
  assert.equal(url.origin, origin, "Sitemap and robots must use the same origin");
  const slugPath = url.pathname.replace(/^\/+|\/+$/g, "");
  const candidates = slugPath ? [join(slugPath, "index.html"), slugPath + ".html"] : ["index.html"];
  const exported = candidates.find((candidate) => existsSync(join(out, candidate)));
  assert.ok(exported, `Sitemap URL has no exported HTML: ${url.href}`);
  const page = read(exported);
  const title = page.match(/<title>([^<]+)<\/title>/i)?.[1];
  assert.ok(title && !titles.has(title), `Missing or duplicate title: ${url.href}`);
  titles.add(title);
  assert.equal(page.match(/property="og:title" content="([^"]+)"/i)?.[1], title);
  assert.equal(page.match(/name="twitter:title" content="([^"]+)"/i)?.[1], title);
  assert.equal(new URL(page.match(/property="og:url" content="([^"]+)"/i)?.[1]).href, url.href);
  if (url.pathname !== "/") {
    assert.ok(!page.includes('"@type":"ProfilePage"'), `Profile schema leaked onto ${url.href}`);
  }
  assert.ok(!/<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(page), `Sitemap includes noindex page: ${url.href}`);
  const canonical = page.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i)?.[1];
  assert.ok(canonical, `Missing canonical: ${url.href}`);
  assert.equal(new URL(canonical).href, url.href, `Canonical mismatch: ${url.href}`);
  const preview = page.match(/property="og:image" content="([^"]+)"/i)?.[1];
  assert.ok(preview, `Missing social preview: ${url.href}`);
  const social = new URL(preview);
  assert.equal(social.origin, origin);
  assert.ok(existsSync(join(out, social.pathname)), `Missing social preview: ${social}`);
  assert.ok(!canonicalSet.has(canonical), `Duplicate canonical: ${canonical}`);
  canonicalSet.add(canonical);
  for (const [label, pattern] of [
    ["description", /<meta[^>]+name="description"[^>]+content="[^"]+"/i],
    ["Open Graph title", /<meta[^>]+property="og:title"[^>]+content="[^"]+"/i],
    ["Open Graph description", /<meta[^>]+property="og:description"[^>]+content="[^"]+"/i],
    ["Open Graph image", /<meta[^>]+property="og:image"[^>]+content="[^"]+"/i],
    ["Twitter card", /<meta[^>]+name="twitter:card"[^>]+content="summary_large_image"/i],
  ]) assertMatch(page, pattern, `Missing ${label}: ${url.href}`);
}
assertMatch(robots, /User-agent:\s*\*/i, "Robots.txt missing wildcard crawler rule");
assertMatch(robots, /Allow:\s*\//i, "Robots.txt missing crawl allowance");
console.log(`Static SEO checks passed: profile, linked accounts, llms.txt, sitemap, robots, portrait, sharing card, and ${photoUrls.length} photography pages.`);
