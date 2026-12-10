import { Clapperboard, FileVideoCamera, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "../../components/ui/button";
import { Field, TextInput } from "../../components/ui/form-controls";
import { PageHeading } from "../../components/ui/page-heading";
import { Panel } from "../../components/ui/panel";
import { formatMetadataValue } from "../image-metadata/metadata";
import { readVideoMetadata, type VideoMetadata } from "./video-metadata";

const supportedFormats =
  "video/*,.mp4,.mov,.m4v,.3gp,.3g2,.avi,.mkv,.webm,.mts,.m2ts,.mpg,.mpeg,.wmv,.vob,.ogv,.mxf";

function findTag(metadata: VideoMetadata, names: string[]) {
  const tagNames = new Set(names.map((name) => name.toLowerCase()));
  return Object.entries(metadata).find(([key, value]) => {
    const tag = key.split(":").at(-1)?.toLowerCase();
    return tag && tagNames.has(tag) && value !== undefined && value !== null;
  })?.[1];
}

function formatFileSize(size: number) {
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDuration(value: unknown) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
    return value === undefined ? undefined : formatMetadataValue(value);
  }
  const hours = Math.floor(value / 3600);
  const minutes = Math.floor((value % 3600) / 60);
  const seconds = value % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${seconds.toFixed(2).padStart(5, "0")}`;
}

function getVideoDetails(file: File, metadata: VideoMetadata) {
  const width = findTag(metadata, ["ImageWidth", "SourceImageWidth"]);
  const height = findTag(metadata, ["ImageHeight", "SourceImageHeight"]);
  const dimensions =
    width !== undefined && height !== undefined
      ? `${formatMetadataValue(width)} × ${formatMetadataValue(height)}`
      : undefined;
  const extension = file.name.split(".").pop()?.toUpperCase();

  return [
    { label: "Format", value: file.type || extension },
    {
      label: "Duration",
      value: formatDuration(
        findTag(metadata, ["Duration", "MediaDuration", "TrackDuration"]),
      ),
    },
    { label: "Dimensions", value: dimensions },
    {
      label: "Frame rate",
      value: findTag(metadata, ["VideoFrameRate", "FrameRate"]),
    },
    {
      label: "Video codec",
      value: findTag(metadata, ["CompressorName", "CompressorID"]),
    },
    {
      label: "Audio codec",
      value: findTag(metadata, ["AudioFormat", "AudioCodec"]),
    },
    {
      label: "Camera",
      value: [findTag(metadata, ["Make"]), findTag(metadata, ["Model"])]
        .filter((value) => value !== undefined)
        .map(formatMetadataValue)
        .join(" "),
    },
    { label: "Lens", value: findTag(metadata, ["LensModel"]) },
    { label: "ISO", value: findTag(metadata, ["ISO"]) },
    {
      label: "Aperture",
      value: findTag(metadata, ["FNumber", "Aperture"]),
    },
    {
      label: "Shutter",
      value: findTag(metadata, ["ExposureTime", "ShutterSpeed"]),
    },
    {
      label: "Date recorded",
      value: findTag(metadata, [
        "DateTimeOriginal",
        "CreateDate",
        "MediaCreateDate",
      ]),
    },
  ].filter(
    (item): item is { label: string; value: unknown } =>
      item.value !== undefined && item.value !== null && item.value !== "",
  );
}

export function VideoMetadataPage() {
  const [file, setFile] = useState<File | null>(null);
  const [inspection, setInspection] = useState<{
    file: File;
    metadata?: VideoMetadata;
    error?: boolean;
  } | null>(null);

  useEffect(() => {
    if (!file) return;

    let active = true;

    void readVideoMetadata(file)
      .then((result) => {
        if (active) setInspection({ file, metadata: result });
      })
      .catch(() => {
        if (active) setInspection({ file, error: true });
      });

    return () => {
      active = false;
    };
  }, [file]);

  const metadata =
    inspection?.file === file ? (inspection.metadata ?? null) : null;
  const error = inspection?.file === file && inspection.error === true;
  const loading = file !== null && inspection?.file !== file;
  const details = file && metadata ? getVideoDetails(file, metadata) : [];

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      <PageHeading
        description="Inspect available video and camera metadata locally. Your video stays in this browser and is never uploaded or saved."
        path="video/metadata"
        title="Video metadata"
      />
      <Panel className="space-y-5 p-5 sm:p-6">
        <Field label="Choose a video file">
          <TextInput
            accept={supportedFormats}
            onChange={(event) => {
              setFile(event.target.files?.[0] ?? null);
              event.target.value = "";
            }}
            type="file"
          />
        </Field>
        {file && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-xinkit-border pt-4">
            <div className="flex min-w-0 items-center gap-3">
              <FileVideoCamera
                aria-hidden="true"
                className="size-5 shrink-0 text-terminal-blue"
              />
              <div className="min-w-0">
                <p className="break-all text-sm font-medium text-xinkit-text">
                  {file.name}
                </p>
                <p className="text-xs text-xinkit-muted">
                  {formatFileSize(file.size)} ·{" "}
                  {file.type || "Video type not specified"}
                </p>
              </div>
            </div>
            <Button
              onClick={() => {
                setFile(null);
              }}
              type="button"
              variant="secondary"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              Clear
            </Button>
          </div>
        )}
        {loading && (
          <p aria-live="polite" className="text-xs text-xinkit-muted">
            Reading video metadata…
          </p>
        )}
        {error && (
          <p aria-live="polite" className="text-xs text-xinkit-error">
            Metadata could not be read from this video. This does not mean the
            video is damaged.
          </p>
        )}
        {file && metadata && !loading && !error && details.length === 0 && (
          <p aria-live="polite" className="text-xs text-xinkit-muted">
            No supported video or camera metadata was found in this file.
          </p>
        )}
        {details.length > 0 && (
          <section aria-label="Video metadata results" className="space-y-3">
            <h2 className="text-sm font-medium text-xinkit-text">
              Available details
            </h2>
            <dl className="grid gap-px border border-xinkit-border bg-xinkit-border sm:grid-cols-2">
              {details.map(({ label, value }) => (
                <div
                  className="min-w-0 space-y-1 bg-xinkit-surface p-3"
                  key={label}
                >
                  <dt className="text-xs text-xinkit-muted">{label}</dt>
                  <dd className="break-words text-xs text-xinkit-text">
                    {formatMetadataValue(value)}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}
        {!file && (
          <div className="flex items-center gap-3 text-xs text-xinkit-muted">
            <Clapperboard
              aria-hidden="true"
              className="size-4 text-terminal-blue"
            />
            Select a local video to inspect metadata embedded by its camera or
            encoder.
          </div>
        )}
        <p className="border-t border-xinkit-border pt-4 text-xs leading-relaxed text-xinkit-muted">
          Available fields depend on the file format and recording device.
          Personal metadata is shown only on this page and is not persisted.
        </p>
      </Panel>
    </div>
  );
}
