import clsx from "clsx";
import type { ReactNode } from "react";

interface SpeechBubbleProps {
  tail: "left" | "right";
  className?: string;
  children: ReactNode;
}

export function SpeechBubble({ tail, className, children }: SpeechBubbleProps) {
  return (
    <p
      className={clsx(
        "relative w-fit rounded-[22px] border-3 border-ink bg-panel px-4 py-2 font-speech text-lg leading-tight",
        "after:absolute after:-bottom-[10px] after:size-4 after:rotate-45 after:border-r-3 after:border-b-3 after:border-ink after:bg-panel",
        tail === "left" ? "after:left-6" : "after:right-6",
        className,
      )}
    >
      {children}
    </p>
  );
}
