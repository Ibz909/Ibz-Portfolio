import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Experience } from "./Experience";

describe("Experience", () => {
  it("shows roles and education together, with a link to the full CV", () => {
    render(<Experience />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Experience & Education" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "IT Intern" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "BSc Computer Science" }),
    ).toBeInTheDocument();
    expect(screen.getByText("2022 – 2025")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /View full CV/ })).toHaveAttribute(
      "href",
      "/cv",
    );
  });
});
