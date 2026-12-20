import assert from "node:assert/strict";
import { globSync } from "node:fs";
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

async function checkMarquee(page) {
  const track = page.locator(".mq-track");
  await page.locator(".mq").evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
  const x = await track.evaluate(el => new DOMMatrixReadOnly(getComputedStyle(el).transform).m41);
  await page.waitForFunction(start => {
    const transform = getComputedStyle(document.querySelector(".mq-track")).transform;
    return Math.abs(new DOMMatrixReadOnly(transform).m41 - start) > 2;
  }, x);
  const control = page.getByRole("checkbox", { name: "Pause scrolling announcements" });
  assert.equal((await page.locator(".mq").boundingBox()).height, 36);
  assert.ok((await control.boundingBox()).height >= 44);
  for (const state of ["paused", "running"]) {
    if (await page.evaluate(() => matchMedia("(pointer: coarse)").matches)) await control.tap();
    else await control.click();
    assert.equal(await control.isChecked(), state === "paused");
    await page.waitForFunction(expected =>
      document.querySelector(".mq-track").getAnimations()[0]?.playState === expected, state);
  }
}

async function checkTouch(browser) {
  const page = await browser.newPage({
    baseURL, viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
  });
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/");
  await page.waitForFunction(() => window.__motionReady);
  await page.tap(".orbit-toggle");
  await page.locator(".orbit-view:enabled").tap();
  await page.locator(".orbit-view canvas[data-engine], .orbit-view svg path").first().waitFor({ state: "attached" });
  await page.keyboard.press("Escape");
  await page.locator('.orbit-toggle[aria-expanded="false"]:focus').waitFor();
  await checkMarquee(page);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.tap(".burger");
  await page.tap('#menu a[href="#projects"]');
  await page.waitForURL("**/#projects");
  await page.waitForFunction(() => {
    const top = document.getElementById("projects").getBoundingClientRect().top;
    return Math.abs(top - parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)) < 5;
  });
  await page.locator(".pf-btn").last().tap();
  assert.ok(await page.locator("[data-cat]:visible").count());
  await page.locator("#skills .orb").first().tap();
  await page.locator("#skills [data-on]").waitFor();
  await page.locator(".fl-chip").nth(1).tap();
  await page.locator(".fl-chip").first().tap();
  assert.equal(await page.locator(".shot:visible").count(), Number(await page.locator(".fl-chip sup").first().innerText()));
  assert.equal(await page.locator("#skills [data-on]").count(), 0);
  for (const tile of await page.locator(".shot").all()) {
    assert.equal((await tile.locator(".cap-t").boundingBox()).height, 0);
    await tile.locator(".caption-toggle").tap();
    const panel = tile.locator(".caption-panel:popover-open");
    await panel.waitFor();
    assert.equal(await panel.locator("p").textContent(), await tile.locator(".cap-t").textContent());
    assert.equal(await panel.locator("a").getAttribute("href"), await tile.locator(".shot-link").getAttribute("href"));
    await panel.locator("button").tap();
    await panel.waitFor({ state: "hidden" });
  }
  await page.setViewportSize({ width: 812, height: 375 });
  await page.tap(".burger");
  await page.tap('#menu a[href="#contact"]');
  await page.waitForURL("**/#contact");
  await page.locator("#contact").waitFor();
  assert.deepEqual(errors, []);
  await page.close();
}

// Check each exported document with its own inline script hashes.
async function checkScriptPolicies(browser) {
  const page = await browser.newPage({ baseURL, reducedMotion: "reduce" });
  const violations = [];
  await page.exposeFunction("reportPolicyViolation", (url, directive) => {
    violations.push({ url, directive });
  });
  await page.addInitScript(() => {
    document.addEventListener("securitypolicyviolation", event => {
      window.reportPolicyViolation(location.pathname, event.effectiveDirective);
    });
  });
  try {
    for (const path of globSync("**/*.html", { cwd: "out" })) {
      if (/^google[0-9a-f]+\.html$/.test(path)) continue;
      await page.goto("/" + path.replaceAll("\\", "/"), { waitUntil: "networkidle" });
      assert.equal(await page.locator('meta[http-equiv="Content-Security-Policy"]').count(), 1, path);
      assert.deepEqual(violations, []);
    }
  } finally {
    await page.close();
  }
}

