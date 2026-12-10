import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { Outlet } from "react-router";
import { WorkspaceContext } from "../../app/workspace-context";
import { database } from "../../database/database";
import { savePreference } from "../../database/workspace-data";
import { AppHeader } from "./app-header";
import { Sidebar } from "./sidebar";
import { StatusBar } from "./status-bar";
import type { Theme } from "./theme-toggle";
import { UtilityNavigator } from "./utility-navigator";
import { PwaUpdateNotice } from "./pwa-update-notice";
import { Spinner } from "../ui/spinner";

const CommandMenu = lazy(() =>
  import("./command-menu").then((module) => ({
    default: module.CommandMenu,
  })),
);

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
  const [settingsLoaded, setSettingsLoaded] = useState(false);
  const closeCommandMenu = useCallback(() => setCommandMenuOpen(false), []);
  useEffect(() => {
    let active = true;
    void database.preferences.toArray().then((preferences) => {
      if (!active) return;
      const savedTheme = preferences.find(({ key }) => key === "theme")?.value;
      const savedCollapsed = preferences.find(
        ({ key }) => key === "sidebarCollapsed",
      )?.value;
      if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);
      if (typeof savedCollapsed === "boolean") {
        setSidebarCollapsed(savedCollapsed);
      }
      setSettingsLoaded(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(themeStorageKey, theme);
    if (settingsLoaded) void savePreference("theme", theme);
  }, [settingsLoaded, theme]);

  useEffect(() => {
    if (settingsLoaded) {
      void savePreference("sidebarCollapsed", sidebarCollapsed);
    }
  }, [settingsLoaded, sidebarCollapsed]);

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
    <WorkspaceContext.Provider
      value={{ theme, setTheme, sidebarCollapsed, setSidebarCollapsed }}
    >
      <div className="flex h-screen overflow-hidden bg-linear-to-br from-xinkit-background via-xinkit-background to-xinkit-raised font-mono text-xinkit-text">
        <Sidebar
          collapsed={sidebarCollapsed}
          mobileOpen={mobileNavigationOpen}
          closeMobile={() => setMobileNavigationOpen(false)}
        />
        <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col">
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
          <main
            aria-label="Page content"
            className="mx-auto min-h-0 w-full max-w-7xl flex-1 overflow-y-auto p-4 focus-visible:outline-2 focus-visible:outline-terminal-blue sm:p-6 lg:p-8"
            tabIndex={0}
          >
            <PwaUpdateNotice />
            <Suspense
              fallback={
                <div className="flex items-center justify-center p-6">
                  <Spinner label="Loading utility" />
                </div>
              }
            >
              <Outlet />
            </Suspense>
          </main>
          <div className="z-20 shrink-0">
            <UtilityNavigator />
            <StatusBar />
          </div>
        </div>
        <Suspense fallback={null}>
          <CommandMenu open={commandMenuOpen} onClose={closeCommandMenu} />
        </Suspense>
      </div>
    </WorkspaceContext.Provider>
  );
}
