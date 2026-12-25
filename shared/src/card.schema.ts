import { z } from "zod";
import { CARD_TYPES, FOILS, LIMITS, RARITIES, STAGES } from "./card.constants.js";

const text = (max: number) => z.string().trim().max(max, `Keep it to ${max} characters`);

const cardType = z.enum(CARD_TYPES);

export const attackSchema = z.object({
  name: text(LIMITS.attackName).min(1, "Give the attack a name"),
  cost: z.array(cardType).max(LIMITS.energyCost),
  damage: text(LIMITS.damage),
  text: text(LIMITS.attackText),
});

export const abilitySchema = z.object({
  name: text(LIMITS.abilityName).min(1, "Give the ability a name"),
  text: text(LIMITS.abilityText),
});

/** x and y move the picture, in percent of the frame. 0 is centred. */
export const pictureSchema = z.object({
  url: z.string(),
  zoom: z.number().min(1).max(LIMITS.zoom),
  x: z.number().min(-100).max(100),
  y: z.number().min(-100).max(100),
});

export const cardSchema = z.object({
  name: text(LIMITS.name).min(1, "Give the card a name"),
  hp: z
    .number("Enter a number")
    .int("Use a whole number")
    .min(10, "HP starts at 10")
    .max(LIMITS.hp, `HP stops at ${LIMITS.hp}`),
  type: cardType,
  stage: z.enum(STAGES),
  evolvesFrom: text(LIMITS.name),
  picture: pictureSchema,
  species: text(LIMITS.species),
  height: text(LIMITS.measure),
  weight: text(LIMITS.measure),
  ability: abilitySchema.nullable(),
  attacks: z.array(attackSchema).max(LIMITS.attacks),
  weakness: cardType.nullable(),
  resistance: cardType.nullable(),
  retreat: z.number().int().min(0).max(LIMITS.retreat),
  artist: text(LIMITS.artist),
  number: text(LIMITS.number),
  rarity: z.enum(RARITIES),
  description: text(LIMITS.description),
  color: z.string().regex(/^#[0-9a-f]{6}$/i, "Pick a colour"),
  foil: z.enum(FOILS),
});

export type Card = z.infer<typeof cardSchema>;
export type Attack = z.infer<typeof attackSchema>;
export type Ability = z.infer<typeof abilitySchema>;
export type Picture = z.infer<typeof pictureSchema>;
