import { zodResolver } from "@hookform/resolvers/zod";
import { Download } from "lucide-react";
import { useRef, useState, type SubmitEvent } from "react";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { cardSchema, defaultCard, type Card } from "shared";
import { Button } from "@/components/button";
import { CardFace } from "@/features/card/card-face";
import { CardStage } from "@/features/card/card-stage";
import { loadDraft } from "@/lib/draft";
import { downloadCard } from "@/lib/export-card";
import { BasicsSection } from "./basics-section";
import { DetailsSection } from "./details-section";
import { LookSection } from "./look-section";
import { MovesSection } from "./moves-section";
import { PictureSection } from "./picture-section";
import { useDraft } from "./use-draft";

export function EditorPage() {
  const [draft] = useState(loadDraft);
  const form = useForm<Card>({
    resolver: zodResolver(cardSchema),
    defaultValues: draft,
    mode: "onChange",
  });
  const card = useWatch({ control: form.control }) as Card;
  const face = useRef<HTMLDivElement>(null);
  useDraft(card);

  const download = async ({ name }: Card) => {
    try {
      await downloadCard(face.current!, name);
    } catch {
      toast.error("The download did not work. Try again.");
    }
  };

  const submit = (event: SubmitEvent) =>
    form.handleSubmit(download, () => toast.error("Fix the marked fields first."))(event);

  return (
    <FormProvider {...form}>
      <main className="mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16 lg:px-8">
        <div
          id="card"
          className="px-6 pt-8 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:items-center lg:justify-center lg:py-6"
        >
          <div className="mx-auto w-full max-w-[min(420px,calc((100dvh-9rem)*0.714))] min-w-[260px]">
            <CardStage>
              <CardFace ref={face} card={card} />
            </CardStage>
          </div>
        </div>

        <form onSubmit={submit} noValidate className="px-6 py-10 lg:py-16">
          <header className="mb-10">
            <p className="font-display text-lg font-bold">Foilpals</p>
            <h1 className="mt-3 max-w-md font-display text-5xl leading-[0.98] font-extrabold tracking-tight text-balance">
              Put your friend on a card
            </h1>
          </header>

          <BasicsSection />
          <PictureSection />
          <LookSection />
          <MovesSection />
          <DetailsSection />

          <div className="sticky bottom-0 -mx-6 flex items-center gap-3 border-t border-line bg-ink px-6 py-4">
            <Button variant="solid" type="submit" disabled={form.formState.isSubmitting}>
              <Download size={16} aria-hidden />
              {form.formState.isSubmitting ? "Making the picture" : "Download PNG"}
            </Button>
            <a href="#card" className="px-2 text-sm font-semibold lg:hidden">
              See card
            </a>
            <Button variant="quiet" onClick={() => form.reset(defaultCard())}>
              Start over
            </Button>
          </div>
        </form>
      </main>
    </FormProvider>
  );
}
