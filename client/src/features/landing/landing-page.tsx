import { Hero } from "./hero";
import { Steps } from "./steps";

export function LandingPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-3 py-4 md:px-8 md:py-8">
      <Hero />
      <Steps />
    </main>
  );
}
