import { ImagePlus } from "lucide-react";
import { useState, type ChangeEvent } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { LIMITS, type Card } from "shared";
import { Button } from "@/components/button";
import { Field } from "@/components/field";
import { readPicture } from "@/lib/picture-file";
import { Section } from "./section";

const SLIDERS = [
  { name: "picture.zoom", label: "Zoom", min: 1, max: LIMITS.zoom, step: 0.05 },
  { name: "picture.x", label: "Left and right", min: -100, max: 100, step: 1 },
  { name: "picture.y", label: "Up and down", min: -100, max: 100, step: 1 },
] as const;

export function PictureSection() {
  const { register, control, setValue } = useFormContext<Card>();
  const url = useWatch({ control, name: "picture.url" });
  const [loading, setLoading] = useState(false);

  const choose = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;

    setLoading(true);
    try {
      setValue("picture", { url: await readPicture(file), zoom: 1, x: 0, y: 0 });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "This picture could not be opened.");
    } finally {
      input.value = "";
      setLoading(false);
    }
  };

  return (
    <Section title="Picture">
      <label className="flex min-h-24 cursor-pointer items-center justify-center gap-3 rounded-md border-3 border-dashed border-ink px-4 font-semibold transition-colors focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-accent hover:bg-accent-soft">
        <ImagePlus size={20} aria-hidden />
        {loading ? "Opening picture" : url ? "Change picture" : "Choose a picture"}
        <input
          type="file"
          accept="image/*"
          disabled={loading}
          onChange={choose}
          className="sr-only"
        />
      </label>

      {url && (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            {SLIDERS.map(({ name, label, ...range }) => (
              <Field key={name} label={label}>
                <input
                  type="range"
                  className="h-11 w-full accent-accent"
                  {...range}
                  {...register(name, { valueAsNumber: true })}
                />
              </Field>
            ))}
          </div>
          <Button
            variant="quiet"
            onClick={() => setValue("picture", { url: "", zoom: 1, x: 0, y: 0 })}
          >
            Remove picture
          </Button>
        </>
      )}
    </Section>
  );
}
