import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { work } from "@/data/site";
import { PageHero, meta } from "@/components/site/PageHero";
import { FinalCTA } from "@/components/site/Home";

export const Route = createFileRoute("/work")({
  head: () => meta("Our Work — Business Artist", "Projects, leadership experience and products — clearly labelled so you can judge them fairly."),
  component: WorkPage,
});

function WorkPage() {
  const filters = ["All", "Enterprise Systems", "SaaS Products", "AI & Automation", "Manufacturing", "Education", "Finance"];
  const [f, setF] = useState("All");
  const list = work.filter((w) => f === "All" || w.filter === f);
  return (
    <>
      <PageHero eyebrow="Our work" title="Ideas turned into real systems." text="Every item is labelled as a Business Artist project, founder and leadership experience, or part of our product portfolio." />
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="flex flex-wrap gap-2">{filters.map((x) => <button key={x} aria-pressed={f === x} onClick={() => setF(x)} className={`rounded-full px-5 py-2.5 text-sm font-semibold ${f === x ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>{x}</button>)}</div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((w) => (
            <article key={w.title} className="rounded-3xl border border-border p-7">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{w.kind}</span>
              <h2 className="mt-5 text-xl font-semibold">{w.title}</h2>
              <p className="mt-3 text-muted-foreground">{w.text}</p>
              <p className="mt-6 text-sm font-medium">{w.filter} · {w.role}</p>
            </article>
          ))}
          {list.length === 0 && <p className="text-muted-foreground">Case studies in this category are coming soon.</p>}
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
