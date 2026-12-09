import { DateTime } from "luxon";

export function getDayDifference(start: string, end: string) {
  const first = DateTime.fromISO(start, { zone: "utc" }).startOf("day");
  const second = DateTime.fromISO(end, { zone: "utc" }).startOf("day");
  if (!first.isValid || !second.isValid) return null;

  const days = second.diff(first, "days").days;
  return Number.isInteger(days) ? days : null;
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
