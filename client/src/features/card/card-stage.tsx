import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { CARD_HEIGHT, CARD_WIDTH } from "./card-face";

const MAX_TILT = 9;

/** Fits the fixed-size card into the space it gets, and tilts it towards the pointer. */
export function CardStage({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setScale(Math.min(1, entry.contentRect.width / CARD_WIDTH));
    });
    observer.observe(frame.current!);
    return () => observer.disconnect();
  }, []);

  const follow = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;

    tilt.current!.style.transform = `rotateX(${(0.5 - y) * MAX_TILT}deg) rotateY(${(x - 0.5) * MAX_TILT}deg)`;
    tilt.current!.style.setProperty("--mx", `${x * 100}%`);
    tilt.current!.style.setProperty("--my", `${y * 100}%`);
  };

  const rest = () => {
    for (const property of ["transform", "--mx", "--my"]) {
      tilt.current!.style.removeProperty(property);
    }
  };

  return (
    <div ref={frame} className="w-full" style={{ maxWidth: CARD_WIDTH }}>
      <div
        onPointerMove={follow}
        onPointerLeave={rest}
        className="perspective-[1100px]"
        style={{ height: CARD_HEIGHT * scale }}
      >
        <div
          ref={tilt}
          className="rounded-[5%/3.5%] shadow-[0_10px_28px_rgb(22_19_28/0.35)] transition-transform duration-200 ease-out"
          style={{ width: CARD_WIDTH * scale, height: CARD_HEIGHT * scale }}
        >
          <div className="origin-top-left" style={{ transform: `scale(${scale})` }}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
