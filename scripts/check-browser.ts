import assert from "node:assert/strict";
import { globSync } from "node:fs";
import { once } from "node:events";
import type { AddressInfo } from "node:net";
import { chromium, firefox, webkit, type Browser, type BrowserType, type Locator, type Page } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import { preview } from "./preview.ts";

// Use the exported site and Vercel headers adapted for local HTTP.
const server = preview();
server.listen(0, "127.0.0.1");
await once(server, "listening");
declare global {
  interface Window {
    reportPolicyViolation(url: string, directive: string): void;
  }
}

const baseURL = "http://127.0.0.1:" + (server.address() as AddressInfo).port;

async function audit(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  assert.deepEqual(violations.map(v => [v.id, v.nodes.slice(0, 4).map(n => n.target)]), []);
}

async function checkMarquee(page: Page) {
  const track = page.locator(".mq-track");
  await page.locator(".mq").evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
  const x = await track.evaluate(el => new DOMMatrixReadOnly(getComputedStyle(el).transform).m41);
  await page.waitForFunction(start => {
    const transform = getComputedStyle(document.querySelector(".mq-track")!).transform;
    return Math.abs(new DOMMatrixReadOnly(transform).m41 - start) > 2;
  }, x);
  const control = page.getByRole("checkbox", { name: "Pause scrolling announcements" });
  assert.equal((await page.locator(".mq").boundingBox())!.height, 36);
  assert.ok((await control.boundingBox())!.height >= 44);
  for (const state of ["paused", "running"]) {
    if (await page.evaluate(() => matchMedia("(pointer: coarse)").matches)) await control.tap();
    else await control.click();
    assert.equal(await control.isChecked(), state === "paused");
    await page.waitForFunction(expected =>
      document.querySelector(".mq-track")!.getAnimations()[0]?.playState === expected, state);
  }
}

