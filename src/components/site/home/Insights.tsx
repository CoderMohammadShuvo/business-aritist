import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { insights } from "@/data/site";
import { Eyebrow, Title } from "./kit";

export function Insights() {
  const [lead, ...rest] = insights;
  if (!lead) return null;
  return (
    <section className="py-28 md:py-36">
      <div className="mx-auto max-w-[88rem] px-5">
        <Eyebrow>Insights & knowledge</Eyebrow>
        <Title text="Better businesses begin with better thinking." className="mt-5 max-w-4xl text-5xl md:text-7xl" accent={["thinking."]} />
        <div className="mt-16 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.article initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex min-h-[460px] flex-col justify-end overflow-hidden rounded-[2rem] bg-sky-gradient p-8 text-primary-foreground md:p-12">
            <span aria-hidden="true" className="absolute -right-10 -top-16 font-display text-[16rem] font-bold leading-none opacity-15">01</span>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] opacity-85">{lead.cat} · Featured</span>
            <h3 className="mt-4 max-w-xl text-4xl font-semibold leading-[1.02] md:text-5xl">{lead.title}</h3>
            <p className="mt-6 text-sm opacity-85">{lead.mins} min read · Coming soon</p>
          </motion.article>
          <ul className="border-t border-border">
            {rest.map((a, i) => (
              <motion.li key={a.title} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-border py-6">
                <div className="min-w-0">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{a.cat}</span>
                  <h3 className="mt-2 font-display text-xl font-semibold transition-transform duration-700 group-hover:translate-x-2 md:text-2xl">{a.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{a.mins} min read · Coming soon</p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-primary opacity-40 transition-all group-hover:rotate-45 group-hover:opacity-100" />
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
