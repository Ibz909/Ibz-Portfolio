import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";
import type { Project } from "@/types/content";
import {
  assertUniqueProjects,
  getExplorerSlots,
  getFeaturedProject,
  getPreviewScreenshots,
  getProjectBySlug,
} from "./projects";

function makeProject(n: number, overrides: Partial<Project> = {}): Project {
  return {
    id: `p${n}`,
    slug: `project-${n}`,
    title: `Project ${n}`,
    summary: "Summary",
    category: "Web",
    technologies: [],
    status: "completed",
    featured: false,
    ...overrides,
  };
}

describe("getExplorerSlots", () => {
  it("pads one real project with two coming-soon slots", () => {
    const slots = getExplorerSlots([makeProject(1)], 3);
    expect(slots.map((s) => s.kind)).toEqual([
      "project",
      "coming-soon",
      "coming-soon",
    ]);
    expect(slots[1]).toEqual({ kind: "coming-soon", position: 2 });
    expect(slots[2]).toEqual({ kind: "coming-soon", position: 3 });
  });

  it("shows only coming-soon slots when there are no projects", () => {
    expect(getExplorerSlots([], 3).every((s) => s.kind === "coming-soon")).toBe(
      true,
    );
  });

  it("adds no slots once there are enough real projects", () => {
    const five = [1, 2, 3, 4, 5].map((n) => makeProject(n));
    expect(getExplorerSlots(five.slice(0, 3), 3)).toHaveLength(3);
    const slots = getExplorerSlots(five, 3);
    expect(slots).toHaveLength(5);
    expect(slots.every((s) => s.kind === "project")).toBe(true);
  });

  it("does not count planned projects as real", () => {
    const slots = getExplorerSlots(
      [makeProject(1), makeProject(2, { status: "planned" })],
      3,
    );
    expect(slots.filter((s) => s.kind === "project")).toHaveLength(1);
  });
});

describe("assertUniqueProjects", () => {
  it("accepts the site's real project data", () => {
    expect(() => assertUniqueProjects(projects)).not.toThrow();
  });

  it("rejects duplicate ids and slugs", () => {
    expect(() =>
      assertUniqueProjects([makeProject(1), makeProject(1)]),
    ).toThrow(/id/);
    expect(() =>
      assertUniqueProjects([
        makeProject(1),
        makeProject(2, { slug: "project-1" }),
      ]),
    ).toThrow(/slug/);
  });
});

describe("project lookups", () => {
  it("finds the featured project and projects by slug", () => {
    const list = [makeProject(1), makeProject(2, { featured: true })];
    expect(getFeaturedProject(list)?.id).toBe("p2");
    expect(getProjectBySlug(list, "project-1")?.id).toBe("p1");
    expect(getProjectBySlug(list, "missing")).toBeUndefined();
  });
});

describe("getPreviewScreenshots", () => {
  const shot = (src: string, extra: object = {}) => ({
    src,
    alt: src,
    width: 800,
    height: 500,
    ...extra,
  });

  it("returns undefined without desktop screenshots", () => {
    expect(getPreviewScreenshots(makeProject(1))).toBeUndefined();
    expect(
      getPreviewScreenshots(
        makeProject(1, { screenshots: [shot("m", { device: "mobile" })] }),
      ),
    ).toBeUndefined();
  });

  it("matches screenshots to themes and falls back to the other", () => {
    const both = makeProject(1, {
      screenshots: [
        shot("l", { theme: "light" }),
        shot("d", { theme: "dark" }),
      ],
    });
    expect(getPreviewScreenshots(both)).toMatchObject({
      dark: { src: "d" },
      light: { src: "l" },
    });

    const one = makeProject(2, { screenshots: [shot("only")] });
    expect(getPreviewScreenshots(one)).toMatchObject({
      dark: { src: "only" },
      light: { src: "only" },
    });
  });
});
