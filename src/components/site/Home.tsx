import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight, Sparkles } from "lucide-react";
import { journeys, problems, beforeAfter, services, industries, products, work, method, insights } from "@/data/site";
import { useJourney } from "./journey";
import { Reveal, SectionHead } from "./Reveal";
import { BAMark } from "./Logo";
import { Navigator } from "./Navigator";

const stages = ["Discover", "Explore", "Imagine", "Believe", "Transform"];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState({ x: 0, y: 0 });
  return (
    <section className="relative overflow-hidden bg-atmos">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-24 pt-16 lg:grid-cols-[1.15fr_1fr] lg:pt-24">
        <div>
          <Reveal>
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em]">
              <span className="rounded-full bg-secondary px-3 py-1.5 text-primary">Digital Business Transformation</span>
              <span className="text-muted-foreground">Est. for what's next</span>
            </div>
          </Reveal>
          <Reveal delay={80}><h1 className="mt-8 text-5xl font-semibold leading-[0.98] md:text-7xl">We turn business into <span className="text-sky-gradient">an art.</span></h1></Reveal>
          <Reveal delay={160}><p className="mt-6 font-display text-xl font-medium md:text-2xl">Where business thinking meets intelligent technology.</p></Reveal>
          <Reveal delay={220}><p className="mt-4 max-w-xl text-lg text-muted-foreground">We help ambitious organizations rethink operations, build intelligent digital products, and create systems that make business work better.</p></Reveal>
          <Reveal delay={280}>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#journey" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5">Start a Transformation <ArrowUpRight className="h-4 w-4" /></a>
              <Link to="/work" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 font-semibold hover:border-primary">Explore Our Work</Link>
            </div>
            <p className="mt-8 text-sm font-medium text-muted-foreground">Strategy · Design · Engineering · AI · Growth</p>
          </Reveal>
        </div>
        <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[520px]"
          onMouseMove={(e) => { const r = ref.current?.getBoundingClientRect(); if (r) setT({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 }); }}
          onMouseLeave={() => setT({ x: 0, y: 0 })}>
          <HeroVisual x={t.x} y={t.y} />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-5 pb-10">
        <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground" aria-label="Your journey">
          {stages.map((s, i) => (<li key={s} className="flex items-center gap-2"><span className={`grid h-6 w-6 place-items-center rounded-full ${i === 0 ? "bg-primary text-primary-foreground" : "border border-border"}`}>{i + 1}</span>{s}{i < stages.length - 1 && <span className="mx-1 h-px w-6 bg-border" />}</li>))}
        </ol>
      </div>
    </section>
  );
}

function HeroVisual({ x, y }: { x: number; y: number }) {
  const nodes = [[12, 22], [86, 16], [94, 62], [70, 92], [16, 80], [4, 50], [50, 4]] as const;
  return (
    <div className="absolute inset-0">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true" style={{ transform: `translate(${x * -14}px, ${y * -14}px)`, transition: "transform .4s ease-out" }}>
        {nodes.map(([a, b], i) => <line key={i} x1="50" y1="50" x2={a} y2={b} stroke="var(--primary)" strokeOpacity=".25" strokeWidth=".3" strokeDasharray="1 1" />)}
        {nodes.map(([a, b], i) => <circle key={`c${i}`} cx={a} cy={b} r={i % 2 ? 2.2 : 1.4} fill="var(--primary)" fillOpacity={i % 2 ? 0.9 : 0.5} />)}
        <circle cx="50" cy="50" r="40" fill="none" stroke="var(--primary)" strokeOpacity=".12" strokeWidth=".3" />
        <circle cx="50" cy="50" r="28" fill="none" stroke="var(--primary)" strokeOpacity=".18" strokeWidth=".3" />
      </svg>
      <div className="absolute inset-[22%] animate-float" style={{ transform: `translate(${x * 24}px, ${y * 24}px) rotate(${x * 6}deg)`, transition: "transform .3s ease-out" }}>
        <div className="absolute inset-0 rotate-12 rounded-[2.5rem] bg-sky-gradient opacity-30 blur-2xl" />
        <div className="relative grid h-full w-full place-items-center rounded-[2.5rem] border border-card/60 bg-card/50 shadow-soft backdrop-blur-xl">
          <BAMark className="h-1/2 w-1/2 drop-shadow-xl" />
        </div>
      </div>
      {[["Automation", "left-0 top-[30%]"], ["AI insights", "right-0 top-[20%]"], ["Connected ERP", "bottom-[8%] left-[20%]"]].map(([t, c]) => (
        <div key={t} className={`absolute ${c} rounded-full border border-border bg-card/90 px-4 py-2 text-xs font-semibold shadow-soft backdrop-blur`} style={{ transform: `translate(${x * 30}px, ${y * 30}px)`, transition: "transform .5s ease-out" }}>
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-primary" />{t}
        </div>
      ))}
    </div>
  );
}

