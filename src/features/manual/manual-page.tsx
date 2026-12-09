import { PageHeading } from "../../components/ui/page-heading";
import { Panel } from "../../components/ui/panel";
import {
  formatNavigationShortcut,
  formatNavigationShortcutTimeout,
  navigationShortcut,
  utilities,
} from "../../config/utilities";

export function ManualPage() {
  return (
    <div className="space-y-6">
      <PageHeading
        description="A quick guide to getting around XinKit."
        path="manual"
        title="Manual"
      />

      <section aria-labelledby="keyboard-heading" className="space-y-3">
        <h2
          className="text-xs font-medium uppercase tracking-wide text-terminal-blue"
          id="keyboard-heading"
        >
          Keyboard navigation
        </h2>
        <Panel className="divide-y divide-xinkit-border">
          <p className="p-4 text-xs leading-relaxed text-xinkit-muted">
            Press{" "}
            <kbd className="text-xinkit-text">{navigationShortcut.prefix}</kbd>,
            then the second key shown below within{" "}
            {formatNavigationShortcutTimeout()}. The prefix starts a “go to”
            sequence. These shortcuts are inactive while typing in an input or
            search field.
          </p>
          <ul className="grid gap-x-8 p-4 sm:grid-cols-2">
            {utilities.map(({ name, path, shortcutKey }) => (
              <li
                className="flex items-center justify-between gap-4 py-2 text-xs"
                key={path}
              >
                <span className="text-xinkit-text">{name}</span>
                <kbd className="shrink-0 text-xinkit-muted">
                  {formatNavigationShortcut(shortcutKey)}
                </kbd>
              </li>
            ))}
          </ul>
        </Panel>
      </section>

      <section aria-labelledby="search-heading" className="space-y-3">
        <h2
          className="text-xs font-medium uppercase tracking-wide text-terminal-blue"
          id="search-heading"
        >
          Find a utility
        </h2>
        <Panel className="space-y-3 p-4">
          <p className="text-xs leading-relaxed text-xinkit-muted">
            Use the terminal prompt above the status bar to type part of a
            utility name, such as <kbd className="text-xinkit-text">cur</kbd>.
            Move through matches with the arrow keys and press Enter to open
            one.
          </p>
          <p className="text-xs leading-relaxed text-xinkit-muted">
            Press <kbd className="text-xinkit-text">Ctrl/⌘ K</kbd> to open the
            searchable command menu. Use the arrow keys to choose a result,
            Enter to open it, or Escape to close the menu.
          </p>
        </Panel>
      </section>

      <section aria-labelledby="workspace-heading" className="space-y-3">
        <h2
          className="text-xs font-medium uppercase tracking-wide text-terminal-blue"
          id="workspace-heading"
        >
          Workspace controls
        </h2>
        <Panel className="space-y-3 p-4">
          <p className="text-xs leading-relaxed text-xinkit-muted">
            Use the sidebar control in the header to collapse or expand the
            navigation. The sun/moon button on the right switches between light
            and dark themes; your choice is saved locally.
          </p>
          <p className="text-xs leading-relaxed text-xinkit-muted">
            The bottom status row shows network availability, your local date
            and time, and that XinKit is in local mode.
          </p>
        </Panel>
      </section>

      <p className="text-xs text-xinkit-muted">
        Unit, time, date, password, color palette, contrast, and megapixel tools
        calculate in your browser. Generated passwords are not saved.
      </p>
    </div>
  );
}
