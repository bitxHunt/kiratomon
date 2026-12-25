import { cardSchema, defaultCard, type Card } from "shared";

const KEY = "kiratomon:draft";

export function loadDraft(): Card {
  try {
    const saved = cardSchema.safeParse(JSON.parse(localStorage.getItem(KEY) ?? "null"));
    return saved.success ? saved.data : defaultCard();
  } catch {
    return defaultCard();
  }
}

/** Returns false when the browser has no room left or blocks storage. */
export function saveDraft(card: Card): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(card));
    return true;
  } catch {
    return false;
  }
}
