import { beforeEach, describe, expect, it, vi } from "vitest";

const sendContactEmail = vi.fn<(input: unknown) => Promise<void>>();
let configured = true;

vi.mock("server-only", () => ({}));
vi.mock("@/lib/contact-config", () => ({
  isContactConfigured: () => configured,
}));
vi.mock("@/lib/contact-email", () => ({
  sendContactEmail: (input: unknown) => sendContactEmail(input),
}));

const { POST } = await import("./route");

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  subject: "Hello there",
  message: "I enjoyed your portfolio.",
};

let ip = 0;
function post(body: unknown, headers: Record<string, string> = {}) {
  ip += 1;
  return POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-forwarded-for": `10.0.0.${ip}`,
        ...headers,
      },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
}

describe("POST /api/contact", () => {
  beforeEach(() => {
    configured = true;
    sendContactEmail.mockReset();
    sendContactEmail.mockResolvedValue();
  });

  it("refuses honestly when email isn't configured", async () => {
    configured = false;
    const response = await post(valid);
    expect(response.status).toBe(503);
    expect(sendContactEmail).not.toHaveBeenCalled();
  });

  it("sends a valid message", async () => {
    const response = await post(valid);
    expect(response.status).toBe(200);
    expect(sendContactEmail).toHaveBeenCalledWith(valid);
  });

  it("validates on the server", async () => {
    const response = await post({ ...valid, email: "nope" });
    expect(response.status).toBe(400);
    expect(sendContactEmail).not.toHaveBeenCalled();
  });

  it("rejects malformed JSON and other origins", async () => {
    expect((await post("{")).status).toBe(400);
    expect((await post(valid, { origin: "https://evil.example" })).status).toBe(
      403,
    );
  });

  it("drops honeypot submissions without sending", async () => {
    const response = await post({ ...valid, website: "spam" });
    expect(response.status).toBe(400);
    expect(sendContactEmail).not.toHaveBeenCalled();
  });

  it("reports a failed send instead of pretending", async () => {
    sendContactEmail.mockRejectedValue(new Error("down"));
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect((await post(valid)).status).toBe(502);
  });

  it("rate-limits repeated messages from one visitor", async () => {
    const headers = { "x-forwarded-for": "192.0.2.1" };
    const statuses = [];
    for (let i = 0; i < 6; i++)
      statuses.push((await post(valid, headers)).status);
    expect(statuses.slice(0, 5).every((s) => s === 200)).toBe(true);
    expect(statuses[5]).toBe(429);
  });
});
