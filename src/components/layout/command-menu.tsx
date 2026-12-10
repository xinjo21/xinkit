import { Command } from "cmdk";
import { Search, X } from "lucide-react";
import { useNavigate } from "react-router";
import { utilities } from "../../config/utilities";
import { IconButton } from "../ui/icon-button";
import { useLiveQuery } from "../../database/use-live-query";
import { getFavorites, getVisitHistory } from "../../database/workspace-data";

type CommandMenuProps = {
  open: boolean;
  onClose: () => void;
};

export function CommandMenu({ open, onClose }: CommandMenuProps) {
  const navigate = useNavigate();
  const favorites = useLiveQuery(getFavorites);
  const visits = useLiveQuery(getVisitHistory);
  const favoritePaths = new Set(
    (favorites.value ?? []).map(({ path }) => path),
  );
  const favoriteUtilities = utilities.filter(({ path }) =>
    favoritePaths.has(path),
  );
  const recentUtilities = [
    ...new Set((visits.value ?? []).map(({ path }) => path)),
  ]
    .slice(0, 5)
    .map((path) => utilities.find((utility) => utility.path === path))
    .filter((utility) => utility !== undefined);

  return (
    <Command.Dialog
      aria-label="Search XinKit"
      className="fixed inset-0 z-50 grid place-items-start bg-black/35 p-4 pt-16 backdrop-blur-sm"
      onOpenChange={(isOpen) => !isOpen && onClose()}
      open={open}
      loop
    >
      <div className="mx-auto w-full max-w-xl overflow-hidden border border-xinkit-border/80 bg-xinkit-surface/85 shadow-2xl backdrop-blur-2xl">
        <div className="flex h-12 items-center gap-3 border-b border-xinkit-border px-3">
          <Search aria-hidden="true" className="size-4 text-xinkit-muted" />
          <Command.Input
            aria-label="Search utilities"
            autoFocus
            className="min-w-0 flex-1 bg-transparent text-xs text-xinkit-text outline-none placeholder:text-xinkit-muted"
            placeholder="Search tools…"
          />
          <IconButton aria-label="Close search" onClick={onClose}>
            <X aria-hidden="true" className="size-4" />
          </IconButton>
        </div>
        <Command.List className="max-h-96 overflow-y-auto p-2">
          <Command.Empty className="p-4 text-xs text-xinkit-muted">
            No utilities found.
          </Command.Empty>
          {favoriteUtilities.length > 0 && (
            <Command.Group heading="Favorites">
              {favoriteUtilities.map((utility) => (
                <Command.Item
                  className="flex cursor-pointer items-center gap-3 px-2 py-2.5 text-xs aria-selected:bg-xinkit-raised aria-selected:text-terminal-blue"
                  key={`favorite-${utility.path}`}
                  onSelect={() => {
                    navigate(utility.path);
                    onClose();
                  }}
                  value={`${utility.name} ${utility.description} favorite`}
                >
                  <utility.icon
                    aria-hidden="true"
                    className="size-4 text-xinkit-muted"
                  />
                  <span className="min-w-0 flex-1 truncate">
                    {utility.name}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>
          )}
          {recentUtilities.length > 0 && (
            <Command.Group heading="Recent">
              {recentUtilities.map((utility) => (
                <Command.Item
                  className="flex cursor-pointer items-center gap-3 px-2 py-2.5 text-xs aria-selected:bg-xinkit-raised aria-selected:text-terminal-blue"
                  key={`recent-${utility.path}`}
                  onSelect={() => {
                    navigate(utility.path);
                    onClose();
                  }}
                  value={`${utility.name} ${utility.description} recent`}
                >
                  <utility.icon
                    aria-hidden="true"
                    className="size-4 text-xinkit-muted"
                  />
                  <span>{utility.name}</span>
                </Command.Item>
              ))}
            </Command.Group>
          )}
          <Command.Group
            heading="Utilities"
            className="text-xs text-xinkit-muted"
          >
            {utilities.map(
              ({ name, description, path, icon: Icon, command }) => (
                <Command.Item
                  key={path}
                  className="flex cursor-pointer items-center gap-3 px-2 py-2.5 text-xs aria-selected:bg-xinkit-raised aria-selected:text-terminal-blue"
                  onSelect={() => {
                    navigate(path);
                    onClose();
                  }}
                  value={`${name} ${description}`}
                >
                  <Icon
                    aria-hidden="true"
                    className="size-4 text-xinkit-muted"
                  />
                  <span>{name}</span>
                  <span className="ml-auto text-xs text-xinkit-muted">
                    {command}
                  </span>
                </Command.Item>
              ),
            )}
          </Command.Group>
        </Command.List>
      </div>
    </Command.Dialog>
  );
}
