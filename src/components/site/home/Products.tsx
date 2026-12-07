import type { JSX } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { products } from "@/data/site";
import { FunnelMock, LearnMock, RMGMock } from "../mocks/Mocks";
import { Eyebrow, Title } from "./kit";

const looks: Record<string, { text: string; bg: string; glow: string; Mock: () => JSX.Element }> = {
  "magic-funnel": { text: "text-funnel", bg: "bg-funnel", glow: "bg-funnel/25", Mock: FunnelMock },
  "rmg-go": { text: "text-rmg", bg: "bg-rmg", glow: "bg-rmg/25", Mock: RMGMock },
  porashona: { text: "text-learn", bg: "bg-learn", glow: "bg-learn/25", Mock: LearnMock },
};

export function Products() {
  const list = products.filter((p) => looks[p.id]);
  return (
    <section className="bg-secondary/50 py-28 md:py-36">
      <div className="mx-auto max-w-[88rem] px-5">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Our products</Eyebrow>
            <Title text="Not just building for the future. Building the future." className="mt-5 max-w-4xl text-5xl md:text-7xl" accent={["Building", "future."]} />
          </div>
          <Link to="/products" className="inline-flex items-center gap-2 font-semibold text-primary">All products <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-16 grid gap-8">
          {list.map((p, i) => {
            const l = looks[p.id];
            if (!l) return null;
            const { Mock } = l;
            return (
              <div key={p.id} className="lg:sticky" style={{ top: `${96 + i * 28}px` }}>
                <article className="grid items-center gap-10 overflow-hidden rounded-[2rem] border border-border bg-card p-7 shadow-soft md:p-12 lg:min-h-[72vh] lg:grid-cols-[0.9fr_1.1fr]">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{p.category}</span>
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold text-card ${l.bg}`}>Status: {p.status}</span>
                    </div>
                    <h3 className={`mt-6 text-5xl font-bold tracking-[-0.03em] md:text-7xl ${l.text}`}>{p.name}</h3>
                    <p className="mt-3 font-display text-2xl font-semibold">{p.tagline}</p>
                    <p className="mt-4 max-w-md text-muted-foreground">{p.text}</p>
                    <ul className="mt-6 grid gap-2 sm:grid-cols-2">{p.features.map((f) => <li key={f} className="flex items-center gap-2 text-sm"><Check className={`h-4 w-4 ${l.text}`} />{f}</li>)}</ul>
                    <Link to="/products" className={`mt-8 inline-flex items-center gap-2 font-semibold ${l.text}`}>Explore {p.name} <ArrowUpRight className="h-4 w-4" /></Link>
                  </div>
                  <motion.div initial={{ opacity: 0, y: 32, rotate: 2 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }} className="relative">
                    <div aria-hidden="true" className={`absolute -inset-10 rounded-full blur-3xl ${l.glow}`} />
                    <div className="relative rounded-[1.75rem] border border-border bg-muted p-3 shadow-soft"><Mock /></div>
                  </motion.div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
