import { lazy, Suspense, type ReactNode } from "react";
import { ClientOnly, Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { heroCapabilities } from "@/data/site";
import { BAMark } from "../Logo";
import { Magnetic, useMedia } from "./kit";

const HeroSculpture = lazy(() => import("../three/HeroSculpture"));

const lines: { text: string; accent?: boolean }[] = [{ text: "We turn" }, { text: "business" }, { text: "into an" }, { text: "art.", accent: true }];

function StaticSculpture() {
  return (
    <div className="relative grid h-full w-full place-items-center" aria-hidden="true">
      {[92, 74, 56].map((s, i) => (
        <span key={s} className="absolute rounded-full border border-primary/40" style={{ width: `${s}%`, height: `${s}%`, transform: `rotate(${i * 30}deg) scaleY(${0.45 + i * 0.2})` }} />
      ))}
      <span className="absolute h-[38%] w-[38%] rounded-full bg-sky-gradient opacity-90 blur-[2px]" />
      <BAMark className="relative h-16 w-16" />
    </div>
  );
}

function Sculpture() {
  const reduce = useReducedMotion();
  const wide = useMedia("(min-width: 768px)");
  if (!wide) return <StaticSculpture />;
  return <Suspense fallback={<StaticSculpture />}><HeroSculpture still={!!reduce} /></Suspense>;
}

function Chip({ className, delay, children }: { className: string; delay: number; children: ReactNode }) {
  return (
    <motion.div className={`glass absolute hidden rounded-2xl px-4 py-3 text-xs shadow-soft lg:block ${className}`}
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: [0, -10, 0] }}
      transition={{ opacity: { delay, duration: 0.6 }, y: { delay, duration: 6, repeat: Infinity, ease: "easeInOut" } }}>
      {children}
    </motion.div>
  );
}

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 160]);
  const fade = useTransform(scrollY, [0, 600], [1, 0.15]);
  let n = 0;
  return (
    <section className="relative overflow-hidden bg-atmos">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]" />
      <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-[88rem] items-center gap-4 px-5 pb-16 pt-10 lg:grid-cols-[1.1fr_1fr] lg:pt-6">
        <div className="relative z-10">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" /> Digital business transformation studio
          </motion.p>
          <h1 className="mt-7 font-semibold leading-[0.9] tracking-[-0.04em] text-[clamp(3.4rem,8vw,8rem)]" aria-label="We turn business into an art.">
            {lines.map((l) => (
              <span key={l.text} className="block overflow-hidden pb-[0.06em]" aria-hidden="true">
                {l.text.split("").map((ch, i) => {
                  const d = 0.1 + n++ * 0.03;
                  return (
                    <motion.span key={i} className={`inline-block ${l.accent ? "text-sky-gradient italic" : ""}`}
                      initial={{ y: "110%", rotate: 10 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 0.9, delay: d, ease: [0.2, 0.7, 0.2, 1] }}>
                      {ch === " " ? "\u00A0" : ch}
                    </motion.span>
                  );
                })}
              </span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.7 }}
            className="mt-7 max-w-xl text-lg text-muted-foreground md:text-xl">
            Strategy, creative design, software engineering, AI, automation and cloud — from the first idea to enterprise-scale implementation.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 0.7 }} className="mt-9 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a href="#journey" className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground shadow-soft">Start a transformation <ArrowUpRight className="h-4 w-4" /></a>
            </Magnetic>
            <Magnetic>
              <Link to="/work" className="inline-flex items-center gap-2 rounded-full glass px-8 py-4 font-semibold">Explore our work</Link>
            </Magnetic>
          </motion.div>
        </div>
        <motion.div style={{ y, opacity: fade }} className="relative mx-auto aspect-square w-full max-w-[640px] lg:-ml-16">
          <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute inset-0" aria-hidden="true">
            <ClientOnly fallback={<StaticSculpture />}><Sculpture /></ClientOnly>
          </div>
          <Chip className="left-0 top-[14%]" delay={1.4}>
            <p className="font-mono text-[11px] text-muted-foreground">operations.ts</p>
            <p className="mt-1 font-mono"><span className="text-learn">connect</span>(erp, crm, finance)</p>
          </Chip>
          <Chip className="right-0 top-[38%]" delay={1.7}>
            <p className="flex items-center gap-2 font-semibold"><span className="h-2 w-2 rounded-full bg-rmg" />AI agent</p>
            <p className="mt-1 text-muted-foreground">Drafting purchase order…</p>
          </Chip>
          <Chip className="bottom-[10%] left-[8%]" delay={2}>
            <p className="font-semibold">Design system</p>
            <div className="mt-2 flex gap-1.5">{["bg-primary", "bg-primary-glow", "bg-navy", "bg-secondary"].map((c) => <span key={c} className={`h-4 w-4 rounded-md ${c}`} />)}</div>
          </Chip>
        </motion.div>
      </div>
      <div className="relative border-y border-border bg-card/60 py-5" aria-label="What we do">
        <motion.ul className="flex w-max gap-10 whitespace-nowrap font-display text-2xl font-semibold md:text-3xl" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 35, repeat: Infinity, ease: "linear" }}>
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
