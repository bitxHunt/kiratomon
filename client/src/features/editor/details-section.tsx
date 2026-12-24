import { Controller, useFormContext } from "react-hook-form";
import { LIMITS, RARITIES, type Card } from "shared";
import { Field, Input, Select, TextArea } from "@/components/field";
import { Section } from "./section";
import { TypePicker } from "./type-picker";

const RETREAT_COSTS = Array.from({ length: LIMITS.retreat + 1 }, (_, cost) => String(cost));

export function DetailsSection() {
  const { register, control } = useFormContext<Card>();

  return (
    <Section title="The small print">
      <Field label="Description">
        <TextArea maxLength={LIMITS.description} {...register("description")} />
      </Field>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Species">
          <Input maxLength={LIMITS.species} {...register("species")} />
        </Field>
        <Field label="Height">
          <Input maxLength={LIMITS.measure} {...register("height")} />
        </Field>
        <Field label="Weight">
          <Input maxLength={LIMITS.measure} {...register("weight")} />
        </Field>
      </div>

      {(["weakness", "resistance"] as const).map((name) => (
        <Controller
          key={name}
          control={control}
          name={name}
          render={({ field }) => (
            <TypePicker
              allowNone
              label={name === "weakness" ? "Weakness" : "Resistance"}
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
      ))}

      <div className="grid grid-cols-2 gap-4">
        <Field label="Retreat cost">
          <Select options={RETREAT_COSTS} {...register("retreat", { valueAsNumber: true })} />
        </Field>
        <Field label="Rarity">
          <Select options={RARITIES} {...register("rarity")} />
        </Field>
        <Field label="Artist">
          <Input maxLength={LIMITS.artist} {...register("artist")} />
        </Field>
        <Field label="Card number">
          <Input maxLength={LIMITS.number} {...register("number")} />
        </Field>
      </div>
    </Section>
  );
}
