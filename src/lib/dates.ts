import type { DateRange } from "@/types/content";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** "2024" → "2024", "2024-09" → "Sep 2024". Pure string handling, no time zones. */
function formatPartial(value: string): string {
  const [year, month] = value.split("-");
  const monthIndex = month ? Number(month) - 1 : -1;
  const name = MONTHS[monthIndex];
  return name ? `${name} ${year}` : (year ?? value);
}

/** Returns undefined when there are no dates, so nothing is shown. */
export function formatDateRange(
  range: DateRange | undefined,
): string | undefined {
  if (!range?.start && !range?.end) return undefined;
  const start = range.start ? formatPartial(range.start) : undefined;
  const end =
    range.end === "present"
      ? "Present"
      : range.end
        ? formatPartial(range.end)
        : undefined;
  if (start && end) return `${start} – ${end}`;
  return start ?? end;
}

/** "2026-03-01" → "1 Mar 2026". Unparseable values are returned unchanged. */
export function formatIsoDate(value: string): string {
  const [year, month, day] = value.split("-");
  const name = MONTHS[Number(month) - 1];
  if (!year || !name || !day) return value;
  return `${Number(day)} ${name} ${year}`;
}
