import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
const { buildContactEmail } = await import("./contact-email");

describe("buildContactEmail", () => {
  it("builds a plain-text email and strips line breaks from the subject", () => {
    const email = buildContactEmail({
      name: "Ada",
      email: "ada@example.com",
      subject: "Hi\r\nBcc: someone@example.com",
      message: "<b>Hello</b>",
    });
    expect(email.subject).toBe("Portfolio: Hi Bcc: someone@example.com");
    expect(email.subject).not.toMatch(/[\r\n]/);
    expect(email.text).toContain("<b>Hello</b>");
    expect(email).not.toHaveProperty("html");
  });
});
