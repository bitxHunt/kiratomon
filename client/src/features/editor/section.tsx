import type { ReactNode } from "react";

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-md border-3 border-ink bg-panel p-5 sm:p-7">
      <h2 className="mb-5 font-comic text-3xl tracking-wide">{title}</h2>
      <div className="space-y-5">{children}</div>
    </section>
  );
}