async function check(engine) {
  const browser = await engine.launch(engine === chromium && process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH } : {});
  try {
    if (engine === chromium) await checkScriptPolicies(browser);
    // Static exports must expose the complete portfolio before React starts.
    const staticPage = await browser.newPage({ baseURL, javaScriptEnabled: false });
    const response = await staticPage.goto("/");
    const headers = response.headers();
    assert.equal(headers["referrer-policy"], "same-origin");
    assert.equal(headers["x-content-type-options"], "nosniff");
    assert.match(headers["content-security-policy"], /frame-ancestors 'none'/);
    assert.match(headers["content-security-policy"], /form-action 'none'/);
    const policy = await staticPage.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute("content");
    assert.match(policy, /script-src 'self' 'sha256-/);
    assert.doesNotMatch(policy, /unsafe-inline|unsafe-eval/);
    for (const selector of [".graph", ".pf-list", ".bento", ".shot-link", ".cform"]) {
      assert.ok(await staticPage.locator(selector).first().isVisible(), selector + " requires JS");
    }
    assert.ok(await staticPage.locator(".cform button[type=submit]").isDisabled());
    assert.equal(await staticPage.locator(".cform").getAttribute("method"), "post");
    assert.ok(await staticPage.locator('.cmail a[href^="mailto:"]').isVisible());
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
    await page.route("https://api.web3forms.com/**", route => {
      const request = route.request();
      assert.equal(request.url(), "https://api.web3forms.com/submit");
      assert.equal(request.method(), "POST");
      assert.equal(request.headers().referer, undefined);
      assert.deepEqual(Object.keys(request.postDataJSON()).sort(),
        ["access_key", "email", "from_name", "message", "name", "subject"]);
      return route.fulfill({ headers: { "access-control-allow-origin": "*" }, json: { success: ++attempts > 1 } });
    });
    await page.goto("/");
    await page.waitForFunction(() => window.__motionReady);
    for (const width of [320, 340, 375, 390, 430, 500, 640, 720, 768, 860, 861, 900, 960, 1024, 1100, 1200, 1440, 1920]) {
      await page.setViewportSize({ width, height: 800 });
      await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        engine.name() + " overflow at " + width);
      const issues = await page.evaluate(() => {
        const failures = [];
        const statement = getComputedStyle(document.querySelector(".statement"));
        if (parseFloat(statement.lineHeight) < 1.49 * parseFloat(statement.fontSize)) failures.push("About line spacing");
        for (const number of document.querySelectorAll(".pidx b")) {
          const font = parseFloat(getComputedStyle(number).fontSize);
          if (number.parentElement.clientHeight < 1.1 * font) failures.push("clipped project " + number.textContent);
        }
        const badge = document.querySelector(".hero-availability");
        if (parseFloat(getComputedStyle(badge).fontSize) < 12) failures.push("availability size");
        const code = document.querySelector(".code");
        if (code.scrollWidth > code.clientWidth + 1) failures.push("code overflow");
        const content = [...document.querySelectorAll(".name b, .lead, .editor, .hero-availability, .cta .btn")]
          .map(el => el.getBoundingClientRect());
        for (const sticker of document.querySelectorAll(".stk")) {
          if (!sticker.offsetWidth) continue;
          const s = sticker.getBoundingClientRect();
          if (content.some(r => r.left < s.right && r.right > s.left && r.top < s.bottom && r.bottom > s.top)) {
            failures.push(sticker.className);
          }
        }
        return failures;
      });
      assert.deepEqual(issues, [], engine.name() + " hero layout at " + width + ": " + issues);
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
      // Check the bento gallery before enabling reduced motion mid-session.
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto("/#photos");
      await page.reload();
      await page.waitForFunction(() => window.__motionReady);
      for (const width of [1920, 901, 768, 320, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        const bounds = await page.evaluate(() => {
          const tiles = [...document.querySelectorAll(".shot")];
          const shots = tiles.map(el => el.getBoundingClientRect());
          const footer = document.querySelector(".sheet-instagram").getBoundingClientRect();
          return {
            fits: [...shots, footer].every(r => r.width > 0 && r.left >= 0 && r.right <= innerWidth + 1),
            below: shots.every(r => r.bottom <= footer.top),
            mosaic: innerWidth > 900
              ? tiles[0].offsetHeight > tiles[2].offsetHeight * 1.5 && tiles[6].offsetHeight > tiles[7].offsetHeight * 1.5
              : tiles[0].offsetWidth > tiles[1].offsetWidth * 1.5 && tiles[5].offsetWidth > tiles[6].offsetWidth * 1.5,
            uncropped: [...document.querySelectorAll(".frame-photo")].every(img => {
              const rect = img.getBoundingClientRect();
              const fill = img.parentElement.querySelector(".frame-fill");
              const tile = img.closest(".shot");
              return getComputedStyle(fill).objectFit === "cover" && fill.getAttribute("aria-hidden") === "true" &&
                img.offsetWidth === tile.clientWidth && img.offsetHeight === tile.clientHeight &&
                getComputedStyle(img).objectFit === "contain" &&
                rect.width > 0 && rect.height > 0 && getComputedStyle(img).transform === "none" &&
                img.offsetWidth <= img.parentElement.clientWidth && img.offsetHeight <= img.parentElement.clientHeight;
            }),
            noOverlap: shots.every((a, i) => shots.slice(i + 1).every(b =>
              a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top)),
          };
        });
        assert.deepEqual(bounds, { fits: true, below: true, mosaic: true, uncropped: true, noOverlap: true }, "Frames at " + width);
      }
      for (const chip of await page.locator(".fl-chip").all()) {
        await chip.click();
        assert.equal(await page.locator(".shot").count(), Number(await chip.locator("sup").innerText()));
      }
      await page.locator(".fl-chip").first().click();
      await page.mouse.move(0, 0);
      for (const tile of await page.locator(".shot").all()) {
        const caption = tile.locator(".cap-t");
        await caption.waitFor({ state: "hidden" });
        await tile.locator(".shot-link").hover();
        await caption.waitFor({ state: "visible" });
        await page.mouse.move(0, 0);
      }
      await page.locator(".sheet-instagram").click({ trial: true });
      await page.waitForFunction(() => [...document.querySelectorAll(".shot")].every(el =>
        getComputedStyle(el).opacity === "1"));
      await checkMarquee(page);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.waitForFunction(() => !document.querySelector(".mq-track").getAnimations().length);
    }
    assert.deepEqual(errors, []);
    if (engine !== firefox) await checkTouch(browser);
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
