import { type ReactNode } from "react";
import { Clock3, Heart, Keyboard, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Panel } from "../../components/ui/panel";
import { utilities } from "../../config/utilities";
import { UtilityCard } from "./components/utility-card";
import {
  getFavorites,
  getVisitHistory,
  toggleFavorite,
} from "../../database/workspace-data";
import { useLiveQuery } from "../../database/use-live-query";
import { Link } from "react-router";

export function DashboardPage() {
  const favorites = useLiveQuery(getFavorites);
  const visits = useLiveQuery(getVisitHistory);
  const favoritePaths = new Set(
    (favorites.value ?? []).map(({ path }) => path),
  );
  const recentPaths = [
    ...new Set((visits.value ?? []).map(({ path }) => path)),
  ].slice(0, 5);
  const dashboardUtilities = utilities.filter(
    (utility) => utility.group !== "Workspace" && utility.group !== "Settings",
  );
  const favoriteUtilities = utilities.filter(({ path }) =>
    favoritePaths.has(path),
  );
  const recentUtilities = recentPaths
    .map((path) => utilities.find((utility) => utility.path === path))
    .filter((utility) => utility !== undefined);

  return (
    <div className="space-y-6">
      <section aria-labelledby="utilities-heading" className="space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles aria-hidden="true" className="size-4 text-terminal-blue" />
          <h2
            className="text-xs font-medium uppercase tracking-wide text-xinkit-muted"
            id="utilities-heading"
          >
            Utilities
          </h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {dashboardUtilities.map((utility) => (
            <UtilityCard
              favorite={favoritePaths.has(utility.path)}
              key={utility.path}
              onToggleFavorite={(path) => void toggleFavorite(path)}
              utility={utility}
            />
          ))}
        </div>
      </section>

      <section
        aria-label="Workspace shortcuts and activity"
        className="grid gap-3 border-t border-xinkit-border pt-6 lg:grid-cols-3"
      >
        <DashboardSection icon={Heart} title="Favorites">
          {favoriteUtilities.length === 0 ? (
            <p className="text-xs text-xinkit-muted">
              Pin tools with the star to keep them close.
            </p>
          ) : (
            <UtilityLinks utilities={favoriteUtilities} />
          )}
        </DashboardSection>
        <DashboardSection icon={Clock3} title="Recently used">
          {recentUtilities.length === 0 ? (
            <p className="text-xs text-xinkit-muted">
              Tools you visit will appear here.
            </p>
          ) : (
            <UtilityLinks utilities={recentUtilities} />
          )}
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

function UtilityLinks({ utilities: items }: { utilities: typeof utilities }) {
  return (
    <ul className="space-y-2">
      {items.map(({ name, path }) => (
        <li key={path}>
          <Link
            className="text-xs text-xinkit-muted hover:text-terminal-blue"
            to={path}
          >
            {name}
          </Link>
        </li>
      ))}
    </ul>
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
