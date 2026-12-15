import { afterEach, describe, expect, it, vi } from "vitest";

async function loadSite() {
  vi.resetModules();
  return (await import("./site")).site;
}

describe("site url", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("stays on localhost, with no canonical URLs, when nothing is set", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "");
    const site = await loadSite();
    expect(site.url).toBe("http://localhost:3000");
    expect(site.hasDomain).toBe(false);
  });

  it("uses Vercel's production address, adding https://", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "ibz-portfolio.vercel.app");
    const site = await loadSite();
    expect(site.url).toBe("https://ibz-portfolio.vercel.app");
    expect(site.hasDomain).toBe(true);
  });

  it("prefers NEXT_PUBLIC_SITE_URL, e.g. a custom domain", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.com");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "ibz-portfolio.vercel.app");
    const site = await loadSite();
    expect(site.url).toBe("https://example.com");
  });
});
