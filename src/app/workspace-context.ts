import { createContext, useContext } from "react";
import type { Theme } from "../components/layout/theme-toggle";

export type WorkspaceContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
};

export const WorkspaceContext = createContext<WorkspaceContextValue | null>(
  null,
);

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error(
      "Workspace settings are unavailable outside the app shell.",
    );
  }
  return context;
}
