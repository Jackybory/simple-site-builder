import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ListingCard } from "@/components/site/ListingCard";
import { listings } from "@/lib/listings";
import { site } from "@/lib/site";
import heroImage from "@/assets/memorabilia-hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${site.name} — Signed Football Shirts & Sports Memorabilia` },
      { name: "description", content: site.description },
      { property: "og:title", content: `${site.name} — Signed Football Shirts & Sports Memorabilia` },
      { property: "og:description", content: site.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const clubTiles = [
  { name: "Manchester United", abbr: "MUFC", badge: "bg-red-700 text-white" },
  { name: "Liverpool", abbr: "LFC", badge: "bg-red-600 text-white" },
  { name: "Arsenal", abbr: "AFC", badge: "bg-rose-700 text-white" },
  { name: "Manchester City", abbr: "MCFC", badge: "bg-sky-500 text-white" },
  { name: "Chelsea", abbr: "CFC", badge: "bg-blue-700 text-white" },
  { name: "Tottenham Hotspur", abbr: "THFC", badge: "bg-slate-800 text-white" },
];

const guarantees = [
  { title: "100% Authentic", detail: "Lifetime money-back authenticity guarantee on every signed shirt and item." },
  { title: "COA Included", detail: "Every piece ships with its official Certificate of Authenticity." },
  { title: "Insured Delivery", detail: "Tracked courier shipping up to £50,000 across the UK & worldwide." },
  { title: "Sell Your Shirt", detail: "Fast valuations for genuine match-worn and signed football shirts." },
];

function Index() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-field text-field-foreground">
        <img
          src={heroImage}
          alt="Three spotlight-lit framed Premier League football shirts on a crimson gallery wall"
          className="absolute inset-0 size-full object-cover object-center opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-field/90 via-field/50 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
          <div className="max-w-xl animate-rise">
            <span className="inline-block rounded bg-primary px-2.5 py-1 text-[0.7rem] font-bold tracking-wider text-primary-foreground uppercase">
              Authenticated Football Memorabilia
            </span>

            <h1 className="mt-4 text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl">
              Signed Football Shirts & Match Memorabilia.
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-field-foreground/85 sm:text-base">
              Framed match-worn and hand-signed Premier League shirts, cased match balls, and graded cards — every item authenticated and ready to ship.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild variant="hero" size="xl" className="rounded-md">
                <Link to="/shop">Shop All Signed Shirts</Link>
              </Button>
              <Button asChild variant="field" size="xl" className="rounded-md">
                <Link to="/contact">Sell With Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Club Strip */}
      <section className="border-b border-border bg-card py-6" aria-label="Shop by Club">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
              Shop by Club
            </h2>
            <Link to="/shop" className="text-xs font-bold text-primary uppercase hover:underline">
              View All Stock →
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {clubTiles.map((club) => (
              <Link
                key={club.name}
                to="/shop"
                search={{ club: club.name }}
                className="group flex items-center gap-3 rounded-lg border border-border bg-background p-3 transition-all hover:border-primary hover:bg-card hover:shadow-sm"
              >
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-md font-display text-xs font-extrabold tracking-wider ${club.badge}`}
                >
                  {club.abbr}
                </span>
                <span className="text-xs font-bold text-foreground group-hover:text-primary line-clamp-2">
                  {club.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collection (All 8 Products) */}
      <section className="mx-auto mt-12 max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Featured Signed Shirts & Memorabilia
            </h2>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              In-stock, authenticated pieces ready for insured UK & worldwide dispatch.
            </p>
          </div>
          <Link
            to="/shop"
            className="rounded-md bg-secondary px-4 py-2 text-xs font-bold tracking-wider text-foreground uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Browse All {listings.length} Items →
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {listings.map((item) => (
            <ListingCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Retail Trust Strip */}
      <section className="mx-auto mt-14 mb-10 max-w-7xl px-4 sm:px-6" aria-label="Collector Guarantees">
        <div className="grid gap-4 rounded-lg border border-border bg-card p-6 sm:grid-cols-2 lg:grid-cols-4">
          {guarantees.map((g) => (
            <div key={g.title}>
              <h3 className="font-sans text-sm font-bold text-foreground normal-case">
                ✓ {g.title}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">{g.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
