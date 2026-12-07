import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/site";
import { Eyebrow, Title } from "./kit";

const draw = (d = 0) => ({ initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 }, transition: { duration: 1.5, delay: d, ease: [0.22, 1, 0.36, 1] as const } });
const pop = (d = 0) => ({ initial: { scale: 0, opacity: 0 }, animate: { scale: 1, opacity: 1 }, transition: { duration: 0.85, delay: d, ease: [0.22, 1, 0.36, 1] as const } });
const S = "var(--primary)", G = "var(--primary-glow)";

const diagrams = [
  // Strategy: roadmap with milestones
  () => (<g><motion.path d="M30 220 C 110 220, 110 120, 190 120 S 270 50, 350 50" fill="none" stroke={S} strokeWidth="3" {...draw()} />
    {[[30, 220], [130, 170], [190, 120], [270, 80], [350, 50]].map(([x, y], i) => <motion.circle key={i} cx={x} cy={y} r={i === 4 ? 12 : 7} fill={i === 4 ? S : "var(--card)"} stroke={S} strokeWidth="3" {...pop(0.3 + i * 0.15)} style={{ transformOrigin: `${x}px ${y}px` }} />)}
    {["Assess", "Prioritise", "Roadmap", "Deliver"].map((t, i) => <motion.text key={t} x={50 + i * 85} y={260} fontSize="12" fill="var(--muted-foreground)" {...pop(0.6 + i * 0.1)}>{t}</motion.text>)}</g>),
  // Design: wireframe
  () => (<g>{[[30, 30, 320, 30], [30, 75, 90, 170], [135, 75, 215, 80], [135, 165, 100, 80], [250, 165, 100, 80]].map(([x, y, w, h], i) => <motion.rect key={i} x={x} y={y} width={w} height={h} rx="10" fill={i === 0 ? S : "none"} fillOpacity={i === 0 ? 0.15 : 0} stroke={i === 2 ? S : G} strokeWidth={i === 2 ? 3 : 2} strokeDasharray={i === 2 ? "0" : "6 5"} {...draw(i * 0.12)} />)}
    <motion.circle cx="300" cy="115" r="8" fill={S} {...pop(0.9)} style={{ transformOrigin: "300px 115px" }} /><motion.path d="M300 115 L330 140" stroke={S} strokeWidth="2" {...draw(1)} /></g>),
  // Engineering: architecture
  () => (<g>{[["Web & mobile", 140, 20], ["API", 140, 105], ["Database", 40, 200], ["Queue", 140, 200], ["Integrations", 240, 200]].map(([t, x, y], i) => (
      <motion.g key={String(t)} {...pop(i * 0.12)} style={{ transformOrigin: `${Number(x) + 50}px ${Number(y) + 20}px` }}><rect x={Number(x)} y={Number(y)} width="100" height="40" rx="10" fill={i === 1 ? S : "var(--card)"} stroke={S} strokeWidth="2" /><text x={Number(x) + 50} y={Number(y) + 25} textAnchor="middle" fontSize="12" fill={i === 1 ? "var(--primary-foreground)" : "var(--foreground)"}>{t}</text></motion.g>))}
    {["M190 60 V105", "M190 145 V200", "M170 145 L90 200", "M210 145 L290 200"].map((d, i) => <motion.path key={d} d={d} stroke={G} strokeWidth="2" fill="none" {...draw(0.6 + i * 0.1)} />)}</g>),
  // AI: neural network
  () => { const L = [[60, [60, 130, 200]], [190, [40, 100, 160, 220]], [320, [90, 170]]] as const; const lines: [number, number, number, number][] = [];
    L.forEach(([x, ys], li) => { const nx = L[li + 1]; if (nx) ys.forEach((y) => nx[1].forEach((y2) => lines.push([x, y, nx[0], y2]))); });
    return (<g>{lines.map(([a, b, c, d], i) => <motion.line key={i} x1={a} y1={b} x2={c} y2={d} stroke={G} strokeWidth="1.2" {...draw(i * 0.03)} />)}
      {L.flatMap(([x, ys], li) => ys.map((y, k) => <motion.circle key={`${li}${k}`} cx={x} cy={y} r="11" fill={li === 1 ? S : "var(--card)"} stroke={S} strokeWidth="2.5" {...pop(0.4 + li * 0.2 + k * 0.05)} style={{ transformOrigin: `${x}px ${y}px` }} />))}</g>); },
  // Cloud: stacked layers
  () => (<g>{[0, 1, 2, 3].map((i) => <motion.path key={i} d={`M190 ${60 + i * 45} L330 ${110 + i * 45} L190 ${160 + i * 45} L50 ${110 + i * 45} Z`} fill={i === 0 ? S : "var(--card)"} fillOpacity={i === 0 ? 0.9 : 1} stroke={S} strokeWidth="2" initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: (3 - i) * 0.12, duration: 0.6 }} />).reverse()}
    {["Apps", "Services", "Data", "Infrastructure"].map((t, i) => <motion.text key={t} x="345" y={115 + i * 45} fontSize="12" fill="var(--muted-foreground)" {...pop(0.6 + i * 0.1)}>{t}</motion.text>)}</g>),
  // Growth: funnel + curve
  () => (<g>{[[40, 40, 300], [70, 90, 240], [100, 140, 180], [130, 190, 120]].map(([x, y, w], i) => <motion.rect key={i} x={x} y={y} width={w} height="38" rx="10" fill={S} fillOpacity={0.25 + i * 0.22} {...pop(i * 0.12)} style={{ transformOrigin: `190px ${Number(y) + 19}px` }} />)}
    <motion.path d="M30 250 C 120 245, 200 220, 360 120" fill="none" stroke={S} strokeWidth="3" {...draw(0.6)} /></g>),
];

