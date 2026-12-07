import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { buildOptions } from "@/data/site";
import { Magnetic } from "./kit";

export function ConsultationCTA() {
  const [choice, setChoice] = useState<string | null>(null);
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-navy-gradient py-28 text-navy-foreground">
      <motion.div aria-hidden="true" className="absolute -left-40 top-1/4 h-[520px] w-[520px] rounded-full bg-primary/30 blur-3xl" animate={{ x: [0, 80, 0], y: [0, -40, 0] }} transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div aria-hidden="true" className="absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-primary-glow/20 blur-3xl" animate={{ x: [0, -60, 0] }} transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }} />
      <div className="relative mx-auto w-full max-w-[88rem] px-5">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-glow">Start a conversation</p>
        <h2 className="mt-6 max-w-5xl text-[clamp(3rem,8vw,8rem)] font-semibold leading-[0.92] tracking-[-0.04em]">
          What do you want to <span className="text-sky-gradient italic">build?</span>
        </h2>
        <div className="mt-12 flex flex-wrap gap-3" role="group" aria-label="What do you want to build?">
          {buildOptions.map((o) => (
            <button key={o} onClick={() => setChoice(o === choice ? null : o)} aria-pressed={o === choice}
              className={`rounded-full px-6 py-3 text-base font-semibold transition-all ${o === choice ? "bg-primary text-primary-foreground shadow-soft" : "glass-dark hover:border-primary-glow"}`}>
              {o}
            </button>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap items-center gap-8">
          <Magnetic strength={0.45}>
            <Link to="/contact" search={choice ? { interest: choice } : {}} className="grid h-44 w-44 place-items-center rounded-full bg-primary text-center font-display text-lg font-semibold text-primary-foreground shadow-soft md:h-52 md:w-52">
              <span className="flex flex-col items-center gap-2">Let's talk<ArrowUpRight className="h-6 w-6" /></span>
            </Link>
          </Magnetic>
          <p className="max-w-sm text-navy-foreground/70">{choice ? <>We'll start with <strong className="text-navy-foreground">{choice.toLowerCase()}</strong>. Every transformation begins with a conversation.</> : "Pick what you have in mind, or just say hello. Every transformation begins with a conversation."}</p>
        </div>
      </div>
    </section>
  );
}
