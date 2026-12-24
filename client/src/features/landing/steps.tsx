import clsx from "clsx";
import type { ReactNode } from "react";
import hungryFriend from "@/assets/friend-hungry.svg";
import sleepyFriend from "@/assets/friend-sleepy.svg";
import { SpeechBubble } from "@/components/speech-bubble";
import { TypeIcon } from "@/features/card/type-icon";

export function Steps() {
  return (
    <section aria-label="How it works" className="comic-strip pt-0 md:grid-cols-[1fr_1.15fr_1fr]">
      <Panel caption="Pick a photo" cut="cut-b" delay={180}>
        <SpeechBubble tail="right" className="self-end">
          Not that one!!
        </SpeechBubble>
        <div className="relative mx-auto mt-5 h-40 w-56">
          <Photo src={hungryFriend} className="top-3 left-0 -rotate-8" />
          <Photo src={sleepyFriend} className="top-0 right-0 rotate-5" />
        </div>
      </Panel>

      <Panel caption="Give them silly moves" cut="cut-a" delay={260} className="bg-accent-soft">
        <div className="my-auto space-y-3">
          <Move name="Late Reply" damage="60" text="Lands three days later." />
          <Move name="On My Way" damage="0" text="This friend is still at home." />
        </div>
      </Panel>

      <Panel caption="Show them" cut="cut-b" delay={340}>
        <div className="my-auto flex flex-col gap-5">
          <SpeechBubble tail="left">I made you a card</SpeechBubble>
          <SpeechBubble tail="right" className="self-end">
            WHY do I only have 40 HP
          </SpeechBubble>
          <SpeechBubble tail="left">you know why</SpeechBubble>
        </div>
      </Panel>
    </section>
  );
}

interface PanelProps {
  caption: string;
  cut: "cut-a" | "cut-b";
  delay: number;
  className?: string;
  children: ReactNode;
}

function Panel({ caption, cut, delay, className = "bg-panel", children }: PanelProps) {
  return (
    <div
      className={clsx("pop-in flex min-h-80 flex-col p-6", cut, className)}
      style={{ animationDelay: `${delay}ms` }}
    >
      <h2 className="mb-5 font-comic text-3xl tracking-wide">{caption}</h2>
      {children}
    </div>
  );
}

function Photo({ src, className }: { src: string; className: string }) {
  return (
    <img
      src={src}
      alt=""
      className={clsx(
        "absolute h-32 w-36 border-3 border-ink bg-white object-cover p-1.5 pb-5",
        className,
      )}
    />
  );
}

function Move({ name, damage, text }: { name: string; damage: string; text: string }) {
  return (
    <div className="rounded-md border-3 border-ink bg-panel px-4 py-3">
      <p className="flex items-center gap-3 font-card text-xl font-bold">
        <TypeIcon type="lightning" size={24} />
        <span className="flex-1">{name}</span>
        {damage}
      </p>
      <p className="mt-1 text-sm">{text}</p>
    </div>
  );
}