export function JourneySection() {
  const { journey, setJourney } = useJourney();
  const sel = journeys.find((j) => j.id === journey);
  return (
    <section id="journey" className="scroll-mt-20 py-28">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="01 · Discover" title="Every business has a different story. What's yours?" text="Choose what fits you best. The rest of the page adapts to your journey." />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {journeys.map((j, i) => (
            <Reveal key={j.id} delay={i * 50}>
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

export function ProblemExplorer() {
  const [id, setId] = useState(problems[1]!.id);
  const p = problems.find((x) => x.id === id) ?? problems[0]!;
  return (
    <section className="bg-secondary/50 py-28">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="02 · Explore" title="What's holding your business back?" text="Select a challenge to discover its impact and a possible way forward." />
        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="grid grid-cols-2 gap-3" role="tablist" aria-label="Business challenges">
            {problems.map((x) => (
              <button key={x.id} role="tab" aria-selected={x.id === id} onClick={() => setId(x.id)}
                className={`rounded-2xl border p-5 text-left transition-all ${x.id === id ? "border-primary bg-card shadow-soft" : "border-transparent bg-card/60 hover:bg-card"}`}>
                <span className={`block h-2 w-2 rounded-full ${x.id === id ? "bg-primary" : "bg-border"}`} />
                <span className="mt-4 block font-display font-semibold">{x.title}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{x.short}</span>
              </button>
            ))}
          </div>
          <div key={p.id} role="tabpanel" className="reveal in rounded-3xl bg-card p-8 shadow-soft md:p-10">
            <h3 className="text-3xl font-semibold">{p.title}</h3>
            <dl className="mt-8 grid gap-6">
              {[["What it looks like", p.looks], ["Why it matters", p.impact], ["How we approach it", p.approach]].map(([k, v]) => (
                <div key={k}><dt className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{k}</dt><dd className="mt-2 text-muted-foreground">{v}</dd></div>
              ))}
              <div className="rounded-2xl bg-secondary p-5"><dt className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Possible transformation</dt><dd className="mt-2 font-display text-lg font-semibold">{p.solution}</dd></div>
            </dl>
            <Link to="/services" className="mt-8 inline-flex items-center gap-2 font-semibold text-primary">Explore the solution <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Vision() {
  const [v, setV] = useState(50);
  return (
    <section className="py-28">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="03 · Imagine" title="What if your entire business worked as one connected system?" text="Drag to see the transformation." />
        <div className="relative mt-12 overflow-hidden rounded-3xl border border-border">
          <div className="grid">
            {beforeAfter.map(([b, a]) => (
              <div key={b} className="relative grid grid-cols-2 border-b border-border last:border-0">
                <div className="bg-muted px-6 py-5 text-muted-foreground line-through decoration-primary/40">{b}</div>
                <div className="bg-card px-6 py-5 font-display font-semibold">{a}</div>
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 bg-ocean/90 transition-[width]" style={{ width: `${100 - v}%` }}>
            <div className="grid h-full content-around px-6 text-ocean-foreground/70">{beforeAfter.map(([b]) => <span key={b}>{b}</span>)}</div>
          </div>
        </div>
        <label className="mt-6 flex items-center gap-4 text-sm font-semibold">
          <span className="text-muted-foreground">Before</span>
          <input type="range" min={0} max={100} value={v} onChange={(e) => setV(Number(e.target.value))} className="w-full accent-[var(--primary)]" aria-label="Before and after transformation" />
          <span className="text-primary">After</span>
        </label>
      </div>
    </section>
  );
}

export function Capabilities() {
  return (
    <section className="bg-ocean py-28 text-ocean-foreground">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="max-w-3xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">Capabilities</p>
          <h2 className="text-4xl font-semibold md:text-5xl">Everything your business needs to move forward.</h2>
          <p className="mt-5 text-lg opacity-75">Six capabilities, one transformation partner.</p>
        </Reveal>
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-ocean-foreground/10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link key={s.n} to="/services" className="group bg-ocean p-8 transition-colors hover:bg-primary">
              <span className="font-display text-sm text-primary-glow group-hover:text-primary-foreground">{s.n}</span>
              <h3 className="mt-10 text-2xl font-semibold">{s.title}</h3>
              <p className="mt-3 opacity-75">{s.text}</p>
              <ArrowUpRight className="mt-6 h-5 w-5 opacity-60 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Industries() {
  const [id, setId] = useState(industries[0]!.id);
  const ind = industries.find((i) => i.id === id) ?? industries[0]!;
  return (
    <section className="py-28">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="Industries" title="Different industries. Different challenges. One transformation mindset." />
        <div className="mt-10 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Industries">
          {industries.map((i) => (
            <button key={i.id} role="tab" aria-selected={i.id === id} onClick={() => setId(i.id)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${i.id === id ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-accent"}`}>{i.title}</button>
          ))}
        </div>
        <div key={ind.id} className="reveal in mt-8 grid gap-8 rounded-3xl bg-atmos border border-border p-8 md:grid-cols-2 md:p-12">
          <div>
            <h3 className="text-3xl font-semibold md:text-4xl">{ind.title}</h3>
            <p className="mt-4 text-lg text-muted-foreground">{ind.text}</p>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 font-semibold text-primary">Explore {ind.title.split(" ")[0]?.toLowerCase()} <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid gap-3">
            {ind.challenges.map((c, n) => (
              <div key={c} className="flex items-center gap-4 rounded-2xl bg-card p-5 shadow-soft"><span className="font-display text-2xl font-semibold text-primary">0{n + 1}</span><span className="font-medium">{c}</span></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function StatusBadge({ s }: { s: string }) {
  return <span className="rounded-full border border-primary/30 bg-secondary px-3 py-1 text-xs font-semibold text-primary">{s}</span>;
}

export function Products() {
  return (
    <section className="bg-secondary/50 py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Products" title="Not just building for the future. Building the future." />
          <Link to="/products" className="inline-flex items-center gap-2 font-semibold text-primary">All products <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {products.slice(0, 3).map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <div className="flex h-full flex-col rounded-3xl bg-card p-8 shadow-soft">
                <div className="flex items-center justify-between"><span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">{p.category}</span><StatusBadge s={p.status} /></div>
                <div className="my-8 grid aspect-[4/3] place-items-center rounded-2xl bg-sky-gradient"><span className="font-display text-3xl font-semibold text-primary-foreground">{p.name}</span></div>
                <h3 className="text-2xl font-semibold">{p.tagline}</h3>
                <p className="mt-3 flex-1 text-muted-foreground">{p.text}</p>
                <Link to="/products" className="mt-6 inline-flex items-center gap-2 font-semibold text-primary">Explore {p.name} <ArrowUpRight className="h-4 w-4" /></Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SelectedWork() {
  return (
    <section className="py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="04 · Believe" title="Ideas are easy to imagine. Transformation takes execution." />
          <Link to="/work" className="inline-flex items-center gap-2 font-semibold text-primary">View all work <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {work.slice(0, 3).map((w) => (
            <Reveal key={w.title}><div className="h-full rounded-3xl border border-border p-7 transition-shadow hover:shadow-soft">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{w.kind}</span>
              <h3 className="mt-5 text-xl font-semibold">{w.title}</h3>
              <p className="mt-3 text-muted-foreground">{w.text}</p>
              <p className="mt-6 text-sm font-medium">{w.filter} · {w.role}</p>
            </div></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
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
        <div key={m.title} role="tabpanel" className="reveal in mt-6 grid gap-6 rounded-3xl border border-ocean-foreground/15 p-8 md:grid-cols-2">
          <p className="text-2xl font-display">{m.text}</p>
          <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-glow">Deliverables</p>
            <ul className="mt-3 grid gap-2">{m.deliverables.map((d) => <li key={d} className="flex items-center gap-3"><Sparkles className="h-4 w-4 text-primary-glow" />{d}</li>)}</ul></div>
        </div>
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

export function Insights() {
  return (
    <section className="py-28">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="Insights" title="Better businesses begin with better thinking." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {insights.map((a, i) => (
            <Reveal key={a.title} delay={i * 40}><article className="group h-full rounded-3xl border border-border p-7 transition-all hover:border-primary hover:shadow-soft">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{a.cat}</span>
              <h3 className="mt-6 text-xl font-semibold group-hover:text-primary">{a.title}</h3>
              <p className="mt-6 text-sm text-muted-foreground">{a.mins} min read · Coming soon</p>
            </article></Reveal>
          ))}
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
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-sky-gradient px-8 py-20 text-center text-primary-foreground md:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-85">05 · Transform</p>
        <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold md:text-6xl">Let's make your business work better.</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg opacity-90">Every transformation begins with a conversation.</p>
        <Link to="/contact" className="mt-10 inline-flex items-center gap-2 rounded-full bg-card px-8 py-4 font-semibold text-primary shadow-soft hover:-translate-y-0.5 transition-transform">Start a conversation <ArrowUpRight className="h-4 w-4" /></Link>
      </div>
    </section>
  );
}
