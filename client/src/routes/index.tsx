import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: () => <h1 className="p-6 font-display text-4xl font-bold">Foilpals</h1>,
});
