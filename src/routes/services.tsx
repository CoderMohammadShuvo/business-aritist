import { createFileRoute } from "@tanstack/react-router";
import { services, industries } from "@/data/site";
import { PageHero, meta } from "@/components/site/PageHero";
import { Method, FinalCTA } from "@/components/site/Home";

export const Route = createFileRoute("/services")({
  head: () => meta("Services — Business Artist", "Strategy, design, software engineering, AI automation, cloud and digital growth working together."),
  component: () => (
    <>
      <PageHero eyebrow="Services" title="Six capabilities. One transformation partner." text="We don't sell development hours. We combine strategy, design, engineering and AI to change how your business works." />
      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-20 md:grid-cols-2">
        {services.map((s) => (
          <div key={s.n} className="rounded-3xl border border-border p-8">
            <span className="font-display text-primary">{s.n}</span>
            <h2 className="mt-6 text-3xl font-semibold">{s.title}</h2>
            <p className="mt-3 text-muted-foreground">{s.text}</p>
          </div>
        ))}
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-20">
        <h2 className="text-3xl font-semibold">Industries we serve</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{industries.map((i) => <div key={i.id} className="rounded-2xl bg-secondary p-6"><h3 className="font-semibold">{i.title}</h3><p className="mt-2 text-sm text-muted-foreground">{i.text}</p></div>)}</div>
      </section>
      <Method /><FinalCTA />
    </>
  ),
});
