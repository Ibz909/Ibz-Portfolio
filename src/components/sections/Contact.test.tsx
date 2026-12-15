import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Contact } from "./Contact";

vi.mock("server-only", () => ({}));

describe("Contact", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("shows working links and no form while email sending isn't set up", () => {
    vi.stubEnv("RESEND_API_KEY", "");
    vi.stubEnv("CONTACT_TO_EMAIL", "");
    vi.stubEnv("CONTACT_FROM_EMAIL", "");
    render(<Contact />);

    const links = screen.getAllByRole("link");
    expect(links[0]).toHaveAttribute("href", "mailto:iby909@gmail.com");
    expect(screen.getByRole("link", { name: /LinkedIn/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /GitHub/ })).toBeInTheDocument();
    expect(screen.queryByRole("form")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Send message/ }),
    ).not.toBeInTheDocument();
  });

  it("shows the message form once email sending is set up", () => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("CONTACT_TO_EMAIL", "to@example.com");
    vi.stubEnv("CONTACT_FROM_EMAIL", "Portfolio <from@example.com>");
    render(<Contact />);

    expect(
      screen.getByRole("button", { name: /Send message/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Email/ })).toHaveAttribute(
      "href",
      "mailto:iby909@gmail.com",
    );
  });
});
