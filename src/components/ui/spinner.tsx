import { LoaderCircle } from "lucide-react";

export function Spinner({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <span
      aria-label={label}
      className={`inline-flex items-center justify-center ${className}`}
      role="status"
    >
      <LoaderCircle
        aria-hidden="true"
        className="size-5 animate-spin text-terminal-blue"
      />
    </span>
  );
}
