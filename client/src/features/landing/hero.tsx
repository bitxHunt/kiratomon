import { Link } from "@tanstack/react-router";
import { Burst } from "@/components/burst";
import { buttonClass } from "@/components/button";
import { CardFace } from "@/features/card/card-face";
import { CardStage } from "@/features/card/card-stage";
import { hungryCard, sleepyCard } from "./sample-cards";

export function Hero() {
  return (
    <section className="comic-strip md:grid-cols-[1.05fr_1fr]">
      <div className="cut-a pop-in relative flex flex-col justify-center bg-panel px-6 py-12 md:px-10 lg:px-14">
        <div className="halftone absolute inset-0" />
        <div className="relative">
          <h1 className="font-comic text-[clamp(3.6rem,8.5vw,7rem)] leading-[0.9] tracking-wide text-balance">
            Put your friend on a card!
          </h1>
          <p className="mt-6 max-w-sm text-lg">
            Pick a photo, write them some terrible attacks, and make it shiny.
          </p>
          <Link to="/create" className={buttonClass("solid", "mt-8 min-h-14 px-8 text-lg")}>
            Make a card
          </Link>
        </div>
      </div>

      <div
        className="cut-b pop-in relative grid min-h-[480px] place-items-center overflow-hidden bg-accent-soft py-12 lg:min-h-[600px]"
        style={{ animationDelay: "90ms" }}
      >
        <Burst className="absolute top-1/2 left-1/2 w-[135%] max-w-none -translate-1/2" />
        <div className="relative w-[58%] max-w-[330px]">
          <div className="absolute inset-0 -translate-x-[19%] -rotate-12" aria-hidden inert>
            <CardStage>
              <CardFace card={hungryCard} />
            </CardStage>
          </div>
          <div className="relative translate-x-[14%] rotate-6">
            <CardStage>
              <CardFace card={sleepyCard} />
            </CardStage>
          </div>
        </div>
      </div>
    </section>
  );
}
