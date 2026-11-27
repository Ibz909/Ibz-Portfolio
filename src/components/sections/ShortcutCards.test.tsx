import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { socials } from "@/data/socials";
import { ShortcutCards } from "./ShortcutCards";

describe("ShortcutCards", () => {
  it("links to GitHub and LinkedIn safely in a new tab, and to the CV page", () => {
    render(<ShortcutCards />);

    const github = screen.getByRole("link", { name: /github/i });
    expect(github).toHaveAttribute("href", socials.github.href);
    expect(github).toHaveAttribute("target", "_blank");
    expect(github).toHaveAttribute("rel", "noopener noreferrer");
    expect(github).toHaveAccessibleName(/opens in a new tab/);

    expect(screen.getByRole("link", { name: /linkedin/i })).toHaveAttribute(
      "href",
      socials.linkedin.href,
    );

    const cv = screen.getByRole("link", { name: /view cv/i });
    expect(cv).toHaveAttribute("href", "/cv");
    expect(cv).not.toHaveAttribute("target");
  });
});
