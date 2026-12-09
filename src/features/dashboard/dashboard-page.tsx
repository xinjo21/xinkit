import { type ReactNode } from "react";
import { Clock3, Heart, Keyboard, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Panel } from "../../components/ui/panel";
import { utilities } from "../../config/utilities";
import { UtilityCard } from "./components/utility-card";

export function DashboardPage() {
  const dashboardUtilities = utilities.filter(
    (utility) => utility.group !== "Workspace" && utility.group !== "Settings",
  );

  return (
    <div className="space-y-8">
      <section aria-labelledby="utilities-heading" className="space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles aria-hidden="true" className="size-4 text-terminal-green" />
          <h2
            className="text-xs font-medium uppercase tracking-wide text-xinkit-muted"
            id="utilities-heading"
          >
            Utilities
          </h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {dashboardUtilities.map((utility) => (
            <UtilityCard key={utility.path} utility={utility} />
          ))}
        </div>
      </section>

      <section className="grid gap-3 lg:grid-cols-3">
        <DashboardSection icon={Heart} title="Favorites">
          <p className="text-xs text-xinkit-muted">
            Pin frequently used tools to keep them close.
          </p>
        </DashboardSection>
        <DashboardSection icon={Clock3} title="Recently used">
          <p className="text-xs text-xinkit-muted">
            Your recent tools will appear here.
          </p>
        </DashboardSection>
        <DashboardSection icon={Keyboard} title="Shortcuts">
          <div className="flex items-center justify-between gap-3 text-xs text-xinkit-muted">
            <span>Open command menu</span>
            <kbd className="border border-xinkit-border px-1.5 py-1 text-xs text-xinkit-text">
              ⌘ K
            </kbd>
          </div>
        </DashboardSection>
      </section>
    </div>
  );
}

function DashboardSection({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  return (
    <Panel className="space-y-4 p-4">
      <h2 className="flex items-center gap-2 text-xs font-medium text-xinkit-text">
        <Icon aria-hidden="true" className="size-4 text-xinkit-muted" />
        {title}
      </h2>
      {children}
    </Panel>
  );
}
