import type { InputHTMLAttributes, SelectHTMLAttributes } from "react";

const controlClassName =
  "min-h-10 w-full border border-xinkit-border bg-xinkit-raised px-3 text-sm text-xinkit-text outline-none transition-colors focus:border-terminal-blue";

type TextInputProps = InputHTMLAttributes<HTMLInputElement>;

export function TextInput({ className = "", ...props }: TextInputProps) {
  return <input className={`${controlClassName} ${className}`} {...props} />;
}

type SelectInputProps = SelectHTMLAttributes<HTMLSelectElement>;

export function SelectInput({ className = "", ...props }: SelectInputProps) {
  return <select className={`${controlClassName} ${className}`} {...props} />;
}

export function Field({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  return (
    <label className="flex flex-col gap-2 text-xs text-xinkit-muted">
      <span>{label}</span>
      {children}
    </label>
  );
}
