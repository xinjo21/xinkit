import { useState } from "react";
import { Field, TextInput } from "../../components/ui/form-controls";
import { PageHeading } from "../../components/ui/page-heading";
import { Panel } from "../../components/ui/panel";
import { calculateMegapixels } from "./megapixel-calculator";

export function MegapixelsPage() {
  const [width, setWidth] = useState("6000");
  const [height, setHeight] = useState("4000");
  const result = calculateMegapixels(Number(width), Number(height));

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <PageHeading
        description="Calculate image resolution, aspect ratio, and 300 DPI print size."
        path="photo/megapixels"
        title="Megapixel calculator"
      />
      <Panel className="space-y-6 p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Width (pixels)">
            <TextInput
              min={1}
              onChange={(event) => setWidth(event.target.value)}
              type="number"
              value={width}
            />
          </Field>
          <Field label="Height (pixels)">
            <TextInput
              min={1}
              onChange={(event) => setHeight(event.target.value)}
              type="number"
              value={height}
            />
          </Field>
        </div>
        {result ? (
          <dl className="grid gap-4 border-t border-xinkit-border pt-4 sm:grid-cols-3">
            <div>
              <dt className="text-xs text-xinkit-muted">Resolution</dt>
              <dd className="mt-1 text-lg font-medium text-terminal-blue">
                {result.megapixels.toLocaleString(undefined, {
                  maximumFractionDigits: 2,
                })}{" "}
                MP
              </dd>
            </div>
            <div>
              <dt className="text-xs text-xinkit-muted">Aspect ratio</dt>
              <dd className="mt-1 text-lg font-medium text-xinkit-text">
                {result.ratio}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-xinkit-muted">
                Print size at 300 DPI
              </dt>
              <dd className="mt-1 text-sm font-medium text-xinkit-text">
                {result.printWidthInches.toFixed(2)} ×{" "}
                {result.printHeightInches.toFixed(2)} in
              </dd>
            </div>
          </dl>
        ) : (
          <p aria-live="polite" className="text-xs text-xinkit-error">
            Enter positive whole-number pixel dimensions.
          </p>
        )}
      </Panel>
    </div>
  );
}
