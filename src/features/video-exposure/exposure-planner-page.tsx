import { useState } from "react";
import {
  Field,
  SelectInput,
  TextInput,
} from "../../components/ui/form-controls";
import { PageHeading } from "../../components/ui/page-heading";
import { Panel } from "../../components/ui/panel";
import {
  formatShutterTime,
  getNearestNdFilter,
  ndStopsForShutterChange,
  parseShutterTime,
  shutterTimeFromAngle,
  shutterTimeWithNd,
  type NdCalculationMode,
} from "./exposure-planner";

function isPositiveNumber(value: string) {
  return (
    value.trim() !== "" && Number.isFinite(Number(value)) && Number(value) > 0
  );
}

function NumericField({
  label,
  value,
  onChange,
  min = "0.001",
  type = "number",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  min?: string;
  type?: "number" | "text";
}) {
  return (
    <Field label={label}>
      <TextInput
        onChange={(event) => onChange(event.target.value)}
        placeholder={type === "text" ? "1/1000 or 2 s" : undefined}
        {...(type === "number" ? { min, step: "any" } : {})}
        type={type}
        value={value}
      />
    </Field>
  );
}

export function ExposurePlannerPage() {
  const [ndMode, setNdMode] = useState<NdCalculationMode>("shutter-from-nd");
  const [baseShutter, setBaseShutter] = useState("1/48");
  const [ndStops, setNdStops] = useState("3");
  const [targetShutter, setTargetShutter] = useState("1/6");
  const baseShutterTime = parseShutterTime(baseShutter);
  const targetShutterTime = parseShutterTime(targetShutter);
  const validBaseShutter = baseShutterTime !== null;
  const ndInputIsValid =
    validBaseShutter &&
    (ndMode === "shutter-from-nd"
      ? ndStops.trim() !== "" &&
        Number.isFinite(Number(ndStops)) &&
        Number(ndStops) >= 0
      : targetShutterTime !== null);
  const calculatedNdStops =
    ndInputIsValid &&
    ndMode === "nd-from-shutter" &&
    baseShutterTime !== null &&
    targetShutterTime !== null
      ? ndStopsForShutterChange(baseShutterTime, targetShutterTime)
      : null;
  const calculatedShutter =
    ndInputIsValid && ndMode === "shutter-from-nd" && baseShutterTime !== null
      ? shutterTimeWithNd(baseShutterTime, Number(ndStops))
      : null;
  const ndResultIsValid =
    (calculatedNdStops === null || Number.isFinite(calculatedNdStops)) &&
    (calculatedShutter === null ||
      (Number.isFinite(calculatedShutter) && calculatedShutter > 0));

  const [frameRate, setFrameRate] = useState("24");
  const [shutterAngle, setShutterAngle] = useState("180");
  const videoShutterIsValid =
    isPositiveNumber(frameRate) && isPositiveNumber(shutterAngle);
  const videoShutter = videoShutterIsValid
    ? shutterTimeFromAngle(Number(shutterAngle), Number(frameRate))
    : null;
  const videoShutterResultIsValid =
    videoShutter !== null && Number.isFinite(videoShutter) && videoShutter > 0;

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      <PageHeading
        description="Calculate ND filter adjustments and video shutter speeds."
        path="video/exposure"
        title="Exposure calculator"
      />

      <Panel className="space-y-6 p-5 sm:p-6">
        <div className="space-y-2">
          <h2 className="text-sm font-medium text-xinkit-text">
            ND filter calculation
          </h2>
          <p className="text-xs leading-relaxed text-xinkit-muted">
            Calculate a longer shutter time from an ND filter, or calculate the
            ND strength needed for a target shutter time.
          </p>
        </div>
        <Field label="Calculate">
          <SelectInput
            onChange={(event) =>
              setNdMode(event.target.value as NdCalculationMode)
            }
            value={ndMode}
          >
            <option value="shutter-from-nd">
              Shutter time from ND strength
            </option>
            <option value="nd-from-shutter">
              ND strength from shutter times
            </option>
          </SelectInput>
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <NumericField
            label="Shutter without ND"
            onChange={setBaseShutter}
            type="text"
            value={baseShutter}
          />
          {ndMode === "shutter-from-nd" ? (
            <NumericField
              label="ND filter strength (stops)"
              min="0"
              onChange={setNdStops}
              value={ndStops}
            />
          ) : (
            <NumericField
              label="Target shutter with ND"
              onChange={setTargetShutter}
              type="text"
              value={targetShutter}
            />
          )}
        </div>
        <section
          aria-live="polite"
          className="space-y-2 border border-xinkit-border bg-xinkit-raised p-4"
        >
          <h3 className="text-xs font-medium text-xinkit-text">ND result</h3>
          {!ndInputIsValid || !ndResultIsValid ? (
            <p className="text-xs text-xinkit-muted">
              Enter positive finite shutter times and a non-negative ND
              strength.
            </p>
          ) : ndMode === "shutter-from-nd" && calculatedShutter !== null ? (
            <p className="text-sm font-semibold text-terminal-blue">
              {formatShutterTime(calculatedShutter)} with {Number(ndStops)}{" "}
              stops of ND
            </p>
          ) : calculatedNdStops !== null && calculatedNdStops >= 0 ? (
            <div className="space-y-1">
              <p className="text-sm font-semibold text-terminal-blue">
                {calculatedNdStops.toFixed(2)} stops of ND · approximately ND{" "}
                {(calculatedNdStops * 0.3).toFixed(2)} density
              </p>
              {calculatedNdStops >= 0.5 && (
                <p className="text-xs text-xinkit-muted">
                  Nearest common filter:{" "}
                  {getNearestNdFilter(calculatedNdStops).label}.
                </p>
              )}
            </div>
          ) : (
            <p className="text-xs text-xinkit-muted">
              The target shutter time is{" "}
              {Math.abs(calculatedNdStops ?? 0).toFixed(2)} stops faster. An ND
              filter cannot increase exposure.
            </p>
          )}
        </section>
      </Panel>

      <Panel className="space-y-6 p-5 sm:p-6">
        <div className="space-y-2">
          <h2 className="text-sm font-medium text-xinkit-text">
            Video shutter speed
          </h2>
          <p className="text-xs leading-relaxed text-xinkit-muted">
            Calculate shutter time from frame rate and shutter angle.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <NumericField
            label="Frame rate (fps)"
            onChange={setFrameRate}
            value={frameRate}
          />
          <NumericField
            label="Shutter angle (degrees)"
            onChange={setShutterAngle}
            value={shutterAngle}
          />
        </div>
        <section
          aria-live="polite"
          className="space-y-2 border border-xinkit-border bg-xinkit-raised p-4"
        >
          <h3 className="text-xs font-medium text-xinkit-text">
            Calculated shutter speed
          </h3>
          {!videoShutterResultIsValid || videoShutter === null ? (
            <p className="text-xs text-xinkit-muted">
              Enter positive finite values for frame rate and shutter angle.
            </p>
          ) : (
            <p className="text-sm font-semibold text-terminal-blue">
              {formatShutterTime(videoShutter)}
            </p>
          )}
        </section>
      </Panel>
    </div>
  );
}
