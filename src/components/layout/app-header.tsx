import { Menu, PanelLeftClose, PanelLeftOpen, Search } from "lucide-react";
import { Link, useLocation } from "react-router";
import { IconButton } from "../ui/icon-button";
import { ThemeToggle, type Theme } from "./theme-toggle";

type AppHeaderProps = {
  openNavigation: () => void;
  openCommandMenu: () => void;
  toggleSidebar: () => void;
  sidebarCollapsed: boolean;
  theme: Theme;
  toggleTheme: () => void;
};

export function AppHeader({
  openNavigation,
  openCommandMenu,
  toggleSidebar,
  sidebarCollapsed,
  theme,
  toggleTheme,
}: AppHeaderProps) {
  const { pathname } = useLocation();

  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-xinkit-border/80 bg-xinkit-background/75 px-3 backdrop-blur-xl sm:px-5">
      <IconButton
        aria-label="Open navigation"
        className="lg:hidden"
        onClick={openNavigation}
      >
        <Menu aria-hidden="true" className="size-4" />
      </IconButton>
      <Link
        className="text-sm font-semibold text-terminal-blue lg:hidden"
        to="/"
      >
        xinkit_
      </Link>
      <IconButton
        aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        className="hidden! lg:inline-grid!"
        onClick={toggleSidebar}
      >
        {sidebarCollapsed ? (
          <PanelLeftOpen aria-hidden="true" className="size-4" />
        ) : (
          <PanelLeftClose aria-hidden="true" className="size-4" />
        )}
      </IconButton>
      {pathname !== "/" && (
        <p
          aria-label="Current location"
          className="min-w-0 truncate text-xs text-xinkit-muted"
        >
          ~{pathname.slice(1)}
        </p>
      )}
      <button
        aria-label="Find a utility"
        className="ml-auto flex size-9 shrink-0 items-center justify-center gap-2 border border-xinkit-border/80 bg-xinkit-surface/65 px-0 text-xs text-xinkit-muted backdrop-blur-md hover:text-xinkit-text sm:h-9 sm:w-auto sm:min-w-56 sm:justify-start sm:px-3"
        onClick={openCommandMenu}
      >
        <Search aria-hidden="true" className="size-4 shrink-0" />
        <span className="hidden sm:inline">Find a utility</span>
        <kbd className="ml-auto hidden border border-xinkit-border px-1.5 py-0.5 text-xs sm:inline">
          ⌘ K
        </kbd>
      </button>
      <ThemeToggle onToggle={toggleTheme} theme={theme} />
    </header>
  );
}
