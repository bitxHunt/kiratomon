import type { ReactNode } from "react";

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-8 first:border-t-0 first:pt-0">
      <h2 className="mb-5 font-display text-2xl font-bold tracking-tight">{title}</h2>
      <div className="space-y-5">{children}</div>
    </section>
  );
}
