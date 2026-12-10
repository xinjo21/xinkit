import { useState } from "react";
import { Check, Copy, RefreshCw } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Field, TextInput } from "../../components/ui/form-controls";
import { PageHeading } from "../../components/ui/page-heading";
import { Panel } from "../../components/ui/panel";
import {
  generatePassword,
  generateSeededPassword,
  type PasswordOptions,
  type SeedTransform,
} from "./password-generator";
import { consumeCommandPassword } from "./command-password";
import { useSearchParams } from "react-router";

const optionLabels: Array<{ key: keyof PasswordOptions; label: string }> = [
  { key: "lowercase", label: "Lowercase" },
  { key: "uppercase", label: "Uppercase" },
  { key: "numbers", label: "Numbers" },
  { key: "symbols", label: "Symbols" },
];

const transformOptions: Array<{ key: SeedTransform; label: string }> = [
  { key: "reverse", label: "Reverse the seed" },
  { key: "shift", label: "Shift its letters" },
  { key: "leet", label: "Use leetspeak substitutions" },
];

export function PasswordPage() {
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState<"random" | "memorable">("random");
  const [length, setLength] = useState(searchParams.get("length") ?? "20");
  const [seed, setSeed] = useState("");
  const [suffixLength, setSuffixLength] = useState("10");
  const [transforms, setTransforms] = useState<SeedTransform[]>([
    "reverse",
    "shift",
    "leet",
  ]);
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
      setPassword(
        mode === "random"
          ? generatePassword(Number(length), options)
          : generateSeededPassword(
              seed,
              Number(suffixLength),
              transforms,
              options,
            ),
      );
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
        description="Generate random passwords or make a seed-based password with cryptographically random additions."
        path="utils/password"
        title="Password generator"
      />
      <Panel className="space-y-6 p-6">
        <div
          aria-label="Password style"
          className="flex border-b border-xinkit-border"
          role="group"
        >
          {[
            { value: "random", label: "Fully random" },
            { value: "memorable", label: "Memorable from a seed" },
          ].map(({ value, label }) => (
            <button
              aria-pressed={mode === value}
              className={`flex-1 border-b-2 px-3 py-3 text-xs transition-colors ${
                mode === value
                  ? "border-terminal-blue text-terminal-blue"
                  : "border-transparent text-xinkit-muted hover:text-xinkit-text"
              }`}
              key={value}
              onClick={() => setMode(value as "random" | "memorable")}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>
        {mode === "random" ? (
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
          </div>
        ) : (
          <div className="space-y-5">
            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="Seed word or phrase">
                <TextInput
                  autoComplete="off"
                  onChange={(event) => setSeed(event.target.value)}
                  type="text"
                  value={seed}
                />
              </Field>
              <Field label="Random characters (8–128)">
                <TextInput
                  max={128}
                  min={8}
                  onChange={(event) => setSuffixLength(event.target.value)}
                  type="number"
                  value={suffixLength}
                />
              </Field>
            </div>
            <fieldset className="space-y-3">
              <legend className="text-xs text-xinkit-muted">
                Randomly apply one transformation
              </legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {transformOptions.map(({ key, label }) => (
                  <label
                    className="flex items-center gap-3 text-xs text-xinkit-text"
                    key={key}
                  >
                    <input
                      checked={transforms.includes(key)}
                      className="accent-terminal-blue"
                      onChange={(event) =>
                        setTransforms((current) =>
                          event.target.checked
                            ? [...current, key]
                            : current.filter((transform) => transform !== key),
                        )
                      }
                      type="checkbox"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>
            <p className="text-xs leading-relaxed text-xinkit-muted">
              The seed is inserted at a random position. Selected character
              types apply to the random characters, not the seed.
            </p>
          </div>
        )}
        <fieldset className="space-y-3">
          <legend className="text-xs text-xinkit-muted">
            Include in random characters
          </legend>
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
            Passwords and seed phrases stay in this page only and are not saved.
          </p>
        </div>
      </Panel>
    </div>
  );
}
