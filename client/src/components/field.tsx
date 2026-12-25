import clsx from "clsx";
import type { ComponentProps, ReactNode } from "react";

const CONTROL =
  "w-full rounded-md border-2 border-ink bg-panel px-3 py-2.5 text-base transition-colors hover:border-accent aria-invalid:border-danger";

interface FieldProps {
  label: string;
  error?: string | undefined;
  className?: string;
  children: ReactNode;
}

/** The label wraps its control, so they are linked without needing ids. */
export function Field({ label, error, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">{label}</span>
        {children}
      </label>
      {error && (
        <p role="alert" className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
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
