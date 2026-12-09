import { Field, TextInput } from "../../components/ui/form-controls";
import { normalizeHex } from "./color-utils";

type ColorFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

export function ColorField({ label, value, onChange }: ColorFieldProps) {
  const normalized = normalizeHex(value);

  return (
    <Field label={label}>
      <div className="flex gap-3">
        <TextInput
          autoCapitalize="characters"
          autoComplete="off"
          className="min-w-0 flex-1"
          maxLength={7}
          onChange={(event) => onChange(event.target.value)}
          spellCheck={false}
          value={value}
        />
        <input
          aria-label={`${label} color picker`}
          className="h-10 w-16 shrink-0 cursor-pointer border border-xinkit-border bg-xinkit-raised p-1"
          disabled={!normalized}
          onChange={(event) => onChange(event.target.value.toUpperCase())}
          type="color"
          value={normalized ?? "#000000"}
        />
      </div>
      {!normalized && (
        <span className="block text-xs text-xinkit-error">
          Enter a 3- or 6-digit HEX color.
        </span>
      )}
    </Field>
  );
}
