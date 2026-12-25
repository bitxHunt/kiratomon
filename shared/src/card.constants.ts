export const CARD_TYPES = [
  "grass",
  "fire",
  "water",
  "lightning",
  "psychic",
  "fighting",
  "darkness",
  "metal",
  "dragon",
  "fairy",
  "colorless",
] as const;

export const STAGES = ["basic", "stage 1", "stage 2"] as const;
export const RARITIES = ["common", "uncommon", "rare", "ultra rare", "secret"] as const;
export const FOILS = ["none", "sheen", "rainbow", "sparkle"] as const;

export type CardType = (typeof CARD_TYPES)[number];
export type Stage = (typeof STAGES)[number];
export type Rarity = (typeof RARITIES)[number];
export type Foil = (typeof FOILS)[number];

/** The card has a fixed size, so every text has a limit that still fits on it. */
export const LIMITS = {
  name: 22,
  hp: 990,
  species: 24,
  measure: 10,
  abilityName: 24,
  abilityText: 120,
  attacks: 2,
  attackName: 22,
  attackText: 90,
  damage: 5,
  energyCost: 4,
  retreat: 4,
  artist: 24,
  number: 9,
  description: 110,
  zoom: 4,
} as const;

export const TYPE_COLORS: Record<CardType, string> = {
  grass: "#7fb84a",
  fire: "#e8623a",
  water: "#4a9fd8",
  lightning: "#f2c230",
  psychic: "#a065b8",
  fighting: "#b8683c",
  darkness: "#4b5268",
  metal: "#9aa5ad",
  dragon: "#b89a3a",
  fairy: "#e07fae",
  colorless: "#d6d0c4",
};
