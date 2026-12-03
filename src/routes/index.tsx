import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ListingCard } from "@/components/site/ListingCard";
import { listings } from "@/lib/listings";
import { useCurrency } from "@/lib/use-currency";
import { site } from "@/lib/site";
import heroImage from "@/assets/memorabilia-hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${site.name} — Classic Football Memorabilia & Signed Shirts` },
      { name: "description", content: site.description },
      { property: "og:title", content: `${site.name} — Classic Football Memorabilia & Signed Shirts` },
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

const categoryTiles = [
  {
    title: "Signed & Match-Worn Shirts",
    subtitle: "Framed museum-grade Premier League jerseys",
    category: "Shirt",
    accent: "from-red-950 via-red-900/90 to-red-800/80",
  },
  {
    title: "Squad-Signed Match Balls",
    subtitle: "Cased & acrylic-mounted official footballs",
    category: "Football",
    accent: "from-stone-950 via-stone-900/90 to-red-950/80",
  },
  {
    title: "Beckett Graded Cards",
    subtitle: "Tamper-proof slabs with verified autographs",
    category: "Trading card",
    accent: "from-neutral-950 via-red-950/90 to-stone-900/80",
  },
];

const guarantees = [
  { title: "100% Authentic", detail: "Lifetime money-back authenticity guarantee on every piece." },
  { title: "COA Included", detail: "Official Certificate of Authenticity & signing provenance." },
  { title: "Insured Delivery", detail: "Tracked courier shipping up to £50,000 worldwide." },
  { title: "Sell / Consign", detail: "Instant valuations for genuine match-worn & signed kit." },
];

function Index() {
  const [currency] = useCurrency();
  const available = listings.filter((item) => !item.sold);

  return (
    <>
      {/* Classic Storefront Hero Banner */}
      <section className="relative overflow-hidden bg-field text-field-foreground">
        <img
          src={heroImage}
          alt="Framed signed Premier League football shirts and squad-signed match ball on an acrylic pedestal"
          className="absolute inset-0 size-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-field via-field/75 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
          <div className="max-w-xl animate-rise">
            <span className="inline-block rounded bg-primary px-2.5 py-1 text-[0.7rem] font-bold tracking-wider text-primary-foreground uppercase">
              Premier League Memorabilia Store
            </span>

            <h1 className="mt-4 text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl">
              Authentic Signed Shirts & Match Memorabilia.
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-field-foreground/85 sm:text-base">
              {site.description} Browse framed match-worn shirts, squad-signed footballs, and graded cards ready for dispatch.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild variant="hero" size="xl" className="rounded-md">
                <Link to="/shop">Shop All Stock</Link>
              </Button>
              <Button asChild variant="field" size="xl" className="rounded-md">
                <Link to="/contact">Sell Your Items</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Club Strip (CFS Style) */}
      <section className="border-b border-border bg-card py-6" aria-label="Shop by Club">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
              Shop by Club
            </h2>
            <Link to="/shop" className="text-xs font-bold text-primary uppercase hover:underline">
              View All Clubs →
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

      {/* Latest Drops / Available Stock */}
      <section className="mx-auto mt-12 max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Latest Drops & Featured Stock
            </h2>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              In-stock, authenticated Premier League memorabilia ready for worldwide dispatch.
            </p>
          </div>
          <Link
            to="/shop"
            className="rounded-md bg-secondary px-4 py-2 text-xs font-bold tracking-wider text-foreground uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Shop All {available.length} Items →
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {available.slice(0, 8).map((item) => (
            <ListingCard key={item.id} item={item} currency={currency} />
          ))}
        </div>
      </section>

      {/* Shop by Category Promo Banners */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-6">
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          Browse by Category
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {categoryTiles.map((cat) => (
            <Link
              key={cat.category}
              to="/shop"
              search={{ category: cat.category }}
              className={`group relative overflow-hidden rounded-lg bg-gradient-to-br ${cat.accent} p-7 text-white shadow-sm transition-transform hover:-translate-y-0.5`}
            >
              <span className="text-[0.68rem] font-bold tracking-widest text-accent uppercase">
                Collection
              </span>
              <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight text-white">
                {cat.title}
              </h3>
              <p className="mt-1.5 text-xs text-white/75">{cat.subtitle}</p>
              <span className="mt-5 inline-block text-xs font-bold tracking-wider text-accent uppercase group-hover:underline">
                Shop Now →
              </span>
            </Link>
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
