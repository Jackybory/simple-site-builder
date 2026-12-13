import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

const categoryNav = [
  { label: "All Stock", to: "/shop" as const, search: {} },
  { label: "Signed Shirts", to: "/shop" as const, search: { category: "Signed Shirt" } },
  { label: "Match Balls", to: "/shop" as const, search: { category: "Match Ball" } },
  { label: "Trading Cards", to: "/shop" as const, search: { category: "Trading Card" } },
  { label: "Man United", to: "/shop" as const, search: { club: "Manchester United" } },
  { label: "Liverpool", to: "/shop" as const, search: { club: "Liverpool" } },
  { label: "Arsenal", to: "/shop" as const, search: { club: "Arsenal" } },
  { label: "Man City", to: "/shop" as const, search: { club: "Manchester City" } },
  { label: "About", to: "/about" as const, search: undefined },
] as const;

export function SiteHeader() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    navigate({
      to: "/shop",
      search: trimmed ? { q: trimmed } : {},
    });
  };

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card shadow-xs">
      {/* Top Red Announcement Bar */}
      <div className="bg-primary px-4 py-1.5 text-center text-[0.68rem] font-bold tracking-wider text-primary-foreground uppercase">
        <span>100% Authenticated Football Memorabilia</span>
        <span className="mx-2.5 opacity-40">|</span>
        <span className="hidden sm:inline">Certificate of Authenticity Included</span>
        <span className="mx-2.5 hidden opacity-40 sm:inline">|</span>
        <span>Insured UK & Worldwide Delivery</span>
      </div>

      {/* Main Storefront Row */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded bg-primary font-display text-lg font-extrabold text-primary-foreground">
            LL
          </span>
          <div className="leading-none">
            <span className="block font-display text-2xl font-extrabold tracking-tight text-foreground uppercase">
              {site.name}
            </span>
            <span className="hidden text-[0.62rem] font-bold tracking-widest text-muted-foreground uppercase sm:block">
              Classic & Signed Football Memorabilia
            </span>
          </div>
        </Link>

        {/* Inline Retail Search Bar */}
        <form onSubmit={handleSearch} className="order-3 flex w-full max-w-lg md:order-2 md:flex-1">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search signed shirts, players, clubs (e.g. Salah, Bruno)..."
            aria-label="Search memorabilia"
            className="w-full rounded-l-md border border-r-0 border-input bg-secondary/50 px-3.5 py-2 text-xs text-foreground outline-none transition-colors focus:border-primary focus:bg-card sm:text-sm"
          />
          <button
            type="submit"
            className="rounded-r-md bg-primary px-4 py-2 text-xs font-bold tracking-wider text-primary-foreground uppercase transition-opacity hover:opacity-90"
          >
            Search
          </button>
        </form>

        {/* Sell CTA */}
        <div className="order-2 flex items-center gap-2.5 md:order-3">
          <Button asChild variant="hero" size="sm" className="rounded-md text-xs font-bold">
            <Link to="/contact">Sell Your Shirt</Link>
          </Button>
        </div>
      </div>

      {/* Classic Football Shirts Style Category Strip */}
      <nav aria-label="Primary categories" className="border-t border-border/70 bg-secondary/40">
        <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-1.5 sm:px-6">
          {categoryNav.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              search={item.search}
              className="shrink-0 rounded px-3 py-1.5 text-xs font-bold tracking-wide text-foreground/80 uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="ml-auto shrink-0 rounded px-3 py-1.5 text-xs font-bold tracking-wide text-primary uppercase transition-colors hover:bg-primary/10"
          >
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
