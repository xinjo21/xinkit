export type RgbColor = {
  red: number;
  green: number;
  blue: number;
};

type HslColor = {
  hue: number;
  saturation: number;
  lightness: number;
};

export type ContrastResult = {
  ratio: number;
  aaNormal: boolean;
  aaLarge: boolean;
  aaaNormal: boolean;
  aaaLarge: boolean;
};

export function normalizeHex(value: string) {
  const match = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(value.trim());
  if (!match) return null;

  const digits =
    match[1].length === 3
      ? [...match[1]].map((digit) => `${digit}${digit}`).join("")
      : match[1];
  return `#${digits.toUpperCase()}`;
}

function parseHex(value: string): RgbColor | null {
  const hex = normalizeHex(value);
  if (!hex) return null;

  return {
    red: Number.parseInt(hex.slice(1, 3), 16),
    green: Number.parseInt(hex.slice(3, 5), 16),
    blue: Number.parseInt(hex.slice(5, 7), 16),
  };
}

function toHex({ red, green, blue }: RgbColor) {
  const hexChannel = (channel: number) =>
    Math.round(channel).toString(16).padStart(2, "0");
  return `#${hexChannel(red)}${hexChannel(green)}${hexChannel(blue)}`.toUpperCase();
}

function rgbToHsl({ red, green, blue }: RgbColor): HslColor {
  const r = red / 255;
  const g = green / 255;
  const b = blue / 255;
  const maximum = Math.max(r, g, b);
  const minimum = Math.min(r, g, b);
  const difference = maximum - minimum;
  const lightness = (maximum + minimum) / 2;
  let hue = 0;
  let saturation = 0;

  if (difference !== 0) {
    saturation = difference / (1 - Math.abs(2 * lightness - 1));
    switch (maximum) {
      case r:
        hue = ((g - b) / difference) % 6;
        break;
      case g:
        hue = (b - r) / difference + 2;
        break;
      default:
        hue = (r - g) / difference + 4;
    }
    hue = (hue * 60 + 360) % 360;
  }

  return { hue, saturation, lightness };
}

function hslToHex({ hue, saturation, lightness }: HslColor) {
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const section = hue / 60;
  const secondary = chroma * (1 - Math.abs((section % 2) - 1));
  const offset = lightness - chroma / 2;
  let rgb: RgbColor;

  if (section < 1) rgb = { red: chroma, green: secondary, blue: 0 };
  else if (section < 2) rgb = { red: secondary, green: chroma, blue: 0 };
  else if (section < 3) rgb = { red: 0, green: chroma, blue: secondary };
  else if (section < 4) rgb = { red: 0, green: secondary, blue: chroma };
  else if (section < 5) rgb = { red: secondary, green: 0, blue: chroma };
  else rgb = { red: chroma, green: 0, blue: secondary };

  return toHex({
    red: (rgb.red + offset) * 255,
    green: (rgb.green + offset) * 255,
    blue: (rgb.blue + offset) * 255,
  });
}

export function getColorPalettes(value: string) {
  const rgb = parseHex(value);
  if (!rgb) return null;
  const hsl = rgbToHsl(rgb);
  const withHueOffset = (offset: number) => ({
    ...hsl,
    hue: (hsl.hue + offset + 360) % 360,
  });

  return {
    analogous: [-30, 0, 30].map((offset) => hslToHex(withHueOffset(offset))),
    complementary: [hsl, withHueOffset(180)].map(hslToHex),
    goldenAngle: Array.from({ length: 6 }, (_, index) =>
      hslToHex(withHueOffset(index * 137.508)),
    ),
    shades: [15, 30, 45, 60, 75, 90].map((lightness) =>
      hslToHex({ ...hsl, lightness: lightness / 100 }),
    ),
  };
}

function getRelativeLuminance(color: RgbColor) {
  const linearize = (channel: number) => {
    const srgb = channel / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  };

  return (
    0.2126 * linearize(color.red) +
    0.7152 * linearize(color.green) +
    0.0722 * linearize(color.blue)
  );
}

export function getContrastResult(foreground: string, background: string) {
  const foregroundRgb = parseHex(foreground);
  const backgroundRgb = parseHex(background);
  if (!foregroundRgb || !backgroundRgb) return null;

  const foregroundLuminance = getRelativeLuminance(foregroundRgb);
  const backgroundLuminance = getRelativeLuminance(backgroundRgb);
  const lighter = Math.max(foregroundLuminance, backgroundLuminance);
  const darker = Math.min(foregroundLuminance, backgroundLuminance);
  const ratio = (lighter + 0.05) / (darker + 0.05);

  return {
    ratio,
    aaNormal: ratio >= 4.5,
    aaLarge: ratio >= 3,
    aaaNormal: ratio >= 7,
    aaaLarge: ratio >= 4.5,
  } satisfies ContrastResult;
}
