import { useState, type KeyboardEvent } from "react";
import { useNavigate } from "react-router";
import {
  formatNavigationShortcut,
  navigationShortcut,
  utilities,
} from "../../config/utilities";

export function UtilityNavigator() {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();
  const matches = utilities.filter(
    ({ name, path }) =>
      path !== "/" &&
      `${name} ${path}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const activeUtility = matches[activeIndex];

  function openUtility(path: string) {
    navigate(path);
    setQuery("");
    setActiveIndex(0);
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

    if (event.key === "Enter" && activeUtility) {
      event.preventDefault();
      openUtility(activeUtility.path);
    }
  }

  return (
    <div className="relative border-t border-xinkit-border/80 bg-xinkit-surface/70 backdrop-blur-xl">
      <label
        className="flex min-h-10 items-center gap-3 px-3 sm:px-4"
        htmlFor="utility-navigator"
      >
        <span
          aria-hidden="true"
          className="shrink-0 text-xs text-terminal-green"
        >
          xin@xinkit:~$
        </span>
        <span className="sr-only">Navigate to a utility</span>
        <input
          aria-activedescendant={
            query && activeUtility ? `utility-option-${activeIndex}` : undefined
          }
          aria-autocomplete="list"
          aria-controls="utility-suggestions"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent text-xs text-xinkit-text caret-terminal-green outline-none placeholder:text-xinkit-muted"
          id="utility-navigator"
          onChange={(event) => {
            setQuery(event.currentTarget.value);
            setActiveIndex(0);
          }}
          onKeyDown={handleKeyDown}
          placeholder="type a utility to navigate"
          role="combobox"
          value={query}
        />
        <kbd className="hidden text-xs text-xinkit-muted sm:inline">
          ↑↓ select · ↵ open
        </kbd>
        <kbd className="hidden text-xs text-xinkit-muted lg:inline">
          {navigationShortcut.prefix} + key: jump
        </kbd>
      </label>
      {query && (
        <ul
          className="absolute inset-x-0 bottom-full z-20 max-h-56 overflow-y-auto border border-xinkit-border/80 bg-xinkit-surface/90 p-1 shadow-lg backdrop-blur-xl"
          id="utility-suggestions"
          role="listbox"
        >
          {matches.length > 0 ? (
            matches.map(({ name, path, shortcutKey }, index) => (
              <li
                aria-selected={index === activeIndex}
                className={`flex cursor-pointer items-center justify-between px-3 py-2 text-xs ${
                  index === activeIndex
                    ? "bg-xinkit-raised text-terminal-green"
                    : "text-xinkit-muted hover:bg-xinkit-raised"
                }`}
                id={`utility-option-${index}`}
                key={path}
                onClick={() => openUtility(path)}
                role="option"
              >
                <span>{name}</span>
                <span>{formatNavigationShortcut(shortcutKey)}</span>
              </li>
            ))
          ) : (
            <li className="px-3 py-2 text-xs text-xinkit-muted">
              command not found
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
