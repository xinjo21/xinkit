import { useState } from "react";
import { PageHeading } from "../../components/ui/page-heading";
import { Panel } from "../../components/ui/panel";
import { ColorField } from "./color-field";
import { getColorPalettes } from "./color-utils";

function PaletteSection({
  colors,
  title,
  description,
}: {
  colors: string[];
  title: string;
  description: string;
}) {
  return (
    <section aria-label={title} className="space-y-3">
      <div>
        <h3 className="text-xs font-medium text-xinkit-text">{title}</h3>
        <p className="mt-1 text-xs text-xinkit-muted">{description}</p>
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {colors.map((color, index) => (
          <li
            className="flex items-center gap-3 border border-xinkit-border bg-xinkit-raised p-2"
            key={`${color}-${index}`}
          >
            <input
              aria-label={`${title} color ${color}`}
              className="size-10 shrink-0 cursor-default border border-xinkit-border bg-xinkit-raised p-1"
              readOnly
              type="color"
              value={color}
            />
            <span className="font-mono text-xs text-xinkit-text">{color}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ColorsPage() {
  const [baseHex, setBaseHex] = useState("#315FA8");
  const palettes = getColorPalettes(baseHex);

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <PageHeading
        description="Generate related color palettes from a HEX color."
        path="utils/colors"
        title="Color generator"
      />
      <Panel className="space-y-6 p-6">
        <section aria-labelledby="base-color-heading" className="space-y-4">
          <h2
            className="text-xs font-medium uppercase tracking-wide text-terminal-blue"
            id="base-color-heading"
          >
            Base color
          </h2>
          <ColorField label="HEX color" onChange={setBaseHex} value={baseHex} />
        </section>

        {palettes && (
          <section
            aria-labelledby="palettes-heading"
            className="space-y-6 border-t border-xinkit-border pt-5"
          >
            <h2
              className="text-xs font-medium uppercase tracking-wide text-terminal-blue"
              id="palettes-heading"
            >
              Generated palettes
            </h2>
            <PaletteSection
              colors={palettes.analogous}
              description="Colors beside the base hue on the color wheel."
              title="Analogous"
            />
            <PaletteSection
              colors={palettes.complementary}
              description="The base color and its opposite hue."
              title="Complementary"
            />
            <PaletteSection
              colors={palettes.goldenAngle}
              description="Hues rotated by the golden angle (about 137.5°) from the base."
              title="Golden-angle"
            />
            <PaletteSection
              colors={palettes.shades}
              description="The base hue at increasing lightness levels."
              title="Shades"
            />
          </section>
        )}
      </Panel>
    </div>
  );
}
