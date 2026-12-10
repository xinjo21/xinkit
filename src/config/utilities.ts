import {
  CalendarDays,
  Clock3,
  Coins,
  BookOpen,
  Contrast,
  Clapperboard,
  FileImage,
  Gauge,
  History,
  Aperture,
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
  "Workspace" | "Conversion" | "Utilities" | "Design" | "Media" | "Settings";

export type Utility = {
  name: string;
  description: string;
  path: string;
  group: UtilityGroup;
  icon: LucideIcon;
  command: string;
  commandExample?: {
    input: string;
    description: string;
  };
};

export const utilities: Utility[] = [
  {
    name: "Dashboard",
    description: "Your everyday toolkit",
    path: "/",
    group: "Workspace",
    icon: LayoutDashboard,
    command: "dash",
    commandExample: {
      input: "dash",
      description: "Open the dashboard.",
    },
  },
  {
    name: "Favorites",
    description: "Pinned tools",
    path: "/favorites",
    group: "Workspace",
    icon: Star,
    command: "fav",
    commandExample: {
      input: "fav",
      description: "Open your favorites.",
    },
  },
  {
    name: "History",
    description: "Recently used tools",
    path: "/history",
    group: "Settings",
    icon: History,
    command: "hist",
    commandExample: {
      input: "hist",
      description: "Open your utility history.",
    },
  },
  {
    name: "Manual",
    description: "How to use XinKit",
    path: "/manual",
    group: "Workspace",
    icon: BookOpen,
    command: "man",
    commandExample: {
      input: "man",
      description: "Open this manual.",
    },
  },
  {
    name: "Currency conversion",
    description: "Convert reference exchange rates",
    path: "/convert/currency",
    group: "Conversion",
    icon: Coins,
    command: "curr",
    commandExample: {
      input: "curr 100 usd to php",
      description:
        "Preview one conversion; the Currency page supports four targets.",
    },
  },
  {
    name: "Unit conversion",
    description: "Convert measurements",
    path: "/convert/units",
    group: "Conversion",
    icon: Ruler,
    command: "unit",
    commandExample: {
      input: "unit m to ft",
      description: "Convert meters to feet; the amount defaults to 1.",
    },
  },
  {
    name: "Time conversion",
    description: "Timezones and timestamps",
    path: "/convert/time",
    group: "Conversion",
    icon: Clock3,
    command: "time",
    commandExample: {
      input: "time 1pm ph to cet",
      description:
        "Convert Manila time to Paris time. IANA zone names also work.",
    },
  },
  {
    name: "Date calculator",
    description: "Calculate dates and intervals",
    path: "/utils/date",
    group: "Conversion",
    icon: CalendarDays,
    command: "date",
    commandExample: {
      input: "date 09212000 to now",
      description: "Count the days from September 21, 2000 to today.",
    },
  },
  {
    name: "Password generator",
    description: "Generate a secure password",
    path: "/utils/password",
    group: "Utilities",
    icon: KeyRound,
    command: "pass",
    commandExample: {
      input: "pass lc uc no sy 20",
      description:
        "Generate 20 characters using lowercase, uppercase, numbers, and symbols.",
    },
  },
  {
    name: "Color generator",
    description: "Generate color palettes from a HEX color",
    path: "/utils/colors",
    group: "Design",
    icon: Palette,
    command: "colg",
    commandExample: {
      input: "colg",
      description: "Open the color palette generator.",
    },
  },
  {
    name: "Contrast checker",
    description: "Check text and background contrast",
    path: "/utils/contrast",
    group: "Design",
    icon: Contrast,
    command: "cont",
    commandExample: {
      input: "cont",
      description: "Open the contrast checker.",
    },
  },
  {
    name: "Image metadata",
    description: "Inspect local image metadata",
    path: "/photo/exif",
    group: "Media",
    icon: FileImage,
    command: "meta",
    commandExample: {
      input: "meta",
      description: "Open the image metadata inspector.",
    },
  },
  {
    name: "Video metadata",
    description: "Inspect metadata from a video on your device",
    path: "/video/metadata",
    group: "Media",
    icon: Clapperboard,
    command: "vmeta",
    commandExample: {
      input: "vmeta",
      description: "Open the upcoming video metadata inspector.",
    },
  },
  {
    name: "Strip metadata",
    description: "Prepare a metadata-cleaned copy",
    path: "/photo/strip",
    group: "Media",
    icon: Shield,
    command: "strip",
    commandExample: {
      input: "strip",
      description: "Open the metadata removal tool.",
    },
  },
  {
    name: "Exposure planner",
    description: "Compare video exposure settings and ND filters",
    path: "/video/exposure",
    group: "Media",
    icon: Aperture,
    command: "exp",
    commandExample: {
      input: "exp",
      description: "Estimate exposure equivalence and ND filter strength.",
    },
  },
  {
    name: "Megapixel calculator",
    description: "Explore image resolution",
    path: "/photo/megapixels",
    group: "Media",
    icon: Gauge,
    command: "mpcalc",
    commandExample: {
      input: "mpcalc",
      description: "Open the megapixel calculator.",
    },
  },
  {
    name: "Settings",
    description: "Workspace preferences",
    path: "/settings",
    group: "Settings",
    icon: Settings,
    command: "sett",
    commandExample: {
      input: "sett",
      description: "Open settings.",
    },
  },
];

export const navigationGroups: UtilityGroup[] = [
  "Workspace",
  "Conversion",
  "Media",
  "Utilities",
  "Design",
  "Settings",
];
