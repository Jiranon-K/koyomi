import { expect, test } from "@playwright/test";

import { syncSchedule } from "./schedule";

test("the landing page presents Koyomi, the tracker and its LINE reminders", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle("Koyomi");
  await expect(page.getByRole("banner").getByRole("link", { name: "Koyomi" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Thai time");
  await expect(page.getByRole("main")).toContainText("LINE");
});

test("the landing page leads a visitor to create an account", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Create account" }).click();

  await expect(page).toHaveURL(/\/sign-up$/);
  await expect(page).toHaveTitle("Create account · Koyomi");
});

test("the spotlight opens episode details and returns keyboard focus", async ({ page }) => {
  await syncSchedule(page.request, "base");
  await page.goto("/");
  await expect(page.getByText("Coming up")).toBeVisible();
  const title = await page.getByTestId("spotlight-title").innerText();
  const time = await page.locator("main time").innerText();
  const trigger = page.getByRole("button", { name: /episode details/i });
  await trigger.press("Enter");
  const panel = page.getByRole("dialog");
  await expect(panel).toContainText(title);
  await expect(panel).toContainText(time);
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("the mobile menu keeps schedule and theme controls reachable", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/");
  await page.getByRole("button", { name: /menu/i }).click();
  const panel = page.getByRole("dialog");
  await expect(panel.getByRole("link", { name: /schedule/i })).toHaveAttribute("href", "/schedule");
  await panel.getByRole("button", { name: "Toggle theme" }).click();
  await expect(page.locator("html")).toContainClass("dark");
});

test("a broken schedule cover restores the complete preview", async ({ page }) => {
  await syncSchedule(page.request, "base");
  await page.route(/fake-covers/, (route) => route.abort());
  await page.goto("/");
  await expect(page.getByText("Summer spotlight")).toBeVisible();
  await expect(page.getByTestId("spotlight-title")).toHaveText("Clockwork Orchard");
  await page.getByRole("button", { name: /episode details/i }).click();
  await expect(page.getByRole("dialog")).toContainText("Fictional preview");
  await expect(page.getByRole("dialog")).toContainText("20:00");
});

test("spotlight controls remain reachable across portrait, landscape and wide screens", async ({
  page,
}) => {
  await page.goto("/");
  const details = page.getByRole("button", { name: /episode details/i });
  const menu = page.getByRole("button", { name: /menu/i });
  for (const [width, height] of [
    [320, 1150],
    [320, 568],
    [844, 390],
    [768, 1024],
    [1440, 900],
    [3440, 1440],
  ] as const) {
    await page.setViewportSize({ width, height });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
    for (const control of [details, menu]) {
      await expect(control).toBeInViewport({ ratio: 1 });
      await control.click({ trial: true });
    }
  }
});

test("episode details stay usable when rotating a phone with the drawer open", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/");
  await page.getByRole("button", { name: /episode details/i }).click();
  const drawer = page.getByRole("dialog");
  await expect(drawer).toBeVisible();
  await page.setViewportSize({ width: 568, height: 320 });
  expect(await drawer.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  await drawer.getByRole("link", { name: "See this week" }).click({ trial: true });
  await drawer.getByRole("button", { name: "Close" }).click();
  await expect(drawer).toBeHidden();
});
