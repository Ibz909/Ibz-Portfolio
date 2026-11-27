import { describe, expect, it } from "vitest";
import { profile } from "@/data/profile";
import { buildAboutMeSource } from "./about-me-code";

describe("buildAboutMeSource", () => {
  it("produces the profile's facts as a TypeScript object literal", () => {
    const source = buildAboutMeSource(profile.aboutMeCode);
    expect(source.startsWith("const me = {")).toBe(true);
    expect(source.endsWith("};")).toBe(true);
    expect(source).toContain(`role: "${profile.aboutMeCode.role}",`);
    for (const item of profile.aboutMeCode.focus)
      expect(source).toContain(`"${item}",`);
  });

  it("escapes quotes so the code stays valid", () => {
    const source = buildAboutMeSource({
      role: 'Say "hi"',
      focus: [],
      mindset: "x",
    });
    expect(source).toContain('role: "Say \\"hi\\"",');
  });
});
