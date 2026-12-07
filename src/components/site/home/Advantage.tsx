import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { advantage } from "@/data/site";
import { AIMock, CodeMock, DashboardMock, DesignMock } from "../mocks/Mocks";
import { Eyebrow, useCinematic } from "./kit";

const mocks = { design: DesignMock, code: CodeMock, ai: AIMock, dashboard: DashboardMock };

function Step({ p, i, label }: { p: MotionValue<number>; i: number; label: string }) {
  const s = i / advantage.length;
  const opacity = useTransform(p, i === 0 ? [0, 0.01] : [s - 0.05, s + 0.05], i === 0 ? [1, 1] : [0.35, 1]);
  return <motion.span style={{ opacity }} className="flex items-center gap-3">{label}{i < advantage.length - 1 && <span className="text-primary-glow">→</span>}</motion.span>;
}

export function Advantage() {
  const cine = useCinematic();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(p, [0.04, 0.96], ["0%", "-75%"]);
  const bar = useTransform(p, [0.04, 0.96], [0, 1]);

  return (
    <section ref={ref} className={`relative bg-navy-gradient text-navy-foreground ${cine ? "h-[420vh]" : ""}`} aria-label="Our technology advantage">
      <div className={cine ? "sticky top-0 flex h-screen flex-col overflow-hidden" : "py-24"}>
        <div className="mx-auto w-full max-w-[88rem] px-5 pt-20 lg:pt-24">
          <Eyebrow dark>Our technology advantage</Eyebrow>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-3xl text-4xl font-semibold leading-[1] md:text-6xl">From design to engineering to intelligence. <span className="text-sky-gradient">Under one roof.</span></h2>
            <div className="flex flex-wrap gap-3 font-display text-lg font-semibold">
              {advantage.map((a, i) => cine ? <Step key={a.key} p={p} i={i} label={a.key} /> : <span key={a.key}>{a.key}{i < advantage.length - 1 && <span className="ml-3 text-primary-glow">→</span>}</span>)}
            </div>
          </div>
          {cine && <div className="mt-6 h-px w-full bg-navy-foreground/15"><motion.div style={{ scaleX: bar }} className="h-px origin-left bg-primary-glow" /></div>}
        </div>
        <motion.div style={cine ? { x } : {}} className={cine ? "flex w-[400%] flex-1 items-center" : "mx-auto mt-14 grid max-w-[88rem] gap-20 px-5"}>
          {advantage.map((a) => {
            const Mock = mocks[a.mock];
            return (
              <div key={a.key} className={cine ? "w-1/4 px-[5vw]" : ""}>
                <div className="mx-auto grid max-w-[80rem] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
                  <div>
                    <span className="block font-display text-[7rem] font-bold leading-none text-outline md:text-[10rem]">{a.n}</span>
                    <p className="mt-2 text-sm font-semibold uppercase tracking-[0.25em] text-primary-glow">{a.key}</p>
                    <h3 className="mt-4 text-3xl font-semibold md:text-5xl">{a.title}</h3>
                    <p className="mt-5 max-w-md text-lg text-navy-foreground/70">{a.text}</p>
                  </div>
                  <div className="relative">
                    <div aria-hidden="true" className="absolute -inset-8 rounded-full bg-primary/25 blur-3xl" />
                    <div className="relative"><Mock /></div>
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
