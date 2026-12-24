import clsx from "clsx";
import type { ComponentProps, ReactNode } from "react";

const CONTROL =
  "w-full rounded-lg border border-line bg-panel px-3 py-2.5 text-base text-paper transition-colors hover:border-muted focus-visible:border-paper aria-invalid:border-danger";

interface FieldProps {
  label: string;
  error?: string | undefined;
  className?: string;
  children: ReactNode;
}

/** A label wrapped around its control, so they are linked without needing ids. */
export function Field({ label, error, className, children }: FieldProps) {
  return (
    <label className={clsx("block", className)}>
      <span className="mb-1.5 block text-sm text-muted">{label}</span>
      {children}
      {error && (
        <span role="alert" className="mt-1.5 block text-sm text-danger">
          {error}
        </span>
      )}
    </label>
  );
}

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={clsx(CONTROL, className)} autoComplete="off" {...props} />;
}

export function TextArea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea rows={2} className={clsx(CONTROL, "resize-none", className)} {...props} />;
}

interface SelectProps extends ComponentProps<"select"> {
  options: readonly string[];
}

export function Select({ options, className, children, ...props }: SelectProps) {
  return (
    <select className={clsx(CONTROL, "h-[46px] capitalize", className)} {...props}>
      {children}
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}
