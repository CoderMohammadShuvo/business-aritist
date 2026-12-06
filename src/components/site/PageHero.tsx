import { Reveal } from "./Reveal";
export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="bg-atmos">
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-16 md:pt-24">
        <Reveal><p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[1.02] md:text-6xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{text}</p></Reveal>
      </div>
    </section>
  );
}
export function meta(title: string, description: string) {
  return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
}
