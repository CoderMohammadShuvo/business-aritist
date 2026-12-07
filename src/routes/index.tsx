import { createFileRoute } from "@tanstack/react-router";
import { JourneySection, NavigatorSection } from "@/components/site/Home";
import { Hero } from "@/components/site/home/Hero";
import { Advantage } from "@/components/site/home/Advantage";
import { Problems } from "@/components/site/home/Problems";
import { BeforeAfter } from "@/components/site/home/BeforeAfter";
import { Capabilities } from "@/components/site/home/Capabilities";
import { Industries } from "@/components/site/home/Industries";
import { Products } from "@/components/site/home/Products";
import { Work } from "@/components/site/home/Work";
import { Road } from "@/components/site/home/Road";
import { Ecosystem } from "@/components/site/home/Ecosystem";
import { Insights } from "@/components/site/home/Insights";
import { ConsultationCTA } from "@/components/site/home/FinalCTA";
import { meta } from "@/components/site/PageHero";

export const Route = createFileRoute("/")({
  head: () => meta("Business Artist — We turn business into an art", "Strategy, creative design, software engineering, AI, automation and cloud — from the first idea to enterprise-scale implementation."),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Advantage />
      <Problems />
      <BeforeAfter />
      <JourneySection />
      <Capabilities />
      <Industries />
      <Products />
      <Work />
      <Road />
      <Ecosystem />
      <Insights />
      <NavigatorSection />
      <ConsultationCTA />
    </>
  );
}
