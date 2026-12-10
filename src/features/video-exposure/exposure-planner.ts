export type ShutterMode = "speed" | "angle";

export type ExposureSettings = {
  iso: number;
  aperture: number;
  shutter: number;
};

export type ExposurePlan = {
  ndStops: number;
  nearestFilter: {
    label: string;
    stops: number;
    density: string;
  } | null;
};

const commonNdFilters = [
  { label: "ND 0.3 / 2×", stops: 1 },
  { label: "ND 0.6 / 4×", stops: 2 },
  { label: "ND 0.9 / 8×", stops: 3 },
  { label: "ND 1.2 / 16×", stops: 4 },
  { label: "ND 1.5 / 32×", stops: 5 },
  { label: "ND 1.8 / 64×", stops: 6 },
  { label: "ND 2.1 / 128×", stops: 7 },
  { label: "ND 2.4 / 256×", stops: 8 },
  { label: "ND 3.0 / 1024×", stops: 10 },
];

export function getShutterTime(
  shutter: number,
  mode: ShutterMode,
  frameRate: number,
) {
  if (mode === "angle") return shutter / (360 * frameRate);
  return shutter;
}

function exposureValue(settings: ExposureSettings, shutterTime: number) {
  return (settings.iso * shutterTime) / settings.aperture ** 2;
}

export function calculateExposurePlan(
  scene: ExposureSettings,
  desired: ExposureSettings,
  mode: ShutterMode,
  frameRate: number,
): ExposurePlan {
  const sceneExposure = exposureValue(
    scene,
    getShutterTime(scene.shutter, mode, frameRate),
  );
  const desiredExposure = exposureValue(
    desired,
    getShutterTime(desired.shutter, mode, frameRate),
  );
  const ndStops = Math.log2(sceneExposure / desiredExposure);
  const nearestFilter = commonNdFilters.reduce((nearest, filter) =>
    Math.abs(filter.stops - ndStops) < Math.abs(nearest.stops - ndStops)
      ? filter
      : nearest,
  );

  return {
    ndStops,
    nearestFilter:
      ndStops >= 0.5
        ? {
            ...nearestFilter,
            density: (nearestFilter.stops * 0.3).toFixed(1),
          }
        : null,
  };
}
