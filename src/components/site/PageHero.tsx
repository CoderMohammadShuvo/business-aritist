import type { ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { BAMark } from "./Logo";

/** Cinematic page opener shared by every inner page. */
export function PageHero({ eyebrow, title, text, accent = [], index, children }: { eyebrow: string; title: string; text: string; accent?: string[]; index?: string; children?: ReactNode }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 140]);
  const spin = useTransform(scrollY, [0, 700], [0, 60]);
  const words = title.split(" ");
  return (
    <section className="relative overflow-hidden bg-atmos">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_75%)]" />
      <motion.div aria-hidden="true" style={{ y, rotate: spin }} className="pointer-events-none absolute -right-24 top-10 hidden h-[520px] w-[520px] md:block">
        {[100, 78, 56].map((s, i) => (
          <motion.span key={s} className="absolute left-1/2 top-1/2 rounded-full border border-primary/30"
            style={{ width: `${s}%`, height: `${s}%`, x: "-50%", y: "-50%" }}
            animate={{ rotate: i % 2 ? -360 : 360 }} transition={{ duration: 64 + i * 18, repeat: Infinity, ease: "linear" }}>
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-primary/70" />
          </motion.span>
        ))}
        <span className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-gradient opacity-80 blur-2xl" />
        <span className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[1.75rem] glass shadow-soft"><BAMark className="h-12 w-12" /></span>
      </motion.div>
      <div className="relative mx-auto max-w-[88rem] px-5 pb-20 pt-16 md:pb-28 md:pt-24">
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-3 rounded-full glass px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          {index && <span className="text-muted-foreground">{index}</span>}
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />{eyebrow}
        </motion.p>
        <h1 aria-label={title} className="mt-7 max-w-5xl text-[clamp(2.8rem,7vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
          {words.map((w, i) => (
            <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.1em] align-bottom">
              <motion.span className={`inline-block ${accent.includes(w) ? "text-sky-gradient" : ""}`}
                initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.2, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}>
                {w}&nbsp;
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.15, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-2xl text-lg text-muted-foreground md:text-xl">{text}</motion.p>
        {children && <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.15, delay: 0.75, ease: [0.22, 1, 0.36, 1] }} className="mt-10">{children}</motion.div>}
      </div>
    </section>
  );
}

export function meta(title: string, description: string) {
  return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
}
