import { Button } from "../../components/ui/button";
import { PageHeading } from "../../components/ui/page-heading";
import {
  clearHistory,
  getFavorites,
  getVisitHistory,
  toggleFavorite,
} from "../../database/workspace-data";
import { useLiveQuery } from "../../database/use-live-query";
import { utilities } from "../../config/utilities";
import { UtilityListItem } from "./components/utility-list-item";

export function HistoryPage() {
  const visits = useLiveQuery(getVisitHistory);
  const favorites = useLiveQuery(getFavorites);
  const favoritePaths = new Set(
    (favorites.value ?? []).map(({ path }) => path),
  );
  const items = (visits.value ?? []).flatMap((visit) => {
    const utility = utilities.find(({ path }) => path === visit.path);
    return utility ? [{ ...visit, utility }] : [];
  });

  return (
    <div className="space-y-6">
      <PageHeading
        description="Recent utility visits saved on this device. Search terms and tool inputs are not recorded."
        path="history"
        title="History"
      />
      {items.length > 0 && (
        <div className="flex justify-end">
          <Button onClick={() => void clearHistory()} type="button">
            Clear history
          </Button>
        </div>
      )}
      {items.length === 0 ? (
        <p className="text-xs text-xinkit-muted">
          Your utility visits will appear here.
        </p>
      ) : (
        <ul className="space-y-3">
          {items.map((visit) => (
            <li key={visit.id}>
              <UtilityListItem
                favorite={favoritePaths.has(visit.path)}
                onToggleFavorite={() => void toggleFavorite(visit.path)}
                utility={visit.utility}
                visitedAt={visit.visitedAt}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
