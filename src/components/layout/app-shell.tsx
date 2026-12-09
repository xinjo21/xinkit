import { useCallback, useEffect, useState } from "react";
import { Outlet } from "react-router";
import { AppHeader } from "./app-header";
import { CommandMenu } from "./command-menu";
import { Sidebar } from "./sidebar";
import { StatusBar } from "./status-bar";
import type { Theme } from "./theme-toggle";
import { UtilityNavigator } from "./utility-navigator";

const themeStorageKey = "xinkit:theme";

function getInitialTheme(): Theme {
  return window.localStorage.getItem(themeStorageKey) === "light"
    ? "light"
    : "dark";
}

export function AppShell() {
  const [mobileNavigationOpen, setMobileNavigationOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [commandMenuOpen, setCommandMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const closeCommandMenu = useCallback(() => setCommandMenuOpen(false), []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(themeStorageKey, theme);
  }, [theme]);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandMenuOpen(true);
      }
    };

    window.addEventListener("keydown", handleShortcut);
    return () => {
      window.removeEventListener("keydown", handleShortcut);
    };
  }, []);

  return (
    <div className="flex min-h-screen bg-linear-to-br from-xinkit-background via-xinkit-background to-xinkit-raised font-mono text-xinkit-text">
      <Sidebar
        collapsed={sidebarCollapsed}
        mobileOpen={mobileNavigationOpen}
        closeMobile={() => setMobileNavigationOpen(false)}
      />
      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <AppHeader
          openNavigation={() => setMobileNavigationOpen(true)}
          openCommandMenu={() => setCommandMenuOpen(true)}
          sidebarCollapsed={sidebarCollapsed}
          toggleSidebar={() => setSidebarCollapsed((collapsed) => !collapsed)}
          theme={theme}
          toggleTheme={() =>
            setTheme((current) => (current === "dark" ? "light" : "dark"))
          }
        />
        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
        <div className="sticky bottom-0 z-20 mt-auto">
          <UtilityNavigator />
          <StatusBar />
        </div>
      </div>
      <CommandMenu open={commandMenuOpen} onClose={closeCommandMenu} />
    </div>
  );
}
