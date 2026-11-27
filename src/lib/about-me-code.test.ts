import { describe, expect, it } from "vitest";
import { buildAboutMeSource, getAboutMeFacts } from "./about-me-code";

describe("about-me code", () => {
  it("lists confirmed facts in order, derived from site data", () => {
    const facts = getAboutMeFacts();
    expect(facts.map((fact) => fact.key)).toEqual([
      "degree",
      "stack",
      "learning",
      "mindset",
      "openTo",
    ]);
    expect(facts[0]?.value).toBe(
      "BSc Computer Science, De Montfort University",
    );
    expect(facts[2]?.value).toBe("Next.js");
  });

  it("produces a valid TypeScript object literal", () => {
    const source = buildAboutMeSource([
      { key: "role", label: "Role", value: "Developer" },
      { key: "stack", label: "Stack", value: ["React", "TypeScript"] },
    ]);
    expect(source).toBe(
      'const me = {\n  role: "Developer",\n  stack: ["React", "TypeScript"],\n};',
    );
  });

  it("escapes quotes so the code stays valid", () => {
    const source = buildAboutMeSource([
      { key: "role", label: "Role", value: 'Say "hi"' },
    ]);
    expect(source).toContain('role: "Say \\"hi\\"",');
  });
});
