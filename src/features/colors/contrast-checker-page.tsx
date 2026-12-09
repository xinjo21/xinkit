import { useState } from "react";
import { PageHeading } from "../../components/ui/page-heading";
import { Panel } from "../../components/ui/panel";
import { ColorField } from "./color-field";
import { getContrastResult } from "./color-utils";

function ContrastStatus({ label, passes }: { label: string; passes: boolean }) {
  return (
    <li className="flex items-center justify-between gap-3 border-b border-xinkit-border py-2 last:border-0">
      <span className="text-xs text-xinkit-muted">{label}</span>
      <span
        className={
          passes
            ? "text-xs font-medium text-terminal-blue"
            : "text-xs font-medium text-xinkit-warning"
        }
      >
        {passes ? "Pass" : "Fail"}
      </span>
    </li>
  );
}

export function ContrastCheckerPage() {
  const [foreground, setForeground] = useState("#FFFFFF");
  const [background, setBackground] = useState("#18191B");
  const contrast = getContrastResult(foreground, background);

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <PageHeading
        description="Check text and background colors against WCAG contrast ratios."
        path="utils/contrast"
        title="Contrast checker"
      />
      <Panel className="space-y-6 p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <ColorField
            label="Text color"
            onChange={setForeground}
            value={foreground}
          />
          <ColorField
            label="Background color"
            onChange={setBackground}
            value={background}
          />
        </div>
        {contrast ? (
          <div className="grid gap-5 border-t border-xinkit-border pt-5 sm:grid-cols-2 sm:items-start">
            <div className="border border-xinkit-border bg-xinkit-raised p-4">
              <p className="text-xs text-xinkit-muted">Contrast ratio</p>
              <output className="mt-2 block text-2xl font-medium text-terminal-blue">
                {contrast.ratio.toFixed(2)}:1
              </output>
            </div>
            <ul aria-label="WCAG contrast results">
              <ContrastStatus
                label="AA normal text (4.5:1)"
                passes={contrast.aaNormal}
              />
              <ContrastStatus
                label="AA large text (3:1)"
                passes={contrast.aaLarge}
              />
              <ContrastStatus
                label="AAA normal text (7:1)"
                passes={contrast.aaaNormal}
              />
              <ContrastStatus
                label="AAA large text (4.5:1)"
                passes={contrast.aaaLarge}
              />
            </ul>
          </div>
        ) : (
          <p aria-live="polite" className="text-xs text-xinkit-error">
            Enter valid HEX values for both colors.
          </p>
        )}
      </Panel>
    </div>
  );
}
