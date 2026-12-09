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

export type Utility = {
  name: string;
  description: string;
  path: string;
  group: UtilityGroup;
  icon: LucideIcon;
  command: string;
};

export const utilities: Utility[] = [
  {
    name: "Dashboard",
    description: "Your everyday toolkit",
    path: "/",
    group: "Workspace",
    icon: LayoutDashboard,
    command: "dash",
  },
  {
    name: "Favorites",
    description: "Pinned tools",
    path: "/favorites",
    group: "Workspace",
    icon: Star,
    command: "fav",
  },
  {
    name: "Manual",
    description: "How to use XinKit",
    path: "/manual",
    group: "Workspace",
    icon: BookOpen,
    command: "man",
  },
  {
    name: "Currency conversion",
    description: "Convert reference exchange rates",
    path: "/convert/currency",
    group: "Conversion",
    icon: Coins,
    command: "curr",
  },
  {
    name: "Unit conversion",
    description: "Convert measurements",
    path: "/convert/units",
    group: "Conversion",
    icon: Ruler,
    command: "unit",
  },
  {
    name: "Time conversion",
    description: "Timezones and timestamps",
    path: "/convert/time",
    group: "Conversion",
    icon: Clock3,
    command: "time",
  },
  {
    name: "Date calculator",
    description: "Calculate dates and intervals",
    path: "/utils/date",
    group: "Conversion",
    icon: CalendarDays,
    command: "date",
  },
  {
    name: "Password generator",
    description: "Generate a secure password",
    path: "/utils/password",
    group: "Utilities",
    icon: KeyRound,
    command: "pass",
  },
  {
    name: "Color generator",
    description: "Generate color palettes from a HEX color",
    path: "/utils/colors",
    group: "Design",
    icon: Palette,
    command: "colg",
  },
  {
    name: "Contrast checker",
    description: "Check text and background contrast",
    path: "/utils/contrast",
    group: "Design",
    icon: Contrast,
    command: "cont",
  },
  {
    name: "Image metadata",
    description: "Inspect local image metadata",
    path: "/photo/exif",
    group: "Photography",
    icon: FileImage,
    command: "meta",
  },
  {
    name: "Strip metadata",
    description: "Prepare a metadata-cleaned copy",
    path: "/photo/strip",
    group: "Photography",
    icon: Shield,
    command: "strip",
  },
  {
    name: "Megapixel calculator",
    description: "Explore image resolution",
    path: "/photo/megapixels",
    group: "Photography",
    icon: Gauge,
    command: "mpcalc",
  },
  {
    name: "Settings",
    description: "Workspace preferences",
    path: "/settings",
    group: "Settings",
    icon: Settings,
    command: "sett",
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
