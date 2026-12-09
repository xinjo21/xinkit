import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { useNavigate } from "react-router";
import { utilities } from "../../config/utilities";
import {
  resolveCommandInput,
  type CommandResolution,
} from "../../features/commands/command-parser";
import type { CommandPreview } from "../../features/commands/command-preview";
import { handoffCommandPassword } from "../../features/password/command-password";

type PreviewState = {
  input: string;
  preview: CommandPreview;
};

export function UtilityNavigator() {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewState, setPreviewState] = useState<PreviewState | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const inputState = useMemo(() => resolveCommandInput(query), [query]);
  const resolution =
    inputState.type === "resolved" ? inputState.resolution : null;
  const matches = inputState.type === "suggestions" ? inputState.matches : [];
  const activeUtility = matches[activeIndex];

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!resolution) return;
    let active = true;
    void import("../../features/commands/command-preview")
      .then(({ getCommandPreview }) => getCommandPreview(resolution))
      .then((preview) => {
        if (active) setPreviewState({ input: query, preview });
      });

    return () => {
      active = false;
    };
  }, [query, resolution]);

  function openUtility(path: string, search = "") {
    navigate(`${path}${search}`);
    setQuery("");
    setPreviewState(null);
    setActiveIndex(0);
  }

  async function openResolution(command: CommandResolution) {
    let preview =
      previewState?.input === query ? previewState.preview : undefined;
    if (command.operation?.type === "password" && !preview) {
      const { getCommandPreview } =
        await import("../../features/commands/command-preview");
      preview = await getCommandPreview(command);
    }
    if (preview?.generatedPassword) {
      handoffCommandPassword(preview.generatedPassword);
    }
    openUtility(command.utility.path, command.search);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" && matches.length > 0) {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % matches.length);
    }

    if (event.key === "ArrowUp" && matches.length > 0) {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + matches.length) % matches.length);
    }

    if (event.key === "Enter") {
      event.preventDefault();
      if (resolution) {
        openResolution(resolution);
      } else if (activeUtility) {
        openUtility(activeUtility.path);
      }
    }
  }

  const preview = previewState?.input === query ? previewState.preview : null;

  return (
    <div className="relative border-t border-xinkit-border/80 bg-xinkit-surface/70 backdrop-blur-xl">
      <label
        className="flex min-h-10 items-center gap-3 px-3 sm:px-4"
        htmlFor="utility-navigator"
      >
        <span
          aria-hidden="true"
          className="shrink-0 text-xs text-terminal-blue"
        >
          xin@xinkit:~$
        </span>
        <span className="sr-only">Run a command</span>
        <input
          aria-activedescendant={
            query && activeUtility ? `command-option-${activeIndex}` : undefined
          }
          aria-autocomplete="list"
          aria-controls="command-suggestions"
          aria-expanded={Boolean(query)}
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent text-xs text-xinkit-text caret-terminal-blue outline-none placeholder:text-xinkit-muted"
          id="utility-navigator"
          ref={inputRef}
          onChange={(event) => {
            setQuery(event.currentTarget.value);
            setActiveIndex(0);
          }}
          onKeyDown={handleKeyDown}
          placeholder="run a command"
          role="combobox"
          value={query}
        />
        <kbd className="hidden text-xs text-xinkit-muted sm:inline">
          ↑↓ select · ↵ open
        </kbd>
        <kbd className="hidden text-xs text-xinkit-muted lg:inline">
          curr · unit · time · date · pass · …
        </kbd>
      </label>
      {query && (
        <ul
          className="absolute inset-x-0 bottom-full z-20 max-h-80 overflow-y-auto border border-xinkit-border/80 bg-xinkit-surface/90 p-1 shadow-lg backdrop-blur-xl"
          id="command-suggestions"
          role="listbox"
        >
          {resolution ? (
            <>
              <li
                aria-selected="true"
                className="flex items-center justify-between gap-3 bg-xinkit-raised px-3 py-2 text-xs text-terminal-blue"
                id="command-option-active"
                role="option"
              >
                <span>{resolution.utility.name}</span>
                <kbd>{resolution.utility.command}</kbd>
              </li>
              {preview && (
                <li
                  aria-live="polite"
                  className={`flex items-center justify-between gap-3 px-3 py-2 text-xs ${
                    preview.error ? "text-xinkit-warning" : "text-xinkit-text"
                  }`}
                >
                  <span className="min-w-0 break-all">{preview.text}</span>
                  <span className="shrink-0 text-xinkit-muted">
                    ↵ open tool
                  </span>
                </li>
              )}
            </>
          ) : matches.length > 0 ? (
            matches.map(({ name, path, command }, index) => (
              <li
                aria-selected={index === activeIndex}
                className={`flex cursor-pointer items-center justify-between gap-3 px-3 py-2 text-xs ${
                  index === activeIndex
                    ? "bg-xinkit-raised text-terminal-blue"
                    : "text-xinkit-muted hover:bg-xinkit-raised"
                }`}
                id={`command-option-${index}`}
                key={path}
                onClick={() => openUtility(path)}
                role="option"
              >
                <span>{name}</span>
                <kbd>{command}</kbd>
              </li>
            ))
          ) : inputState.type === "unknown" ? (
            <li className="px-3 py-2 text-xs text-xinkit-muted">
              Unknown command: {inputState.query}
            </li>
          ) : (
            utilities.map(({ name, path, command }) => (
              <li
                className="flex items-center justify-between px-3 py-2 text-xs text-xinkit-muted"
                key={path}
              >
                <span>{name}</span>
                <kbd>{command}</kbd>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
