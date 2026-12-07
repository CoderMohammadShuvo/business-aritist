import { createFileRoute } from "@tanstack/react-router";
import { PageHero, meta } from "@/components/site/PageHero";
import { Navigator } from "@/components/site/Navigator";

export const Route = createFileRoute("/navigator")({
  head: () => meta("Transformation Navigator — Business Artist", "Answer four questions and get a personalized business transformation path."),
  component: () => (
    <>
      <PageHero eyebrow="Business Transformation Navigator" title="Find your next move." accent={["next", "move."]} text="Four short questions. A personalized path with priorities, recommended capabilities and relevant products." />
      <section className="relative -mt-10 pb-24"><div className="mx-auto max-w-3xl px-5"><Navigator /></div></section>
    </>
  ),
});
