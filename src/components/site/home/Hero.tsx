import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { heroCapabilities } from "@/data/site";
import { Magnetic } from "./kit";

const lines: { text: string; accent?: boolean }[] = [{ text: "We turn" }, { text: "business" }, { text: "into an" }, { text: "art.", accent: true }];

export function Hero() {
  let n = 0;
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(var(--primary-foreground)_1px,transparent_1px),linear-gradient(90deg,var(--primary-foreground)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_50%_45%,black,transparent_70%)]" />
      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-[88rem] flex-col items-center justify-center px-5 pb-20 pt-14 text-center">
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground backdrop-blur-md">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-acid-green" /> Digital business transformation studio
        </motion.p>
        <h1 className="mt-8 max-w-5xl font-semibold leading-[0.9] tracking-[-0.04em] text-[clamp(3.4rem,8.5vw,8.5rem)]" aria-label="We turn business into an art.">
          {lines.map((l) => (
            <span key={l.text} className="block overflow-hidden pb-[0.06em]" aria-hidden="true">
              {l.text.split("").map((ch, i) => {
                const d = 0.15 + n++ * 0.04;
                return (
                  <motion.span key={i} className={`inline-block ${l.accent ? "text-acid-green italic" : ""}`}
                    initial={{ y: "110%", rotate: 10 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 1.2, delay: d, ease: [0.22, 1, 0.36, 1] }}>
                    {ch === " " ? "\u00A0" : ch}
                  </motion.span>
                );
              })}
            </span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-2xl text-lg text-primary-foreground/85 md:text-xl">
          Strategy, creative design, software engineering, AI, automation and cloud — from the first idea to enterprise-scale implementation.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.35, duration: 1.1, ease: [0.22, 1, 0.36, 1] }} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Magnetic>
            <a href="#journey" className="inline-flex items-center gap-2 rounded-full bg-acid-green px-8 py-4 font-semibold text-navy shadow-soft">Start a transformation <ArrowUpRight className="h-4 w-4" /></a>
          </Magnetic>
          <Magnetic>
            <Link to="/work" className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-8 py-4 font-semibold text-primary-foreground backdrop-blur-md">Explore our work</Link>
          </Magnetic>
        </motion.div>
      </div>
      <div className="relative border-y border-border bg-card/90 py-5 text-foreground" aria-label="What we do">
        <motion.ul className="flex w-max gap-10 whitespace-nowrap font-display text-2xl font-semibold md:text-3xl" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 55, repeat: Infinity, ease: "linear" }}>
          {[...heroCapabilities, ...heroCapabilities].map((c, i) => (
            <li key={i} aria-hidden={i >= heroCapabilities.length} className="flex items-center gap-10">
              <span className={i % 3 === 1 ? "text-outline" : i % 3 === 2 ? "text-sky-gradient" : ""}>{c}</span>
              <span className="h-2.5 w-2.5 rotate-45 rounded-sm bg-primary" />
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
