import { parseMetadata, writeMetadata } from "@colorhythm/exiftool-wasm";
import zeroperlWasmUrl from "@colorhythm/exiftool-wasm/dist/esm/zeroperl-kahfs9b9.wasm?url";

export type StripResult = {
  blob: Blob;
  filename: string;
  method: "ExifTool" | "Browser re-encode";
  note: string;
};

const verificationArgs = [
  "-json",
  "-G1",
  "-a",
  "-s",
  "-m",
  "-q",
  "-EXIF:all",
  "-IPTC:all",
  "-XMP:all",
  "-MakerNotes:all",
  "-GPS:all",
  "-ICC_Profile:all",
  "-Photoshop:all",
  "-PNG:all",
  "-JFIF:all",
  "-QuickTime:all",
  "-RIFF:all",
  "-JUMBF:all",
];

function outputFilename(file: File, type: string, preserveExtension = false) {
  const extension =
    preserveExtension && /\.[^.]+$/.test(file.name)
      ? file.name.split(".").pop()?.toLowerCase()
      : type === "image/jpeg"
        ? "jpg"
        : type === "image/png"
          ? "png"
          : type === "image/webp"
            ? "webp"
            : "img";
  const basename = file.name.replace(/\.[^.]+$/, "") || "image";
  return `${basename}-metadata-removed.${extension}`;
}

async function verifyMetadataRemoved(file: File) {
  const result = await parseMetadata(file, {
    args: verificationArgs,
    transform: (output) => JSON.parse(output) as unknown,
    fetch: () => fetch(zeroperlWasmUrl),
  });
  if (!result.success) return false;
  const [metadata] = Array.isArray(result.data) ? result.data : [];
  if (!metadata || typeof metadata !== "object") return false;
  return Object.keys(metadata).every(
    (key) => key === "SourceFile" || key.startsWith("File:"),
  );
}

function encodeCanvas(
  canvas: HTMLCanvasElement,
  type: string,
  quality?: number,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob || blob.type !== type) {
          reject(new Error(`This browser cannot encode ${type}.`));
          return;
        }
        resolve(blob);
      },
      type,
      quality,
    );
  });
}

async function stripWithBrowser(file: File): Promise<StripResult> {
  const bitmap = await createImageBitmap(file);
  try {
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas image processing is unavailable.");

    const inputType = file.type.toLowerCase();
    const isJpeg = inputType === "image/jpeg" || /\.jpe?g$/i.test(file.name);
    const isPng = inputType === "image/png" || /\.png$/i.test(file.name);
    const outputType = isJpeg || !isPng ? "image/jpeg" : "image/png";

    if (outputType === "image/jpeg") {
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
    }
    context.drawImage(bitmap, 0, 0);
    const blob = await encodeCanvas(
      canvas,
      outputType,
      outputType === "image/jpeg" ? 0.92 : undefined,
    );
    const verificationFile = new File(
      [blob],
      outputFilename(file, outputType),
      { type: outputType },
    );
    if (!(await verifyMetadataRemoved(verificationFile))) {
      throw new Error("The browser fallback output could not be verified.");
    }

    const note =
      outputType === "image/png"
        ? "Browser re-encode fallback; PNG pixels are preserved, but ancillary image data and color profiles may change."
        : outputType === "image/jpeg"
          ? "Browser re-encode fallback; JPEG image quality, resolution metadata, and color profiles may change. Transparent areas, if any, are flattened to white."
          : "Browser re-encode fallback; image quality, resolution metadata, and browser-specific encoding may change.";
    return {
      blob,
      filename: outputFilename(file, outputType),
      method: "Browser re-encode",
      note,
    };
  } finally {
    bitmap.close();
  }
}

export async function stripImageMetadata(file: File): Promise<StripResult> {
  try {
    const result = await writeMetadata(
      file,
      {},
      {
        args: ["-all="],
        fetch: () => fetch(zeroperlWasmUrl),
      },
    );
    if (result.success) {
      const blob = new Blob([result.data], { type: file.type });
      const verificationFile = new File(
        [blob],
        `${file.name.replace(/\.[^.]+$/, "") || "image"}${file.name.match(/\.[^.]+$/)?.[0] ?? ""}`,
        { type: file.type },
      );
      if (await verifyMetadataRemoved(verificationFile)) {
        return {
          blob,
          filename: outputFilename(file, file.type, true),
          method: "ExifTool",
          note: "Format-aware metadata removal; image data was not re-encoded.",
        };
      }
    }
  } catch {
    // Unsupported formats continue through the explicitly labeled fallback.
  }

  return stripWithBrowser(file);
}
