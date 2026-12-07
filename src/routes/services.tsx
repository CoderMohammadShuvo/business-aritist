import { createFileRoute } from "@tanstack/react-router";
import { heroCapabilities, services } from "@/data/site";
import { PageHero, meta } from "@/components/site/PageHero";
import { Marquee } from "@/components/site/pages/Pieces";
import { Capabilities } from "@/components/site/home/Capabilities";
import { BeforeAfter } from "@/components/site/home/BeforeAfter";
import { Industries } from "@/components/site/home/Industries";
import { Road } from "@/components/site/home/Road";
import { ConsultationCTA } from "@/components/site/home/FinalCTA";

export const Route = createFileRoute("/services")({
  head: () => meta("Services — Business Artist", "Strategy, design, software engineering, AI automation, cloud and digital growth working together."),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero index="02" eyebrow="Services" title="Six capabilities. One transformation partner." accent={["One", "transformation", "partner."]}
        text="We don't sell development hours. We combine strategy, design, engineering and AI to change how your business works.">
        <ul className="flex flex-wrap gap-2">{services.map((s) => <li key={s.n} className="rounded-full glass px-4 py-2 text-sm font-medium"><span className="mr-2 font-display text-primary">{s.n}</span>{s.title}</li>)}</ul>
      </PageHero>
      <Marquee items={heroCapabilities} dark />
      <Capabilities />
      <BeforeAfter />
      <Industries />
      <Road />
      <ConsultationCTA />
    </>
  );
}
