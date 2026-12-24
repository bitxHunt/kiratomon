import { useEffect, useRef } from "react";
import { toast } from "sonner";
import type { Card } from "shared";
import { saveDraft } from "@/lib/draft";

const DELAY_MS = 400;

/** Keeps the card in this browser, so a refresh does not lose it. */
export function useDraft(card: Card) {
  const warned = useRef(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (saveDraft(card) || warned.current) return;
      warned.current = true;
      toast.warning("This browser is out of space, so a refresh will lose your changes.");
    }, DELAY_MS);
    return () => clearTimeout(timer);
  }, [card]);
}
