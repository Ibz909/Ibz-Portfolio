import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CvContent } from "./CvContent";

const path = "/documents/cv.pdf";

describe("CvContent", () => {
  it("shows an honest fallback with no download when the CV isn't available", () => {
    const { container } = render(<CvContent cv={{ available: false, path }} />);
    expect(
      screen.getByRole("link", { name: /View LinkedIn profile/ }),
    ).toHaveAttribute("href", expect.stringContaining("linkedin.com"));
    expect(screen.queryByText(/Download/)).not.toBeInTheDocument();
    expect(container.querySelector("object")).toBeNull();
  });

  it("offers download, a new tab and a preview when available", () => {
    render(
      <CvContent cv={{ available: true, path, lastUpdated: "2026-03-01" }} />,
    );
    expect(screen.getByRole("link", { name: /Download PDF/ })).toHaveAttribute(
      "download",
    );
    expect(
      screen.getByRole("link", { name: /Open in a new tab/ }),
    ).toHaveAttribute("href", path);
    expect(screen.getByText("1 Mar 2026")).toBeInTheDocument();
  });
});
