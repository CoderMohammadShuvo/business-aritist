import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { industries, services } from "@/data/site";
import { PageHero, meta } from "@/components/site/PageHero";
import { useJourney } from "@/components/site/journey";
import { journeys } from "@/data/site";

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): { interest?: string } => (typeof s["interest"] === "string" ? { interest: s["interest"] } : {}),
  head: () => meta("Contact — Business Artist", "Every transformation begins with a conversation. Tell us about your business."),
  component: ContactPage,
});

const field = "w-full rounded-xl border border-input bg-card px-4 py-3 outline-hidden focus:border-primary focus:ring-3 focus:ring-ring/20";

function ContactPage() {
  const [sent, setSent] = useState(false);
  const { journey } = useJourney();
  const { interest } = Route.useSearch();
  const j = journeys.find((x) => x.id === journey);
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
  return (
    <>
      <PageHero eyebrow="Contact" title="Every transformation begins with a conversation." text="Tell us what you're working on. Only name and business email are required — skip anything else you like." />
      <section className="mx-auto max-w-3xl px-5 py-16">
        {sent ? (
          <div className="rounded-3xl border border-border bg-card p-10 text-center shadow-soft">
            <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
            <h2 className="mt-4 text-3xl font-semibold">Thank you.</h2>
            <p className="mt-2 text-muted-foreground">We'll be in touch within two business days.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-5 rounded-3xl border border-border bg-card p-8 shadow-soft md:grid-cols-2 md:p-10">
            {j && <p className="rounded-xl bg-secondary px-4 py-3 text-sm md:col-span-2">Your journey: <strong>{j.tag}</strong></p>}
            <label className="grid gap-2 text-sm font-medium">Name *<input required name="name" className={field} autoComplete="name" /></label>
            <label className="grid gap-2 text-sm font-medium">Business email *<input required type="email" name="email" className={field} autoComplete="email" /></label>
            <label className="grid gap-2 text-sm font-medium">Company<input name="company" className={field} autoComplete="organization" /></label>
            <label className="grid gap-2 text-sm font-medium">Country<input name="country" className={field} autoComplete="country-name" /></label>
            <label className="grid gap-2 text-sm font-medium">Industry<select name="industry" className={field} defaultValue=""><option value="">Select…</option>{industries.map((i) => <option key={i.id}>{i.title}</option>)}</select></label>
            <label className="grid gap-2 text-sm font-medium">Required service<select name="service" className={field} defaultValue=""><option value="">Select…</option>{services.map((s) => <option key={s.n}>{s.title}</option>)}</select></label>
            <label className="grid gap-2 text-sm font-medium">Business objective<input name="objective" className={field} defaultValue={interest ?? ""} /></label>
            <label className="grid gap-2 text-sm font-medium">Estimated budget<select name="budget" className={field} defaultValue=""><option value="">Prefer not to say</option><option>Under $10k</option><option>$10k – $50k</option><option>$50k – $150k</option><option>$150k+</option></select></label>
            <label className="grid gap-2 text-sm font-medium md:col-span-2">Project description<textarea name="description" rows={5} className={field} /></label>
            <fieldset className="md:col-span-2"><legend className="text-sm font-medium">Preferred contact method</legend>
              <div className="mt-2 flex flex-wrap gap-4 text-sm">{["Email", "Phone", "Video call"].map((m) => <label key={m} className="flex items-center gap-2"><input type="radio" name="method" value={m} className="accent-[var(--primary)]" />{m}</label>)}</div>
            </fieldset>
            <p className="text-xs text-muted-foreground md:col-span-2">We use your details only to respond to your enquiry. We never sell or share them.</p>
            <button className="rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground md:col-span-2 md:justify-self-start">Send enquiry</button>
          </form>
        )}
      </section>
    </>
  );
}
