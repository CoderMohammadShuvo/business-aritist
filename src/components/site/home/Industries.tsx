import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/data/site";
import { Eyebrow, Title } from "./kit";

export function Industries() {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-navy-gradient py-28 text-navy-foreground md:py-36">
      <div className="mx-auto max-w-[88rem] px-5">
        <Eyebrow dark>Industries</Eyebrow>
        <Title text="Different industries. One transformation mindset." className="mt-5 max-w-4xl text-5xl md:text-7xl" accent={["One"]} />
        <div className="mt-16 flex flex-col gap-3 lg:h-[560px] lg:flex-row">
          {industries.map((ind, i) => {
            const on = i === active;
            return (
              <motion.div key={ind.id} onMouseEnter={() => setActive(i)} initial={false} animate={{ flexGrow: on ? 5 : 1 }} transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className={`relative min-w-0 basis-0 overflow-hidden rounded-[1.75rem] transition-colors ${on ? "bg-primary" : "glass-dark"}`}>
                {!on && (
                  <button onClick={() => setActive(i)} onFocus={() => setActive(i)} aria-expanded={false}
                    className="flex h-full w-full items-center gap-4 p-5 text-left lg:flex-col lg:justify-between lg:p-6">
                    <span className="font-display text-sm text-primary-glow">0{i + 1}</span>
                    <span className="font-display text-xl font-semibold lg:[writing-mode:vertical-rl] lg:rotate-180">{ind.title}</span>
                  </button>
                )}
                {on && (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-full flex-col justify-between gap-8 p-7 text-primary-foreground md:p-10" aria-live="polite">
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-display text-7xl font-bold leading-none opacity-90 md:text-9xl">0{i + 1}</span>
                      <span className="rounded-full border border-primary-foreground/30 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]">Industry</span>
                    </div>
                    <div>
                      <h3 className="text-3xl font-semibold md:text-5xl">{ind.title}</h3>
                      <p className="mt-4 max-w-xl text-lg opacity-90">{ind.text}</p>
                      <div className="mt-6 flex flex-wrap gap-2">{ind.challenges.map((c) => <span key={c} className="rounded-full bg-primary-foreground/15 px-4 py-1.5 text-sm">{c}</span>)}</div>
                      <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-card px-6 py-3 font-semibold text-primary">Talk about {ind.title.split(" ")[0]?.toLowerCase()} <ArrowUpRight className="h-4 w-4" /></Link>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
