import { useEffect, useRef, useState, type Ref } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { roadStops } from "@/data/site";
import { Eyebrow, Title, useCinematic } from "./kit";

const ROAD = "M 60 470 C 200 470, 220 320, 360 320 S 520 470, 650 430 S 760 210, 880 220 S 1050 360, 1140 120";
const fracs = [0.02, 0.2, 0.38, 0.58, 0.78, 0.98];

function Car({ transform, gRef }: { transform: string; gRef?: Ref<SVGGElement> }) {
  return (
    <g ref={gRef} transform={transform}>
      <rect x="-62" y="-3" width="34" height="6" rx="3" fill="url(#trail)" />
      <ellipse cx="0" cy="0" rx="34" ry="18" fill="var(--primary)" opacity=".18" />
      <rect x="-26" y="-11" width="52" height="22" rx="11" fill="var(--navy)" />
      <path d="M-6 -11 Q 8 -22 20 -9 L 20 -6 L -6 -6 Z" fill="var(--primary-glow)" />
      <rect x="20" y="-4" width="9" height="8" rx="3" fill="var(--primary-glow)" />
      <rect x="-22" y="-2" width="20" height="4" rx="2" fill="var(--primary)" />
      <circle cx="-14" cy="11" r="5" fill="var(--primary)" /><circle cx="13" cy="11" r="5" fill="var(--primary)" />
    </g>
  );
}

function Defs() {
  return (
    <defs>
      <linearGradient id="trail" x1="0" x2="1"><stop offset="0" stopColor="var(--primary-glow)" stopOpacity="0" /><stop offset="1" stopColor="var(--primary-glow)" stopOpacity=".9" /></linearGradient>
    </defs>
  );
}

function StaticRoad() {
  return (
    <section className="bg-atmos py-24" aria-label="The Business Artist transformation journey">
      <div className="mx-auto max-w-[88rem] px-5">
        <Eyebrow>The B.A. transformation journey</Eyebrow>
        <Title text="Six stops from idea to growth." className="mt-5 max-w-3xl text-4xl md:text-6xl" accent={["growth."]} />
        <svg viewBox="0 0 1200 560" className="mt-10 h-auto w-full" aria-hidden="true">
          <Defs />
          <path d={ROAD} fill="none" stroke="var(--border)" strokeWidth="30" strokeLinecap="round" />
          <path d={ROAD} fill="none" stroke="var(--primary)" strokeWidth="6" strokeLinecap="round" />
          <Car transform="translate(1120 150) rotate(-60)" />
        </svg>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {roadStops.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-border bg-card p-6">
              <span className="font-display text-sm text-primary">Stop 0{i + 1}</span>
              <h3 className="mt-2 text-2xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function CinematicRoad() {
  const ref = useRef<HTMLElement>(null);
  const path = useRef<SVGPathElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 50, damping: 24, mass: 0.9 });
  const [len, setLen] = useState(0);
  const [pts, setPts] = useState<{ x: number; y: number }[]>([]);
  const [active, setActive] = useState(0);
  const car = useRef<SVGGElement>(null);
  const rot = useRef(0);

  useEffect(() => {
    const el = path.current;
    if (!el) return;
    const L = el.getTotalLength();
    setLen(L);
    setPts(fracs.map((f) => { const q = el.getPointAtLength(f * L); return { x: q.x, y: q.y }; }));
  }, []);

  useMotionValueEvent(p, "change", (v) => {
    const el = path.current;
    if (!el || !len) return;
    const t = Math.min(1, Math.max(0, v));
    const a = el.getPointAtLength(t * len);
    const b = el.getPointAtLength(Math.min(len, t * len + 3));
    if (b.x !== a.x || b.y !== a.y) rot.current = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
    car.current?.setAttribute("transform", `translate(${a.x} ${a.y}) rotate(${rot.current}) scale(1.6)`);
    let k = 0;
    fracs.forEach((f, i) => { if (t >= f - 0.03) k = i; });
    setActive(k);
  });

  const stop = roadStops[active];
  return (
    <section ref={ref} className="relative h-[600vh] bg-atmos" aria-label="The Business Artist transformation journey">
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        <div className="mx-auto w-full max-w-[88rem] px-5 pt-24">
          <div className="flex items-end justify-between gap-6">
            <div>
              <Eyebrow>The B.A. transformation journey</Eyebrow>
              <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1] md:text-6xl">Six stops from idea to <span className="text-sky-gradient">growth.</span></h2>
            </div>
            <p className="font-display text-5xl font-bold text-outline md:text-7xl" aria-hidden="true">0{active + 1}<span className="text-2xl md:text-3xl">/06</span></p>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[88rem] flex-1 px-5">
          <svg viewBox="0 0 1200 560" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <Defs />
            <path ref={path} d={ROAD} fill="none" stroke="var(--border)" strokeWidth="34" strokeLinecap="round" />
            <path d={ROAD} fill="none" stroke="var(--card)" strokeWidth="2" strokeDasharray="14 16" />
            <motion.path d={ROAD} fill="none" stroke="var(--primary)" strokeWidth="6" strokeLinecap="round" style={{ pathLength: p }} />
            {pts.map((q, i) => {
              const on = i <= active;
              return (
                <g key={i}>
                  <motion.circle cx={q.x} cy={q.y} r="16" initial={false} animate={{ r: i === active ? 22 : 16 }} fill={on ? "var(--primary)" : "var(--card)"} stroke={on ? "var(--primary-glow)" : "var(--border)"} strokeWidth="4" />
                  <text x={q.x} y={q.y - 34} textAnchor="middle" fontSize="18" fontWeight="600" fontFamily="Syne" fill={on ? "var(--foreground)" : "var(--muted-foreground)"}>{roadStops[i]?.title}</text>
                </g>
              );
            })}
            <Car gRef={car} transform="translate(60 470)" />
          </svg>
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-4 sm:px-6">
            <AnimatePresence mode="wait">
              {stop && (
                <motion.div
                  key={stop.title}
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -16, scale: 0.97 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-auto w-full max-w-[min(36rem,100%)] rounded-[2rem] border border-card/80 bg-card/65 p-6 text-center shadow-soft backdrop-blur-2xl sm:p-9 md:p-10"
                  aria-live="polite"
                >
                  <span className="inline-block font-display text-xs font-semibold uppercase tracking-[0.22em] text-primary sm:text-sm">Stop 0{active + 1}</span>
                  <h3 className="mt-2 text-3xl font-semibold leading-[1.08] sm:text-4xl md:text-[2.65rem]">{stop.title}</h3>
                  <p className="mt-3 text-base text-muted-foreground sm:text-lg">{stop.text}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Road() {
  const cine = useCinematic();
  return cine ? <CinematicRoad /> : <StaticRoad />;
}