export function Capabilities() {
  const [active, setActive] = useState(0);
  const Diagram = diagrams[active] ?? diagrams[0]!;
  return (
    <section className="py-28 md:py-36">
      <div className="mx-auto max-w-[88rem] px-5">
        <Eyebrow>Six capabilities</Eyebrow>
        <Title text="Everything your business needs to move forward." className="mt-5 max-w-4xl text-5xl md:text-7xl" accent={["forward."]} />
        <div className="mt-16 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <ul className="border-t border-border">
            {services.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.n} className="border-b border-border" onMouseEnter={() => setActive(i)}>
                  <button onClick={() => setActive(i)} onFocus={() => setActive(i)} aria-expanded={on}
                    className="grid w-full grid-cols-[3.5rem_minmax(0,1fr)_auto] items-center gap-4 py-6 text-left">
                    <span className={`font-display text-lg ${on ? "text-primary" : "text-muted-foreground"}`}>{s.n}</span>
                    <span className={`font-display text-3xl font-semibold transition-all duration-700 md:text-5xl ${on ? "translate-x-2 text-primary" : ""}`}>{s.title}</span>
                    <motion.span animate={{ rotate: on ? 45 : 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border ${on ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}><ArrowUpRight className="h-4 w-4" /></motion.span>
                  </button>
                  <motion.div initial={false} animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                    <div className="flex flex-wrap items-center justify-between gap-4 pb-7 pl-[4.5rem]">
                      <p className="max-w-lg text-lg text-muted-foreground">{s.text}</p>
                      <Link to="/services" className="inline-flex items-center gap-2 font-semibold text-primary">Explore <ArrowUpRight className="h-4 w-4" /></Link>
                    </div>
                  </motion.div>
                </li>
              );
            })}
          </ul>
          <div className="hidden lg:block">
            <div className="sticky top-28 overflow-hidden rounded-[2rem] border border-border bg-atmos p-8 shadow-soft">
              <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-primary">{services[active]?.title}</p>
              <AnimatePresence mode="wait">
                <motion.svg key={active} viewBox="0 0 400 280" className="mt-6 h-auto w-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-hidden="true">
                  <Diagram />
                </motion.svg>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
