import { describe, expect, it } from "vitest";
import { formatDateRange, formatIsoDate } from "./dates";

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

describe("formatIsoDate", () => {
  it("formats ISO dates without time zones", () => {
    expect(formatIsoDate("2026-03-01")).toBe("1 Mar 2026");
    expect(formatIsoDate("2026-12-31")).toBe("31 Dec 2026");
  });

  it("returns unparseable values unchanged", () => {
    expect(formatIsoDate("soon")).toBe("soon");
  });
});
