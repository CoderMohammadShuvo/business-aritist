import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { experienceTypes, ventures } from "@/data/site";
import { BAMark } from "../Logo";
import { Eyebrow, Title } from "./kit";

const angles = [-90, 0, 90, 180];

export function Ecosystem() {
  return (
    <section className="relative overflow-hidden bg-navy-gradient py-28 text-navy-foreground md:py-36">
      <div className="mx-auto max-w-[88rem] px-5">
        <Eyebrow dark>Leadership, experience & ecosystem</Eyebrow>
        <Title text="One vision. Multiple ventures. A connected ecosystem." className="mt-5 max-w-4xl text-5xl md:text-7xl" accent={["connected"]} />
        <div className="mt-16 grid items-center gap-16 lg:grid-cols-2">
          <div className="relative mx-auto aspect-square w-full max-w-[520px]">
            {[100, 72, 44].map((s) => <span key={s} aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-navy-foreground/15" style={{ width: `${s}%`, height: `${s}%` }} />)}
            <div className="absolute left-1/2 top-1/2 grid h-32 w-32 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[2rem] bg-primary shadow-soft">
              <BAMark className="h-14 w-14" />
            </div>
            <motion.div className="absolute inset-0" animate={{ rotate: 360 }} transition={{ duration: 95, repeat: Infinity, ease: "linear" }}>
              {ventures.map((v, i) => {
                const a = ((angles[i] ?? 0) * Math.PI) / 180;
                return (
                  <div key={v.title} className="absolute" style={{ left: `${50 + Math.cos(a) * 43}%`, top: `${50 + Math.sin(a) * 43}%`, transform: "translate(-50%, -50%)" }}>
                    <motion.div animate={{ rotate: -360 }} transition={{ duration: 95, repeat: Infinity, ease: "linear" }} className="glass-dark w-36 rounded-2xl p-3 text-center sm:w-44">
                      <p className="font-display text-sm font-semibold">{v.title}</p>
                      <p className="mt-1 text-[11px] text-primary-glow">{v.detail}</p>
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>
          </div>
          <div className="grid gap-4">
            <p className="text-lg text-navy-foreground/70">We're transparent about where experience comes from, so you can judge it fairly.</p>
            {experienceTypes.map((e, i) => (
              <motion.div key={e.title} initial={{ opacity: 0, x: 32 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.16, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                className="glass-dark rounded-3xl p-6" style={{ marginLeft: `${i * 6}%` }}>
                <span className="font-display text-sm text-primary-glow">0{i + 1}</span>
                <h3 className="mt-1 text-2xl font-semibold">{e.title}</h3>
                <p className="mt-1 text-navy-foreground/70">{e.text}</p>
              </motion.div>
            ))}
            <Link to="/about" className="mt-4 inline-flex items-center gap-2 font-semibold text-primary-glow">Meet the people behind Business Artist <ArrowUpRight className="h-4 w-4" /></Link>
            <p className="text-xs text-navy-foreground/50">Illustrative brand architecture. Future initiatives are labelled as such.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
