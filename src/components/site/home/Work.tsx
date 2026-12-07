import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { work } from "@/data/site";
import { Eyebrow, Tilt, Title } from "./kit";

const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-6", "lg:col-span-6"];

export function Art({ i, dark }: { i: number; dark: boolean }) {
  const stroke = dark ? "var(--primary-glow)" : "var(--primary)";
  return (
    <svg viewBox="0 0 300 120" className="h-32 w-full" aria-hidden="true">
      {Array.from({ length: 7 }, (_, k) => (
        <motion.path key={k} d={`M0 ${100 - k * 9} C 80 ${20 + ((i * 17 + k * 11) % 70)}, 180 ${110 - ((i * 13 + k * 7) % 80)}, 300 ${15 + k * 8}`}
          fill="none" stroke={stroke} strokeOpacity={0.15 + k * 0.1} strokeWidth="1.4"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2.4, delay: k * 0.1, ease: [0.22, 1, 0.36, 1] }} />
      ))}
      <circle cx={60 + ((i * 47) % 180)} cy={40 + ((i * 29) % 50)} r="6" fill={stroke} />
    </svg>
  );
}

export function Work() {
  return (
    <section className="py-28 md:py-36">
      <div className="mx-auto max-w-[88rem] px-5">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <Title text="Ideas are easy to imagine. Transformation takes execution." className="mt-5 max-w-4xl text-5xl md:text-7xl" accent={["execution."]} />
          </div>
          <Link to="/work" className="inline-flex items-center gap-2 font-semibold text-primary">View all work <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
        <p className="mt-6 max-w-2xl text-sm text-muted-foreground">Each piece is labelled honestly: our own products, Business Artist projects, or experience from our founders' previous roles.</p>
        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          {work.map((w, i) => {
            const dark = i % 3 === 1;
            return (
              <motion.div key={w.title} className={spans[i] ?? "lg:col-span-6"} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1.15, delay: (i % 2) * 0.14, ease: [0.22, 1, 0.36, 1] }}>
                <Tilt className="h-full">
                  <Link to="/work" className={`group flex h-full flex-col justify-between gap-6 rounded-[2rem] p-8 transition-shadow hover:shadow-soft md:p-10 ${dark ? "bg-navy-gradient text-navy-foreground" : "border border-border bg-card"}`}>
                    <div className="flex items-center justify-between gap-4">
                      <span className={`text-xs font-semibold uppercase tracking-[0.18em] ${dark ? "text-primary-glow" : "text-primary"}`}>{w.kind}</span>
                      <span className={`grid h-10 w-10 place-items-center rounded-full border transition-transform group-hover:rotate-45 ${dark ? "border-navy-foreground/20" : "border-border"}`}><ArrowUpRight className="h-4 w-4" /></span>
                    </div>
                    <Art i={i} dark={dark} />
                    <div>
                      <h3 className="text-2xl font-semibold md:text-3xl">{w.title}</h3>
                      <p className={`mt-3 max-w-lg ${dark ? "text-navy-foreground/70" : "text-muted-foreground"}`}>{w.text}</p>
                      <p className="mt-5 text-sm font-medium">{w.filter} · {w.role}</p>
                    </div>
                  </Link>
                </Tilt>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
