import { Link } from "@tanstack/react-router";
import { buttonClass } from "./button";

export function SiteHeader() {
  return (
    <header className="border-b-4 border-ink bg-panel">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 lg:px-8">
        <Link to="/" className="font-comic text-3xl tracking-wide">
          Kiratomon
        </Link>
        <Link
          to="/create"
          className={buttonClass("quiet")}
          activeProps={{ className: "invisible" }}
        >
          Make a card
        </Link>
      </div>
    </header>
  );
}
