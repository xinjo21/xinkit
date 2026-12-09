import { Moon, Sun } from "lucide-react";
import { IconButton } from "../ui/icon-button";

export type Theme = "dark" | "light";

type ThemeToggleProps = {
  theme: Theme;
  onToggle: () => void;
};

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const nextTheme = theme === "dark" ? "light" : "dark";
  const Icon = theme === "dark" ? Sun : Moon;

  return (
    <IconButton
      aria-label={`Switch to ${nextTheme} mode`}
      onClick={onToggle}
      title={`Switch to ${nextTheme} mode`}
    >
      <Icon aria-hidden="true" className="size-4" />
    </IconButton>
  );
}
