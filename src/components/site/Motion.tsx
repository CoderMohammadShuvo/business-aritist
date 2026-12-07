import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-sky-gradient" style={{ scaleX }} />;
}

export function AnimatedHeadline({ words, accent }: { words: string[]; accent: string[] }) {
  const all = [...words.map((w) => ({ w, a: false })), ...accent.map((w) => ({ w, a: true }))];
  return (
    <h1 className="mt-8 text-5xl font-semibold leading-[0.98] md:text-8xl" aria-label={[...words, ...accent].join(" ")}>
      {all.map(({ w, a }, i) => (
        <span key={i} className="inline-block overflow-hidden pb-2 align-bottom" aria-hidden="true">
          <motion.span className={`inline-block ${a ? "text-sky-gradient" : ""}`}
            initial={{ y: "110%", rotate: 6 }} animate={{ y: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease: [0.2, 0.7, 0.2, 1] }}>
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

const flow = [
  "M-50 420 C 250 300, 450 560, 760 380 S 1250 220, 1500 340",
  "M-50 500 C 300 420, 520 640, 820 460 S 1250 320, 1500 430",
  "M-50 340 C 220 240, 480 460, 740 300 S 1200 160, 1500 260",
];

export function HeroBackdrop() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 800], [0, 160]);
  const y2 = useTransform(scrollY, [0, 800], [0, -120]);
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]" />
      <motion.div style={{ y: y1 }} className="absolute -right-32 -top-32 h-[560px] w-[560px] rounded-full bg-primary/25 blur-3xl"
        animate={{ scale: [1, 1.15, 1], x: [0, -40, 0] }} transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div style={{ y: y2 }} className="absolute right-[20%] top-[40%] h-[380px] w-[380px] rounded-full bg-primary-glow/30 blur-3xl"
        animate={{ scale: [1.1, 0.9, 1.1], x: [0, 60, 0] }} transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }} />
      <svg viewBox="0 0 1440 800" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <defs><linearGradient id="fl" x1="0" x2="1"><stop offset="0" stopColor="var(--primary)" stopOpacity="0" /><stop offset=".5" stopColor="var(--primary)" stopOpacity=".55" /><stop offset="1" stopColor="var(--primary-glow)" stopOpacity="0" /></linearGradient></defs>
        {flow.map((d, i) => (
          <motion.path key={i} d={d} fill="none" stroke="url(#fl)" strokeWidth={i === 1 ? 2 : 1.2}
            initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2.4, delay: 0.4 + i * 0.25, ease: "easeInOut" }} />
        ))}
        {[[760, 380], [1080, 270], [420, 470], [1250, 330]].map(([cx, cy], i) => (
          <motion.circle key={i} cx={cx} cy={cy} r="5" fill="var(--primary)"
            initial={{ scale: 0 }} animate={{ scale: [0, 1.4, 1], opacity: [0, 1, 0.8] }}
            transition={{ duration: 1, delay: 1.8 + i * 0.2 }} />
        ))}
      </svg>
      <motion.div style={{ y: y2 }} className="absolute right-[8%] top-[18%] hidden lg:block">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="h-64 w-64 rounded-[3rem] border border-primary/30 bg-card/30 backdrop-blur-md" />
      </motion.div>
      <motion.div style={{ y: y1 }} className="absolute right-[22%] top-[52%] hidden lg:block">
        <motion.div animate={{ rotate: -360, y: [0, -20, 0] }} transition={{ rotate: { duration: 40, repeat: Infinity, ease: "linear" }, y: { duration: 6, repeat: Infinity } }}
          className="h-28 w-28 rounded-full bg-sky-gradient opacity-80 shadow-soft" />
      </motion.div>
      <motion.div style={{ y: y2 }} className="absolute right-[4%] top-[60%] hidden lg:block">
        <motion.div animate={{ y: [0, 16, 0], rotate: [12, 24, 12] }} transition={{ duration: 8, repeat: Infinity }}
          className="h-20 w-40 rounded-full border border-primary/40 bg-card/50 backdrop-blur" />
      </motion.div>
    </div>
  );
}

const marqueeItems = ["Strategy", "Design", "Software", "AI", "Automation", "Cloud", "Growth", "ERP", "SaaS", "Data"];
export function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-border bg-card py-6" aria-hidden="true">
      <motion.div className="flex w-max gap-12 whitespace-nowrap font-display text-3xl font-semibold md:text-5xl"
        animate={{ x: ["0%", "-50%"] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }}>
        {[...marqueeItems, ...marqueeItems].map((m, i) => (
          <span key={i} className="flex items-center gap-12">
            <span className={i % 2 ? "text-sky-gradient" : "text-foreground/80"}>{m}</span>
            <span className="h-3 w-3 rotate-45 rounded-sm bg-primary" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/** Giant outlined words that slide sideways as you scroll — chapter dividers between homepage sections. */
export function ChapterBand({ words, reverse = false }: { words: string[]; reverse?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const still = useReducedMotion();
  const x = useTransform(scrollYProgress, [0, 1], still ? ["0%", "0%"] : reverse ? ["-30%", "5%"] : ["5%", "-30%"]);
  return (
    <div ref={ref} aria-hidden="true" className="overflow-hidden py-10">
      <motion.div style={{ x }} className="flex w-max gap-10 whitespace-nowrap font-display text-7xl font-bold uppercase leading-none md:text-[10rem]">
        {[...words, ...words].map((w, i) => (
          <span key={i} className={i % 2 ? "text-sky-gradient" : "text-transparent"}
            style={i % 2 ? undefined : { WebkitTextStroke: "1.5px var(--primary)" }}>{w}</span>
        ))}
      </motion.div>
    </div>
  );
}

/** Grows from a smaller rounded card to full size as it scrolls into view. */
export function ScrollGrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const still = useReducedMotion();
  const scale = useTransform(scrollYProgress, [0, 1], [still ? 1 : 0.82, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [still ? 1 : 0.3, 1]);
  return <motion.div ref={ref} style={{ scale, opacity }} className={className}>{children}</motion.div>;
}
