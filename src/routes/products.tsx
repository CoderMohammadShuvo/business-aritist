import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, ArrowUpRight } from "lucide-react";
import { products } from "@/data/site";
import { PageHero, meta } from "@/components/site/PageHero";
import { StatusBadge } from "@/components/site/Home";

export const Route = createFileRoute("/products")({
  head: () => meta("Products — Business Artist", "Magic Funnel, RMG Go, Porashona and Future Labs: the technology Business Artist builds and operates."),
  component: ProductsPage,
});

function ProductsPage() {
  const cats = ["All", ...products.map((p) => p.category)];
  const [c, setC] = useState("All");
  const list = products.filter((p) => c === "All" || p.category === c);
  return (
    <>
      <PageHero eyebrow="Products" title="Not just building for the future. Building the future." text="Our own technology ecosystem. Each product's status is shown honestly — beta, MVP or in development." />
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="flex flex-wrap gap-2">{cats.map((x) => <button key={x} aria-pressed={c === x} onClick={() => setC(x)} className={`rounded-full px-5 py-2.5 text-sm font-semibold ${c === x ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>{x}</button>)}</div>
        <div className="mt-10 grid gap-8">
          {list.map((p) => (
            <article key={p.id} className="grid gap-8 rounded-3xl border border-border p-8 md:grid-cols-2 md:p-10">
              <div className="grid aspect-[4/3] place-items-center rounded-2xl bg-sky-gradient"><span className="font-display text-4xl font-semibold text-primary-foreground">{p.name}</span></div>
              <div>
                <div className="flex items-center gap-3"><span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">{p.category}</span><StatusBadge s={p.status} /></div>
                <h2 className="mt-4 text-4xl font-semibold">{p.name}</h2>
                <p className="mt-1 font-display text-xl text-primary">{p.tagline}</p>
                <p className="mt-4 text-muted-foreground">{p.text}</p>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">{p.features.map((f) => <li key={f} className="flex gap-2 text-sm"><Check className="h-4 w-4 shrink-0 text-primary" />{f}</li>)}</ul>
                <p className="mt-6 text-sm text-muted-foreground"><strong className="text-foreground">For:</strong> {p.audience}</p>
                <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">{p.status === "Beta" ? "Request a demo" : "Join the waitlist"} <ArrowUpRight className="h-4 w-4" /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
