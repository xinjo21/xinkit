import { PageHeading } from "../../components/ui/page-heading";
import { Panel } from "../../components/ui/panel";
import { utilities } from "../../config/utilities";

const commandExamples: Record<string, { input: string; description: string }> =
  {
    dash: { input: "dash", description: "Open the dashboard." },
    fav: { input: "fav", description: "Open your favorites." },
    man: { input: "man", description: "Open this manual." },
    curr: {
      input: "curr 200 usd to php",
      description:
        "Preview one conversion; the Currency page supports four targets.",
    },
    unit: {
      input: "unit m to ft",
      description: "Convert meters to feet; the amount defaults to 1.",
    },
    time: {
      input: "time 1pm ph to cet",
      description:
        "Convert Manila time to Paris time. IANA zone names also work.",
    },
    date: {
      input: "date 09212000 to now",
      description: "Count the days from September 21, 2000 to today.",
    },
    pass: {
      input: "pass lc uc no sy 20",
      description:
        "Generate 20 characters using lowercase, uppercase, numbers, and symbols.",
    },
    colg: { input: "colg", description: "Open the color palette generator." },
    cont: { input: "cont", description: "Open the contrast checker." },
    meta: { input: "meta", description: "Open the image metadata inspector." },
    strip: { input: "strip", description: "Open the metadata removal tool." },
    mpcalc: { input: "mpcalc", description: "Open the megapixel calculator." },
    sett: { input: "sett", description: "Open settings." },
  };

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
              {utilities.map(({ command, name, path }) => {
                const example = commandExamples[command] ?? {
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

        <p className="text-xs text-xinkit-muted">
          Unit, time, date, password, color palette, contrast, and megapixel
          tools calculate in your browser. Currency conversion retrieves
          reference rates online and saves them locally for offline use.
          Generated passwords are not saved.
        </p>
      </div>
    </div>
  );
}
