import { DateTime } from "luxon";

export function convertZonedTime(
  value: string,
  sourceZone: string,
  targetZone: string,
) {
  const source = DateTime.fromISO(value, { zone: sourceZone });
  return source.isValid ? source.setZone(targetZone) : null;
}

export function convertUnixTimestamp(
  value: string,
  unit: "seconds" | "milliseconds",
) {
  const timestamp = Number(value);
  if (value.trim() === "" || !Number.isFinite(timestamp)) return null;

  const dateTime =
    unit === "seconds"
      ? DateTime.fromSeconds(timestamp, { zone: "utc" })
      : DateTime.fromMillis(timestamp, { zone: "utc" });
  return dateTime.isValid ? dateTime : null;
}

export function getTimeZones() {
  return typeof Intl.supportedValuesOf === "function"
    ? Intl.supportedValuesOf("timeZone")
    : [
        "UTC",
        "America/Los_Angeles",
        "America/New_York",
        "Europe/London",
        "Asia/Tokyo",
      ];
}

export function getTimeZoneAbbreviation(zone: string, date: Date) {
  return (
    new Intl.DateTimeFormat("en-US", {
      timeZone: zone,
      timeZoneName: "short",
    })
      .formatToParts(date)
      .find((part) => part.type === "timeZoneName")?.value ?? zone
  );
}
