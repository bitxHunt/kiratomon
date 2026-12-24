import { TYPE_COLORS } from "./card.constants.js";
import type { Attack, Card } from "./card.schema.js";

export const emptyAttack = (): Attack => ({ name: "", cost: ["colorless"], damage: "", text: "" });

export const defaultCard = (): Card => ({
  name: "Nappuff",
  hp: 90,
  type: "lightning",
  stage: "basic",
  evolvesFrom: "",
  picture: { url: "", zoom: 1, x: 0, y: 0 },
  species: "Sleepy Friend",
  height: "1.7 m",
  weight: "62 kg",
  ability: null,
  attacks: [
    {
      name: "Five More Minutes",
      cost: ["colorless"],
      damage: "",
      text: "Heal 30 damage. This friend is now asleep.",
    },
    {
      name: "Late Reply",
      cost: ["lightning", "lightning"],
      damage: "60",
      text: "This attack lands three days later.",
    },
  ],
  weakness: "fighting",
  resistance: null,
  retreat: 1,
  artist: "",
  number: "001/100",
  rarity: "rare",
  description: "Says it is on the way. It has not left the house.",
  color: TYPE_COLORS.lightning,
  foil: "sheen",
});
