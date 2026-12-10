import { DateTime } from "luxon";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import {
  Field,
  SelectInput,
  TextInput,
} from "../../components/ui/form-controls";
import { PageHeading } from "../../components/ui/page-heading";
import { Panel } from "../../components/ui/panel";
import {
  convertUnixTimestamp,
  convertZonedTime,
  getTimeZoneAbbreviation,
  getTimeZones,
} from "./time-conversion";

const localZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
const initialLocalTime = DateTime.now().toFormat("yyyy-MM-dd'T'HH:mm");

export function TimePage() {
  const [searchParams] = useSearchParams();
  const zones = useMemo(() => {
    const allZones = getTimeZones();
    return [...new Set(["UTC", localZone, ...allZones])];
  }, []);
  const [mode, setMode] = useState<"zones" | "timestamp">("zones");
  const [value, setValue] = useState(
    searchParams.get("value") ?? initialLocalTime,
  );
  const [sourceZone, setSourceZone] = useState(
    searchParams.get("from") ?? localZone,
  );
  const [targetZone, setTargetZone] = useState(searchParams.get("to") ?? "UTC");
  const [timestampUnit, setTimestampUnit] = useState<
    "seconds" | "milliseconds"
  >("seconds");
  const result =
    mode === "zones"
      ? convertZonedTime(value, sourceZone, targetZone)
      : convertUnixTimestamp(value, timestampUnit);
  const zoneOptions = useMemo(() => {
    const dateTime = DateTime.fromISO(value, { zone: sourceZone });
    const zoneDate =
      mode === "zones" && dateTime.isValid ? dateTime.toJSDate() : new Date();

    return zones.map((zone) => ({
      zone,
      abbreviation: getTimeZoneAbbreviation(zone, zoneDate),
    }));
  }, [mode, sourceZone, value, zones]);

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <PageHeading
        description="Convert between time zones and Unix timestamps, entirely offline."
        path="convert/time"
        title="Time conversion"
      />
      <Panel className="space-y-6 p-6">
        <div
          aria-label="Conversion mode"
          className="flex border-b border-xinkit-border"
          role="group"
        >
          <button
            aria-pressed={mode === "zones"}
            className={`flex-1 border-b-2 px-3 py-3 text-xs transition-colors ${
              mode === "zones"
                ? "border-terminal-blue text-terminal-blue"
                : "border-transparent text-xinkit-muted hover:text-xinkit-text"
            }`}
            onClick={() => setMode("zones")}
            type="button"
          >
            Time zones
          </button>
          <button
            aria-pressed={mode === "timestamp"}
            className={`flex-1 border-b-2 px-3 py-3 text-xs transition-colors ${
              mode === "timestamp"
                ? "border-terminal-blue text-terminal-blue"
                : "border-transparent text-xinkit-muted hover:text-xinkit-text"
            }`}
            onClick={() => setMode("timestamp")}
            type="button"
          >
            Unix timestamp
          </button>
        </div>
        {mode === "zones" ? (
          <>
            <Field label="Local date and time">
              <TextInput
                onChange={(event) => setValue(event.target.value)}
                type="datetime-local"
                value={value}
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="From time zone">
                <SelectInput
                  onChange={(event) => setSourceZone(event.target.value)}
                  value={sourceZone}
                >
                  {zoneOptions.map(({ zone, abbreviation }) => (
                    <option key={zone} value={zone}>
                      {abbreviation} · {zone.replaceAll("_", " ")}
                    </option>
                  ))}
                </SelectInput>
              </Field>
              <Field label="To time zone">
                <SelectInput
                  onChange={(event) => setTargetZone(event.target.value)}
                  value={targetZone}
                >
                  {zoneOptions.map(({ zone, abbreviation }) => (
                    <option key={zone} value={zone}>
                      {abbreviation} · {zone.replaceAll("_", " ")}
                    </option>
                  ))}
                </SelectInput>
              </Field>
            </div>
          </>
        ) : (
          <>
            <Field label="Unix timestamp">
              <TextInput
                inputMode="decimal"
                onChange={(event) => setValue(event.target.value)}
                type="number"
                value={value}
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Timestamp unit">
                <SelectInput
                  onChange={(event) =>
                    setTimestampUnit(
                      event.target.value as "seconds" | "milliseconds",
                    )
                  }
                  value={timestampUnit}
                >
                  <option value="seconds">Seconds</option>
                  <option value="milliseconds">Milliseconds</option>
                </SelectInput>
              </Field>
              <Field label="Display time zone">
                <SelectInput
                  onChange={(event) => setTargetZone(event.target.value)}
                  value={targetZone}
                >
                  {zoneOptions.map(({ zone, abbreviation }) => (
                    <option key={zone} value={zone}>
                      {abbreviation} · {zone.replaceAll("_", " ")}
                    </option>
                  ))}
                </SelectInput>
              </Field>
            </div>
          </>
        )}
        <div aria-live="polite" className="border-t border-xinkit-border pt-4">
          <p className="text-xs uppercase tracking-wide text-xinkit-muted">
            {mode === "zones" ? "Converted time" : "Date and time"}
          </p>
          <output className="mt-2 block text-lg font-medium text-terminal-blue">
            {result
              ? result.setZone(targetZone).toFormat("yyyy-LL-dd HH:mm:ss ZZZZ")
              : "Enter a valid date, time, or timestamp."}
          </output>
          {result && (
            <p className="mt-2 break-all text-xs text-xinkit-muted">
              Unix seconds: {Math.floor(result.toSeconds())} · milliseconds:{" "}
              {result.toMillis()}
            </p>
          )}
        </div>
      </Panel>
    </div>
  );
}
