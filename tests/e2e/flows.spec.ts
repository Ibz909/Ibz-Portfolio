import { expect, test, type Page } from "@playwright/test";

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1280) < 1024;

test.describe("homepage", () => {
  test("loads and section navigation works", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1, name: /Ibrahim Murtaza/ }),
    ).toBeVisible();

    if (isMobile(page)) {
      await page.getByRole("button", { name: "Open menu" }).click();
    }
    await page
      .getByRole("navigation", { name: "Main" })
      .getByRole("link", { name: /about/i })
      .click();
    await expect(page).toHaveURL(/#about$/);
    await expect(
      page.getByRole("heading", { level: 2, name: "Building with purpose." }),
    ).toBeInViewport();
  });

  test("View projects scrolls to the Project Explorer", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /^View projects/ }).click();
    await expect(page).toHaveURL(/#projects$/);
    await expect(
      page.getByRole("heading", { level: 2, name: "Project Explorer" }),
    ).toBeInViewport();
  });
});

test("a project opens its case study from the explorer", async ({ page }) => {
  await page.goto("/#projects");
  await page.getByRole("link", { name: "Learn more about PencePlot" }).click();
  await expect(page).toHaveURL(/\/projects\/penceplot$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "PencePlot" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "What it does" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Back to projects" }).click();
  await expect(page).toHaveURL(/\/#projects$/);
});

test("explorer selection works with clicks and arrow keys", async ({
  page,
}) => {
  await page.goto("/#projects");
  const tabs = page.getByRole("tab");
  await expect(tabs).toHaveCount(3);
  await expect(tabs.first()).toHaveAttribute("aria-selected", "true");

  await tabs.nth(1).click();
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  await expect(
    page
      .getByRole("tabpanel", { name: /TimeByGlobe/ })
      .getByRole("link", { name: "Learn more about TimeByGlobe" }),
  ).toHaveAttribute("href", "/projects/timebyglobe");

  await tabs.nth(2).click();
  const panel = page.getByRole("tabpanel", { name: /This portfolio/ });
  await expect(panel).toBeVisible();
  await expect(
    panel.getByRole("link", { name: "Learn more about This portfolio" }),
  ).toHaveAttribute("href", "/projects/portfolio");
  // Private repo and not deployed yet, so no Source or Live demo links.
  await expect(panel.getByRole("link")).toHaveCount(1);

  await page.keyboard.press("ArrowLeft");
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  await expect(tabs.nth(1)).toBeFocused();
});

test("theme switch persists across reloads", async ({ page }) => {
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).toHaveClass(/dark/);
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(html).toHaveClass(/light/);
  await page.reload();
  await expect(html).toHaveClass(/light/);
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(html).toHaveClass(/dark/);
});

test("the palette and terminal open, run and close", async ({ page }) => {
  await page.goto("/");
  if (isMobile(page)) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("button", { name: "Search" }).click();
  } else {
    await page.getByRole("button", { name: "Open command palette" }).click();
  }
  const palette = page.getByRole("dialog", { name: "Command palette" });
  await expect(palette).toBeVisible();
  await page.keyboard.type("terminal");
  await page.keyboard.press("Enter");

  const terminal = page.getByRole("dialog", { name: "Terminal" });
  await expect(terminal).toBeVisible();
  await expect(palette).toBeHidden();
  const input = terminal.getByRole("textbox", { name: "Command" });
  await expect(input).toBeFocused();
  await input.fill("projects");
  await input.press("Enter");
  const log = terminal.getByRole("log");
  await expect(log).toContainText("PencePlot — Personal finance tracker");
  await expect(log).toContainText("TimeByGlobe — Interactive historical atlas");
  await expect(log).toContainText("This portfolio — Developer portfolio");

  await input.fill("nope");
  await input.press("Enter");
  await expect(log).toContainText("command not found: nope");

  await page.keyboard.press("Escape");
  await expect(terminal).toBeHidden();
});

test("the palette opens with the keyboard shortcut", async ({ page }) => {
  test.skip(isMobile(page), "No hardware keyboard on mobile");
  await page.goto("/");
  await page.locator("body").click({ position: { x: 5, y: 300 } });
  await page.keyboard.press("ControlOrMeta+k");
  await expect(
    page.getByRole("dialog", { name: "Command palette" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("the contact form validates and shows the unconfigured fallback", async ({
  page,
}) => {
  await page.goto("/#contact");
  const form = page.locator("form");
  await form.getByRole("button", { name: /Send message/ }).click();
  await expect(form.getByText("Please enter your name.")).toBeVisible();
  await expect(
    form.getByText("Please enter a valid email address."),
  ).toBeVisible();

  await form.getByLabel("Name").fill("Test Visitor");
  await form.getByLabel("Email").fill("visitor@example.com");
  await form.getByLabel("Subject").fill("Hello");
  await form.getByLabel("Message").fill("Just testing the contact form.");
  await form.getByRole("button", { name: /Send message/ }).click();

  const status = form.getByRole("status");
  await expect(status).toContainText("wasn't sent");
  await expect(status.getByRole("link", { name: /LinkedIn/ })).toBeVisible();
  await expect(status).not.toContainText("has been sent");
});

test("mobile navigation smoke test", async ({ page }) => {
  test.skip(!isMobile(page), "Mobile only");
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open menu" });
  await toggle.click();
  await page.getByRole("link", { name: /Contact/ }).click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
  const scrollWidth = await page.evaluate(
    () => document.documentElement.scrollWidth,
  );
  expect(scrollWidth).toBeLessThanOrEqual(page.viewportSize()?.width ?? 0);
});

test("unknown routes return a helpful 404", async ({ page }) => {
  for (const path of ["/does-not-exist", "/projects/not-a-project"]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { level: 1, name: "Page not found" }),
    ).toBeVisible();
  }
});

test("the CV is served and the changelog shows its fallback", async ({
  page,
}) => {
  await page.goto("/cv");
  const download = page.getByRole("link", { name: /Download PDF/ });
  await expect(download).toHaveAttribute(
    "href",
    "/documents/ibrahim-murtaza-cv.pdf",
  );
  const pdf = await page.request.get("/documents/ibrahim-murtaza-cv.pdf");
  expect(pdf.ok()).toBe(true);
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
  await page.goto("/changelog");
  await expect(page.getByText(/starts with version 1.0.0/)).toBeVisible();
});

test("pages load without console errors or CSP violations", async ({
  page,
}) => {
  const problems: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") problems.push(message.text());
  });
  page.on("pageerror", (error) => problems.push(error.message));

  for (const path of [
    "/",
    "/projects/penceplot",
    "/projects/timebyglobe",
    "/projects/portfolio",
    "/cv",
    "/changelog",
  ]) {
    const response = await page.goto(path);
    expect(response?.headers()["content-security-policy"]).toContain(
      "default-src 'self'",
    );
    await page.waitForLoadState("networkidle");
  }
  expect(problems).toEqual([]);
});