// The player works on real files. Browsers built without H.264 (some test builds) skip playback only.
async function checkReels(page: Page, touch = false) {
  const clips = page.locator(".clip");
  const press = async (target: Locator, options?: { position: { x: number; y: number } }) => (touch ? target.tap(options) : target.click(options));
  const state = () => page.locator(".reel-player video").evaluate((v: HTMLVideoElement) => ({ file: v.src.split("/").pop(), paused: v.paused, at: v.currentTime }));
  const plays = await page.evaluate(() => !!document.createElement("video").canPlayType('video/mp4; codecs="avc1.640028, mp4a.40.2"'));
  const cards = page.locator(".monitor-play");
  assert.equal(await clips.count(), 6);
  assert.equal(await cards.count(), 6);
  assert.equal(await page.locator("#video video").count(), 1, "one player, so only one reel can play");
  await page.locator(".timeline").evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
  assert.equal((await state()).paused, true, "nothing plays until it is asked to");
  const seen = new Set<string | undefined>();
  for (let i = 0; i < 6; i++) {
    const { width, height } = (await clips.nth(i).boundingBox())!;
    await press(clips.nth(i), { position: { x: width / 2, y: height / 2 } });
    assert.equal(await page.locator('.clip[aria-current="true"]').count(), 1);
    assert.equal(await clips.nth(i).getAttribute("aria-current"), "true");
    seen.add((await state()).file);
    if (!plays) continue;
    await page.waitForFunction(() => {
      const v = document.querySelector<HTMLVideoElement>(".reel-player video")!;
      return !v.paused && v.currentTime > v.duration * 0.4; // started from the middle, where it was clicked
    });
    await page.getByRole("button", { name: "Pause", exact: true }).waitFor();
    await press(clips.nth(i));
    await page.waitForFunction(() => document.querySelector<HTMLVideoElement>(".reel-player video")!.paused);
  }
  assert.equal(seen.size, 6);
  if (plays && !touch) {
    await clips.nth(0).focus();
    await page.keyboard.press("Enter");
    await page.waitForFunction(() => document.querySelector<HTMLVideoElement>(".reel-player video")!.currentTime > 0.2);
    // one clip runs on into the next, as on a real timeline
    await page.locator(".reel-player video").evaluate((v: HTMLVideoElement) => { v.currentTime = v.duration - 0.4; });
    await page.waitForFunction(() => document.querySelector<HTMLVideoElement>(".reel-player video")!.src.endsWith("upi-apps.mp4"));
    await cards.nth(1).click();
    await page.waitForFunction(() => document.querySelector<HTMLVideoElement>(".reel-player video")!.paused);
    // a card plays its own clip, under the video that moves to it, and lights it up on the timeline
    await cards.nth(3).click();
    await page.waitForFunction(() => document.querySelector<HTMLVideoElement>(".reel-player video")!.currentTime > 0.1);
    assert.match((await state()).file ?? "", /dominos/);
    assert.equal(await clips.nth(3).getAttribute("aria-current"), "true");
    const [card, player] = [(await cards.nth(3).boundingBox())!, (await page.locator(".reel-player").boundingBox())!];
    assert.ok(Math.abs(card.x - player.x) < 1 && Math.abs(card.y - player.y) < 1 && Math.abs(card.width - player.width) < 1);
    await cards.nth(3).click();
    await page.waitForFunction(() => document.querySelector<HTMLVideoElement>(".reel-player video")!.paused);
    await page.mouse.move(5, 5);
    await clips.nth(5).click();
    await page.keyboard.press("Enter");
    await page.waitForFunction(() => document.querySelector<HTMLVideoElement>(".reel-player video")!.paused);
  }
  if (!touch) {
    await clips.nth(1).hover();
    await page.locator('.reel:nth-child(2) .monitor-scrub').waitFor();
    await page.mouse.move(5, 5);
    await page.locator('.monitor-scrub').waitFor({ state: "detached" });
    await cards.nth(4).hover();
    await page.locator('.reel:nth-child(5) .monitor-scrub').waitFor();
    await page.mouse.move(5, 5);
  }
  // the quote button starts the message, and leaves the visitor's own words alone
  await page.locator(".brief label").first().click();
  await press(page.locator(".brief .btn"));
  const message = page.locator("#cf-message");
  assert.match(await message.inputValue(), /quote for short-form cuts.*New Year 2025/);
  await message.fill("My own words");
  await page.locator(".brief .btn").evaluate((el: HTMLElement) => el.click());
  assert.equal(await message.inputValue(), "My own words");
  await message.fill("");
}

