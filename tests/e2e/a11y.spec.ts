import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import type { AxeResults } from "axe-core";

/** Violation ids with the first few offending elements, for readable failures. */
const summarise = (results: AxeResults) =>
  results.violations.map((v) => ({
    id: v.id,
    nodes: v.nodes.map((n) => n.target.join(" ")).slice(0, 5),
  }));

const routes = ["/", "/projects/penceplot", "/cv", "/changelog", "/missing"];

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
  let results = await new AxeBuilder({ page })
    .include("[role=dialog]")
    .analyze();
  expect(summarise(results)).toEqual([]);

  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Open terminal" }).click();
  await expect(page.getByRole("dialog", { name: "Terminal" })).toBeVisible();
  results = await new AxeBuilder({ page }).include("[role=dialog]").analyze();
  expect(summarise(results)).toEqual([]);
});
