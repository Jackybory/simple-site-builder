import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { type Currency } from "@/lib/listings";
import { useCurrency } from "@/lib/use-currency";
import { site } from "@/lib/site";

const categoryNav = [
  { label: "All Stock", to: "/shop" as const, search: {} },
  { label: "Signed Shirts", to: "/shop" as const, search: { category: "Shirt" } },
  { label: "Match Balls", to: "/shop" as const, search: { category: "Football" } },
  { label: "Trading Cards", to: "/shop" as const, search: { category: "Trading card" } },
  { label: "Man United", to: "/shop" as const, search: { club: "Manchester United" } },
  { label: "Liverpool", to: "/shop" as const, search: { club: "Liverpool" } },
  { label: "Arsenal", to: "/shop" as const, search: { club: "Arsenal" } },
  { label: "Man City", to: "/shop" as const, search: { club: "Manchester City" } },
  { label: "Verify COA", to: "/about" as const, search: undefined },
] as const;

export function SiteHeader() {
  const [query, setQuery] = useState("");
  const [currency, setCurrency] = useCurrency();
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
      {/* Top Promo / Trust Strip */}
      <div className="bg-stone-950 px-4 py-1.5 text-center text-[0.68rem] font-semibold tracking-wider text-white/90 uppercase">
        <span>100% Authenticated Memorabilia</span>
        <span className="mx-2.5 text-white/30">|</span>
        <span className="hidden sm:inline">Certificate of Authenticity Included</span>
        <span className="mx-2.5 hidden text-white/30 sm:inline">|</span>
        <span>Insured Worldwide Shipping</span>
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
              Authentic Football Memorabilia
            </span>
          </div>
        </Link>

        {/* Inline Retail Search Bar */}
        <form onSubmit={handleSearch} className="order-3 flex w-full max-w-lg md:order-2 md:flex-1">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search shirts, players, clubs or ref (e.g. Salah, Ronaldo)..."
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

        {/* Currency + Sell CTA */}
        <div className="order-2 flex items-center gap-2.5 md:order-3">
          <div className="hidden items-center rounded-md border border-border bg-secondary/50 p-0.5 text-[0.7rem] font-bold sm:flex">
            {(["GBP", "USD", "EUR"] as Currency[]).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCurrency(c)}
                className={`rounded px-2 py-1 transition-colors ${
                  currency === c
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <Button asChild variant="hero" size="sm" className="rounded-md text-xs font-bold">
            <Link to="/contact">Sell Your Items</Link>
          </Button>
        </div>
      </div>

      {/* Classic Football Shirts Style Category Strip */}
      <nav
        aria-label="Primary categories"
        className="border-t border-border/70 bg-secondary/40"
      >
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
            Contact / Enquiries
          </Link>
        </div>
      </nav>
    </header>
  );
}
