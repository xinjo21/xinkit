import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

export function IconButton({
  children,
  className = "",
  ...props
}: PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>>) {
  return (
    <button
      className={`inline-grid size-9 shrink-0 place-items-center border border-xinkit-border bg-transparent text-xinkit-muted transition-colors hover:bg-xinkit-raised hover:text-xinkit-text focus-visible:outline-2 focus-visible:outline-terminal-green ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
