import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactForm } from "./ContactForm";

const linkedin = "https://www.linkedin.com/in/example";

async function fillValid(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("Name"), "Test Visitor");
  await user.type(screen.getByLabelText("Email"), "visitor@example.com");
  await user.type(screen.getByLabelText("Subject"), "Hello");
  await user.type(
    screen.getByLabelText("Message"),
    "A message long enough to pass.",
  );
}

describe("ContactForm", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("shows validation errors linked to their fields", async () => {
    const user = userEvent.setup();
    render(<ContactForm enabled={false} linkedinUrl={linkedin} />);
    await user.click(screen.getByRole("button", { name: /send message/i }));

    const name = screen.getByLabelText("Name");
    expect(name).toHaveAttribute("aria-invalid", "true");
    expect(name).toHaveAccessibleDescription(/please enter your name/i);
    expect(screen.getByLabelText("Email")).toHaveAccessibleDescription(
      /valid email/i,
    );
  });

  it("never pretends to send when the backend is not configured", async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    const user = userEvent.setup();
    render(<ContactForm enabled={false} linkedinUrl={linkedin} />);
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: /send message/i }));

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent(/wasn.t sent/i);
    expect(screen.getByRole("link", { name: /linkedin/i })).toHaveAttribute(
      "href",
      linkedin,
    );
    expect(screen.queryByText(/has been sent/i)).not.toBeInTheDocument();
  });

  it("reports a failure instead of success when the request fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 500 }),
    );
    const user = userEvent.setup();
    render(<ContactForm enabled linkedinUrl={linkedin} />);
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByText(/couldn.t be sent/i)).toBeInTheDocument();
  });
});
