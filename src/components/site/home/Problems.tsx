import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { problems } from "@/data/site";
import { Eyebrow, Title } from "./kit";

const labels = ["Sales", "Finance", "Operations", "Inventory", "People", "Reports", "Customers"];
const tangled: [number, number][] = [[70, 60], [330, 235], [205, 40], [85, 240], [335, 80], [150, 165], [265, 150]];
const flow: [number, number][] = labels.map((_, i) => {
  const a = (i / labels.length) * Math.PI * 2 - Math.PI / 2;
  return [Math.round(200 + Math.cos(a) * 118), Math.round(150 + Math.sin(a) * 105)];
});
const edges: [number, number][] = [[0, 1], [2, 3], [4, 5], [6, 0], [1, 2], [3, 4], [5, 6], [0, 4], [2, 6]];

function Network({ ordered }: { ordered: boolean }) {
  const pos = ordered ? flow : tangled;
  const t = { duration: 1.1, ease: [0.6, 0, 0.2, 1] as const };
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={ordered ? "Connected systems around one core" : "Disconnected, tangled systems"}>
      {edges.map(([a, b], i) => {
        const pa = tangled[a], pb = tangled[b];
        if (!pa || !pb) return null;
        return <motion.line key={`e${i}`} x1={pa[0]} y1={pa[1]} x2={pb[0]} y2={pb[1]} stroke="var(--destructive)" strokeWidth="1.2" strokeDasharray="4 4" animate={{ opacity: ordered ? 0 : 0.6 }} transition={{ duration: 0.4 }} />;
      })}
      {flow.map(([x, y], i) => (
        <motion.line key={`s${i}`} x1="200" y1="150" x2={x} y2={y} stroke="var(--primary-glow)" strokeWidth="1.4" initial={false} animate={{ pathLength: ordered ? 1 : 0, opacity: ordered ? 0.8 : 0 }} transition={{ duration: 0.8, delay: ordered ? 0.7 : 0 }} />
      ))}
      <motion.g initial={false} animate={{ scale: ordered ? 1 : 0, opacity: ordered ? 1 : 0 }} transition={{ duration: 0.6, delay: ordered ? 0.6 : 0 }} style={{ transformOrigin: "200px 150px" }}>
        <circle cx="200" cy="150" r="30" fill="var(--primary)" />
        <circle cx="200" cy="150" r="40" fill="none" stroke="var(--primary-glow)" strokeOpacity=".5" />
        <text x="200" y="155" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--primary-foreground)" fontFamily="Space Grotesk">BA</text>
      </motion.g>
      {labels.map((l, i) => {
        const p = pos[i] ?? [200, 150];
        return (
          <motion.g key={l} initial={false} animate={{ x: p[0], y: p[1] }} transition={{ ...t, delay: i * 0.03 }}>
            <rect x="-38" y="-13" width="76" height="26" rx="13" fill="var(--navy)" stroke={ordered ? "var(--primary-glow)" : "var(--navy-foreground)"} strokeOpacity={ordered ? 0.9 : 0.25} />
            <text y="4" textAnchor="middle" fontSize="11" fill="var(--navy-foreground)" fontFamily="Inter">{l}</text>
          </motion.g>
        );
      })}
    </svg>
  );
}

export function Problems() {
  const [id, setId] = useState(problems[1]?.id ?? "");
  const [ordered, setOrdered] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { amount: 0.5 });
  const p = problems.find((x) => x.id === id) ?? problems[0];

  useEffect(() => {
    if (!inView) return;
    setOrdered(false);
    const t = window.setTimeout(() => setOrdered(true), 900);
    return () => window.clearTimeout(t);
  }, [id, inView]);

  if (!p) return null;
  return (
    <section className="relative py-28 md:py-36">
      <div className="mx-auto max-w-[88rem] px-5">
        <Eyebrow>Explore</Eyebrow>
        <Title text="What's holding your business back?" className="mt-5 max-w-4xl text-5xl md:text-7xl" accent={["back?"]} />
        <div className="mt-16 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div role="tablist" aria-label="Business challenges" className="border-t border-border">
            {problems.map((x, i) => {
              const on = x.id === id;
              return (
                <button key={x.id} role="tab" aria-selected={on} onClick={() => setId(x.id)}
                  className="group grid w-full grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-4 border-b border-border py-5 text-left">
                  <span className={`font-display text-sm ${on ? "text-primary" : "text-muted-foreground"}`}>0{i + 1}</span>
                  <span className="min-w-0">
                    <span className={`block font-display text-2xl font-semibold transition-colors md:text-3xl ${on ? "text-primary" : "group-hover:text-primary"}`}>{x.title}</span>
                    <span className="block text-sm text-muted-foreground">{x.short}</span>
                  </span>
                  <ArrowRight className={`h-5 w-5 shrink-0 transition-transform ${on ? "translate-x-0 text-primary" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"}`} />
                </button>
              );
            })}
          </div>
          <div role="tabpanel" aria-live="polite">
            <div ref={stage} className="relative overflow-hidden rounded-[2rem] bg-navy-gradient p-4 text-navy-foreground md:p-6">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em]">
                <span className={ordered ? "text-navy-foreground/40" : "text-destructive"}>Today</span>
                <span className={ordered ? "text-primary-glow" : "text-navy-foreground/40"}>Transformed</span>
              </div>
              <div className="aspect-[4/3]"><Network ordered={ordered} /></div>
              <button onClick={() => setOrdered((o) => !o)} className="glass-dark rounded-full px-4 py-2 text-sm font-semibold">{ordered ? "Show today" : "Show the transformation"}</button>
            </div>
            <AnimatePresence mode="wait">
              <motion.dl key={p.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }} className="mt-8 grid gap-6 md:grid-cols-3">
                {[["What it looks like", p.looks], ["Why it matters", p.impact], ["How we approach it", p.approach]].map(([k, v]) => (
                  <div key={k}><dt className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{k}</dt><dd className="mt-2 text-muted-foreground">{v}</dd></div>
                ))}
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-secondary p-5 md:col-span-3">
                  <div><dt className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Possible transformation</dt><dd className="mt-1 font-display text-lg font-semibold">{p.solution}</dd></div>
                  <Link to="/services" className="inline-flex items-center gap-2 font-semibold text-primary">Explore the solution <ArrowRight className="h-4 w-4" /></Link>
                </div>
              </motion.dl>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
