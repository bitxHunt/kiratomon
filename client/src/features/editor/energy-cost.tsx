import { CARD_TYPES, LIMITS, type CardType } from "shared";
import { TypeIcon } from "@/features/card/type-icon";

interface EnergyCostProps {
  value: CardType[];
  onChange: (cost: CardType[]) => void;
}

export function EnergyCost({ value, onChange }: EnergyCostProps) {
  const full = value.length >= LIMITS.energyCost;

  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-medium">Energy cost</legend>
      <div className="flex min-h-11 flex-wrap items-center gap-1">
        {value.map((type, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Remove ${type} energy`}
            title="Remove"
            onClick={() => onChange(value.filter((_, position) => position !== index))}
            className="grid size-10 place-items-center rounded-full transition hover:opacity-60"
          >
            <TypeIcon type={type} size={28} />
          </button>
        ))}
        {!full && (
          <select
            aria-label="Add energy"
            value=""
            onChange={(event) => onChange([...value, event.target.value as CardType])}
            className="h-10 rounded-md border-2 border-ink bg-panel px-2 text-sm capitalize"
          >
            <option value="" disabled>
              Add energy
            </option>
            {CARD_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        )}
      </div>
    </fieldset>
  );
}
