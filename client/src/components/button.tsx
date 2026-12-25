import clsx from "clsx";
import type { ComponentProps } from "react";

export type ButtonVariant = "solid" | "outline" | "quiet";

const BASE =
  "inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition disabled:cursor-wait disabled:opacity-60";

const STAMP =
  "rounded-md border-3 border-ink px-5 shadow-[3px_4px_0_var(--color-ink)] active:translate-x-[3px] active:translate-y-[4px] active:shadow-none";

const VARIANTS: Record<ButtonVariant, string> = {
  solid: clsx(STAMP, "bg-accent text-white hover:bg-[#5a27c2]"),
  outline: clsx(STAMP, "bg-panel hover:bg-accent-soft"),
  quiet: "px-2 underline decoration-2 underline-offset-4 hover:text-accent",
};

/** Shared with links that should look like buttons. */
export const buttonClass = (variant: ButtonVariant = "outline", className?: string) =>
  clsx(BASE, VARIANTS[variant], className);

interface ButtonProps extends ComponentProps<"button"> {
  variant?: ButtonVariant;
}

export function Button({ variant, className, ...props }: ButtonProps) {
  return <button type="button" className={buttonClass(variant, className)} {...props} />;
}
