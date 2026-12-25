import { Controller, useFormContext, useWatch } from "react-hook-form";
import { LIMITS, STAGES, TYPE_COLORS, type Card } from "shared";
import { Field, Input, Select } from "@/components/field";
import { Section } from "./section";
import { TypePicker } from "./type-picker";

export function BasicsSection() {
  const { register, control, setValue, formState } = useFormContext<Card>();
  const { errors } = formState;
  const stage = useWatch({ control, name: "stage" });

  return (
    <Section title="Who is it?">
      <div className="grid grid-cols-[1fr_7rem] gap-4">
        <Field label="Name" error={errors.name?.message}>
          <Input maxLength={LIMITS.name} aria-invalid={!!errors.name} {...register("name")} />
        </Field>
        <Field label="HP" error={errors.hp?.message}>
          <Input
            type="number"
            step={10}
            min={10}
            max={LIMITS.hp}
            aria-invalid={!!errors.hp}
            {...register("hp", { valueAsNumber: true })}
          />
        </Field>
      </div>

      <Controller
        control={control}
        name="type"
        render={({ field }) => (
          <TypePicker
            label="Type"
            value={field.value}
            onChange={(type) => {
              if (!type) return;
              field.onChange(type);
              setValue("color", TYPE_COLORS[type]);
            }}
          />
        )}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Stage">
          <Select
            options={STAGES}
            {...register("stage", {
              onChange: (event) => {
                if (event.target.value === "basic") setValue("evolvesFrom", "");
              },
            })}
          />
        </Field>
        {stage !== "basic" && (
          <Field label="Evolves from">
            <Input maxLength={LIMITS.name} {...register("evolvesFrom")} />
          </Field>
        )}
      </div>
    </Section>
  );
}
