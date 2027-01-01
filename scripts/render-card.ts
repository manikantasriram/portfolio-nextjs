// Run after the static build. Reuse the site's own fonts and unmodified portrait.
import { once } from "node:events";
import { globSync } from "node:fs";
import type { AddressInfo } from "node:net";
import { basename } from "node:path";
import { chromium } from "playwright";
import { preview } from "./preview.ts";

const server = preview().listen(0, "127.0.0.1");
await once(server, "listening");
const { port } = server.address() as AddressInfo;
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.route("**/*", route => route.request().resourceType() === "script"
    ? route.abort() : route.continue());
  await page.goto(`http://127.0.0.1:${port}/`);
  await page.evaluate(async () => {
    const json = JSON.parse(document.querySelector('script[type="application/ld+json"]')!.textContent);
    const person = json["@graph"].find((item: { "@type": string }) => item["@type"] === "Person");
    const portrait = document.querySelector<HTMLImageElement>(".portrait img")!;
    portrait.removeAttribute("srcset");
    portrait.loading = "eager";
    document.body.innerHTML = `
      <article>
        <div class="place"><span></span></div>
        <h1></h1>
        <p></p>
        <div class="domain"></div>
      </article>
      <div class="photo"></div>`;
    document.querySelector(".place")!.append(person.address.addressLocality + ", India");
    document.querySelector("h1")!.innerText = person.givenName + "\n" + person.familyName;
    document.querySelector("p")!.innerText = person.jobTitle.join("\n");
    document.querySelector<HTMLElement>(".domain")!.innerText = new URL(person.url).hostname;
    document.querySelector(".photo")!.append(portrait);
    await portrait.decode();
  });
  await page.addStyleTag({ content: `
    body { transition:none !important; background:#080d18; color:#f9fbff; font-family:var(--font-jakarta);
      display:flex; align-items:center; padding:0 68px; height:630px; min-height:0;
      background-image:radial-gradient(ellipse at 88% 50%, #173673, transparent 60%); }
    article { flex:1; }
    .place,.domain { font: 500 23px/1.35 var(--font-jetbrains-mono); color:#a6c7ff; }
    .place { display:flex; align-items:center; gap:15px; }
    .place span { width:34px; height:4px; background:#559aff; }
    h1 { font-size:104px; font-weight:800; line-height:1.03; letter-spacing:-.055em; margin:28px 0; }
    p { font-size:34px; line-height:1.32; font-weight:600; letter-spacing:-.025em; }
    .domain { margin-top:38px; color:#adc0dc; }
    .photo { width:448px; padding:8px; border:2px solid #689eef; border-radius:50%; }
    .photo img { display:block; width:100%; height:auto; border-radius:50%; }
  ` });
  await page.evaluate(async () => {
    await document.fonts.ready;
    document.getAnimations().forEach(animation => animation.cancel());
  });
  await page.screenshot({ path: "public/og.png" });

  // One card for each case study: its headline beside its own first screenshot.
  for (const file of globSync("out/work/*.html")) {
    const slug = basename(file, ".html");
    await page.goto(`http://127.0.0.1:${port}/work/${slug}`);
    await page.evaluate(async () => {
      const name = document.querySelector("h1 span")!.textContent;
      const headline = document.querySelector("h1 strong")!.textContent;
      const image = document.querySelector<HTMLImageElement>(".shot img")!;
      image.removeAttribute("srcset");
      document.body.innerHTML = `<article><p></p><h1></h1><small>Manikanta Sriram / case study</small></article>`;
      document.querySelector("article p")!.textContent = name;
      document.querySelector("article h1")!.textContent = headline;
      document.body.append(image);
      await image.decode();
      await document.fonts.ready;
    });
    await page.addStyleTag({ content: `
      body { transition:none !important; position:relative; height:630px; padding:0 !important; overflow:hidden; background:#000; color:#fafafa; font-family:var(--font-jakarta); }
      article { position:absolute; inset:0 auto 0 60px; width:560px; display:flex; flex-direction:column; justify-content:center; gap:26px; }
      article p { font:500 24px/1.4 var(--font-jetbrains-mono); color:#61dafb; }
      article h1 { font-size:62px; font-weight:700; line-height:1.08; letter-spacing:-.035em; text-wrap:balance; }
      article small { font:400 21px/1.4 var(--font-jetbrains-mono); color:#a1a1aa; }
      img { position:absolute; left:670px; top:90px; width:880px; border-radius:16px; }
    ` });
    await page.screenshot({ path: `public/images/work/${slug}-og.png` });
  }
} finally {
  await browser.close();
  server.close();
}
