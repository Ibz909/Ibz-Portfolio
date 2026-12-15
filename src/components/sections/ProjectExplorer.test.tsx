import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ExplorerTabs } from "@/components/projects/ExplorerTabs";
import type { Project } from "@/types/content";
import { ProjectExplorer, buildExplorerItems } from "./ProjectExplorer";

const fixture = (n: number): Project => ({
  id: `p${n}`,
  slug: `project-${n}`,
  title: `Fixture ${n}`,
  summary: `Summary ${n}`,
  category: "Web",
  technologies: ["react"],
  status: "completed",
  featured: false,
});

describe("ProjectExplorer", () => {
  it("shows the three real projects, with no coming-soon slots left", () => {
    render(<ProjectExplorer />);
    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(3);
    expect(tabs[0]).toHaveAccessibleName(/PencePlot/);
    expect(tabs[1]).toHaveAccessibleName(/TimeByGlobe/);
    expect(tabs[2]).toHaveAccessibleName(/This portfolio/);
    expect(screen.queryByText(/— Coming soon/)).not.toBeInTheDocument();
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
  });

  it("pads with coming-soon slots that have no links", async () => {
    const user = userEvent.setup();
    render(
      <ExplorerTabs
        items={buildExplorerItems([fixture(1)])}
        label="Projects"
      />,
    );
    expect(screen.getAllByRole("tab")).toHaveLength(3);
    await user.click(screen.getByRole("tab", { name: /Project 2/ }));
    const panel = screen.getByRole("tabpanel");
    expect(within(panel).getByText(/check back soon/i)).toBeInTheDocument();
    expect(within(panel).queryByRole("link")).not.toBeInTheDocument();
  });

  it("links the real project to its case study", () => {
    render(<ProjectExplorer />);
    const panel = screen.getByRole("tabpanel");
    expect(
      within(panel).getByRole("link", { name: /learn more/i }),
    ).toHaveAttribute("href", "/projects/penceplot");
  });

  it("supports arrow keys, Home/End and previous/next with several projects", async () => {
    const user = userEvent.setup();
    render(
      <ExplorerTabs
        items={buildExplorerItems([1, 2, 3, 4].map(fixture))}
        label="Projects"
      />,
    );
    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(4);
    expect(screen.queryByText(/— Coming soon/)).not.toBeInTheDocument();

    tabs[0]?.focus();
    await user.keyboard("{ArrowDown}");
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(tabs[1]).toHaveFocus();
    await user.keyboard("{End}");
    expect(tabs[3]).toHaveAttribute("aria-selected", "true");
    await user.keyboard("{Home}");
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");

    await user.click(screen.getByRole("button", { name: "Previous project" }));
    expect(tabs[3]).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Project 4 of 4")).toBeInTheDocument();
    expect(
      within(screen.getByRole("tabpanel")).getByText("Summary 4"),
    ).toBeInTheDocument();
  });
});
