import { useFormContext } from "react-hook-form";
import { FOILS, type Card } from "shared";
import { Field, Select } from "@/components/field";
import { Section } from "./section";

export function LookSection() {
  const { register } = useFormContext<Card>();

  return (
    <Section title="Colour and foil">
      <div className="grid grid-cols-2 gap-4">
        <Field label="Card colour">
          <input
            type="color"
            className="h-[46px] w-full rounded-md border-2 border-ink bg-panel p-1.5"
            {...register("color")}
          />
        </Field>
        <Field label="Foil">
          <Select options={FOILS} {...register("foil")} />
        </Field>
      </div>
    </Section>
  );
}
