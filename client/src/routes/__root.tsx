import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: () => (
    <main className="px-6 py-24 text-center">
      <h1 className="font-comic text-5xl tracking-wide">This page is not in the set</h1>
      <Link to="/" className="mt-6 inline-block underline underline-offset-4">
        Back to the start
      </Link>
    </main>
  ),
});

function RootLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <Outlet />
      <footer className="mx-auto mt-auto w-full max-w-6xl px-5 py-6 text-xs text-muted lg:px-8">
        An unofficial fan project. Not made, endorsed or supported by Nintendo, Creatures, GAME
        FREAK or The Pokémon Company.
      </footer>
    </div>
  );
}
