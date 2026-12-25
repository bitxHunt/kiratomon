import clsx from "clsx";
import type { ComponentProps } from "react";

interface ButtonProps extends ComponentProps<"button"> {
  variant?: "solid" | "outline" | "quiet";
}

const VARIANTS = {
  solid: "bg-paper px-5 text-ink hover:bg-white",
  outline: "border border-line px-4 hover:border-paper",
  quiet: "px-2 text-muted hover:text-paper",
};

export function Button({ variant = "outline", className, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={clsx(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-colors disabled:cursor-wait disabled:opacity-60",
        VARIANTS[variant],
        className,
      )}
      {...props}
    />
  );
}
