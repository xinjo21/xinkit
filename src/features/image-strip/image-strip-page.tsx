import { FileImage, ImagePlus, X } from "lucide-react";
import { useState, type DragEvent } from "react";
import { Button } from "../../components/ui/button";
import { PageHeading } from "../../components/ui/page-heading";
import { Panel } from "../../components/ui/panel";
import { Spinner } from "../../components/ui/spinner";
import { stripImageMetadata, type StripResult } from "./metadata-stripper";

const supportedExtensions =
  /\.(jpe?g|tiff?|png|heic|heif|avif|iiq|nef|nrw|arw|srf|sr2|cr2|cr3|crw|raf|orf|rw2|pef|dng)$/i;

type StripItem = {
  id: string;
  file: File;
  result?: StripResult;
  error?: string;
  processing: boolean;
};

function formatFileSize(size: number) {
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

function download(item: StripItem) {
  if (!item.result) return;
  const url = URL.createObjectURL(item.result.blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = item.result.filename;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function ImageStripPage() {
  const [items, setItems] = useState<StripItem[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [selectionMessage, setSelectionMessage] = useState("");

  async function processFiles(files: FileList | File[]) {
    if (processing) return;
    const fileList = Array.from(files);
    const selected = fileList.filter((file) =>
      supportedExtensions.test(file.name),
    );
    setSelectionMessage(
      fileList.length > selected.length
        ? `${fileList.length - selected.length} unsupported file(s) skipped.`
        : "",
    );
    if (selected.length === 0) return;
    setProcessing(true);
    const pending = selected.map((file) => ({
      id: crypto.randomUUID(),
      file,
      processing: true,
    }));
    setItems((current) => [...current, ...pending]);

    for (const item of pending) {
      try {
        const result = await stripImageMetadata(item.file);
        setItems((current) =>
          current.map((entry) =>
            entry.id === item.id
              ? { ...entry, processing: false, result }
              : entry,
          ),
        );
      } catch (error) {
        setItems((current) =>
          current.map((entry) =>
            entry.id === item.id
              ? {
                  ...entry,
                  processing: false,
                  error:
                    error instanceof Error
                      ? error.message
                      : "Metadata could not be removed or verified.",
                }
              : entry,
          ),
        );
      }
    }
    setProcessing(false);
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setIsDragging(false);
    void processFiles(event.dataTransfer.files);
  }

  const readyItems = items.filter((item) => item.result);

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      <PageHeading
        description="Create verified metadata-cleaned copies in your browser. Original files are never changed or uploaded."
        path="photo/strip"
        title="Strip image metadata"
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
              ? "Drop images to process"
              : "Drop images or choose files"}
          </span>
          <span className="text-xs text-xinkit-muted">
            Batch processing · JPEG, PNG, TIFF, HEIF/HEIC, AVIF, or camera RAW
          </span>
          <input
            accept=".jpg,.jpeg,.tif,.tiff,.png,.heic,.heif,.avif,.iiq,.nef,.nrw,.arw,.srf,.sr2,.cr2,.cr3,.crw,.raf,.orf,.rw2,.pef,.dng"
            className="sr-only"
            disabled={processing}
            multiple
            onChange={(event) => {
              if (event.currentTarget.files) {
                void processFiles(event.currentTarget.files);
              }
              event.currentTarget.value = "";
            }}
            type="file"
          />
        </label>

        {selectionMessage && (
          <p aria-live="polite" className="text-xs text-xinkit-warning">
            {selectionMessage}
          </p>
        )}

        {items.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-xinkit-border pt-4">
            <p className="text-xs text-xinkit-muted">
              {readyItems.length} of {items.length} outputs verified
            </p>
            <div className="flex gap-2">
              {readyItems.length > 1 && (
                <Button
                  onClick={() => readyItems.forEach(download)}
                  type="button"
                  variant="primary"
                >
                  Download verified copies
                </Button>
              )}
              <Button
                disabled={processing}
                onClick={() => setItems([])}
                type="button"
              >
                <X aria-hidden="true" className="size-4" />
                Clear
              </Button>
            </div>
          </div>
        )}

        {items.length > 0 && (
          <ul className="space-y-3">
            {items.map((item) => (
              <li key={item.id}>
                <div className="flex flex-wrap items-center gap-3 border border-xinkit-border bg-xinkit-raised/50 p-3">
                  <FileImage
                    aria-hidden="true"
                    className="size-5 shrink-0 text-terminal-blue"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="break-all text-xs font-medium text-xinkit-text">
                      {item.file.name}
                    </p>
                    <p className="mt-1 text-xs text-xinkit-muted">
                      {formatFileSize(item.file.size)}
                    </p>
                    {item.processing && (
                      <div className="mt-2 flex items-center gap-2">
                        <Spinner label={`Processing ${item.file.name}`} />
                        <span className="text-xs text-xinkit-muted">
                          Removing and verifying metadata…
                        </span>
                      </div>
                    )}
                    {item.result && (
                      <div className="mt-2 space-y-1">
                        <p className="text-xs text-terminal-blue">
                          Verified with {item.result.method}
                        </p>
                        <p className="text-xs leading-relaxed text-xinkit-muted">
                          {item.result.note}
                        </p>
                      </div>
                    )}
                    {item.error && (
                      <p className="mt-2 text-xs leading-relaxed text-xinkit-error">
                        {item.error}
                      </p>
                    )}
                  </div>
                  {item.result && (
                    <Button
                      onClick={() => download(item)}
                      type="button"
                      variant="primary"
                    >
                      Download
                    </Button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}

        <p className="border-t border-xinkit-border pt-4 text-xs leading-relaxed text-xinkit-muted">
          ExifTool attempts format-aware removal first. If unavailable, a
          clearly labeled browser re-encode is used only for images the browser
          can decode. JPEG fallback encoding may change image quality; camera
          RAW originals are never replaced. Outputs are checked for supported
          EXIF, IPTC, XMP, GPS, ICC, and format-specific metadata before
          download. Unsupported or unverified files are not offered.
        </p>
      </Panel>
    </div>
  );
}
