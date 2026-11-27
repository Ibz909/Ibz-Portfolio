import { describe, expect, it } from "vitest";
import { navSections, sectionHref } from "./navigation";

describe("navigation", () => {
  it("follows the homepage scroll order", () => {
    expect(navSections.map((s) => s.label)).toEqual([
      "/home",
      "/about",
      "/projects",
      "/experience",
      "/contact",
    ]);
  });

  it("links to homepage anchors from any route", () => {
    expect(sectionHref("projects")).toBe("/#projects");
  });
});
