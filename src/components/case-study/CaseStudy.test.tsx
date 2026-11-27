import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";
import type { Project } from "@/types/content";
import { CaseStudy, getCaseStudySections } from "./CaseStudy";

const minimal: Project = {
  id: "m",
  slug: "minimal",
  title: "Minimal",
  summary: "Just a summary.",
  category: "Web",
  technologies: ["react"],
  status: "in-development",
  featured: false,
};

describe("getCaseStudySections", () => {
  it("leaves out every section without data", () => {
    expect(getCaseStudySections(minimal)).toEqual([]);
  });

  it("includes only sections with content, in order", () => {
    const ids = getCaseStudySections({
      ...minimal,
      description: "Desc",
      implementedFeatures: ["A"],
      challenges: [],
      plannedFeatures: ["B"],
    }).map((section) => section.id);
    expect(ids).toEqual(["overview", "features", "next"]);
  });

  it("does not invent PencePlot content that hasn't been supplied", () => {
    const project = projects.find((p) => p.slug === "penceplot");
    expect(project).toBeDefined();
    const ids = getCaseStudySections(project as Project).map((s) => s.id);
    for (const id of ["motivation", "challenges", "contributions", "lessons"]) {
      expect(ids).not.toContain(id);
    }
  });
});

describe("CaseStudy", () => {
  it("renders the title as the page heading with safe external links", () => {
    render(
      <CaseStudy
        project={{
          ...minimal,
          repositoryUrl: "https://example.com/repo",
          liveDemoUrl: "https://example.com/demo",
        }}
      />,
    );
    expect(
      screen.getByRole("heading", { level: 1, name: "Minimal" }),
    ).toBeInTheDocument();
    for (const name of [/Live demo/, /Source on GitHub/]) {
      const link = screen.getByRole("link", { name });
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
      expect(link).toHaveAccessibleName(/opens in a new tab/);
    }
    expect(screen.getByText("In development")).toBeInTheDocument();
  });

  it("lists on-page links for each section", () => {
    const project = projects.find((p) => p.slug === "penceplot") as Project;
    render(<CaseStudy project={project} />);
    const nav = screen.getByRole("navigation", { name: "On this page" });
    expect(
      within(nav).getByRole("link", { name: "What it does" }),
    ).toHaveAttribute("href", "#features");
  });
});
