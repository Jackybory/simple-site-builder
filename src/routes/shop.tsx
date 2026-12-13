import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ListingCard } from "@/components/site/ListingCard";
import { listings, formatPrice } from "@/lib/listings";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type ShopSearch = {
  item?: string;
  club?: string;
  category?: string;
  q?: string;
};

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): ShopSearch => ({
    item: typeof search.item === "string" ? search.item : undefined,
    club: typeof search.club === "string" ? search.club : undefined,
    category: typeof search.category === "string" ? search.category : undefined,
    q: typeof search.q === "string" ? search.q : undefined,
  }),
  head: ({ search }) => {
    const item = search?.item ? listings.find((l) => l.id === search.item) : undefined;
    if (item) {
      return {
        meta: [
          { title: `${item.title} — ${site.name}` },
          { name: "description", content: item.description },
          { property: "og:title", content: `${item.title} — ${site.name}` },
          { property: "og:description", content: item.description },
          { property: "og:type", content: "product" },
          { name: "twitter:card", content: "summary_large_image" },
        ],
      };
    }
    return {
      meta: [
        { title: `Shop Signed Shirts & Memorabilia — ${site.name}` },
        { name: "description", content: "Browse authenticated signed Premier League shirts, match balls and trading cards." },
      ],
    };
  },
  component: Shop,
});

const clubs = ["All", ...Array.from(new Set(listings.map((item) => item.club)))];
const categories = ["All", ...Array.from(new Set(listings.map((item) => item.category)))];

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
] as const;

type SortOption = (typeof sortOptions)[number]["value"];

