import { site } from "@/config/site";
import type { Project, ProjectScreenshot } from "@/types/content";

export type ExplorerSlot =
  | { kind: "project"; project: Project }
  | { kind: "coming-soon"; position: number };

/**
 * Real projects first, then "Coming soon" slots until there are at least
 * `min` entries. Slots disappear as real projects are added.
 */
export function getExplorerSlots(
  projects: readonly Project[],
  min: number = site.minExplorerSlots,
): ExplorerSlot[] {
  const real: ExplorerSlot[] = projects
    .filter((project) => project.status !== "planned")
    .map((project) => ({ kind: "project", project }));
  const padding = Math.max(0, min - real.length);
  const comingSoon: ExplorerSlot[] = Array.from(
    { length: padding },
    (_, i) => ({
      kind: "coming-soon",
      position: real.length + i + 1,
    }),
  );
  return [...real, ...comingSoon];
}

/** Throws if any id or slug is repeated, so mistakes fail the build. */
export function assertUniqueProjects(projects: readonly Project[]): void {
  for (const key of ["id", "slug"] as const) {
    const seen = new Set<string>();
    for (const project of projects) {
      const value = project[key];
      if (seen.has(value)) {
        throw new Error(`Duplicate project ${key}: "${value}"`);
      }
      seen.add(value);
    }
  }
}

export function getFeaturedProject(
  projects: readonly Project[],
): Project | undefined {
  return projects.find((project) => project.featured);
}

export function getProjectBySlug(
  projects: readonly Project[],
  slug: string,
): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export interface PreviewPair {
  dark: ProjectScreenshot;
  light: ProjectScreenshot;
}

/**
 * Picks a desktop screenshot for each site theme, falling back to
 * whichever exists. Returns undefined when there are no desktop shots.
 */
export function getPreviewScreenshots(
  project: Project,
): PreviewPair | undefined {
  const desktop = (project.screenshots ?? []).filter(
    (shot) => shot.device !== "mobile",
  );
  const first = desktop[0];
  if (!first) return undefined;
  const dark = desktop.find((shot) => shot.theme === "dark") ?? first;
  const light = desktop.find((shot) => shot.theme === "light") ?? dark;
  return { dark, light };
}
