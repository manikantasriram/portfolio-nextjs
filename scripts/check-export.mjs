// Checks the exported site: metadata, structured data, internal links, sitemap and script policy.
import assert from "node:assert/strict";
import { existsSync, globSync, readFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const read = (path) => readFileSync(join("out", path), "utf8");
const fileFor = (pathname) => {
  const clean = pathname.replace(/^\/|\/$/g, "");
  return [clean || "index.html", `${clean}.html`, `${clean}/index.html`].find((f) => /\.\w+$/.test(f) && existsSync(join("out", f)));
};
const decode = (text) => text.replaceAll("&amp;", "&").replaceAll("&#x27;", "'").replaceAll("&quot;", '"');

const sitemap = [...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]));
const origin = sitemap[0].origin;
assert.equal(sitemap.length, 4, "The sitemap should list the home page and three case studies");
assert.ok(read("robots.txt").includes(`${origin}/sitemap.xml`));

const seen = new Set();
for (const url of sitemap) {
  const file = fileFor(url.pathname);
  assert.ok(file, `No page for ${url}`);
  const html = read(file);
  const meta = (key) => {
    const value = html.match(new RegExp(`<meta (?:name|property)="${key}" content="([^"]*)"`))?.[1];
    assert.ok(value, `${file}: missing ${key}`);
    return decode(value);
  };

  const title = decode(html.match(/<title>([^<]+)<\/title>/)[1]);
  const description = meta("description");
  assert.ok(title.length <= 60, `${file}: title is ${title.length} characters`);
  assert.ok(description.length >= 110 && description.length <= 160, `${file}: description is ${description.length} characters`);
  for (const text of [title, description]) {
    assert.ok(!seen.has(text), `${file}: duplicate "${text}"`);
    seen.add(text);
  }
  assert.equal(meta("og:title"), title);
  assert.equal(meta("twitter:card"), "summary_large_image");
  assert.equal(new URL(meta("og:url")).href, url.href);
  assert.equal(new URL(html.match(/<link rel="canonical" href="([^"]+)"/)[1]).href, url.href);
  assert.ok(!/noindex/.test(meta("robots")));
  assert.equal(html.match(/<h1[\s>]/g)?.length, 1, `${file}: needs exactly one h1`);

  const card = await sharp(join("out", new URL(meta("og:image")).pathname)).metadata();
  assert.deepEqual([card.width, card.height], [1200, 630]);

  const data = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const ids = new Set(data["@graph"].map((node) => node["@id"]));
  const walk = (value) => {
    if (!value || typeof value !== "object") return;
    const keys = Object.keys(value);
    if (keys.length === 1 && keys[0] === "@id") assert.ok(ids.has(value["@id"]), `${file}: broken reference ${value["@id"]}`);
    Object.values(value).forEach(walk);
  };
  walk(data);

  // Answers in the structured data must be on the page, word for word.
  const text = decode(html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, ""));
  for (const { name, acceptedAnswer } of data["@graph"].find((n) => n["@type"] === "FAQPage")?.mainEntity ?? []) {
    assert.ok(text.includes(name) && text.includes(acceptedAnswer.text), `Not visible on the page: ${name}`);
  }
}

const pages = globSync("out/**/*.html").filter((f) => readFileSync(f, "utf8").includes("<script"));
for (const page of pages) {
  const html = readFileSync(page, "utf8");
  assert.match(html, /<meta http-equiv="Content-Security-Policy" content="script-src 'self'[^"]*'sha256-/, `${page}: no script hashes`);
  for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const { pathname, hash } = new URL(decode(href), origin);
    const target = fileFor(pathname);
    assert.ok(target, `${page}: broken link ${href}`);
    if (hash && target.endsWith(".html")) assert.ok(read(target).includes(`id="${hash.slice(1)}"`), `${page}: broken anchor ${href}`);
  }
}

const profile = read("llms.txt");
for (const url of sitemap) assert.ok(profile.includes(url.href), `llms.txt doesn't link ${url}`);
console.log(`Checked ${pages.length} pages`);
