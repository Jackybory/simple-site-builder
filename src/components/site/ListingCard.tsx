import { Link } from "@tanstack/react-router";
import { formatPrice, type Listing } from "@/lib/listings";

export function ListingCard({ item }: { item: Listing }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
      <Link
        to="/shop"
        search={{ item: item.id }}
        className="relative block aspect-square overflow-hidden bg-secondary/40"
        aria-label={`View details for ${item.title}`}
      >
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {item.tag && (
          <span className="absolute top-2.5 left-2.5 rounded bg-primary px-2 py-0.5 text-[0.65rem] font-bold tracking-wide text-primary-foreground uppercase">
            {item.tag}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[0.68rem] font-bold tracking-wider text-primary uppercase">
          {item.club} · {item.category}
        </p>

        <h3 className="mt-1 font-sans text-sm font-bold leading-snug tracking-normal text-foreground normal-case line-clamp-2">
          {item.title}
        </h3>
        <p className="mt-1 text-xs text-muted-foreground line-clamp-1">{item.detail}</p>

        <div className="mt-auto flex items-center justify-between border-t border-border/60 pt-3.5">
          <span className="font-display text-2xl font-extrabold tracking-tight text-foreground">
            {formatPrice(item.price)}
          </span>
          <Link
            to="/shop"
            search={{ item: item.id }}
            className="rounded bg-secondary px-3 py-1.5 text-xs font-bold tracking-wide text-foreground uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            View Item
          </Link>
        </div>
      </div>
    </article>
  );
}
