import { createRootRoute, Link, Outlet } from "@tanstack/react-router";

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: () => (
    <main className="px-6 py-24 text-center">
      <h1 className="font-display text-4xl font-bold">This page is not in the set</h1>
      <Link to="/" className="mt-6 inline-block underline underline-offset-4">
        Back to the editor
      </Link>
    </main>
  ),
});

function RootLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Outlet />
      <footer className="mt-auto px-6 py-6 text-xs text-muted">
        An unofficial fan project. Not made, endorsed or supported by Nintendo, Creatures, GAME
        FREAK or The Pokémon Company.
      </footer>
    </div>
  );
}
