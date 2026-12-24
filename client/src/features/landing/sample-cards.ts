import { defaultCard, TYPE_COLORS, type Card } from "shared";
import hungryFriend from "@/assets/friend-hungry.svg";
import sleepyFriend from "@/assets/friend-sleepy.svg";

export const sleepyCard: Card = {
  ...defaultCard(),
  picture: { url: sleepyFriend, zoom: 1, x: 0, y: 0 },
};

export const hungryCard: Card = {
  ...defaultCard(),
  name: "Snaccident",
  hp: 120,
  type: "fire",
  color: TYPE_COLORS.fire,
  picture: { url: hungryFriend, zoom: 1, x: 0, y: 0 },
  species: "Hungry Friend",
  height: "1.6 m",
  weight: "2 burgers",
  attacks: [
    {
      name: "Just One Bite",
      cost: ["fire"],
      damage: "40",
      text: "Take the biggest piece from the other player.",
    },
    {
      name: "Split the Bill",
      cost: ["fire", "colorless"],
      damage: "80",
      text: "This friend only had water.",
    },
  ],
  weakness: "water",
  number: "002/100",
  rarity: "ultra rare",
  description: "Said it was not hungry. It was lying.",
};
