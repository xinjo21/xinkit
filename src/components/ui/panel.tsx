import type { HTMLAttributes, PropsWithChildren } from "react";

export function Panel({
  children,
  className = "",
  ...props
}: PropsWithChildren<HTMLAttributes<HTMLElement>>) {
  return (
    <section
      className={`border border-xinkit-border/80 bg-xinkit-surface/70 backdrop-blur-md ${className}`}
      {...props}
    >
      {children}
    </section>
  );
}
