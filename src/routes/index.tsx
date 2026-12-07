import { createFileRoute } from "@tanstack/react-router";
import { Hero, JourneySection, ProblemExplorer, Vision, Capabilities, Industries, Products, SelectedWork, Method, Experience, Ecosystem, Insights, NavigatorSection, FinalCTA } from "@/components/site/Home";
import { ScrollStory } from "@/components/site/ScrollStory";
import { ChapterBand } from "@/components/site/Motion";
import { meta } from "@/components/site/PageHero";

export const Route = createFileRoute("/")({
  head: () => meta("Business Artist — We turn business into an art", "Digital business transformation: strategy, design, software, AI, automation and growth for ambitious organizations."),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero /><ScrollStory /><JourneySection /><ProblemExplorer /><Vision /><ChapterBand words={["Strategy", "Design", "Software", "AI"]} /><Capabilities /><Industries /><Products /><ChapterBand words={["Execution", "Proof", "Results"]} reverse /><SelectedWork /><Method /><Experience /><Ecosystem /><Insights /><ChapterBand words={["Your", "next", "move"]} /><NavigatorSection /><FinalCTA />
    </>
  );
}
