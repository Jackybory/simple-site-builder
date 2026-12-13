import { Link } from "@tanstack/react-router";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border bg-field text-field-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded bg-primary font-display text-sm font-bold text-primary-foreground">
              LL
            </span>
            <span className="font-display text-2xl font-bold tracking-tight uppercase">
              {site.name}
            </span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-field-foreground/75">
            Authenticated signed Premier League football shirts, cased match balls, and graded collectibles for serious fans and collectors.
          </p>
        </div>

        <div className="text-xs">
          <h3 className="font-sans text-xs font-bold tracking-wider text-accent uppercase">
            Shop Categories
          </h3>
          <div className="mt-3.5 flex flex-col gap-2 text-field-foreground/80">
            <Link to="/shop" search={{}} className="hover:text-accent">All Stock</Link>
            <Link to="/shop" search={{ category: "Signed Shirt" }} className="hover:text-accent">Signed Shirts</Link>
            <Link to="/shop" search={{ category: "Match Ball" }} className="hover:text-accent">Match Balls</Link>
            <Link to="/shop" search={{ category: "Trading Card" }} className="hover:text-accent">Trading Cards</Link>
          </div>
        </div>

        <div className="text-xs">
          <h3 className="font-sans text-xs font-bold tracking-wider text-accent uppercase">
            Buyer Guarantees
          </h3>
          <ul className="mt-3.5 space-y-2 text-field-foreground/80">
            <li>100% Lifetime Authenticity Guarantee</li>
            <li>Certificate of Authenticity Included</li>
            <li>Insured Tracked Worldwide Delivery</li>
            <li>14-Day Inspection Window</li>
          </ul>
        </div>

        <div className="text-xs">
          <h3 className="font-sans text-xs font-bold tracking-wider text-accent uppercase">
            Contact
          </h3>
          <div className="mt-3.5 space-y-1.5 text-field-foreground/80">
            <p>
              <a href={site.phoneHref} className="font-semibold hover:text-accent">
                {site.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className="hover:text-accent">
                {site.email}
              </a>
            </p>
            <p className="text-field-foreground/65">
              {site.address.line1}, {site.address.line2}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {site.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline-offset-4 hover:text-accent hover:underline"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-field-foreground/10 py-5 text-center text-xs text-field-foreground/60">
        © {new Date().getFullYear()} {site.name}. Every item authenticated.
      </div>
    </footer>
  );
}
