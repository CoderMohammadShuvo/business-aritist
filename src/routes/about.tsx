import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageHero, meta } from "@/components/site/PageHero";
import { Manifesto } from "@/components/site/pages/Pieces";
import { Tilt, Eyebrow, Title } from "@/components/site/home/kit";
import { Road } from "@/components/site/home/Road";
import { Ecosystem } from "@/components/site/home/Ecosystem";
import { ConsultationCTA } from "@/components/site/home/FinalCTA";

export const Route = createFileRoute("/about")({
  head: () => meta("About — Business Artist", "Business Artist transforms businesses through intelligent technology. Our story, approach and ecosystem."),
  component: AboutPage,
});

const principles = [
  ["The visitor is the main character", "We start with your business story, not ours. Every engagement begins by understanding where you are today."],
  ["Products as proof", "We build and operate our own platforms, so we know what it takes to ship, support and grow software."],
  ["Honest by default", "We label our experience clearly and never overstate a product's status or who delivered a project."],
  ["One connected system", "Strategy, design, engineering and AI work together — not as six disconnected services."],
];

function AboutPage() {
  return (
    <>
      <PageHero index="01" eyebrow="About us" title="We believe great businesses are designed, not assembled." accent={["designed,"]}
        text="Business Artist transforms businesses through intelligent technology — bringing strategy, design, engineering and AI together so organizations work as one connected system." />
      <Manifesto text="Every business is a canvas. Most are painted in a hurry — tools bolted on, data scattered, people working around their systems. We step back, see the whole picture, and turn business into an art." />
      <section className="bg-secondary/50 py-28 md:py-36">
        <div className="mx-auto max-w-[88rem] px-5">
          <Eyebrow>What we stand for</Eyebrow>
          <Title text="Four principles behind every project." className="mt-5 max-w-4xl text-5xl md:text-7xl" accent={["principles"]} />
          <div className="mt-16 grid gap-5 md:grid-cols-2">
            {principles.map(([t, d], i) => (
              <motion.div key={t} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, delay: (i % 2) * 0.12 }}>
                <Tilt className="h-full">
                  <div className={`flex h-full min-h-72 flex-col justify-between rounded-[2rem] p-8 md:p-10 ${i === 1 || i === 2 ? "bg-navy-gradient text-navy-foreground" : "border border-border bg-card"}`}>
                    <span className="font-display text-6xl font-semibold text-sky-gradient">0{i + 1}</span>
                    <div><h2 className="text-3xl font-semibold">{t}</h2><p className={`mt-3 max-w-md ${i === 1 || i === 2 ? "text-navy-foreground/70" : "text-muted-foreground"}`}>{d}</p></div>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Road />
      <Ecosystem />
      <ConsultationCTA />
    </>
  );
}
