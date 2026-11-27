import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ChangelogList } from "./ChangelogList";

describe("ChangelogList", () => {
  it("explains that there are no releases yet", () => {
    render(<ChangelogList entries={[]} />);
    expect(screen.getByText(/starts with version 1.0.0/)).toBeInTheDocument();
  });

  it("lists releases newest first and hides empty groups", () => {
    render(
      <ChangelogList
        entries={[
          {
            version: "1.0.0",
            date: "2026-01-01",
            title: "Launch",
            added: ["A"],
          },
          {
            version: "1.1.0",
            date: "2026-02-01",
            title: "Update",
            fixed: ["B"],
          },
        ]}
      />,
    );
    const headings = screen.getAllByRole("heading", { level: 2 });
    expect(headings.map((h) => h.textContent)).toEqual(["Update", "Launch"]);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(2);
  });
});
