import { useState } from "react";
import { Check, Copy, RefreshCw } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Field, TextInput } from "../../components/ui/form-controls";
import { PageHeading } from "../../components/ui/page-heading";
import { Panel } from "../../components/ui/panel";
import { generatePassword, type PasswordOptions } from "./password-generator";
import { consumeCommandPassword } from "./command-password";
import { useSearchParams } from "react-router";

const optionLabels: Array<{ key: keyof PasswordOptions; label: string }> = [
  { key: "lowercase", label: "Lowercase" },
  { key: "uppercase", label: "Uppercase" },
  { key: "numbers", label: "Numbers" },
  { key: "symbols", label: "Symbols" },
];

export function PasswordPage() {
  const [searchParams] = useSearchParams();
  const [length, setLength] = useState(searchParams.get("length") ?? "20");
  const [options, setOptions] = useState<PasswordOptions>(() => {
    if (
      !["lowercase", "uppercase", "numbers", "symbols"].some((key) =>
        searchParams.has(key),
      )
    ) {
      return {
        lowercase: true,
        uppercase: true,
        numbers: true,
        symbols: true,
      };
    }
    return {
      lowercase: searchParams.get("lowercase") === "true",
      uppercase: searchParams.get("uppercase") === "true",
      numbers: searchParams.get("numbers") === "true",
      symbols: searchParams.get("symbols") === "true",
    };
  });
  const [password, setPassword] = useState(
    () => consumeCommandPassword() ?? "",
  );
  const [message, setMessage] = useState("");

  function createPassword() {
    try {
      setPassword(generatePassword(Number(length), options));
      setMessage("");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Unable to generate password.",
      );
      setPassword("");
    }
  }

  async function copyPassword() {
    try {
      await navigator.clipboard.writeText(password);
      setMessage("Copied to clipboard.");
    } catch {
      setMessage("Clipboard access is unavailable in this browser.");
    }
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <PageHeading
        description="Create a password with your browser's secure random source."
        path="utils/password"
        title="Password generator"
      />
      <Panel className="space-y-6 p-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Length (8–128)">
            <TextInput
              max={128}
              min={8}
              onChange={(event) => setLength(event.target.value)}
              type="number"
              value={length}
            />
          </Field>
          <fieldset className="space-y-3">
            <legend className="text-xs text-xinkit-muted">Include</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {optionLabels.map(({ key, label }) => (
                <label
                  className="flex items-center gap-3 text-xs text-xinkit-text"
                  key={key}
                >
                  <input
                    checked={options[key]}
                    className="accent-terminal-blue"
                    onChange={(event) =>
                      setOptions({ ...options, [key]: event.target.checked })
                    }
                    type="checkbox"
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button onClick={createPassword} type="button" variant="primary">
            <RefreshCw aria-hidden="true" className="size-4" />
            Generate
          </Button>
          <Button disabled={!password} onClick={copyPassword} type="button">
            <Copy aria-hidden="true" className="size-4" />
            Copy
          </Button>
        </div>
        <div
          aria-live="polite"
          className="space-y-3 border-t border-xinkit-border pt-5"
        >
          <output className="block min-h-12 break-all border border-xinkit-border bg-xinkit-raised p-3 font-mono text-sm text-terminal-blue">
            {password || "Generate a password to display it here."}
          </output>
          <p className="flex min-h-5 items-center gap-2 text-xs text-xinkit-muted">
            {message === "Copied to clipboard." && (
              <Check aria-hidden="true" className="size-3 text-terminal-blue" />
            )}
            {message}
          </p>
          <p className="text-xs text-xinkit-muted">
            Passwords stay in this page only and are not saved.
          </p>
        </div>
      </Panel>
    </div>
  );
}
