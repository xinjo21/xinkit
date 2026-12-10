import { Link } from "react-router";
import { FavoriteToggle } from "../../../components/ui/favorite-toggle";
import { Panel } from "../../../components/ui/panel";
import type { Utility } from "../../../config/utilities";

export function UtilityListItem({
  utility,
  favorite,
  onToggleFavorite,
  visitedAt,
}: {
  utility: Utility;
  favorite: boolean;
  onToggleFavorite: () => void;
  visitedAt?: number;
}) {
  const Icon = utility.icon;
  return (
    <Panel className="flex items-center gap-3 p-3">
      <Icon aria-hidden="true" className="size-4 shrink-0 text-terminal-blue" />
      <Link
        className="min-w-0 flex-1 text-xs text-xinkit-text hover:text-terminal-blue"
        to={utility.path}
      >
        <span className="block truncate">{utility.name}</span>
        {visitedAt !== undefined && (
          <time
            className="mt-1 block text-xinkit-muted"
            dateTime={new Date(visitedAt).toISOString()}
          >
            {new Date(visitedAt).toLocaleString()}
          </time>
        )}
      </Link>
      <FavoriteToggle
        favorite={favorite}
        name={utility.name}
        onToggle={onToggleFavorite}
      />
    </Panel>
  );
}