function Shop() {
  const { item: selectedId, club: searchClub, category: searchCategory, q: searchQ } = Route.useSearch();
  const navigate = useNavigate({ from: "/shop" });
  const [search, setSearch] = useState(searchQ ?? "");
  const [club, setClub] = useState(searchClub && clubs.includes(searchClub) ? searchClub : "All");
  const [category, setCategory] = useState(
    searchCategory && categories.includes(searchCategory) ? searchCategory : "All"
  );
  const [sort, setSort] = useState<SortOption>("featured");
  const [offerMode, setOfferMode] = useState(false);
  const [offerAmount, setOfferAmount] = useState("");
  const [offerSubmitted, setOfferSubmitted] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setSearch(searchQ ?? "");
  }, [searchQ]);

  useEffect(() => {
    setClub(searchClub && clubs.includes(searchClub) ? searchClub : "All");
  }, [searchClub]);

  useEffect(() => {
    setCategory(searchCategory && categories.includes(searchCategory) ? searchCategory : "All");
  }, [searchCategory]);

  useEffect(() => {
    setOfferMode(false);
    setOfferSubmitted(false);
    setOfferAmount("");
    setZoomed(false);
  }, [selectedId]);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomed(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomed]);

  const selected = listings.find((l) => l.id === selectedId) ?? null;

  const shown = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = listings.filter((l) => {
      const matchesClub = club === "All" || l.club === club;
      const matchesCategory = category === "All" || l.category === category;
      const matchesSearch =
        query.length === 0 ||
        [l.title, l.detail, l.description, l.category, l.club, l.reference, l.tag ?? ""].some((t) =>
          t.toLowerCase().includes(query)
        );
      return matchesClub && matchesCategory && matchesSearch;
    });
    if (sort === "price-asc") return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...filtered].sort((a, b) => b.price - a.price);
    return filtered;
  }, [search, club, category, sort]);

  const relatedItems = useMemo(() => {
    if (!selected) return [];
    const sameClub = listings.filter((l) => l.id !== selected.id && l.club === selected.club);
    const others = listings.filter((l) => l.id !== selected.id && l.club !== selected.club);
    return [...sameClub, ...others].slice(0, 4);
  }, [selected]);

  const hasFilters = search.trim().length > 0 || club !== "All" || category !== "All" || sort !== "featured";

  const clearFilters = () => {
    setSearch("");
    setClub("All");
    setCategory("All");
    setSort("featured");
    navigate({ search: {} });
  };

  const closeDetail = () => {
    navigate({ search: {} });
  };

  /* -------------------------------------------------------------
     PRODUCT DETAIL PAGE (Classic Football Shirts Retail Layout)
     ------------------------------------------------------------- */
  if (selected) {
    return (
      <div className="mx-auto max-w-7xl px-4 pt-6 pb-20 sm:px-6 md:pt-8">
        {/* Breadcrumb & Back Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <button
              type="button"
              onClick={closeDetail}
              className="mr-2 inline-flex items-center gap-1.5 rounded border border-border bg-card px-3 py-1.5 text-xs font-bold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              ← Back to Stock
            </button>
            <Link to="/shop" search={{}} className="hover:text-primary">
              All Stock
            </Link>
            <span>/</span>
            <Link to="/shop" search={{ category: selected.category }} className="hover:text-primary">
              {selected.category}
            </Link>
            <span>/</span>
            <Link to="/shop" search={{ club: selected.club }} className="hover:text-primary">
              {selected.club}
            </Link>
            <span className="hidden sm:inline">/</span>
            <span className="hidden max-w-xs truncate font-semibold text-foreground sm:inline">
              {selected.title}
            </span>
          </nav>

          <span className="font-mono text-xs font-bold text-muted-foreground">
            SKU: {selected.reference}
          </span>
        </div>

        {/* Main 2-Column Retail PDP */}
        <div className="mt-6 grid items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Studio Gallery & Product Specifications */}
          <div className="space-y-6 lg:col-span-7">
            <div className="relative overflow-hidden rounded-lg border border-border bg-secondary/40 p-4 sm:p-8">
              <div className="absolute top-3 left-3 z-10 flex flex-wrap gap-1.5">
                {selected.tag && (
                  <span className="rounded bg-primary px-2.5 py-1 text-[0.68rem] font-bold tracking-wider text-primary-foreground uppercase">
                    {selected.tag}
                  </span>
                )}
                <span className="rounded border border-border bg-card/95 px-2.5 py-1 text-[0.68rem] font-bold text-foreground">
                  100% Authentic
                </span>
              </div>

              <button
                type="button"
                onClick={() => setZoomed(true)}
                aria-label={`Inspect ${selected.title} full screen`}
                className="group relative flex min-h-[340px] w-full cursor-zoom-in items-center justify-center sm:min-h-[460px]"
              >
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="max-h-[460px] w-auto max-w-full rounded object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute right-2 bottom-2 rounded border border-border bg-card/90 px-2.5 py-1 text-[0.68rem] font-bold text-foreground shadow-xs">
                  Click to zoom
                </span>
              </button>

              {zoomed && (
                <div
                  role="dialog"
                  aria-modal="true"
                  aria-label={`${selected.title} full-screen view`}
                  onClick={() => setZoomed(false)}
                  className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
                >
                  <button
                    type="button"
                    onClick={() => setZoomed(false)}
                    aria-label="Close zoom view"
                    className="fixed top-5 right-5 grid size-10 place-items-center rounded-full border border-white/20 bg-black/70 text-sm font-bold text-white transition-colors hover:bg-white hover:text-black"
                  >
                    ✕
                  </button>
                  <img
                    src={selected.image}
                    alt={selected.title}
                    onClick={(e) => e.stopPropagation()}
                    className="max-h-[90vh] max-w-[92vw] cursor-default rounded object-contain shadow-2xl"
                  />
                </div>
              )}
            </div>

            {/* Product Details & Specification Table */}
            <div className="rounded-lg border border-border bg-card p-6">
              <h2 className="font-sans text-sm font-extrabold tracking-wider text-foreground uppercase">
                Product Details & Provenance
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {selected.description}
              </p>

              <dl className="mt-5 divide-y divide-border border-t border-border text-xs">
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="font-bold text-muted-foreground">Club / Team</dt>
                  <dd className="font-semibold text-foreground">{selected.club}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="font-bold text-muted-foreground">Category</dt>
                  <dd className="font-semibold text-foreground">{selected.category}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="font-bold text-muted-foreground">Condition</dt>
                  <dd className="text-right font-semibold text-foreground">{selected.condition}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="font-bold text-muted-foreground">Authentication (COA)</dt>
                  <dd className="text-right font-semibold text-foreground">{selected.authentication}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="font-bold text-muted-foreground">Display & Mounting</dt>
                  <dd className="text-right font-semibold text-foreground">
                    {selected.category === "Match Ball"
                      ? "Acrylic display case with engraved plaque"
                      : selected.category === "Signed Shirt"
                      ? "Framed with UV-protective glazing"
                      : "Beckett Gem Mint 10 protective slab"}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="font-bold text-muted-foreground">Reference / SKU</dt>
                  <dd className="font-mono font-bold text-foreground">{selected.reference}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="font-bold text-muted-foreground">Delivery</dt>
                  <dd className="text-right font-semibold text-foreground">{selected.shipping}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Column: Retail Buy & Enquiry Box */}
          <div className="space-y-5 lg:sticky lg:top-32 lg:col-span-5">
            <div className="rounded-lg border border-border bg-card p-6">
              <div className="flex items-center justify-between gap-2">
                <Link
                  to="/shop"
                  search={{ club: selected.club }}
                  className="text-xs font-bold tracking-wider text-primary uppercase hover:underline"
                >
                  {selected.club}
                </Link>
                <span className="rounded bg-emerald-100 px-2 py-0.5 text-[0.68rem] font-bold text-emerald-800 uppercase">
                  In Stock
                </span>
              </div>

              <h1 className="mt-2 font-sans text-2xl font-extrabold leading-tight tracking-tight text-foreground normal-case sm:text-3xl">
                {selected.title}
              </h1>
              <p className="mt-1.5 text-xs font-medium text-muted-foreground">{selected.detail}</p>

              {/* Price */}
              <div className="mt-5 border-y border-border py-4">
                <span className="font-display text-4xl font-extrabold tracking-tight text-foreground">
                  {formatPrice(selected.price)}
                </span>
                <span className="mt-0.5 block text-[0.7rem] text-muted-foreground">
                  Includes Certificate of Authenticity & insured delivery
                </span>
              </div>

              {/* Retail Actions */}
              <div className="mt-5 space-y-2.5">
                {!offerMode ? (
                  <>
                    <Link
                      to="/contact"
                      search={{
                        subject: `Enquiry: ${selected.title} (${selected.reference})`,
                      }}
                      className="flex w-full items-center justify-center rounded-md bg-primary px-5 py-3.5 text-xs font-bold tracking-wider text-primary-foreground uppercase transition-opacity hover:opacity-90"
                    >
                      Enquire / Reserve Item
                    </Link>

                    <button
                      type="button"
                      onClick={() => setOfferMode(true)}
                      className="flex w-full items-center justify-center rounded-md border border-border bg-secondary px-4 py-2.5 text-xs font-bold tracking-wider text-foreground uppercase transition-colors hover:bg-secondary/70"
                    >
                      Make an Offer
                    </button>
                  </>
                ) : offerSubmitted ? (
                  <div className="rounded-md border border-emerald-500/30 bg-emerald-500/10 p-4">
                    <p className="text-xs font-bold tracking-wider text-emerald-700 uppercase">
                      ✓ Offer submitted
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Your offer of £{parseFloat(offerAmount).toLocaleString()} for {selected.reference} has been submitted.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setOfferSubmitted(false);
                        setOfferMode(false);
                        setOfferAmount("");
                      }}
                      className="mt-3 text-xs font-bold text-primary hover:underline"
                    >
                      Back to item options
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (parseFloat(offerAmount) > 0) setOfferSubmitted(true);
                    }}
                    className="rounded-md border border-border bg-secondary/50 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold tracking-wider text-foreground uppercase">
                        Submit Offer (GBP)
                      </p>
                      <button
                        type="button"
                        onClick={() => setOfferMode(false)}
                        className="text-xs font-semibold text-muted-foreground underline hover:text-foreground"
                      >
                        Cancel
                      </button>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <input
                        type="number"
                        min="1"
                        required
                        value={offerAmount}
                        onChange={(e) => setOfferAmount(e.target.value)}
                        placeholder="Amount in £..."
                        className="w-full rounded border border-input bg-card px-3 py-2 text-sm outline-none focus:border-primary"
                      />
                      <button
                        type="submit"
                        className="whitespace-nowrap rounded bg-primary px-4 py-2 text-xs font-bold text-primary-foreground uppercase hover:opacity-90"
                      >
                        Send
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Retail Checklist */}
              <ul className="mt-5 space-y-2 border-t border-border pt-4 text-xs text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="font-bold text-primary">✓</span>
                  100% Authentic Guaranteed — Lifetime Refund Policy
                </li>
                <li className="flex items-center gap-2">
                  <span className="font-bold text-primary">✓</span>
                  Official Certificate of Authenticity (COA) Included
                </li>
                <li className="flex items-center gap-2">
                  <span className="font-bold text-primary">✓</span>
                  Insured Tracked Worldwide Delivery
                </li>
                <li className="flex items-center gap-2">
                  <span className="font-bold text-primary">✓</span>
                  14-Day Inspection & Return Window
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products Grid */}
        {relatedItems.length > 0 && (
          <section className="mt-14 border-t border-border pt-10">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                More Signed Memorabilia
              </h2>
              <button
                type="button"
                onClick={closeDetail}
                className="text-xs font-bold text-primary uppercase hover:underline"
              >
                View All Stock →
              </button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relatedItems.map((item) => (
                <ListingCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  /* -------------------------------------------------------------
     CATALOG VIEW (Classic Football Shirts Left Sidebar + Grid)
     ------------------------------------------------------------- */
  return (
    <section className="mx-auto max-w-7xl px-4 pt-8 pb-20 sm:px-6 md:pt-12">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
        <div>
          <p className="text-xs font-bold tracking-wider text-primary uppercase">
            Authenticated Stock
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-5xl">
            {club !== "All" ? club : category !== "All" ? `${category}s` : "All Memorabilia"}
          </h1>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm" aria-live="polite">
            Showing {shown.length} of {listings.length} authenticated pieces
          </p>
        </div>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortOption)}
          aria-label="Sort products"
          className="rounded-md border border-input bg-card px-3 py-2 text-xs font-semibold outline-none focus:border-primary"
        >
          {sortOptions.map((o) => (
            <option key={o.value} value={o.value}>
              Sort: {o.label}
            </option>
          ))}
        </select>
      </div>

      {/* Main 2-Column Storefront: Left Faceted Sidebar + Right Product Grid */}
      <div className="mt-6 grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-6 lg:border-r lg:border-border lg:pr-6">
          <div>
            <label className="block">
              <span className="mb-1.5 block text-xs font-bold tracking-wider text-foreground uppercase">
                Keyword Search
              </span>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Player, club or ref..."
                className="w-full rounded-md border border-input bg-card px-3 py-2 text-xs outline-none focus:border-primary"
              />
            </label>
          </div>

          <div>
            <h2 className="font-sans text-xs font-bold tracking-wider text-foreground uppercase">
              Category
            </h2>
            <div className="mt-2.5 flex flex-wrap gap-1.5 lg:flex-col lg:gap-1" role="group" aria-label="Filter by category">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  aria-pressed={category === c}
                  className={cn(
                    "rounded px-2.5 py-1.5 text-left text-xs font-semibold transition-colors",
                    category === c
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-sans text-xs font-bold tracking-wider text-foreground uppercase">
              Club / Team
            </h2>
            <div className="mt-2.5 flex flex-wrap gap-1.5 lg:flex-col lg:gap-1" role="group" aria-label="Filter by club">
              {clubs.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setClub(c)}
                  aria-pressed={club === c}
                  className={cn(
                    "rounded px-2.5 py-1.5 text-left text-xs font-semibold transition-colors",
                    club === c
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {hasFilters && (
            <div className="border-t border-border pt-4">
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-bold text-primary hover:underline"
              >
                Reset all filters
              </button>
            </div>
          )}
        </aside>

        <div>
          {shown.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
              {shown.map((l) => (
                <ListingCard key={l.id} item={l} />
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-border bg-card p-12 text-center">
              <h2 className="text-2xl font-bold">No pieces match your search</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                Looking for a specific signed shirt or player? Get in touch and we can source it for you.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  to="/contact"
                  search={{
                    subject: `Sourcing Request: ${
                      search.trim() || [club !== "All" ? club : "", category !== "All" ? category : ""].filter(Boolean).join(" ") || "Custom Piece"
                    }`,
                  }}
                  className="rounded-md bg-primary px-5 py-2.5 text-xs font-bold tracking-wider text-primary-foreground uppercase transition-opacity hover:opacity-90"
                >
                  Request Us to Source It
                </Link>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="rounded-md border border-border bg-secondary px-5 py-2.5 text-xs font-bold tracking-wider text-foreground uppercase transition-colors hover:bg-secondary/70"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
