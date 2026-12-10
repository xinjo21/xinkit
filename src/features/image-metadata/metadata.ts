import { parseMetadata } from "@colorhythm/exiftool-wasm";
import zeroperlWasmUrl from "@colorhythm/exiftool-wasm/dist/esm/zeroperl-kahfs9b9.wasm?url";
import exifr from "exifr";

export type ImageMetadata = Record<string, unknown>;

const shutterCountTags = [
  "MechanicalShutterCount",
  "ShutterCount",
  "ShutterCount2",
  "ShutterCount3",
  "ImageCount",
  "ExposureCount",
];

export function getShutterCount(metadata: ImageMetadata): unknown {
  const entries = Object.entries(metadata);
  for (const tag of shutterCountTags) {
    const entry = entries.find(([key, value]) => {
      const tagName = key.split(":").at(-1);
      return (
        tagName?.toLowerCase() === tag.toLowerCase() &&
        value !== undefined &&
        value !== null
      );
    });
    if (entry) return entry[1];
  }
}

export async function readImageMetadata(file: File): Promise<ImageMetadata> {
  let metadata: unknown;
  try {
    metadata = await exifr.parse(file, {
      tiff: true,
      xmp: true,
      iptc: true,
      icc: true,
      jfif: true,
      ihdr: true,
    });
  } catch {
    metadata = {};
  }

  const parsedMetadata =
    metadata && typeof metadata === "object"
      ? Object.fromEntries(Object.entries(metadata))
      : {};
  let result;
  try {
    result = await parseMetadata(file, {
      args: ["-json", "-n", "-m", "-q", "-G1"],
      transform: (output) => JSON.parse(output) as unknown,
      fetch: () => fetch(zeroperlWasmUrl),
    });
  } catch {
    return parsedMetadata;
  }

  if (result.success) {
    const [exifToolMetadata] = Array.isArray(result.data) ? result.data : [];
    if (exifToolMetadata && typeof exifToolMetadata === "object") {
      const exifToolEntries = Object.entries(exifToolMetadata);
      const shutterCountFields = Object.fromEntries(
        exifToolEntries.filter(([key]) =>
          /(?:shutter|mechanical|image|exposure).*count|count.*(?:shutter|mechanical|image|exposure)/i.test(
            key,
          ),
        ),
      );
      const exifToolParsedMetadata = exifToolMetadata as ImageMetadata;
      const shutterCount = getShutterCount(exifToolParsedMetadata);
      if (shutterCount !== undefined) {
        return {
          ...parsedMetadata,
          ...shutterCountFields,
          ShutterCount: shutterCount,
        };
      }
      return { ...parsedMetadata, ...shutterCountFields };
    }
  }

  const shutterCount = getShutterCount(parsedMetadata);
  if (shutterCount !== undefined) {
    return { ...parsedMetadata, ShutterCount: shutterCount };
  }

  return parsedMetadata;
}

export function formatMetadataValue(value: unknown): string {
  if (value instanceof Date) return value.toLocaleString();
  if (value instanceof Uint8Array) return `${value.byteLength} bytes`;
  if (Array.isArray(value)) {
    return value.map(formatMetadataValue).join(", ");
  }
  if (value && typeof value === "object") {
    return JSON.stringify(value);
  }
  return String(value);
}
