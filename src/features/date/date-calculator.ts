import { DateTime } from "luxon";

export function getDayDifference(start: string, end: string) {
  const first = DateTime.fromISO(start, { zone: "utc" }).startOf("day");
  const second = DateTime.fromISO(end, { zone: "utc" }).startOf("day");
  if (!first.isValid || !second.isValid) return null;

  const days = second.diff(first, "days").days;
  return Number.isInteger(days) ? days : null;
}

export function getDateDifference(start: string, end: string) {
  const first = DateTime.fromISO(start, { zone: "utc" }).startOf("day");
  const second = DateTime.fromISO(end, { zone: "utc" }).startOf("day");
  if (!first.isValid || !second.isValid) return null;

  const [earlier, later] =
    first.toMillis() <= second.toMillis() ? [first, second] : [second, first];
  const combined = later.diff(earlier, ["years", "months", "days"]).toObject();
  return {
    totals: {
      days: Math.abs(second.diff(first, "days").days),
      months: Math.abs(second.diff(first, "months").months),
      years: Math.abs(second.diff(first, "years").years),
    },
    combined: {
      years: combined.years ?? 0,
      months: combined.months ?? 0,
      days: combined.days ?? 0,
    },
  };
}

export function offsetDate(
  date: string,
  amount: number,
  unit: "days" | "weeks" | "months",
) {
  const parsed = DateTime.fromISO(date, { zone: "utc" });
  if (!parsed.isValid || !Number.isInteger(amount)) return null;

  const result = parsed.plus({ [unit]: amount });
  return result.isValid ? result.toISODate() : null;
}
