import { describe, expect, it } from "vitest";
import { formatDateRange } from "./dates";

describe("formatDateRange", () => {
  it("hides missing dates", () => {
    expect(formatDateRange(undefined)).toBeUndefined();
    expect(formatDateRange({})).toBeUndefined();
  });

  it("formats years, months and present", () => {
    expect(formatDateRange({ start: "2021", end: "2024" })).toBe("2021 – 2024");
    expect(formatDateRange({ start: "2024-09", end: "present" })).toBe(
      "Sep 2024 – Present",
    );
    expect(formatDateRange({ end: "2024-06" })).toBe("Jun 2024");
  });
});
