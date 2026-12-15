import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import type { AxeResults } from "axe-core";

/** Violation ids with the first few offending elements, for readable failures. */
const summarise = (results: AxeResults) =>
  results.violations.map((v) => ({
    id: v.id,
    nodes: v.nodes.map((n) => n.target.join(" ")).slice(0, 5),
  }));

const routes = [
  "/",
  "/projects/penceplot",
  "/projects/timebyglobe",
  "/projects/portfolio",
  "/cv",
  "/changelog",
  "/missing",
];

/** Dialogs fade in (only movement is removed for reduced motion), so wait
 * for full opacity before measuring colour contrast. */
async function waitForOpaqueDialog(page: Page) {
  await expect
    .poll(() =>
      page
        .locator("[role=dialog]")
        .last()
        .evaluate((el) => getComputedStyle(el).opacity),
    )
    .toBe("1");
}

for (const theme of ["dark", "light"] as const) {
  for (const route of routes) {
    test(`no axe violations on ${route} (${theme})`, async ({ page }) => {
      await page.addInitScript((value) => {
        localStorage.setItem("ibz-theme", value);
      }, theme);
      // Reduced motion, so reveal animations don't leave content mid-fade.
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(route);
      await expect(page.locator("html")).toHaveClass(new RegExp(theme));

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(summarise(results)).toEqual([]);
    });
  }
}

test("no axe violations with the palette and terminal open", async ({
  page,
}) => {
  test.skip((page.viewportSize()?.width ?? 1280) < 1024, "Desktop dock only");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Open command palette" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await waitForOpaqueDialog(page);
  let results = await new AxeBuilder({ page })
    .include("[role=dialog]")
    .analyze();
  expect(summarise(results)).toEqual([]);

  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Open terminal" }).click();
  await expect(page.getByRole("dialog", { name: "Terminal" })).toBeVisible();
  await waitForOpaqueDialog(page);
  results = await new AxeBuilder({ page }).include("[role=dialog]").analyze();
  expect(summarise(results)).toEqual([]);
});
