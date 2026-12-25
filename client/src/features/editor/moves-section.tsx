import { Plus } from "lucide-react";
import { Controller, useFieldArray, useFormContext, useWatch } from "react-hook-form";
import { emptyAttack, LIMITS, type Card } from "shared";
import { Button } from "@/components/button";
import { Field, Input, TextArea } from "@/components/field";
import { EnergyCost } from "./energy-cost";
import { Section } from "./section";

export function MovesSection() {
  const { control } = useFormContext<Card>();
  const attacks = useFieldArray({ control, name: "attacks" });

  return (
    <Section title="Moves">
      <AbilityFields />
      {attacks.fields.map((field, index) => (
        <AttackFields key={field.id} index={index} onRemove={() => attacks.remove(index)} />
      ))}
      {attacks.fields.length < LIMITS.attacks && (
        <Button onClick={() => attacks.append(emptyAttack())}>
          <Plus size={16} aria-hidden /> Add attack
        </Button>
      )}
    </Section>
  );
}

function AbilityFields() {
  const { register, control, setValue, formState } = useFormContext<Card>();
  const hasAbility = useWatch({ control, name: "ability" }) !== null;
  const error = formState.errors.ability?.name?.message;

  if (!hasAbility) {
    return (
      <Button onClick={() => setValue("ability", { name: "", text: "" })}>
        <Plus size={16} aria-hidden /> Add ability
      </Button>
    );
  }

  return (
    <div className="space-y-4">
      <MoveHeading title="Ability" onRemove={() => setValue("ability", null)} />
      <Field label="Ability name" error={error}>
        <Input
          maxLength={LIMITS.abilityName}
          aria-invalid={!!error}
          {...register("ability.name")}
        />
      </Field>
      <Field label="What it does">
        <TextArea maxLength={LIMITS.abilityText} {...register("ability.text")} />
      </Field>
    </div>
  );
}

function AttackFields({ index, onRemove }: { index: number; onRemove: () => void }) {
  const { register, control, formState } = useFormContext<Card>();
  const error = formState.errors.attacks?.[index]?.name?.message;

  return (
    <div className="space-y-4">
      <MoveHeading title={`Attack ${index + 1}`} onRemove={onRemove} />
      <div className="grid grid-cols-[1fr_7rem] gap-4">
        <Field label="Attack name" error={error}>
          <Input
            maxLength={LIMITS.attackName}
            aria-invalid={!!error}
            {...register(`attacks.${index}.name`)}
          />
        </Field>
        <Field label="Damage">
          <Input maxLength={LIMITS.damage} {...register(`attacks.${index}.damage`)} />
        </Field>
      </div>
      <Controller
        control={control}
        name={`attacks.${index}.cost`}
        render={({ field }) => <EnergyCost value={field.value} onChange={field.onChange} />}
      />
      <Field label="What it does">
        <TextArea maxLength={LIMITS.attackText} {...register(`attacks.${index}.text`)} />
      </Field>
    </div>
  );
}

function MoveHeading({ title, onRemove }: { title: string; onRemove: () => void }) {
  return (
    <div className="flex items-center justify-between">
      <h3 className="font-semibold">{title}</h3>
      <Button variant="quiet" onClick={onRemove} aria-label={`Remove ${title.toLowerCase()}`}>
        Remove
      </Button>
    </div>
  );
}
