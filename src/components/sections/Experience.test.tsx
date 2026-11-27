import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Experience } from "./Experience";

describe("Experience", () => {
  it("shows education only, with no empty job entries, while experience is empty", () => {
    render(<Experience />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Education" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "BSc Computer Science" }),
    ).toBeInTheDocument();
    expect(screen.getByText("De Montfort University")).toBeInTheDocument();
    expect(screen.queryByText(/^Experience$/)).not.toBeInTheDocument();
  });
});
