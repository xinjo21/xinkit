import { useWorkspace } from "../../app/workspace-context";
import { Button } from "../../components/ui/button";
import { PageHeading } from "../../components/ui/page-heading";
import { Panel } from "../../components/ui/panel";
import { clearFavorites, clearHistory } from "../../database/workspace-data";

export function SettingsPage() {
  const { theme, setTheme, sidebarCollapsed, setSidebarCollapsed } =
    useWorkspace();

  return (
    <div className="space-y-6">
      <PageHeading
        description="Manage your local workspace preferences and saved activity."
        path="settings"
        title="Settings"
      />
      <Panel className="divide-y divide-xinkit-border">
        <section className="flex flex-wrap items-center justify-between gap-4 p-4">
          <div>
            <h2 className="text-xs font-medium text-xinkit-text">Theme</h2>
            <p className="mt-1 text-xs text-xinkit-muted">
              Choose the workspace color scheme.
            </p>
          </div>
          <div aria-label="Theme" className="flex gap-2" role="group">
            {(["dark", "light"] as const).map((option) => (
              <Button
                aria-pressed={theme === option}
                key={option}
                onClick={() => setTheme(option)}
                type="button"
                variant={theme === option ? "primary" : "secondary"}
              >
                {option === "dark" ? "Dark" : "Light"}
              </Button>
            ))}
          </div>
        </section>
        <section className="flex flex-wrap items-center justify-between gap-4 p-4">
          <div>
            <h2 className="text-xs font-medium text-xinkit-text">
              Sidebar width
            </h2>
            <p className="mt-1 text-xs text-xinkit-muted">
              Keep the desktop navigation compact.
            </p>
          </div>
          <Button
            aria-pressed={sidebarCollapsed}
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            type="button"
          >
            {sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          </Button>
        </section>
        <section className="flex flex-wrap items-center justify-between gap-4 p-4">
          <div>
            <h2 className="text-xs font-medium text-xinkit-text">
              Clear saved activity
            </h2>
            <p className="mt-1 text-xs text-xinkit-muted">
              Remove favorites and utility visit history from this browser.
            </p>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => void clearHistory()} type="button">
              Clear history
            </Button>
            <Button onClick={() => void clearFavorites()} type="button">
              Clear favorites
            </Button>
          </div>
        </section>
      </Panel>
      <p className="text-xs text-xinkit-muted">
        Workspace preferences, favorites, and utility visit history are stored
        locally in this browser. Search terms, tool inputs, generated passwords,
        and image metadata are not saved.
      </p>
      <p className="text-xs text-xinkit-muted">
        Portfolio:{" "}
        <a
          className="text-terminal-blue underline underline-offset-2 hover:text-xinkit-text"
          href="https://xinjo.vercel.app"
          rel="noopener noreferrer"
          target="_blank"
        >
          xinjo.vercel.app
        </a>
      </p>
    </div>
  );
}
