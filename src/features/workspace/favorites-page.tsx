import { PageHeading } from "../../components/ui/page-heading";
import { getFavorites, toggleFavorite } from "../../database/workspace-data";
import { useLiveQuery } from "../../database/use-live-query";
import { utilities } from "../../config/utilities";
import { UtilityListItem } from "./components/utility-list-item";

export function FavoritesPage() {
  const favorites = useLiveQuery(getFavorites);
  const favoritePaths = new Set(
    (favorites.value ?? []).map(({ path }) => path),
  );
  const items = utilities.filter(({ path }) => favoritePaths.has(path));

  return (
    <div className="space-y-6">
      <PageHeading
        description="Your pinned tools, stored only in this browser."
        path="favorites"
        title="Favorites"
      />
      {items.length === 0 ? (
        <p className="text-xs text-xinkit-muted">
          No favorites yet. Star a utility to pin it here.
        </p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {items.map((utility) => (
            <li key={utility.path}>
              <UtilityListItem
                favorite
                onToggleFavorite={() => void toggleFavorite(utility.path)}
                utility={utility}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
