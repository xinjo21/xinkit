import { useState } from "react";
import {
  Field,
  SelectInput,
  TextInput,
} from "../../components/ui/form-controls";
import { PageHeading } from "../../components/ui/page-heading";
import { Panel } from "../../components/ui/panel";
import { convertUnit, getUnits, unitMeasures } from "./unit-conversion";
import type convert from "convert-units";
import { useSearchParams } from "react-router";

export function UnitsPage() {
  const [searchParams] = useSearchParams();
  const initialFrom = searchParams.get("from") ?? "m";
  const initialTo = searchParams.get("to") ?? "ft";
  const [measure, setMeasure] = useState<convert.Measure>(
    () =>
      unitMeasures.find(({ value }) => {
        const units = getUnits(value);
        return (
          units.some((unit) => unit.abbr === initialFrom) &&
          units.some((unit) => unit.abbr === initialTo)
        );
      })?.value ?? "length",
  );
  const [value, setValue] = useState(searchParams.get("value") ?? "1");
  const [from, setFrom] = useState<convert.Unit>(initialFrom as convert.Unit);
  const [to, setTo] = useState<convert.Unit>(initialTo as convert.Unit);
  const units = getUnits(measure);
  const fromUnit = units.some((unit) => unit.abbr === from)
    ? from
    : units[0].abbr;
  const toUnit = units.some((unit) => unit.abbr === to)
    ? to
    : (units.find((unit) => unit.abbr !== fromUnit) ?? units[0]).abbr;
  const numericValue = Number(value);
  const result =
    value.trim() !== "" && Number.isFinite(numericValue)
      ? convertUnit(numericValue, fromUnit, toUnit)
      : null;

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <PageHeading
        description="Convert measurements locally across common unit systems."
        path="convert/units"
        title="Unit conversion"
      />
      <Panel className="space-y-6 p-6">
        <Field label="Measurement">
          <SelectInput
            onChange={(event) => {
              const nextMeasure = event.target.value as convert.Measure;
              const nextUnits = getUnits(nextMeasure);
              setMeasure(nextMeasure);
              setFrom(nextUnits[0].abbr);
              setTo((nextUnits[1] ?? nextUnits[0]).abbr);
            }}
            value={measure}
          >
            {unitMeasures.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </SelectInput>
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="From">
            <SelectInput
              onChange={(event) => setFrom(event.target.value as convert.Unit)}
              value={fromUnit}
            >
              {units.map((unit) => (
                <option key={unit.abbr} value={unit.abbr}>
                  {unit.plural} ({unit.abbr})
                </option>
              ))}
            </SelectInput>
          </Field>
          <Field label="To">
            <SelectInput
              onChange={(event) => setTo(event.target.value as convert.Unit)}
              value={toUnit}
            >
              {units.map((unit) => (
                <option key={unit.abbr} value={unit.abbr}>
                  {unit.plural} ({unit.abbr})
                </option>
              ))}
            </SelectInput>
          </Field>
        </div>
        <div className="space-y-4 border-t border-xinkit-border pt-5">
          <Field label="Value">
            <TextInput
              inputMode="decimal"
              onChange={(event) => setValue(event.target.value)}
              type="number"
              value={value}
            />
          </Field>
          <div
            aria-live="polite"
            className="min-h-16 border border-xinkit-border bg-xinkit-raised px-3 py-2"
          >
            <p className="mb-2 text-xs text-xinkit-muted">Result</p>
            <output className="block break-all text-lg font-medium text-terminal-blue">
              {result === null
                ? "Enter a valid value"
                : result.toLocaleString()}
              {result !== null && (
                <span className="ml-2 text-xs text-xinkit-muted">{toUnit}</span>
              )}
            </output>
          </div>
        </div>
      </Panel>
    </div>
  );
}
