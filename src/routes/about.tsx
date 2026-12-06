import { createFileRoute } from "@tanstack/react-router";
import { PageHero, meta } from "@/components/site/PageHero";
import { Method, Experience, Ecosystem, FinalCTA } from "@/components/site/Home";

export const Route = createFileRoute("/about")({
  head: () => meta("About — Business Artist", "Business Artist transforms businesses through intelligent technology. Our story, approach and ecosystem."),
  component: () => (
    <>
      <PageHero eyebrow="About us" title="Business Artist transforms businesses through intelligent technology." text="We believe great businesses are designed, not assembled. We bring strategy, design, engineering and AI together so organizations can work as one connected system." />
      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-20 md:grid-cols-3">
        {[["The visitor is the main character", "We start with your business story, not ours."], ["Products as proof", "We build and operate our own platforms, so we know what it takes."], ["Honest by default", "We label our experience clearly and never overstate a product's status."]].map(([t, d]) => (
          <div key={t} className="rounded-3xl bg-secondary p-8"><h2 className="text-2xl font-semibold">{t}</h2><p className="mt-3 text-muted-foreground">{d}</p></div>
        ))}
      </section>
      <Method /><Experience /><Ecosystem /><FinalCTA />
    </>
  ),
});
