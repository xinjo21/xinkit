import { useState } from "react";
import { DateTime } from "luxon";
import {
  Field,
  SelectInput,
  TextInput,
} from "../../components/ui/form-controls";
import { PageHeading } from "../../components/ui/page-heading";
import { Panel } from "../../components/ui/panel";
import {
  getDateDifference,
  getDayDifference,
  offsetDate,
} from "./date-calculator";
import { useSearchParams } from "react-router";

export function DatePage() {
  const [searchParams] = useSearchParams();
  const today = DateTime.now().toISODate() ?? "";
  const [mode, setMode] = useState<"difference" | "offset">(
    searchParams.get("mode") === "offset" ? "offset" : "difference",
  );
  const [start, setStart] = useState(searchParams.get("start") ?? today);
  const [end, setEnd] = useState(searchParams.get("end") ?? today);
  const [amount, setAmount] = useState("7");
  const [unit, setUnit] = useState<"days" | "weeks" | "months">("days");
  const difference = getDayDifference(start, end);
  const dateDifference = getDateDifference(start, end);
  const shifted = offsetDate(start, Number(amount), unit);
  const combinedParts = dateDifference
    ? (
        [
          [dateDifference.combined.years, "year"],
          [dateDifference.combined.months, "month"],
          [dateDifference.combined.days, "day"],
        ] as const
      )
        .filter(([value]) => value > 0)
        .map(([value, label]) => `${value} ${label}${value === 1 ? "" : "s"}`)
    : [];

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <PageHeading
        description="Find the distance between dates or calculate a date offset."
        path="utils/date"
        title="Date calculator"
      />
      <Panel className="space-y-6 p-6">
        <div
          aria-label="Calculation mode"
          className="flex border-b border-xinkit-border"
          role="group"
        >
          <button
            aria-pressed={mode === "difference"}
            className={`flex-1 border-b-2 px-3 py-3 text-xs transition-colors ${
              mode === "difference"
                ? "border-terminal-blue text-terminal-blue"
                : "border-transparent text-xinkit-muted hover:text-xinkit-text"
            }`}
            onClick={() => setMode("difference")}
            type="button"
          >
            Difference
          </button>
          <button
            aria-pressed={mode === "offset"}
            className={`flex-1 border-b-2 px-3 py-3 text-xs transition-colors ${
              mode === "offset"
                ? "border-terminal-blue text-terminal-blue"
                : "border-transparent text-xinkit-muted hover:text-xinkit-text"
            }`}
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
              ? "Date difference totals"
              : "Calculated date"}
          </p>
          {mode === "difference" ? (
            difference === null || dateDifference === null ? (
              <output className="mt-2 block text-xl font-medium text-terminal-blue">
                Enter valid dates
              </output>
            ) : (
              <div className="mt-3 space-y-4">
                <div>
                  <p className="text-xs text-xinkit-muted">
                    Combined difference
                  </p>
                  <output className="mt-1 block text-lg font-medium text-terminal-blue">
                    {combinedParts.join(", ") || "0 days"}
                  </output>
                </div>
                <div className="space-y-2 border-t border-xinkit-border pt-4">
                  <p className="text-xs text-xinkit-muted">Totals</p>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <p className="text-xs text-xinkit-muted">Total years</p>
                      <output className="mt-1 block text-lg font-medium text-terminal-blue">
                        {dateDifference.totals.years.toLocaleString(undefined, {
                          maximumFractionDigits: 2,
                        })}
                      </output>
                    </div>
                    <div>
                      <p className="text-xs text-xinkit-muted">Total months</p>
                      <output className="mt-1 block text-lg font-medium text-terminal-blue">
                        {dateDifference.totals.months.toLocaleString(
                          undefined,
                          { maximumFractionDigits: 2 },
                        )}
                      </output>
                    </div>
                    <div>
                      <p className="text-xs text-xinkit-muted">Total days</p>
                      <output className="mt-1 block text-lg font-medium text-terminal-blue">
                        {dateDifference.totals.days.toLocaleString()}
                      </output>
                    </div>
                  </div>
                </div>
              </div>
            )
          ) : (
            <output className="mt-2 block text-xl font-medium text-terminal-blue">
              {shifted ?? "Enter a valid date and whole-number amount"}
            </output>
          )}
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
