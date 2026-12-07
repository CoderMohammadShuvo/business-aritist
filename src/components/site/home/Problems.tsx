import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { problems } from "@/data/site";
import { Eyebrow, Title } from "./kit";

const images: Record<string, { src: string; alt: string }> = {
  manual: { src: "/images/explore/manual.jpg", alt: "Manual paperwork workflows transforming into an automated digital pipeline" },
  disconnected: { src: "/images/explore/disconnected.jpg", alt: "CRM, ERP, WMS and Finance systems connected through one central hub" },
  visibility: { src: "/images/explore/visibility.jpg", alt: "Unified business intelligence dashboard with live metrics and analytics" },
  team: { src: "/images/explore/team.jpg", alt: "Misaligned team handovers and broken communication links" },
  legacy: { src: "/images/explore/legacy.jpg", alt: "Zero-disruption migration from legacy infrastructure to modern cloud" },
  growth: { src: "/images/explore/growth.jpg", alt: "Scalable growth analytics with upward performance trajectory" },
};

export function Problems() {
  const [id, setId] = useState(problems[1]?.id ?? "");
  const index = Math.max(0, problems.findIndex((x) => x.id === id));
  const p = problems[index] ?? problems[0];
  const img = (p && images[p.id]) || images.disconnected!;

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
            <div className="relative overflow-hidden rounded-[2rem] border border-border bg-navy-gradient p-4 text-navy-foreground shadow-soft md:p-6">
              <div className="mb-4 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em]">
                <span className="text-primary-glow">0{index + 1} · {p.title}</span>
                <span className="text-navy-foreground/60">{p.short}</span>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-card">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, scale: 1.05, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97, y: -10 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full"
                  >
                    <motion.img
                      src={img.src}
                      alt={img.alt}
                      className="h-full w-full object-cover"
                      animate={{ scale: [1, 1.035, 1] }}
                      transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            <AnimatePresence mode="wait">
              <motion.dl key={p.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }} className="mt-8 grid gap-6 md:grid-cols-3">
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
