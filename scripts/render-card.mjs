// Run after the static build. Reuse the site's own fonts and unmodified portrait.
import { once } from "node:events";
import { chromium } from "playwright";
import { preview } from "./preview.mjs";

const server = preview().listen(0, "127.0.0.1");
await once(server, "listening");
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.route("**/*", route => route.request().resourceType() === "script"
    ? route.abort() : route.continue());
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  await page.evaluate(async () => {
    const json = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent);
    const person = json["@graph"].find(item => item["@type"] === "Person");
    const portrait = document.querySelector(".portrait img");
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
    document.querySelector(".place").append(person.address.addressLocality + ", India");
    document.querySelector("h1").innerText = person.givenName + "\n" + person.familyName;
    document.querySelector("p").innerText = person.jobTitle.join("\n");
    document.querySelector(".domain").innerText = new URL(person.url).hostname;
    document.querySelector(".photo").append(portrait);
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
} finally {
  await browser.close();
  server.close();
}
