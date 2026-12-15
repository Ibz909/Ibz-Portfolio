import { describe, expect, it } from "vitest";
import sitemap from "./sitemap";

describe("sitemap", () => {
  it("lists the homepage, each project and the standalone pages", () => {
    const paths = sitemap().map((entry) => new URL(entry.url).pathname);
    expect(paths).toEqual([
      "/",
      "/projects/penceplot",
      "/projects/timebyglobe",
      "/projects/portfolio",
      "/cv",
      "/changelog",
    ]);
  });
});
