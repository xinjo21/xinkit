import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { Link } from "react-router";
import type { Utility } from "../../../config/utilities";
import { formatNavigationShortcut } from "../../../config/utilities";
import { Panel } from "../../../components/ui/panel";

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
    <Panel className="group relative transition-colors hover:border-xinkit-muted">
      <Link
        aria-label={`Open ${utility.name}`}
        className="flex min-h-36 flex-col p-4"
        to={utility.path}
      >
        <div className="mb-5 flex items-center justify-between">
          <span className="grid size-9 place-items-center border border-xinkit-border/80 bg-xinkit-raised/70 text-terminal-green backdrop-blur-sm">
            <Icon aria-hidden="true" className="size-4" />
          </span>
          <div className="flex items-center gap-2">
            <kbd className="border border-xinkit-border px-1.5 py-0.5 text-xs text-xinkit-muted">
              {formatNavigationShortcut(utility.shortcutKey)}
            </kbd>
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 text-xinkit-muted opacity-0 transition-opacity group-hover:opacity-100"
            />
          </div>
        </div>
        <span className="text-xs font-medium text-xinkit-text">
          {utility.name}
        </span>
        <span className="mt-1 text-xs leading-relaxed text-xinkit-muted">
          {utility.description}
        </span>
      </Link>
      {onToggleFavorite && (
        <button
          aria-label={
            favorite ? `Unpin ${utility.name}` : `Pin ${utility.name}`
          }
          aria-pressed={favorite}
          className="absolute right-3 top-3 grid size-8 place-items-center text-xinkit-muted hover:text-terminal-green"
          onClick={() => onToggleFavorite(utility.path)}
          type="button"
        >
          <span aria-hidden="true">{favorite ? "★" : "☆"}</span>
        </button>
      )}
    </Panel>
  );
}
