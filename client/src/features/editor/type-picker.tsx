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
      <legend className="mb-1.5 text-sm text-muted">
        {label}: <span className="text-paper capitalize">{value ?? "none"}</span>
      </legend>
      <div className="flex flex-wrap gap-1">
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
                selected ? "border-paper" : "border-transparent opacity-65 hover:opacity-100",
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
