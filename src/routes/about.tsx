import { createFileRoute, Link } from "@tanstack/react-router";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";

const desc = `Why collectors trust ${site.name}: expert authentication, honest grading and insured delivery.`;

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About — ${site.name}` },
      { name: "description", content: desc },
      { property: "og:title", content: `About — ${site.name}` },
      { property: "og:description", content: desc },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: About,
});

const standards = [
  {
    title: "Expert Authentication",
    description: "Every signature, shirt tag, match detail, and hologram is verified before listing.",
  },
  {
    title: "Certificate Included",
    description: "Each item ships with its Certificate of Authenticity and a lifetime money-back guarantee.",
  },
  {
    title: "Insured Delivery",
    description: "Framed shirts and collectibles are packed securely and shipped fully insured to your door.",
  },
];

function About() {
  return (
    <section className="mx-auto max-w-4xl px-4 pt-12 pb-20 sm:px-6 md:pt-16">
      <p className="text-xs font-bold tracking-wider text-primary uppercase">About {site.name}</p>
      <h1 className="mt-2 text-4xl font-extrabold sm:text-6xl">
        Built by football collectors, for football collectors.
      </h1>

      <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
        <p>
          {site.name} specialises in authentic signed Premier League football shirts, match-worn kit, and cased collectibles.
        </p>
        <p>
          Every piece we list is inspected for signature authenticity, kit provenance, and presentation quality—so you can collect and display with complete confidence.
        </p>
      </div>

      <div className="stitch-divider mt-10" />

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {standards.map((s) => (
          <div key={s.title} className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-xl font-bold text-foreground">{s.title}</h2>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{s.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-lg border border-border bg-card p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <h3 className="text-xl font-bold text-foreground">Looking to buy or sell a signed shirt?</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Browse our current stock or send us details of an item you'd like to sell.
          </p>
        </div>
        <div className="flex gap-3">
          <Button asChild variant="hero" size="lg" className="rounded-md">
            <Link to="/shop">Shop All Stock</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-md">
            <Link to="/contact">Contact Us</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
