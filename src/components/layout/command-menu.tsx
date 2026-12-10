import { Command } from "cmdk";
import { Search, X } from "lucide-react";
import { useNavigate } from "react-router";
import { utilities } from "../../config/utilities";
import { IconButton } from "../ui/icon-button";

type CommandMenuProps = {
  open: boolean;
  onClose: () => void;
};

export function CommandMenu({ open, onClose }: CommandMenuProps) {
  const navigate = useNavigate();

  return (
    <Command.Dialog
      className="w-full"
      label="Search utilities"
      onOpenChange={(isOpen) => !isOpen && onClose()}
      overlayClassName="fixed inset-0 z-50 bg-black/35 backdrop-blur-sm"
      contentClassName="fixed inset-0 z-50 grid place-items-start p-4 pt-16 outline-none"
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
