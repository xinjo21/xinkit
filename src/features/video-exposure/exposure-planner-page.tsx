import { useState } from "react";
import {
  Field,
  SelectInput,
  TextInput,
} from "../../components/ui/form-controls";
import { PageHeading } from "../../components/ui/page-heading";
import { Panel } from "../../components/ui/panel";
import {
  calculateExposurePlan,
  type ExposureSettings,
  type ShutterMode,
} from "./exposure-planner";

type ExposureInputSettings = Record<keyof ExposureSettings, string>;

function ExposureFields({
  heading,
  settings,
  onChange,
  shutterLabel,
}: {
  heading: string;
  settings: ExposureInputSettings;
  onChange: (settings: ExposureInputSettings) => void;
  shutterLabel: string;
}) {
  return (
    <fieldset className="space-y-4">
      <legend className="mb-3 text-sm font-medium text-xinkit-text">
        {heading}
      </legend>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="ISO">
          <TextInput
            min="1"
            onChange={(event) =>
              onChange({ ...settings, iso: event.target.value })
            }
            type="number"
            value={settings.iso}
          />
        </Field>
        <Field label="Aperture (f/)">
          <TextInput
            min="0.1"
            onChange={(event) =>
              onChange({ ...settings, aperture: event.target.value })
            }
            step="0.1"
            type="number"
            value={settings.aperture}
          />
        </Field>
        <Field label={shutterLabel}>
          <TextInput
            min="0.1"
            onChange={(event) =>
              onChange({ ...settings, shutter: event.target.value })
            }
            step="any"
            type="number"
            value={settings.shutter}
          />
        </Field>
      </div>
    </fieldset>
  );
}

export function ExposurePlannerPage() {
  const [mode, setMode] = useState<ShutterMode>("angle");
  const [frameRate, setFrameRate] = useState("24");
  const [scene, setScene] = useState<ExposureInputSettings>({
    iso: "800",
    aperture: "5.6",
    shutter: "180",
  });
  const [desired, setDesired] = useState<ExposureInputSettings>({
    iso: "800",
    aperture: "2.8",
    shutter: "180",
  });
  const shutterLabel =
    mode === "angle" ? "Shutter angle (°)" : "Shutter time (seconds)";
  const valid =
    [scene, desired].every(
      ({ iso, aperture, shutter }) =>
        iso.trim() !== "" &&
        Number.isFinite(Number(iso)) &&
        Number(iso) > 0 &&
        aperture.trim() !== "" &&
        Number.isFinite(Number(aperture)) &&
        Number(aperture) > 0 &&
        shutter.trim() !== "" &&
        Number.isFinite(Number(shutter)) &&
        Number(shutter) > 0,
    ) &&
    frameRate.trim() !== "" &&
    Number.isFinite(Number(frameRate)) &&
    Number(frameRate) > 0;
  const plan = valid
    ? calculateExposurePlan(
        {
          iso: Number(scene.iso),
          aperture: Number(scene.aperture),
          shutter: Number(scene.shutter),
        },
        {
          iso: Number(desired.iso),
          aperture: Number(desired.aperture),
          shutter: Number(desired.shutter),
        },
        mode,
        Number(frameRate),
      )
    : null;

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      <PageHeading
        description="Compare exposure settings and estimate ND strength locally. This is an exposure-equivalence planner, not a camera-specific auto-exposure simulator."
        path="video/exposure"
        title="Exposure planner"
      />
      <Panel className="space-y-6 p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Shutter input">
            <SelectInput
              onChange={(event) => setMode(event.target.value as ShutterMode)}
              value={mode}
            >
              <option value="angle">Shutter angle</option>
              <option value="speed">Shutter speed (seconds)</option>
            </SelectInput>
          </Field>
          <Field label="Frame rate (fps)">
            <TextInput
              min="0.1"
              onChange={(event) => setFrameRate(event.target.value)}
              step="any"
              type="number"
              value={frameRate}
            />
          </Field>
        </div>
        <p className="text-xs leading-relaxed text-xinkit-muted">
          Shutter angle converts to exposure time using frame rate. For example,
          180° at 24 fps is 1/48 second.
        </p>
        <ExposureFields
          heading="Metered scene (without ND)"
          onChange={setScene}
          settings={scene}
          shutterLabel={shutterLabel}
        />
        <div className="border-t border-xinkit-border pt-5">
          <ExposureFields
            heading="Desired settings"
            onChange={setDesired}
            settings={desired}
            shutterLabel={shutterLabel}
          />
        </div>
        <section
          aria-live="polite"
          className="space-y-3 border border-xinkit-border bg-xinkit-raised p-4"
        >
          <h2 className="text-sm font-medium text-xinkit-text">
            ND filter estimate
          </h2>
          {!plan ? (
            <p className="text-xs text-xinkit-muted">
              Enter positive values for every exposure setting.
            </p>
          ) : plan.nearestFilter ? (
            <>
              <p className="text-lg font-semibold text-terminal-blue">
                {plan.ndStops.toFixed(2)} stops · {plan.nearestFilter.label}
              </p>
              <p className="text-xs text-xinkit-muted">
                Nearest common filter: ND {plan.nearestFilter.density} density (
                {plan.nearestFilter.stops} stops). The exact estimate may fall
                between standard filters.
              </p>
            </>
          ) : plan.ndStops >= -0.5 ? (
            <p className="text-lg font-semibold text-terminal-blue">
              No ND filter needed
            </p>
          ) : (
            <p className="text-xs text-xinkit-muted">
              The desired settings need {Math.abs(plan.ndStops).toFixed(2)} more
              stops of exposure; an ND filter would reduce exposure further.
            </p>
          )}
        </section>
      </Panel>
    </div>
  );
}
