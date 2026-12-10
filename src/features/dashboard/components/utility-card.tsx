import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { Link } from "react-router";
import type { Utility } from "../../../config/utilities";
import { Panel } from "../../../components/ui/panel";
import { FavoriteToggle } from "../../../components/ui/favorite-toggle";

type UtilityCardProps = {
  utility: Utility;
  favorite?: boolean;
  onToggleFavorite?: (path: string) => void;
};

export function UtilityCard({
  utility,
  favorite = false,
  onToggleFavorite,
}: UtilityCardProps) {
  const Icon: LucideIcon = utility.icon;

  return (
    <Panel className="group relative flex min-h-36 flex-col gap-4 p-4 transition-colors hover:border-xinkit-muted">
      <Link
        aria-label={`Open ${utility.name}`}
        className="absolute inset-0 z-0 rounded-sm focus-visible:outline-2 focus-visible:outline-terminal-blue"
        to={utility.path}
      />
      <div className="pointer-events-none relative z-10 flex items-center justify-between">
        <span className="grid size-9 place-items-center border border-xinkit-border/80 bg-xinkit-raised/70 text-terminal-blue">
          <Icon aria-hidden="true" className="size-4" />
        </span>
        <div className="flex items-center gap-2">
          {onToggleFavorite && (
            <FavoriteToggle
              className="pointer-events-auto"
              favorite={favorite}
              name={utility.name}
              onToggle={() => onToggleFavorite(utility.path)}
            />
          )}
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 text-xinkit-muted"
          />
        </div>
      </div>
      <div className="pointer-events-none relative z-10 flex items-center justify-between gap-3">
        <span className="min-w-0 text-xs font-medium text-xinkit-text">
          {utility.name}
        </span>
        <kbd className="shrink-0 border border-xinkit-border px-1.5 py-0.5 text-xs text-xinkit-muted">
          {utility.command}
        </kbd>
      </div>
      <span className="pointer-events-none relative z-10 text-xs leading-relaxed text-xinkit-muted">
        {utility.description}
      </span>
    </Panel>
  );
}
