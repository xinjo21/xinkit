export type NdCalculationMode = "shutter-from-nd" | "nd-from-shutter";

export type NdFilter = {
  label: string;
  stops: number;
  density: string;
};

const commonNdFilters: NdFilter[] = [
  { label: "ND 0.3 / 2×", stops: 1, density: "0.3" },
  { label: "ND 0.6 / 4×", stops: 2, density: "0.6" },
  { label: "ND 0.9 / 8×", stops: 3, density: "0.9" },
  { label: "ND 1.2 / 16×", stops: 4, density: "1.2" },
  { label: "ND 1.5 / 32×", stops: 5, density: "1.5" },
  { label: "ND 1.8 / 64×", stops: 6, density: "1.8" },
  { label: "ND 2.1 / 128×", stops: 7, density: "2.1" },
  { label: "ND 2.4 / 256×", stops: 8, density: "2.4" },
  { label: "ND 3.0 / 1024×", stops: 10, density: "3.0" },
];

export function shutterTimeFromAngle(angle: number, frameRate: number) {
  return angle / (360 * frameRate);
}

export function shutterTimeWithNd(shutterTime: number, ndStops: number) {
  return shutterTime * 2 ** ndStops;
}

export function ndStopsForShutterChange(
  baseShutterTime: number,
  targetShutterTime: number,
) {
  return Math.log2(targetShutterTime / baseShutterTime);
}

export function getNearestNdFilter(stops: number) {
  return commonNdFilters.reduce((nearest, filter) =>
    Math.abs(filter.stops - stops) < Math.abs(nearest.stops - stops)
      ? filter
      : nearest,
  );
}

export function parseShutterTime(value: string) {
  const shutter = value.trim();
  const fraction = /^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/.exec(shutter);

  if (fraction) {
    const numerator = Number(fraction[1]);
    const denominator = Number(fraction[2]);
    const seconds = numerator / denominator;
    return numerator > 0 &&
      denominator > 0 &&
      Number.isFinite(seconds) &&
      seconds > 0
      ? seconds
      : null;
  }

  const seconds = Number(shutter.replace(/\s*s$/i, ""));
  return shutter !== "" && Number.isFinite(seconds) && seconds > 0
    ? seconds
    : null;
}

export function formatShutterTime(seconds: number) {
  if (seconds < 1) {
    const denominator = Math.round(1 / seconds);
    const nearestShutterTime = 1 / denominator;
    const fraction = `1/${denominator}`;
    return Math.abs(nearestShutterTime - seconds) / seconds < 0.01
      ? fraction
      : `≈${fraction}`;
  }

  return `${Number(seconds.toFixed(3))} s`;
}
