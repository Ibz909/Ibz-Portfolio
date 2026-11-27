import { describe, expect, it } from "vitest";
import { personJsonLd, serializeJsonLd } from "./structured-data";

describe("structured data", () => {
  it("describes the person with public links only", () => {
    const person = personJsonLd();
    expect(person["@type"]).toBe("Person");
    expect(person.sameAs.every((url) => url.startsWith("https://"))).toBe(true);
    expect(JSON.stringify(person)).not.toMatch(/@\w+\.\w+/);
  });

  it("escapes characters that could close the script tag", () => {
    expect(serializeJsonLd({ a: "</script>" })).not.toContain("</script>");
  });
});
