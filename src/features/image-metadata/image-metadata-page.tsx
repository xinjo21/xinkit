import { FileImage, ImagePlus, RotateCcw } from "lucide-react";
import { useEffect, useState, type DragEvent } from "react";
import { Button } from "../../components/ui/button";
import { PageHeading } from "../../components/ui/page-heading";
import { Panel } from "../../components/ui/panel";
import {
  formatMetadataValue,
  getShutterCount,
  readImageMetadata,
  type ImageMetadata,
} from "./metadata";

const supportedFormats =
  ".jpg,.jpeg,.tif,.tiff,.png,.heic,.heif,.avif,.iiq,.nef,.nrw,.arw,.srf,.sr2,.cr2,.cr3,.crw,.raf,.orf,.rw2,.pef,.dng";

function formatFileSize(size: number) {
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

function formatLabel(key: string) {
  return key.replace(/([a-z0-9])([A-Z])/g, "$1 $2");
}

const priorityMetadataKeys = new Set([
  "LensModel",
  "Make",
  "Model",
  "Software",
  "ISO",
  "FNumber",
  "ExposureTime",
  "ShutterCount",
  "MechanicalShutterCount",
  "ImageCount",
  "ShutterCount2",
  "DateTime",
  "MeteringMode",
  "Flash",
  "FocalLength",
  "ExposureMode",
  "ExposureCompensation",
  "DateTimeOriginal",
]);

function formatShutterSpeed(value: unknown) {
  if (typeof value !== "number" || value <= 0) {
    return value === undefined || value === null
      ? undefined
      : formatMetadataValue(value);
  }

  const denominator = Math.round(1 / value);
  return value < 1 && Math.abs(value - 1 / denominator) / value < 0.01
    ? `1/${denominator} s`
    : `${value} s`;
}

function formatFormat(file: File) {
  const extension = file.name.split(".").pop();
  const format = file.type.startsWith("image/")
    ? file.type.split("/").pop()
    : extension;
  if (!format) return "Unknown";
  return format.toLowerCase() === "jpg" ? "JPEG" : format.toUpperCase();
}

export function ImageMetadataPage() {
  const [file, setFile] = useState<File | null>(null);
  const [inspection, setInspection] = useState<{
    file: File;
    metadata?: ImageMetadata;
    error?: string;
  } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setIsDragging(false);
    setFile(event.dataTransfer.files[0] ?? null);
  }

  useEffect(() => {
    if (!file) return;

    let active = true;

    void readImageMetadata(file)
      .then((result) => {
        if (active) setInspection({ file, metadata: result });
      })
      .then(undefined, () => {
        if (active) {
          setInspection({
            file,
            error:
              "Metadata could not be read from this image. This does not mean the image is damaged.",
          });
        }
      });

    return () => {
      active = false;
    };
  }, [file]);

  const metadata =
    inspection?.file === file ? (inspection.metadata ?? null) : null;
  const error = inspection?.file === file ? (inspection.error ?? null) : null;
  const loading = file !== null && inspection?.file !== file;
  const metadataEntries = Object.entries(metadata ?? {}).filter(
    ([key, value]) =>
      !key.startsWith("_") &&
      key !== "errors" &&
      !priorityMetadataKeys.has(key) &&
      value !== undefined &&
      value !== null &&
      typeof value !== "function",
  );
  const prioritizedMetadata = file
    ? [
        { label: "Make", value: metadata?.Make },
        { label: "Camera model", value: metadata?.Model },
        { label: "Lens model", value: metadata?.LensModel },
        { label: "Format", value: formatFormat(file) },
        { label: "Software", value: metadata?.Software },
        { label: "ISO", value: metadata?.ISO },
        {
          label: "Aperture",
          value:
            metadata?.FNumber === undefined
              ? undefined
              : `f/${formatMetadataValue(metadata.FNumber)}`,
        },
        {
          label: "Shutter speed",
          value: formatShutterSpeed(metadata?.ExposureTime),
        },
        {
          label: "Focal length",
          value:
            metadata?.FocalLength === undefined
              ? undefined
              : `${formatMetadataValue(metadata.FocalLength)} mm`,
        },
        {
          label: "Shutter count",
          value: getShutterCount(metadata ?? {}),
          important: true,
        },
        { label: "Date", value: metadata?.DateTime },
        { label: "Metering", value: metadata?.MeteringMode },
        { label: "Flash", value: metadata?.Flash },

        {
          label: "Exposure compensation",
          value:
            metadata?.ExposureCompensation === undefined
              ? undefined
              : `${formatMetadataValue(metadata.ExposureCompensation)} EV`,
        },
        { label: "Exposure mode", value: metadata?.ExposureMode },
        {
          label: "Date/time original",
          value: metadata?.DateTimeOriginal,
        },
      ]
    : [];

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      <PageHeading
        description="Inspect metadata from an image on your device. Files are processed in this browser and are not uploaded or saved."
        path="photo/exif"
        title="Image metadata"
      />
      <Panel className="space-y-5 p-5 sm:p-6">
        <label
          className={`flex min-h-40 cursor-pointer flex-col items-center justify-center gap-3 border border-dashed p-6 text-center transition-colors focus-within:border-terminal-blue ${
            isDragging
              ? "border-terminal-blue bg-xinkit-raised"
              : "border-xinkit-border bg-xinkit-raised/50 hover:border-terminal-blue"
          }`}
          onDragEnter={() => setIsDragging(true)}
          onDragLeave={(event) => {
            if (
              !(event.relatedTarget instanceof Node) ||
              !event.currentTarget.contains(event.relatedTarget)
            ) {
              setIsDragging(false);
            }
          }}
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
        >
          <ImagePlus aria-hidden="true" className="size-6 text-terminal-blue" />
          <span className="text-sm font-medium text-xinkit-text">
            {isDragging
              ? "Drop image to inspect"
              : file
                ? "Drop a different image or choose one"
                : "Drop an image or choose one"}
          </span>
          <span className="text-xs text-xinkit-muted">
            JPEG, TIFF, PNG, HEIF/HEIC, AVIF, or camera RAW · one image at a
            time
          </span>
          <input
            accept={supportedFormats}
            className="sr-only"
            onChange={(event) => {
              setFile(event.target.files?.[0] ?? null);
              event.target.value = "";
            }}
            type="file"
          />
        </label>

        {file && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-xinkit-border pt-4">
            <div className="flex min-w-0 items-center gap-3">
              <FileImage
                aria-hidden="true"
                className="size-5 shrink-0 text-terminal-blue"
              />
              <div className="min-w-0">
                <p className="break-all text-sm font-medium text-xinkit-text">
                  {file.name}
                </p>
                <p className="text-xs text-xinkit-muted">
                  {formatFileSize(file.size)} ·{" "}
                  {file.type || "Image type not specified"}
                </p>
              </div>
            </div>
            <Button
              onClick={() => setFile(null)}
              type="button"
              variant="secondary"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              Clear
            </Button>
          </div>
        )}

        {file && (
          <section aria-label="Priority image details" className="space-y-3">
            <h2 className="text-sm font-medium text-xinkit-text">
              Key image details
            </h2>
            <dl className="grid gap-px border border-xinkit-border bg-xinkit-border sm:grid-cols-2">
              {prioritizedMetadata.map(({ label, value, important }) => (
                <div
                  className={`min-w-0 space-y-1 p-3 ${
                    important ? "bg-terminal-blue/10" : "bg-xinkit-surface"
                  }`}
                  key={label}
                >
                  <dt className="text-xs text-xinkit-muted">{label}</dt>
                  <dd
                    className={`break-words text-xs ${
                      important
                        ? "font-semibold text-terminal-blue"
                        : "text-xinkit-text"
                    }`}
                  >
                    {value === undefined || value === null
                      ? label === "Shutter count"
                        ? "Not available in this file’s metadata"
                        : "Not available"
                      : formatMetadataValue(value)}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {loading && (
          <p aria-live="polite" className="text-xs text-xinkit-muted">
            Reading image metadata…
          </p>
        )}
        {error && (
          <p aria-live="polite" className="text-xs text-xinkit-error">
            {error}
          </p>
        )}
        {metadata && !loading && !error && metadataEntries.length === 0 && (
          <p aria-live="polite" className="text-xs text-xinkit-muted">
            No supported metadata was found in this image.
          </p>
        )}
        {metadataEntries.length > 0 && (
          <section aria-label="Image metadata results" className="space-y-3">
            <h2 className="text-sm font-medium text-xinkit-text">
              Metadata ({metadataEntries.length} fields)
            </h2>
            <dl className="grid gap-px border border-xinkit-border bg-xinkit-border sm:grid-cols-2">
              {metadataEntries.map(([key, value]) => (
                <div
                  className="min-w-0 space-y-1 bg-xinkit-surface p-3"
                  key={key}
                >
                  <dt className="text-xs text-xinkit-muted">
                    {formatLabel(key)}
                  </dt>
                  <dd className="break-words text-xs text-xinkit-text">
                    {formatMetadataValue(value)}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <p className="border-t border-xinkit-border pt-4 text-xs leading-relaxed text-xinkit-muted">
          Metadata and shutter-count availability depends on the file and camera
          model. Counts are read from supported manufacturer-specific maker
          notes.
        </p>
      </Panel>
    </div>
  );
}
