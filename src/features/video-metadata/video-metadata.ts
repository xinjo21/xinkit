import { parseMetadata } from "@colorhythm/exiftool-wasm";
import zeroperlWasmUrl from "@colorhythm/exiftool-wasm/dist/esm/zeroperl-kahfs9b9.wasm?url";

export type VideoMetadata = Record<string, unknown>;

export async function readVideoMetadata(file: File): Promise<VideoMetadata> {
  const result = await parseMetadata(file, {
    args: ["-json", "-n", "-m", "-q", "-G1"],
    transform: (output) => JSON.parse(output) as unknown,
    fetch: () => fetch(zeroperlWasmUrl),
  });

  if (!result.success) {
    throw new Error("Unable to read metadata from this video.");
  }

  const [metadata] = Array.isArray(result.data) ? result.data : [];
  return metadata && typeof metadata === "object"
    ? (metadata as VideoMetadata)
    : {};
}
