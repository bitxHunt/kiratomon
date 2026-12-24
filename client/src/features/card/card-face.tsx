import type { Ref } from "react";
import type { Attack, Card, CardType, Foil, Rarity } from "shared";
import { readableInk } from "@/lib/color";
import { CardPicture } from "./card-picture";
import { TypeIcon } from "./type-icon";

export const CARD_WIDTH = 420;
export const CARD_HEIGHT = 588;

const RARITY_MARKS: Record<Rarity, string> = {
  common: "●",
  uncommon: "◆",
  rare: "★",
  "ultra rare": "★★",
  secret: "★★★",
};

interface CardFaceProps {
  card: Card;
  ref?: Ref<HTMLDivElement>;
}

/** The printed card. It has a fixed size so the preview and the PNG always match. */
export function CardFace({ card, ref }: CardFaceProps) {
  const ink = readableInk(card.color);

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-[20px] font-display"
      style={{
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        color: ink,
        background: `linear-gradient(160deg, color-mix(in oklab, ${card.color}, white 26%), ${card.color} 45%, color-mix(in oklab, ${card.color}, black 16%))`,
        boxShadow: "inset 0 0 0 9px #ece7da, inset 0 0 0 10px rgb(0 0 0 / 0.25)",
      }}
    >
      <FoilLayer foil={card.foil} />
      <div className="relative flex h-full flex-col px-[22px] pt-[17px] pb-[16px]">
        <Header card={card} />
        <div className="relative isolate mt-1.5 h-[226px] shrink-0 overflow-hidden rounded-[6px] shadow-[0_0_0_3px_#ece7da,0_2px_8px_3px_rgb(0_0_0/0.3)]">
          <CardPicture picture={card.picture} name={card.name} />
          <FoilLayer foil={card.foil} />
        </div>
        <Facts card={card} />
        <Moves card={card} />
        <Footer card={card} />
      </div>
    </div>
  );
}

function FoilLayer({ foil }: { foil: Foil }) {
  return foil === "none" ? null : <div className={`foil foil-${foil}`} />;
}

function Header({ card }: { card: Card }) {
  return (
    <header className="shrink-0">
      <p className="flex h-[15px] items-center gap-2 text-[11px] leading-none">
        <span className="font-bold capitalize">{card.stage}</span>
        {card.evolvesFrom && <span className="truncate">Evolves from {card.evolvesFrom}</span>}
      </p>
      <div className="flex h-[32px] items-center gap-2">
        <h2
          className="min-w-0 flex-1 truncate leading-[32px] font-extrabold tracking-tight"
          style={{ fontSize: card.name.length > 15 ? 20 : 26 }}
        >
          {card.name}
        </h2>
        <p className="shrink-0 font-extrabold">
          <span className="text-[11px]">HP </span>
          <span className="text-[25px] leading-none">{card.hp || ""}</span>
        </p>
        <TypeIcon type={card.type} size={27} />
      </div>
    </header>
  );
}

function Facts({ card }: { card: Card }) {
  const facts = [
    card.species,
    card.height && `Height ${card.height}`,
    card.weight && `Weight ${card.weight}`,
  ].filter(Boolean);

  return (
    <p className="mx-3 mt-[3px] h-[18px] shrink-0 truncate rounded-b-md bg-[#ece7da] text-center text-[10.5px] leading-[18px] font-medium text-[#2b2925]">
      {facts.join("  ·  ")}
    </p>
  );
}

function Moves({ card }: { card: Card }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col justify-evenly py-1">
      {card.ability && (
        <section>
          <h3 className="flex items-center gap-2 text-[16px] leading-tight font-bold">
            <span className="rounded-[4px] bg-[#8f2432] px-1.5 py-0.5 text-[10px] text-white">
              Ability
            </span>
            {card.ability.name}
          </h3>
          <MoveText>{card.ability.text}</MoveText>
        </section>
      )}
      {card.attacks.map((attack, index) => (
        <AttackRow key={index} attack={attack} />
      ))}
    </div>
  );
}

function AttackRow({ attack }: { attack: Attack }) {
  return (
    <section>
      <div className="flex items-center gap-2.5">
        <Energy types={attack.cost} size={19} />
        <h3
          className="min-w-0 flex-1 truncate leading-[22px] font-bold"
          style={{ fontSize: attack.name.length > 16 ? 15 : 18 }}
        >
          {attack.name}
        </h3>
        <span className="text-[21px] leading-none font-extrabold">{attack.damage}</span>
      </div>
      <MoveText>{attack.text}</MoveText>
    </section>
  );
}

function MoveText({ children }: { children: string }) {
  if (!children) return null;
  return <p className="mt-0.5 text-[12px] leading-[1.25] break-words">{children}</p>;
}

function Energy({ types, size }: { types: CardType[]; size: number }) {
  return (
    <span className="flex shrink-0 gap-[3px]">
      {types.map((type, index) => (
        <TypeIcon key={index} type={type} size={size} />
      ))}
    </span>
  );
}

function Footer({ card }: { card: Card }) {
  return (
    <footer className="shrink-0">
      <dl className="grid h-[24px] grid-cols-3 items-center rounded-md bg-[#ece7da] px-2.5 text-[10.5px] font-medium text-[#2b2925]">
        <Stat label="Weakness">
          {card.weakness && (
            <>
              <TypeIcon type={card.weakness} size={15} /> ×2
            </>
          )}
        </Stat>
        <Stat label="Resistance">
          {card.resistance && (
            <>
              <TypeIcon type={card.resistance} size={15} /> −30
            </>
          )}
        </Stat>
        <Stat label="Retreat">
          <Energy types={Array<CardType>(card.retreat).fill("colorless")} size={13} />
        </Stat>
      </dl>
      <div className="mt-[3px] flex h-[38px] items-end gap-3 text-[10px] leading-[1.25]">
        <p className="max-w-[45%] shrink-0 font-medium">
          {card.artist && <span className="block truncate">Illus. {card.artist}</span>}
          {card.number} {RARITY_MARKS[card.rarity]}
        </p>
        <p className="flex-1 text-right break-words italic">{card.description}</p>
      </div>
    </footer>
  );
}

function Stat({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-1.5">
      <dt>{label}</dt>
      <dd className="flex items-center gap-1 font-bold">{children}</dd>
    </div>
  );
}
