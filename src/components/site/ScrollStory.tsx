import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

const chapters = [
  { n: "01", stage: "Discover", q: "Where are you today?", text: "Every business starts somewhere. Scattered tools, busy teams, data in a hundred places." },
  { n: "02", stage: "Explore", q: "What's stopping you from growing?", text: "Manual work, disconnected systems and blind spots quietly hold great businesses back." },
  { n: "03", stage: "Imagine", q: "What could your business become?", text: "Picture every team, process and decision moving together, in one direction." },
  { n: "04", stage: "Believe", q: "Why trust us?", text: "Strategy, design, engineering and AI from people who build and run their own products." },
  { n: "05", stage: "Transform", q: "Let's build what's next.", text: "One connected, intelligent business. Turned into an art." },
];

// Deterministic "chaos" and "order" positions (no Math.random at module scope).
const N = 16;
const nodes = Array.from({ length: N }, (_, i) => {
  const a = (i / N) * Math.PI * 2;
  const r = i % 2 ? 34 : 22;
  return {
    cx: 50 + ((i * 37) % 90) - 45 + ((i * 13) % 7),
    cy: 50 + ((i * 53) % 84) - 42,
    ox: 50 + Math.cos(a) * r,
    oy: 50 + Math.sin(a) * r,
    big: i % 4 === 0,
  };
});

function Node({ p, n, i }: { p: MotionValue<number>; n: (typeof nodes)[number]; i: number }) {
  const cx = useTransform(p, [0, 0.25, 0.55], [n.cx, n.cx + (i % 3) - 1, n.ox]);
  const cy = useTransform(p, [0, 0.25, 0.55], [n.cy, n.cy + (i % 2 ? 3 : -3), n.oy]);
  const fill = useTransform(p, [0.2, 0.4, 0.55], ["var(--muted-foreground)", "var(--destructive)", "var(--primary)"]);
  return <motion.circle cx={cx} cy={cy} r={n.big ? 2.4 : 1.4} style={{ fill }} />;
}

function Spoke({ p, n }: { p: MotionValue<number>; n: (typeof nodes)[number] }) {
  const len = useTransform(p, [0.55, 0.75], [0, 1]);
  return <motion.line x1="50" y1="50" x2={n.ox} y2={n.oy} stroke="var(--primary)" strokeWidth=".35" strokeOpacity=".5" style={{ pathLength: len }} />;
}

function Chapter({ p, i }: { p: MotionValue<number>; i: number }) {
  const s = i / chapters.length, e = (i + 1) / chapters.length;
  const last = i === chapters.length - 1;
  const opacity = useTransform(p, [s, s + 0.05, e - 0.05, e], [i === 0 ? 1 : 0, 1, 1, last ? 1 : 0]);
  const y = useTransform(p, [s, s + 0.06, e - 0.06, e], [i === 0 ? 0 : 60, 0, 0, last ? 0 : -60]);
  const c = chapters[i]!;
  return (
    <motion.div style={{ opacity, y }} className="absolute inset-0 flex flex-col justify-center">
      <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-primary">{c.n} · {c.stage}</p>
      <h2 className="mt-5 text-4xl font-semibold leading-[1.02] md:text-6xl">{c.q}</h2>
      <p className="mt-6 max-w-md text-lg text-muted-foreground">{c.text}</p>
    </motion.div>
  );
}

function Dot({ p, i }: { p: MotionValue<number>; i: number }) {
  const s = i / chapters.length;
  const w = useTransform(p, [s, s + 0.05], [8, 32]);
  const bg = useTransform(p, [s, s + 0.05], ["var(--border)", "var(--primary)"]);
  return <motion.span style={{ width: w, backgroundColor: bg }} className="h-2 rounded-full" />;
}

export function ScrollStory() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const rotate = useTransform(p, [0.55, 1], [0, 45]);
  const coreScale = useTransform(p, [0.5, 0.7, 1], [0, 1, 1.15]);
  const ring = useTransform(p, [0.7, 1], [0, 1]);
  const glow = useTransform(p, [0, 1], [0.1, 0.6]);
  const chaosText = useTransform(p, [0.3, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative h-[500vh]" aria-label="The Business Artist journey">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ opacity: glow }} className="pointer-events-none absolute right-0 top-1/2 h-[700px] w-[700px] -translate-y-1/2 rounded-full bg-primary/30 blur-3xl" />
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-5 lg:grid-cols-2">
          <div className="relative h-[320px] md:h-[380px]">
            {chapters.map((_, i) => <Chapter key={i} p={p} i={i} />)}
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[560px]" aria-hidden="true">
            <motion.svg viewBox="0 0 100 100" className="h-full w-full" style={{ rotate }}>
              <motion.circle cx="50" cy="50" r="42" fill="none" stroke="var(--primary)" strokeWidth=".3" strokeDasharray="1 1.5" style={{ pathLength: ring }} />
              {nodes.map((n, i) => <Spoke key={`s${i}`} p={p} n={n} />)}
              {nodes.map((n, i) => <Node key={i} p={p} n={n} i={i} />)}
              <motion.g style={{ scale: coreScale, transformOrigin: "50px 50px" }}>
                <rect x="40" y="40" width="20" height="20" rx="6" fill="var(--primary)" />
                <text x="50" y="54" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--primary-foreground)" fontFamily="Space Grotesk">BA</text>
              </motion.g>
            </motion.svg>
            <motion.div style={{ opacity: chaosText }} className="absolute inset-x-0 bottom-0 flex flex-wrap justify-center gap-2 text-xs font-semibold">
              {["Spreadsheets", "Email chains", "Legacy ERP", "Manual reports"].map((t) => <span key={t} className="rounded-full border border-border bg-card px-3 py-1.5 text-muted-foreground">{t}</span>)}
            </motion.div>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 items-center gap-2">
          {chapters.map((_, i) => <Dot key={i} p={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}
