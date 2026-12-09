import type { ReactNode } from "react";

type PageHeadingProps = {
  path: string;
  title: string;
  description?: string;
  action?: ReactNode;
};

export function PageHeading({
  path,
  title,
  description,
  action,
}: PageHeadingProps) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="mb-2 text-xs uppercase tracking-wider text-xinkit-muted">
          ~{path}
        </p>
        <h1 className="text-xl font-semibold tracking-tight text-xinkit-text sm:text-2xl">
          {title}
        </h1>
        {description && (
          <p className="mt-2 text-xs text-xinkit-muted">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
