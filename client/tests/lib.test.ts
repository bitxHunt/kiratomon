import { describe, expect, test } from "vitest";
import { readableInk } from "@/lib/color";
import { cardFileName } from "@/lib/export-card";

describe("readableInk", () => {
  test("puts dark text on light colours and white text on dark ones", () => {
    expect(readableInk("#f2c230")).toBe("#17161a");
    expect(readableInk("#1b1d2a")).toBe("#ffffff");
  });
});

describe("cardFileName", () => {
  test("keeps letters from any language", () => {
    expect(cardFileName("Zoë & Leo!")).toBe("zoë-leo.png");
    expect(cardFileName("小猫")).toBe("小猫.png");
  });

  test("falls back when nothing is left of the name", () => {
    expect(cardFileName("???")).toBe("card.png");
  });
});
