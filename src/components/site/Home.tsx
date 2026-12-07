import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { journeys, method } from "@/data/site";
import { useJourney } from "./journey";
import { Reveal, SectionHead } from "./Reveal";
import { BAMark } from "./Logo";
import { Navigator } from "./Navigator";
import { ScrollGrow } from "./Motion";
import { motion } from "framer-motion";



export function JourneySection() {
  const { journey, setJourney } = useJourney();
  const sel = journeys.find((j) => j.id === journey);
  return (
    <section id="journey" className="scroll-mt-20 py-28">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="01 · Discover" title="Every business has a different story. What's yours?" text="Choose what fits you best. The rest of the page adapts to your journey." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {journeys.map((j, i) => (
            <Reveal key={j.id} delay={i * 60}>
              <button onClick={() => setJourney(j.id)} aria-pressed={journey === j.id}
                className={`group h-full w-full rounded-3xl border p-7 text-left transition-all hover:-translate-y-1 ${journey === j.id ? "border-primary bg-primary text-primary-foreground shadow-soft" : "border-border bg-card hover:border-primary/50 hover:shadow-soft"}`}>
                <span className={`text-xs font-semibold uppercase tracking-[0.18em] ${journey === j.id ? "opacity-80" : "text-primary"}`}>{j.tag}</span>
                <h3 className="mt-6 text-2xl font-semibold">{j.title}</h3>
                <p className={`mt-2 ${journey === j.id ? "opacity-85" : "text-muted-foreground"}`}>{j.text}</p>
              </button>
            </Reveal>
          ))}
        </div>
        {sel && (
          <div className="mt-8 grid gap-6 rounded-3xl bg-ocean p-8 text-ocean-foreground md:grid-cols-[1fr_auto] md:items-center md:p-10" aria-live="polite">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">Your path · {sel.tag}</p>
              <div className="mt-4 flex flex-wrap gap-2">{sel.focus.map((f) => <span key={f} className="rounded-full border border-ocean-foreground/20 px-4 py-1.5 text-sm">{f}</span>)}</div>
              <p className="mt-4 text-sm opacity-80">Relevant product: <strong>{sel.product}</strong></p>
            </div>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">{sel.cta} <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        )}
      </div>
    </section>
  );
}





export function StatusBadge({ s }: { s: string }) {
  return <span className="rounded-full border border-primary/30 bg-secondary px-3 py-1 text-xs font-semibold text-primary">{s}</span>;
}



export function Method() {
  const [i, setI] = useState(0);
  const m = method[i] ?? method[0]!;
  return (
    <section className="bg-ocean py-28 text-ocean-foreground">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="max-w-3xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">The B.A. Method</p>
          <h2 className="text-4xl font-semibold md:text-5xl">Great transformation doesn't happen by accident.</h2>
        </Reveal>
        <div className="mt-12 grid gap-3 md:grid-cols-5" role="tablist" aria-label="Method stages">
          {method.map((s, n) => (
            <button key={s.title} role="tab" aria-selected={n === i} onClick={() => setI(n)}
              className={`rounded-2xl border p-5 text-left transition-colors ${n === i ? "border-primary bg-primary" : "border-ocean-foreground/15 hover:border-primary-glow"}`}>
              <span className="font-display text-sm opacity-70">0{n + 1}</span>
              <span className="mt-3 block font-display text-xl font-semibold">{s.title}</span>
            </button>
          ))}
        </div>
        <motion.div key={m.title} role="tabpanel" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }} className="mt-6 grid gap-6 rounded-3xl border border-ocean-foreground/15 p-8 md:grid-cols-2">
          <p className="text-2xl font-display">{m.text}</p>
          <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-glow">Deliverables</p>
            <ul className="mt-3 grid gap-2">{m.deliverables.map((d) => <li key={d} className="flex items-center gap-3"><Sparkles className="h-4 w-4 text-primary-glow" />{d}</li>)}</ul></div>
        </motion.div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2">
        <SectionHead eyebrow="Experience" title="The people and expertise behind the work." text="We're transparent about where experience comes from, so you can judge it fairly." />
        <div className="grid gap-4">
          {[["Business Artist Projects", "Work contracted and delivered by Business Artist."], ["Founder & Leadership Experience", "Work completed through our founders' previous roles and ventures."], ["Product Portfolio", "Products owned, operated or developed by our product ventures."]].map(([t, d]) => (
            <Reveal key={t}><div className="rounded-2xl border border-border p-6"><h3 className="text-lg font-semibold">{t}</h3><p className="mt-1 text-muted-foreground">{d}</p></div></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Ecosystem() {
  const items = [["Digital Ventures", "Owned products and platforms", "Magic Funnel · RMG Go · Porashona"], ["Technology & Delivery", "Engineering and implementation", "Software · AI · ERP · Cloud"], ["Strategic Ventures", "Future businesses and partnerships", "New industries · New opportunities"], ["Innovation", "Research and emerging solutions", "AI · Business intelligence · R&D"]];
  return (
    <section className="bg-secondary/50 py-28">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="Ecosystem" title="One vision. Multiple ventures. A connected ecosystem." />
        <div className="mt-12 grid gap-5">
          <div className="mx-auto w-full max-w-md rounded-3xl bg-primary p-8 text-center text-primary-foreground shadow-soft">
            <BAMark className="mx-auto h-12 w-12" /><h3 className="mt-4 text-2xl font-semibold">Business Artist</h3><p className="opacity-85">Digital Business Transformation</p>
          </div>
          <div className="mx-auto h-8 w-px bg-primary/40" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {items.map(([t, s, d]) => (<div key={t} className="rounded-2xl bg-card p-6 shadow-soft"><h3 className="font-semibold">{t}</h3><p className="text-sm text-muted-foreground">{s}</p><p className="mt-4 text-sm font-medium text-primary">{d}</p></div>))}
          </div>
          <p className="text-center text-xs text-muted-foreground">Illustrative brand architecture. Future initiatives are labelled as such.</p>
        </div>
      </div>
    </section>
  );
}


export function NavigatorSection() {
  return (
    <section id="navigator" className="bg-atmos py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.4fr] lg:items-center">
        <SectionHead eyebrow="Navigator" title="Find your next move." text="Four questions. A personalized transformation path with priorities, capabilities and products that fit." />
        <Navigator />
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="px-5 py-24">
      <ScrollGrow className="mx-auto max-w-7xl">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-sky-gradient px-8 py-20 text-center text-primary-foreground md:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-85">05 · Transform</p>
        <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold md:text-6xl">Let's make your business work better.</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg opacity-90">Every transformation begins with a conversation.</p>
        <Link to="/contact" className="mt-10 inline-flex items-center gap-2 rounded-full bg-card px-8 py-4 font-semibold text-primary shadow-soft hover:-translate-y-0.5 transition-transform">Start a conversation <ArrowUpRight className="h-4 w-4" /></Link>
      </div>
      </ScrollGrow>
    </section>
  );
}