async function checkCaseStudies(page: Page) {
  await page.goto("/");
  assert.equal(await page.getByRole("button", { name: /terminal|inspect|commands/i }).count(), 0);
  const paths = await page.locator('.plinks a[href^="/work/"]').evaluateAll(all => all.map(a => a.getAttribute("href")!));
  assert.equal(paths.length, 2);
  for (const path of paths) {
    for (const theme of ["light", "dark"]) {
      await page.goto(path);
      await page.evaluate(value => localStorage.setItem("theme", value), theme);
      await page.reload();
      await page.waitForLoadState("networkidle");
      for (const width of [320, 390, 768, 1024, 1200, 1440, 1920]) {
        await page.setViewportSize({ width, height: 800 });
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${path} overflow at ${width}`);
      }
      await page.setViewportSize({ width: 1440, height: 900 });
      await audit(page);
    }
    for (const heading of await page.locator("h1, h2").all()) assert.ok(await heading.isVisible());
    const step = page.locator(".walk-steps li").nth(1);
    await step.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await page.locator('.walk-steps li:nth-child(2)[data-on="true"]').first().waitFor();
    assert.ok(await page.locator('.walk .ln[data-on="true"]').count());
  }
  await page.locator(".cs-next").click();
  await page.waitForURL("**" + paths[0]);
}

async function checkTouch(browser: Browser) {
  const page = await browser.newPage({
    baseURL, viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
  });
  page.setDefaultTimeout(15000);
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/");
  await page.waitForFunction(() => window.__motionReady);
  // Keep the scroll-linked scenes separate from desktop-only entrances.
  await page.locator(".statement").evaluate(el =>
    scrollBy({ top: el.getBoundingClientRect().top - innerHeight * 0.55, behavior: "instant" }));
  await page.waitForFunction(() => {
    const lit = document.querySelectorAll(".statement .w.on").length;
    return lit > 0 && lit < document.querySelectorAll(".statement .w").length;
  });
  await page.locator(".graph").evaluate((el: HTMLElement) =>
    scrollBy({ top: el.getBoundingClientRect().top + el.offsetHeight / 2 - innerHeight * 0.62, behavior: "instant" }));
  await page.waitForFunction(() => {
    const line = document.querySelector(".g-line");
    const progress = line ? parseFloat(getComputedStyle(line).strokeDashoffset) : 0;
    return progress > 0 && progress < 1 && document.querySelector(".graph .node.on");
  });
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await page.tap(".orbit-toggle");
  await page.locator(".orbit-view:enabled").tap();
  await page.locator(".orbit-view canvas[data-engine], .orbit-view svg path").first().waitFor({ state: "attached" });
  await page.keyboard.press("Escape");
  await page.locator('.orbit-toggle[aria-expanded="false"]:focus').waitFor();
  await checkMarquee(page);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.tap(".burger");
  await page.waitForSelector("#menu:modal");
  assert.ok(await page.locator("#menu").evaluate(menu =>
    menu.scrollWidth <= menu.clientWidth && [...menu.querySelectorAll<HTMLElement>("a, button")].every(el =>
      el.offsetHeight >= 44 && el.offsetWidth >= 44)));
  assert.equal(await page.locator("#menu ul a").count(), 7);
  assert.equal(await page.locator("#menu [download]").count(), 0);
  assert.equal(await page.locator(".hero a[download]").count(), 1);
  assert.ok(await page.locator('#menu a[href="#top"]').isVisible());
  await page.tap('#menu a[href="#projects"]');
  await page.waitForSelector("#menu", { state: "hidden" });
  await page.waitForURL("**/#projects");
  await page.waitForFunction(() => {
    const top = document.getElementById("projects")!.getBoundingClientRect().top;
    return Math.abs(top - parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)) < 5;
  });
  await page.locator(".pf-btn").last().tap();
  assert.ok(await page.locator("[data-cat]:visible").count());
  await page.locator("#skills .orb").first().tap();
  await page.locator("#skills [data-on]").waitFor();
  await checkReels(page, true);
  await page.setViewportSize({ width: 812, height: 375 });
  await page.tap(".burger");
  await page.tap('#menu a[href="#contact"]');
  await page.waitForURL("**/#contact");
  await page.locator("#contact").waitFor();
  assert.deepEqual(errors, []);
  await page.close();
}

// Check each exported document with its own inline script hashes.
async function checkScriptPolicies(browser: Browser) {
  const page = await browser.newPage({ baseURL, reducedMotion: "reduce" });
  const violations: { url: string; directive: string }[] = [];
  await page.exposeFunction("reportPolicyViolation", (url: string, directive: string) => {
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

async function check(engine: BrowserType) {
  const browser = await engine.launch(engine === chromium && process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH } : {});
  try {
    if (engine === chromium) await checkScriptPolicies(browser);
    // Static exports must expose the complete portfolio before React starts.
    const staticPage = await browser.newPage({ baseURL, javaScriptEnabled: false });
    const response = await staticPage.goto("/");
    const headers = response!.headers();
    assert.equal(headers["referrer-policy"], "same-origin");
    assert.equal(headers["x-content-type-options"], "nosniff");
    assert.match(headers["content-security-policy"], /frame-ancestors 'none'/);
    assert.match(headers["content-security-policy"], /form-action 'none'/);
    const policy = await staticPage.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute("content") ?? "";
    assert.match(policy, /script-src 'self' (?:https:\/\/\*\.posthog\.com )?'sha256-/);
    assert.doesNotMatch(policy, /unsafe-inline|unsafe-eval/);
    for (const selector of [".graph", ".pf-list", ".bento", ".studio video", ".cform"]) {
      assert.ok(await staticPage.locator(selector).first().isVisible(), selector + " requires JS");
    }
    assert.ok(await staticPage.locator(".cform button[type=submit]").isDisabled());
    assert.equal(await staticPage.locator(".cform").getAttribute("method"), "post");
    assert.ok(await staticPage.locator('.cmail a[href^="mailto:"]').isVisible());
    await staticPage.close();

    const context = await browser.newContext({ baseURL, reducedMotion: "reduce", colorScheme: "light" });
    const page = await context.newPage();
    page.setDefaultTimeout(15000);
    const errors: string[] = [];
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
    for (const width of [320, 340, 375, 390, 430, 500, 640, 720, 768, 860, 861, 900, 960, 1024, 1100, 1200, 1440, 1699, 1700, 1835, 1920, 2560]) {
      await page.setViewportSize({ width, height: 800 });
      await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        engine.name() + " overflow at " + width);
      const issues = await page.evaluate(() => {
        const failures: string[] = [];
        if (innerWidth <= 600) {
          for (const wrap of document.querySelectorAll(".wrap")) {
            const box = wrap.getBoundingClientRect();
            const css = getComputedStyle(wrap);
            const left = box.left + parseFloat(css.paddingLeft);
            const right = innerWidth - box.right + parseFloat(css.paddingRight);
            if (Math.abs(left - right) > 1) failures.push("uneven gutters");
          }
          const left = (selector: string) => document.querySelector(selector)!.getBoundingClientRect().left;
          if (left("#about-title") !== left(".statement")) failures.push("About alignment");
          if (innerWidth <= 560 && left(".g-meta h3") !== left(".cl .msg")) failures.push("timeline alignment");
        }
        const statement = getComputedStyle(document.querySelector(".statement")!);
        if (parseFloat(statement.lineHeight) < 1.49 * parseFloat(statement.fontSize)) failures.push("About line spacing");
        for (const number of document.querySelectorAll(".pidx b")) {
          const font = parseFloat(getComputedStyle(number).fontSize);
          if (number.parentElement!.clientHeight < 1.1 * font) failures.push("clipped project " + number.textContent);
        }
        const badge = document.querySelector(".hero-availability")!;
        if (parseFloat(getComputedStyle(badge).fontSize) < 12) failures.push("availability size");
        const code = document.querySelector(".code")!;
        if (code.scrollWidth > code.clientWidth + 1) failures.push("code overflow");
        const content = [...document.querySelectorAll(".name b, .lead, .editor, .hero-availability, .cta .btn")]
          .map(el => el.getBoundingClientRect());
        for (const sticker of document.querySelectorAll<HTMLElement>(".stk")) {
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
    assert.deepEqual(await page.evaluate(() => [...document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')]
      .filter(a => !document.getElementById(a.hash.slice(1))).map(a => a.href)), []);
    if (engine === chromium) await audit(page);
    const file = await page.locator("a[download]").first().getAttribute("href") ?? "";
    const resume = await context.request.get(file);
    assert.equal((await resume.body()).subarray(0, 5).toString(), "%PDF-");

    await page.setViewportSize({ width: 740, height: 320 });
    await page.locator(".burger").press("Enter");
    await page.waitForSelector('#menu a[href="#about"]:focus');
    await page.keyboard.press("Tab");
    await page.waitForSelector('#menu a[href="#experience"]:focus');
    if (engine === chromium) await audit(page);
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

    const company = page.locator("#experience .company-link").first();
    const skills = await page.locator("#skills .orb-name").allTextContents();
    for (const tool of ["Rust", "Tauri", "Win32 API"]) assert.ok(!skills.includes(tool));
    const about = await page.locator("#about .statement").textContent() ?? "";
    assert.doesNotMatch(about, /Sri Vasavi|immediate|NexusFlow/i);
    assert.match(about, /React, TypeScript/);
    assert.match(about, /Python Full Stack/);
    assert.match(about, /FastAPI/);
    const school = page.locator("#education .company-link");
    assert.equal(await school.getAttribute("class"), await company.getAttribute("class"));
    assert.equal(await school.getAttribute("href"), "https://srivasaviengg.ac.in/");
    assert.equal(await school.getAttribute("target"), "_blank");
    assert.equal(await school.getAttribute("rel"), "noopener noreferrer");
    const tab = page.getByRole("tab", { name: "Developer.tsx" });
    await tab.focus();
    await page.keyboard.press("ArrowRight");
    await page.locator('[role="tab"][aria-selected="true"]:focus', { hasText: "cendyn.json" }).waitFor();
    assert.match(await page.locator('[role="tabpanel"]:visible').innerText(), /Software Engineer/);
    await checkReels(page);
    const [video, audio] = await page.locator(".clip").first().evaluate(el =>
      [".clip-video", ".wave"].map(part => el.querySelector(part)!.getBoundingClientRect().height));
    assert.equal(video, audio, "The video and audio rows are the same height");
    // phones show three highlights per role until asked for the rest
    const size = page.viewportSize()!;
    await page.setViewportSize({ width: 390, height: 844 });
    const shown = page.locator("#experience .cl").first().locator(".cmt:visible");
    assert.equal(await shown.count(), 3);
    await page.getByRole("button", { name: "Show 3 more highlights from Cendyn" }).click();
    assert.equal(await shown.count(), 6);
    await page.setViewportSize({ width: 1024, height: 768 });
    assert.equal(await page.locator(".cl-more:visible").count(), 0);
    await page.setViewportSize(size);
    if (engine === chromium) {
      // Check the reels at every size before enabling reduced motion mid-session.
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto("/");
      await page.waitForFunction(() => window.__motionReady);
      await page.evaluate(() => document.fonts.ready);
      const heroGap = () => page.evaluate(() =>
        document.querySelector(".cta")!.getBoundingClientRect().top -
        document.querySelector(".hero-availability")!.getBoundingClientRect().bottom);
      const initialGap = await heroGap();
      await page.evaluate(() => window.scrollTo({ top: document.querySelector<HTMLElement>(".hero")!.offsetHeight * 0.5, behavior: "instant" }));
      await page.waitForTimeout(700);
      assert.ok(initialGap > 0 && Math.abs(await heroGap() - initialGap) < 1, "Hero badge and buttons keep their gap while scrolling");
      await page.goto("/#video");
      await page.reload();
      await page.waitForFunction(() => window.__motionReady);
      // let the entrance finish, so positions are final
      await page.locator(".credits").evaluate(el => el.scrollIntoView({ block: "end", behavior: "instant" }));
      await page.waitForTimeout(1200);
      for (const width of [2560, 1920, 1024, 901, 860, 768, 320, 375, 390, 430, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        const bounds = await page.evaluate(() => {
          const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
          const parts = [".clip-info", ".monitor", ".brief", ".timeline"].map(box);
          const banner = box(".credits");
          return {
            fits: [...parts, banner].every(r => r.width > 0 && r.left >= 0 && r.right <= innerWidth + 1),
            below: parts.every(r => r.bottom <= banner.top),
            noOverlap: parts.every((a, i) => parts.slice(i + 1).every(b =>
              a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top)),
            portrait: Math.abs(box(".monitor").height / box(".monitor").width - 16 / 9) < 0.02,
          };
        });
        assert.deepEqual(bounds, { fits: true, below: true, noOverlap: true, portrait: true }, "Video section at " + width);
      }
      await checkMarquee(page);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.waitForFunction(() => !document.querySelector(".mq-track")!.getAnimations().length);
    }
    await checkCaseStudies(page);
    assert.deepEqual(errors, []);
    if (engine !== firefox) await checkTouch(browser);
    console.log(engine.name() + " passed");
  } finally {
    await browser.close();
  }
}

// BROWSERS=chromium limits a run to the engines installed on this machine.
const wanted = process.env.BROWSERS?.split(",");
try {
  for (const engine of [chromium, firefox, webkit]) {
    if (!wanted || wanted.includes(engine.name())) await check(engine);
  }
} finally {
  server.close();
}
