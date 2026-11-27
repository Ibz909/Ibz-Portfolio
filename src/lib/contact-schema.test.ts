import { describe, expect, it } from "vitest";
import { contactSchema } from "./contact-schema";

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  subject: "Hello",
  message: "I'd like to talk about a role.",
};

describe("contactSchema", () => {
  it("accepts a valid message and trims whitespace", () => {
    const result = contactSchema.safeParse({ ...valid, name: "  Ada  " });
    expect(result.success).toBe(true);
    expect(result.data?.name).toBe("Ada");
  });

  it("rejects missing fields, bad email and short messages", () => {
    const result = contactSchema.safeParse({
      name: "",
      email: "nope",
      subject: "",
      message: "hi",
    });
    expect(result.success).toBe(false);
    const fields = result.error?.issues.map((issue) => issue.path[0]);
    expect(fields).toEqual(
      expect.arrayContaining(["name", "email", "subject", "message"]),
    );
  });

  it("rejects over-long messages and a filled honeypot", () => {
    expect(
      contactSchema.safeParse({ ...valid, message: "x".repeat(5001) }).success,
    ).toBe(false);
    expect(contactSchema.safeParse({ ...valid, website: "spam" }).success).toBe(
      false,
    );
  });
});
