import assert from "node:assert/strict";
import { once } from "node:events";
import { chromium, firefox, webkit } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import { preview } from "./preview.mjs";

// Use the exported site and Vercel headers adapted for local HTTP.
const server = preview();
server.listen(0, "127.0.0.1");
await once(server, "listening");
const baseURL = "http://127.0.0.1:" + server.address().port;

async function audit(page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  assert.deepEqual(violations.map(v => [v.id, v.nodes.slice(0, 4).map(n => n.target)]), []);
}

async function check(engine) {
  const browser = await engine.launch(engine === chromium && process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH } : {});
  try {
    // Static exports must expose the complete portfolio before React starts.
    const staticPage = await browser.newPage({ baseURL, javaScriptEnabled: false });
    await staticPage.goto("/");
    for (const selector of [".graph", ".pf-list", ".bento", ".shot-link", ".cform"]) {
      assert.ok(await staticPage.locator(selector).first().isVisible(), selector + " requires JS");
    }
    await staticPage.close();

    const context = await browser.newContext({ baseURL, reducedMotion: "reduce", colorScheme: "light" });
    const page = await context.newPage();
    page.setDefaultTimeout(15000);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("response", response => {
      if (response.url().startsWith(baseURL) && !response.ok()) errors.push(response.url());
    });
    // Never deliver test mail. Exercise provider failure, retry and rate limiting.
    let attempts = 0;
    await page.route("https://api.web3forms.com/**", route =>
      route.fulfill({ headers: { "access-control-allow-origin": "*" }, json: { success: ++attempts > 1 } }));
    await page.goto("/");
    await page.waitForFunction(() => window.__motionReady);
    for (const width of [320, 375, 430, 640, 768, 860, 861, 1024, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        engine.name() + " overflow at " + width);
    }
    assert.deepEqual(await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]')]
      .filter(a => !document.getElementById(a.hash.slice(1))).map(a => a.href)), []);
    if (engine === chromium) await audit(page);
    const file = await page.locator("a[download]").first().getAttribute("href");
    const resume = await context.request.get(file);
    assert.equal((await resume.body()).subarray(0, 5).toString(), "%PDF-");

    await page.setViewportSize({ width: 740, height: 320 });
    await page.locator(".burger").press("Enter");
    await page.waitForSelector('#menu a[href="#about"]:focus');
    await page.keyboard.press("Escape");
    await page.waitForSelector('.burger[aria-expanded="false"]:focus');
    await page.locator(".burger").click();
    await page.locator('#menu a[href="#contact"]').click();
    await page.waitForURL("**/#contact");
    await page.setViewportSize({ width: 375, height: 812 });
    await page.locator(".theme-btn").click();
    await page.waitForSelector('html[data-theme="dark"]');
    await page.reload();
    await page.waitForFunction(() => window.__motionReady);
    assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
    if (engine === chromium) await audit(page);

    for (const chip of await page.locator(".pf-btn").all()) {
      await chip.click();
      const count = Number(await chip.locator("[aria-hidden]").innerText());
      assert.equal(await page.locator("[data-cat]:visible").count(), count);
      assert.equal(await chip.getAttribute("aria-pressed"), "true");
    }
    await page.locator(".arch:visible summary").first().press("Enter");
    assert.equal(await page.locator(".arch[open]:visible").count(), 1);

    const submit = page.locator(".cform button[type=submit]");
    await submit.click();
    await page.waitForSelector("#cf-name:focus");
    assert.equal(await page.locator('.cform [aria-invalid="true"]').count(), 3);
    await page.fill("#cf-name", "Test User");
    await page.fill("#cf-email", "qa@example.org");
    await page.fill("#cf-message", "Browser test message");
    await submit.click();
    await page.waitForSelector(".cf-bad");
    await submit.click();
    await page.waitForSelector(".cf-ok");
    await submit.click();
    await page.getByText(/Please wait 30 seconds/).waitFor();
    assert.equal(attempts, 2);

    const tag = page.locator(".fl-chip").nth(1);
    await tag.click();
    assert.equal(await page.locator(".shot:visible").count(), Number(await tag.locator("sup").innerText()));
    await page.locator(".shot-link:visible").first().click();
    await page.waitForURL("**/photos/*");
    const photo = page.url();
    await page.waitForLoadState("networkidle");
    await page.keyboard.press("ArrowRight");
    await page.waitForURL(url => url.pathname.startsWith("/photos/") && url.href !== photo);
    await page.waitForLoadState("networkidle");
    await page.keyboard.press("Escape");
    await page.waitForURL(url => url.pathname === "/");
    if (engine === chromium) {
      // Resize across the pin breakpoint, then enable reduced motion mid-session.
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto("/#photos");
      await page.reload();
      await page.waitForFunction(() => window.__motionReady);
      await page.locator(".reel").scrollIntoViewIfNeeded();
      await page.locator(".reel.pinned").waitFor({ state: "attached" });
      await page.setViewportSize({ width: 768, height: 900 });
      await page.locator(".reel.pinned").waitFor({ state: "detached" });
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.locator(".reel.pinned").waitFor({ state: "attached" });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.locator(".reel.pinned").waitFor({ state: "detached" });
    }
    assert.deepEqual(errors, []);
    console.log(engine.name() + " passed");
  } finally {
    await browser.close();
  }
}

try {
  for (const engine of [chromium, firefox, webkit]) await check(engine);
} finally {
  server.close();
}
