import {
  CalendarDays,
  Clock3,
  Coins,
  BookOpen,
  Contrast,
  FileImage,
  Gauge,
  KeyRound,
  LayoutDashboard,
  Palette,
  Ruler,
  Settings,
  Shield,
  Star,
  type LucideIcon,
} from "lucide-react";

export type UtilityGroup =
  | "Workspace"
  | "Conversion"
  | "Utilities"
  | "Design"
  | "Photography"
  | "Settings";

export const navigationShortcut = {
  prefix: "g",
  timeoutMs: 1000,
} as const;

export type Utility = {
  name: string;
  description: string;
  path: string;
  group: UtilityGroup;
  icon: LucideIcon;
  shortcutKey: string;
};

export function formatNavigationShortcut(key: string) {
  return `${navigationShortcut.prefix} ${key}`;
}

export function formatNavigationShortcutTimeout() {
  const seconds = navigationShortcut.timeoutMs / 1000;
  return `${seconds} ${seconds === 1 ? "second" : "seconds"}`;
}

export const utilities: Utility[] = [
  {
    name: "Dashboard",
    description: "Your everyday toolkit",
    path: "/",
    group: "Workspace",
    icon: LayoutDashboard,
    shortcutKey: "h",
  },
  {
    name: "Favorites",
    description: "Pinned tools",
    path: "/favorites",
    group: "Workspace",
    icon: Star,
    shortcutKey: "f",
  },
  {
    name: "Manual",
    description: "How to use XinKit",
    path: "/manual",
    group: "Workspace",
    icon: BookOpen,
    shortcutKey: "?",
  },
  {
    name: "Currency conversion",
    description: "Convert reference exchange rates",
    path: "/convert/currency",
    group: "Conversion",
    icon: Coins,
    shortcutKey: "c",
  },
  {
    name: "Unit conversion",
    description: "Convert measurements",
    path: "/convert/units",
    group: "Conversion",
    icon: Ruler,
    shortcutKey: "u",
  },
  {
    name: "Time conversion",
    description: "Timezones and timestamps",
    path: "/convert/time",
    group: "Conversion",
    icon: Clock3,
    shortcutKey: "t",
  },
  {
    name: "Date calculator",
    description: "Calculate dates and intervals",
    path: "/utils/date",
    group: "Conversion",
    icon: CalendarDays,
    shortcutKey: "d",
  },
  {
    name: "Password generator",
    description: "Generate a secure password",
    path: "/utils/password",
    group: "Utilities",
    icon: KeyRound,
    shortcutKey: "p",
  },
  {
    name: "Color generator",
    description: "Generate analogous, complementary, and shade palettes",
    path: "/utils/colors",
    group: "Design",
    icon: Palette,
    shortcutKey: "o",
  },
  {
    name: "Contrast checker",
    description: "Check text and background contrast",
    path: "/utils/contrast",
    group: "Design",
    icon: Contrast,
    shortcutKey: "a",
  },
  {
    name: "Image metadata",
    description: "Inspect local image metadata",
    path: "/photo/exif",
    group: "Photography",
    icon: FileImage,
    shortcutKey: "e",
  },
  {
    name: "Strip metadata",
    description: "Prepare a metadata-cleaned copy",
    path: "/photo/strip",
    group: "Photography",
    icon: Shield,
    shortcutKey: "m",
  },
  {
    name: "Megapixel calculator",
    description: "Explore image resolution",
    path: "/photo/megapixels",
    group: "Photography",
    icon: Gauge,
    shortcutKey: "x",
  },
  {
    name: "Settings",
    description: "Workspace preferences",
    path: "/settings",
    group: "Settings",
    icon: Settings,
    shortcutKey: "s",
  },
];

export const navigationGroups: UtilityGroup[] = [
  "Workspace",
  "Conversion",
  "Utilities",
  "Design",
  "Photography",
  "Settings",
];
