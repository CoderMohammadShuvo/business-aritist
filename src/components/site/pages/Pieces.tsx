import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

/** Infinite strip of words, paused for reduced-motion via MotionConfig. */
export function Marquee({ items, dark = false }: { items: string[]; dark?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden border-y py-6 ${dark ? "border-navy-foreground/10 bg-navy text-navy-foreground" : "border-border bg-card"}`} aria-hidden="true">
      <motion.div className="flex w-max gap-12 whitespace-nowrap font-display text-3xl font-semibold md:text-5xl" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }}>
        {row.map((t, i) => <span key={i} className="flex items-center gap-12">{t}<span className="h-3 w-3 rounded-full bg-primary" /></span>)}
      </motion.div>
    </div>
  );
}

function Word({ w, p, range }: { w: string; p: MotionValue<number>; range: [number, number] }) {
  const o = useTransform(p, range, [0.15, 1]);
  return <motion.span style={{ opacity: o }} className="mr-[0.25em] inline-block">{w}</motion.span>;
}

/** Large statement whose words light up as it scrolls through the viewport. */
export function Manifesto({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  return (
    <section className="py-28 md:py-40">
      <p ref={ref} aria-label={text} className="mx-auto max-w-[80rem] px-5 font-display text-[clamp(2rem,4.6vw,4.4rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
        <span aria-hidden="true">{words.map((w, i) => <Word key={i} w={w} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />)}</span>
      </p>
    </section>
  );
}

/** Pill filter row; active pill slides between options. */
export function Filters({ options, value, onChange, label }: { options: string[]; value: string; onChange: (v: string) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((x) => (
        <button key={x} aria-pressed={value === x} onClick={() => onChange(x)} className="relative rounded-full border border-border px-5 py-2.5 text-sm font-semibold">
          {value === x && <motion.span layoutId={`pill-${label}`} className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 220, damping: 28 }} />}
          <span className={`relative ${value === x ? "text-primary-foreground" : ""}`}>{x}</span>
        </button>
      ))}
    </div>
  );
}
