import { useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { Check } from "lucide-react";
import { beforeAfter } from "@/data/site";
import { DashboardMock } from "../mocks/Mocks";
import { Eyebrow, Title } from "./kit";

const mess = [
  { c: "left-[4%] top-[8%] -rotate-6 w-56", t: "Q3_report_FINAL_v7.xlsx", grid: true },
  { c: "left-[30%] top-[38%] rotate-3 w-64", t: "RE: RE: FW: approval needed?", body: "Can someone confirm the stock numbers before Friday?" },
  { c: "left-[8%] bottom-[8%] rotate-[8deg] w-40 bg-funnel/30", t: "Call supplier re: stock!!", note: true },
  { c: "right-[30%] top-[6%] rotate-[5deg] w-48", t: "Inventory (old).xls", grid: true },
  { c: "left-[52%] bottom-[10%] -rotate-3 w-52", t: "Manual report — due Friday", body: "Copy figures from 4 spreadsheets" },
];

export function BeforeAfter() {
  const ref = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(78);
  const touched = useRef(false);
  const dragging = useRef(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (touched.current) return;
    setV(Math.round(Math.min(85, Math.max(12, 85 - (p - 0.25) * 170))));
  });
  const setFromPointer = (e: RPointerEvent<HTMLDivElement>) => {
    const r = stage.current?.getBoundingClientRect();
    if (!r) return;
    touched.current = true;
    setV(Math.round(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100))));
  };

  return (
    <section ref={ref} className="bg-secondary/50 py-28 md:py-36">
      <div className="mx-auto max-w-[88rem] px-5">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Eyebrow>Imagine</Eyebrow>
            <Title text="What if your whole business worked as one connected system?" className="mt-5 max-w-4xl text-4xl md:text-6xl" accent={["one", "connected"]} />
          </div>
          <p className="max-w-xs text-muted-foreground">Scroll or drag the line to move from today's desk to a connected business.</p>
        </div>
        <div ref={stage} className="relative mt-14 aspect-[4/5] touch-none select-none overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft sm:aspect-[16/10]"
          onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); setFromPointer(e); }}
          onPointerMove={(e) => { if (dragging.current) setFromPointer(e); }}
          onPointerUp={() => { dragging.current = false; }}>
          <div className="absolute inset-0 grid gap-6 bg-atmos p-6 md:grid-cols-[0.8fr_1.2fr] md:p-10">
            <ul className="grid content-center gap-3">
              {beforeAfter.map(([, a]) => <li key={a} className="flex items-center gap-3 font-display text-lg font-semibold md:text-xl"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><Check className="h-3.5 w-3.5" /></span>{a}</li>)}
            </ul>
            <div className="hidden items-center md:flex"><DashboardMock dark={false} /></div>
          </div>
          <div className="absolute inset-0 bg-muted" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }} aria-hidden="true">
            <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(var(--border)_1.5px,transparent_1.5px)] [background-size:22px_22px]" />
            {mess.map((m) => (
              <div key={m.t} className={`absolute rounded-xl border border-border p-3 text-xs shadow-soft ${m.note ? "" : "bg-card"} ${m.c}`}>
                <p className={`font-semibold ${m.note ? "font-display text-sm" : ""}`}>{m.t}</p>
                {m.grid && <div className="mt-2 grid grid-cols-4 gap-px bg-border">{Array.from({ length: 12 }, (_, k) => <span key={k} className={`h-3 ${k === 6 ? "bg-destructive/30" : "bg-card"}`} />)}</div>}
                {m.body && <p className="mt-1 text-muted-foreground">{m.body}</p>}
              </div>
            ))}
            <ul className="absolute bottom-6 right-6 hidden gap-1 text-right text-sm text-muted-foreground md:grid">
              {beforeAfter.map(([b]) => <li key={b} className="line-through decoration-destructive/50">{b}</li>)}
            </ul>
          </div>
          <div className="pointer-events-none absolute inset-y-0" style={{ left: `${v}%` }} aria-hidden="true">
            <div className="absolute inset-y-0 -left-px w-0.5 bg-primary" />
            <div className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground shadow-soft">⇆</div>
            <span className="absolute -left-24 top-5 rounded-full bg-card px-3 py-1 text-xs font-semibold">Before</span>
            <span className="absolute left-4 top-5 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">After</span>
          </div>
        </div>
        <label className="mt-6 flex items-center gap-4 text-sm font-semibold">
          <span className="text-muted-foreground">Before</span>
          <input type="range" min={0} max={100} value={v} onChange={(e) => { touched.current = true; setV(Number(e.target.value)); }} className="w-full accent-[var(--primary)]" aria-label="Move between before and after" />
          <span className="text-primary">After</span>
        </label>
      </div>
    </section>
  );
}
