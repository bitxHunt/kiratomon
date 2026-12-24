import { describe, expect, test } from "vitest";
import { cardSchema, defaultCard, emptyAttack, LIMITS } from "../src/index.js";

const accepts = (change: object) => cardSchema.safeParse({ ...defaultCard(), ...change }).success;

describe("cardSchema", () => {
  test("accepts the starter card", () => {
    expect(accepts({})).toBe(true);
  });

  test("needs a name that is more than spaces", () => {
    expect(accepts({ name: "   " })).toBe(false);
  });

  test("rejects text that would not fit on the card", () => {
    expect(accepts({ name: "a".repeat(LIMITS.name) })).toBe(true);
    expect(accepts({ name: "a".repeat(LIMITS.name + 1) })).toBe(false);
  });

  test.each([0, 45.5, Number.NaN, LIMITS.hp + 1])("rejects %s HP", (hp) => {
    expect(accepts({ hp })).toBe(false);
  });

  test("allows no attacks but never more than the limit", () => {
    const attack = { ...emptyAttack(), name: "Wave" };

    expect(accepts({ attacks: [] })).toBe(true);
    expect(accepts({ attacks: Array(LIMITS.attacks + 1).fill(attack) })).toBe(false);
  });

  test("rejects an unknown type and a colour that is not hex", () => {
    expect(accepts({ type: "banana" })).toBe(false);
    expect(accepts({ color: "red;} body{display:none" })).toBe(false);
  });
});
