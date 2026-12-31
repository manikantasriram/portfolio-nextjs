// Renders the social cards from the built site, so they share its fonts and colors.
// Usage: npm run build && npm run og, then rebuild.
import { once } from "node:events";
import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { preview } from "./preview.mjs";

const server = preview().listen(0, "127.0.0.1");
await once(server, "listening");
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();
await mkdir("public/og", { recursive: true });

const css = `
  body { width: 1200px; height: 630px; background: #ffb21e !important; color: #14151a; overflow: hidden; }
  #card { display: flex; gap: 20px; height: 630px; padding: 28px 0 28px 28px; box-sizing: border-box; }
  #card > div { border-radius: 16px; background: #fff; overflow: hidden; flex: none; }
  #main { width: 790px; padding: 44px 48px; box-sizing: border-box; display: flex; flex-direction: column; justify-content: space-between; outline: 6px solid #14151a; outline-offset: 3px; }
  #main h1 { font-weight: 800; font-stretch: 112%; letter-spacing: -0.05em; line-height: 0.92; margin: 0 0 0 -5px; }
  #main p { font-size: 36px; line-height: 1.22; font-weight: 640; font-stretch: 105%; letter-spacing: -0.02em; margin: 0; }
  #main small { display: block; margin-top: 18px; font-size: 25px; color: #535766; }
  #photo { width: 300px; } #photo img { width: 100%; height: 100%; object-fit: cover; }
  #edge { width: 200px; background: #14151a !important; }
`;

async function card({ path, title, size, text, foot, out }) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: "light" });
  await page.route("**/*.js", (route) => route.abort());
  await page.goto(origin + path);
  await page.evaluate(
    async ({ title, size, text, foot }) => {
      const el = (tag, props = {}, ...children) => {
        const node = Object.assign(document.createElement(tag), props);
        node.append(...children);
        return node;
      };
      const h1 = el("h1", { innerText: title });
      h1.style.fontSize = size + "px";
      const img = el("img", { src: "/images/generated/portrait-720.webp" });
      const main = el("div", { id: "main" }, h1, el("p", { textContent: text }, el("small", { textContent: foot })));
      document.body.replaceChildren(el("div", { id: "card" }, main, el("div", { id: "photo" }, img), el("div", { id: "edge" })));
      await img.decode();
      await document.fonts.ready;
    },
    { title, size, text, foot },
  );
  await page.addStyleTag({ content: css });
  await page.waitForTimeout(300);
  await sharp(await page.screenshot()).png({ palette: true, quality: 90 }).toFile(out);
  await page.close();
}

const graph = async (path) => {
  const html = await (await fetch(origin + path)).text();
  return JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)[1])["@graph"];
};

try {
  const home = await graph("/");
  const projects = home.filter((node) => node["@type"] === "SoftwareSourceCode");
  await card({
    path: "/",
    title: "Manikanta\nSriram",
    size: 128,
    text: "Frontend and Python full\u2011stack developer",
    foot: "React, TypeScript, FastAPI. Hyderabad, India",
    out: "public/og.png",
  });
  for (const project of projects) {
    const { pathname } = new URL(project.url);
    const article = (await graph(pathname)).find((node) => node["@type"] === "TechArticle");
    await card({
      path: "/",
      title: project.name,
      size: project.name.length > 12 ? 88 : 128,
      text: article.headline.split(": ")[1].replace(/^./, (c) => c.toUpperCase()),
      foot: "A case study by Manikanta Sriram",
      out: `public/og/${pathname.split("/").pop()}.png`,
    });
  }
} finally {
  await browser.close();
  server.close();
}
