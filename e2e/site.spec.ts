import { AxeBuilder } from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

const paths = ["/", "/work/strider", "/work/hotel-booking-manager", "/work/nexusflow"];
const FORM_API = "https://api.web3forms.com/submit";

let errors: string[];
test.beforeEach(({ page }) => {
  errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
});
test.afterEach(() => expect(errors).toEqual([]));

for (const path of paths) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`${path} has no accessibility violations in ${colorScheme}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
      expect(violations.map((v) => [v.id, v.nodes.slice(0, 3).map((n) => n.target)])).toEqual([]);
    });
  }

  test(`${path} never scrolls sideways`, async ({ page }) => {
    await page.goto(path);
    for (const width of [320, 375, 430, 600, 768, 1024, 1280, 1920]) {
      await page.setViewportSize({ width, height: 800 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `at ${width}px`).toBeLessThanOrEqual(0);
    }
  });
}

test.describe("hero strip", () => {
  const current = (page: Page) => page.locator('[data-region="hero"] button[aria-current]');

  test("moves with the arrow keys", async ({ page, isMobile }) => {
    test.skip(isMobile, "no keyboard");
    await page.goto("/");
    await expect(current(page)).toHaveAccessibleName("Go to introduction");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    await expect(current(page)).toHaveAccessibleName("Go to Strider and NexusFlow");
    await expect(page.getByRole("link", { name: /A scrolling window manager/ })).toBeInViewport({ ratio: 1 });
  });

  test("steps to the last window with the buttons", async ({ page }) => {
    await page.goto("/");
    const next = page.getByRole("button", { name: "Next window" });
    for (let i = 0; i < 4; i++) await next.click();
    await expect(next).toBeDisabled();
    await expect(page.getByRole("link", { name: /the end of the strip/ })).toBeInViewport({ ratio: 0.9 });
  });

  test("shows everything in the overview, then goes to the one you pick", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Overview" }).click();
    const pick = page.getByRole("button", { name: "Go to hotel work" }).first();
    await expect(pick).toBeInViewport({ ratio: 0.99 });
    await pick.click();
    await expect(page.getByRole("link", { name: /Two clerks, one last room/ })).toBeInViewport({ ratio: 0.9 });
  });
});

test("the row lock decides whether the room is sold twice", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/work/hotel-booking-manager");
  await expect(page.getByRole("status")).toContainText("1 room, 1 booking.");
  await page.getByRole("switch", { name: "Row lock" }).click();
  await page.getByRole("button", { name: "Book from both desks" }).click();
  await expect(page.getByRole("status")).toContainText("1 room, 2 bookings.");
});

test("a replayed token revokes the family", async ({ page }) => {
  await page.goto("/work/nexusflow");
  await page.getByRole("button", { name: "Retry in 2 s" }).click();
  await expect(page.getByRole("status")).toContainText("200");
  await page.getByRole("button", { name: "Replay a stolen token" }).click();
  await expect(page.getByRole("status")).toContainText("401");
  await page.getByRole("button", { name: "Sign in again" }).click();
  await expect(page.getByRole("button", { name: "Refresh" })).toBeEnabled();
});

test("the layout demo keeps the focused window on screen", async ({ page }) => {
  await page.goto("/work/strider");
  const right = page.getByRole("button", { name: "Focus right" });
  while (await right.isEnabled()) await right.click();
  await expect(page.getByRole("row", { name: /focused/ })).toContainText("yes");
});

test("the theme choice survives a reload", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.getByRole("button", { name: "Switch between light and dark" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("the menu opens, navigates and closes on small screens", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/work/strider");
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("dialog", { name: "Menu" });
  await menu.getByRole("link", { name: "Experience" }).click();
  await expect(page).toHaveURL("/#experience");
  await expect(menu).toBeHidden();
  await expect(page.getByRole("heading", { name: "Three years inside hotel software" })).toBeInViewport();
});

test("nothing loads from Instagram until a reel is played", async ({ page }) => {
  const requests: string[] = [];
  await page.route("https://www.instagram.com/**", (route) => {
    requests.push(route.request().url());
    return route.fulfill({ contentType: "text/html", body: "<title>reel</title>" });
  });
  await page.goto("/");
  await page.getByRole("button", { name: /Fintech explainer/ }).scrollIntoViewIfNeeded();
  expect(requests).toEqual([]);
  await page.getByRole("button", { name: /Fintech explainer/ }).click();
  await expect.poll(() => requests.length).toBe(1);
});

test.describe("contact form", () => {
  const fill = async (page: Page) => {
    await page.getByLabel("Name").fill("Asha Rao");
    await page.getByLabel("Email").fill("asha@example.com");
    await page.getByRole("textbox", { name: "Message" }).fill("We have a frontend role open.");
  };
  const submit = (page: Page) => page.getByRole("button", { name: "Send message" }).click();

  test("points at the first mistake", async ({ page }) => {
    await page.goto("/");
    await submit(page);
    await expect(page.getByLabel("Name")).toBeFocused();
    await expect(page.getByLabel("Name")).toHaveAccessibleDescription("Enter your name.");
    await page.getByLabel("Name").fill("Asha");
    await expect(page.getByText("Enter your name.")).toBeHidden();
  });

  test("sends, then asks you to wait", async ({ page }) => {
    let sent = 0;
    await page.route(FORM_API, (route) => {
      sent++;
      return route.fulfill({ json: { success: true } });
    });
    await page.goto("/");
    await fill(page);
    await submit(page);
    await expect(page.getByText("Message sent.")).toBeVisible();
    await fill(page);
    await submit(page);
    await expect(page.getByText("Wait 30 seconds")).toBeVisible();
    expect(sent).toBe(1);
  });

  test("offers email when sending fails, and keeps the message", async ({ page }) => {
    await page.route(FORM_API, (route) => route.fulfill({ status: 500, json: { success: false } }));
    await page.goto("/");
    await fill(page);
    await submit(page);
    await expect(page.getByText("The message didn't send.")).toBeVisible();
    await expect(page.getByRole("textbox", { name: "Message" })).toHaveValue("We have a frontend role open.");
  });
});
