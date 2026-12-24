import clsx from "clsx";
import { CARD_TYPES, type CardType } from "shared";
import { TypeIcon } from "@/features/card/type-icon";

interface TypePickerProps {
  label: string;
  value: CardType | null;
  onChange: (type: CardType | null) => void;
  allowNone?: boolean;
}

export function TypePicker({ label, value, onChange, allowNone = false }: TypePickerProps) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-medium">
        {label}: <span className="capitalize">{value ?? "none"}</span>
      </legend>
      <div className="flex flex-wrap gap-0.5">
        {CARD_TYPES.map((type) => {
          const selected = type === value;
          return (
            <button
              key={type}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(selected && allowNone ? null : type)}
              className={clsx(
                "grid size-10 place-items-center rounded-full border-2 transition",
                selected ? "border-ink bg-accent-soft" : "border-transparent hover:border-muted",
              )}
            >
              <TypeIcon type={type} size={28} />
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
