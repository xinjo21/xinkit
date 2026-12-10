import { PageHeading } from "../../components/ui/page-heading";
import { Panel } from "../../components/ui/panel";
import { utilities } from "../../config/utilities";

export function ManualPage() {
  return (
    <div className="space-y-4">
      <PageHeading
        description="A quick guide to getting around XinKit."
        path="manual"
        title="Manual"
      />

      <div className="space-y-4">
        <section aria-labelledby="commands-heading" className="space-y-2">
          <h2
            className="text-xs font-medium uppercase tracking-wide text-terminal-blue"
            id="commands-heading"
          >
            Commands
          </h2>
          <Panel className="divide-y divide-xinkit-border">
            <p className="p-3 text-xs leading-relaxed text-xinkit-muted">
              Type a command in the bottom prompt to preview calculations as you
              type. Press Enter to open its tool with the command inputs. A
              command without arguments opens its tool directly.
            </p>
            <ul className="grid gap-x-4 p-3 sm:grid-cols-2">
              {utilities.map(({ name, path, command }) => (
                <li
                  className="flex items-center justify-between gap-2 py-1.5 text-xs"
                  key={path}
                >
                  <span className="text-xinkit-text">{name}</span>
                  <kbd className="shrink-0 text-xinkit-muted">{command}</kbd>
                </li>
              ))}
            </ul>
          </Panel>
        </section>

        <section aria-labelledby="search-heading" className="space-y-2">
          <h2
            className="text-xs font-medium uppercase tracking-wide text-terminal-blue"
            id="search-heading"
          >
            Command examples
          </h2>
          <Panel className="space-y-2 p-3">
            <ul className="grid gap-x-4 divide-y divide-xinkit-border sm:grid-cols-2 sm:divide-y-0">
              {utilities.map(({ command, name, path, commandExample }) => {
                const example = commandExample ?? {
                  input: command,
                  description: `Open ${name}.`,
                };
                return (
                  <li className="space-y-1 py-2 text-xs" key={path}>
                    <p className="text-xinkit-text">
                      <kbd>{example.input}</kbd>
                    </p>
                    <p className="leading-relaxed text-xinkit-muted">
                      {example.description}
                    </p>
                  </li>
                );
              })}
            </ul>
            <p className="text-xs leading-relaxed text-xinkit-muted">
              Press <kbd className="text-xinkit-text">Ctrl/⌘ K</kbd> to open the
              searchable command menu. Use the arrow keys to choose a result,
              Enter to open it, or Escape to close the menu.
            </p>
          </Panel>
        </section>

        <section aria-labelledby="workspace-heading" className="space-y-2">
          <h2
            className="text-xs font-medium uppercase tracking-wide text-terminal-blue"
            id="workspace-heading"
          >
            Workspace controls
          </h2>
          <Panel className="space-y-2 p-3">
            <p className="text-xs leading-relaxed text-xinkit-muted">
              Use the sidebar control in the header to collapse or expand the
              navigation. The sun/moon button on the right switches between
              light and dark themes; your choice is saved locally.
            </p>
            <p className="text-xs leading-relaxed text-xinkit-muted">
              The bottom status row shows network availability, your local date
              and time, and that XinKit is in local mode.
            </p>
          </Panel>
        </section>

        <section aria-labelledby="install-heading" className="space-y-2">
          <h2
            className="text-xs font-medium uppercase tracking-wide text-terminal-blue"
            id="install-heading"
          >
            Install XinKit
          </h2>
          <Panel className="space-y-3 p-3">
            <p className="text-xs leading-relaxed text-xinkit-muted">
              Open the deployed XinKit site over HTTPS, then install it from
              your browser:
            </p>
            <ul className="list-disc space-y-1 pl-5 text-xs leading-relaxed text-xinkit-muted">
              <li>
                <span className="text-xinkit-text">Chrome or Edge:</span> use
                the install icon in the address bar, or choose the install
                option from the browser menu.
              </li>
              <li>
                <span className="text-xinkit-text">Safari on Mac:</span> choose
                Share, then Add to Dock.
              </li>
              <li>
                <span className="text-xinkit-text">iPhone or iPad:</span> in
                Safari, tap Share, choose Add to Home Screen, then tap Add.
              </li>
            </ul>
            <p className="text-xs leading-relaxed text-xinkit-muted">
              Open XinKit online once so its app shell can be cached. Currency
              rates still need an internet connection. When an update is
              available, choose Update now or Later in XinKit.
            </p>
          </Panel>
        </section>

        <p className="text-xs text-xinkit-muted">
          Unit, time, date, password, color palette, contrast, and megapixel
          tools calculate in your browser. Currency conversion retrieves
          reference rates online and caches them locally. Generated passwords
          are not saved.
        </p>
      </div>
    </div>
  );
}
