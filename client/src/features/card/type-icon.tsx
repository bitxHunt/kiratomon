import clsx from "clsx";
import {
  Cog,
  Droplet,
  Eye,
  Flame,
  Gem,
  Hand,
  Heart,
  Leaf,
  Moon,
  Star,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { TYPE_COLORS, type CardType } from "shared";
import { readableInk } from "@/lib/color";

const ICONS: Record<CardType, LucideIcon> = {
  grass: Leaf,
  fire: Flame,
  water: Droplet,
  lightning: Zap,
  psychic: Eye,
  fighting: Hand,
  darkness: Moon,
  metal: Cog,
  dragon: Gem,
  fairy: Heart,
  colorless: Star,
};

interface TypeIconProps {
  type: CardType;
  size?: number;
  className?: string;
}

export function TypeIcon({ type, size = 20, className }: TypeIconProps) {
  const Icon = ICONS[type];

  return (
    <span
      role="img"
      aria-label={type}
      className={clsx("inline-grid shrink-0 place-items-center rounded-full", className)}
      style={{
        width: size,
        height: size,
        background: TYPE_COLORS[type],
        color: readableInk(TYPE_COLORS[type]),
        boxShadow: "inset 0 0 0 1px rgb(0 0 0 / 0.25)",
      }}
    >
      <Icon size={size * 0.62} strokeWidth={2.5} aria-hidden />
    </span>
  );
}
