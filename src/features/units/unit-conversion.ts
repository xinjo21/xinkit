import convert from "convert-units";

export const unitMeasures = [
  { label: "Length", value: "length" },
  { label: "Mass", value: "mass" },
  { label: "Volume", value: "volume" },
  { label: "Area", value: "area" },
  { label: "Temperature", value: "temperature" },
  { label: "Speed", value: "speed" },
  { label: "Digital storage", value: "digital" },
  { label: "Time", value: "time" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: convert.Measure;
}>;

export function getUnits(measure: convert.Measure) {
  return convert().list(measure);
}

export function convertUnit(
  value: number,
  from: convert.Unit,
  to: convert.Unit,
) {
  return convert(value).from(from).to(to);
}
