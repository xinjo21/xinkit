import { useState } from "react";
import { DateTime } from "luxon";
import {
  Field,
  SelectInput,
  TextInput,
} from "../../components/ui/form-controls";
import { PageHeading } from "../../components/ui/page-heading";
import { Panel } from "../../components/ui/panel";
import { getDayDifference, offsetDate } from "./date-calculator";

export function DatePage() {
  const today = DateTime.now().toISODate() ?? "";
  const [mode, setMode] = useState<"difference" | "offset">("difference");
  const [start, setStart] = useState(today);
  const [end, setEnd] = useState(today);
  const [amount, setAmount] = useState("7");
  const [unit, setUnit] = useState<"days" | "weeks" | "months">("days");
  const difference = getDayDifference(start, end);
  const shifted = offsetDate(start, Number(amount), unit);

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <PageHeading
        description="Find the distance between dates or calculate a date offset."
        path="utils/date"
        title="Date calculator"
      />
      <Panel className="space-y-6 p-6">
        <div className="flex gap-2" role="group" aria-label="Calculation mode">
          <button
            aria-pressed={mode === "difference"}
            className="min-h-9 border border-xinkit-border px-3 text-xs text-xinkit-text aria-pressed:border-terminal-blue aria-pressed:text-terminal-blue"
            onClick={() => setMode("difference")}
            type="button"
          >
            Difference
          </button>
          <button
            aria-pressed={mode === "offset"}
            className="min-h-9 border border-xinkit-border px-3 text-xs text-xinkit-text aria-pressed:border-terminal-blue aria-pressed:text-terminal-blue"
            onClick={() => setMode("offset")}
            type="button"
          >
            Add or subtract
          </button>
        </div>
        <div
          className={`grid gap-4 ${mode === "offset" ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}
        >
          <Field label={mode === "difference" ? "Start date" : "Starting date"}>
            <TextInput
              onChange={(event) => setStart(event.target.value)}
              type="date"
              value={start}
            />
          </Field>
          {mode === "difference" ? (
            <Field label="End date">
              <TextInput
                onChange={(event) => setEnd(event.target.value)}
                type="date"
                value={end}
              />
            </Field>
          ) : (
            <>
              <Field label="Amount (negative to subtract)">
                <TextInput
                  onChange={(event) => setAmount(event.target.value)}
                  type="number"
                  value={amount}
                />
              </Field>
              <Field label="Unit">
                <SelectInput
                  onChange={(event) =>
                    setUnit(event.target.value as "days" | "weeks" | "months")
                  }
                  value={unit}
                >
                  <option value="days">Days</option>
                  <option value="weeks">Weeks</option>
                  <option value="months">Months</option>
                </SelectInput>
              </Field>
            </>
          )}
        </div>
        <div aria-live="polite" className="border-t border-xinkit-border pt-5">
          <p className="text-xs uppercase tracking-wide text-xinkit-muted">
            {mode === "difference"
              ? "Calendar day difference"
              : "Calculated date"}
          </p>
          <output className="mt-2 block text-xl font-medium text-terminal-blue">
            {mode === "difference"
              ? difference === null
                ? "Enter valid dates"
                : `${Math.abs(difference).toLocaleString()} day${Math.abs(difference) === 1 ? "" : "s"}${difference < 0 ? " earlier" : ""}`
              : (shifted ?? "Enter a valid date and whole-number amount")}
          </output>
          {mode === "difference" && difference !== null && (
            <p className="mt-1 text-xs text-xinkit-muted">
              {difference < 0
                ? "The end date is before the start date."
                : "The end date is on or after the start date."}
            </p>
          )}
        </div>
      </Panel>
    </div>
  );
}
