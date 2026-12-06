import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";

const steps = [
  { q: "What best describes your organization?", key: "org", opts: ["Established business", "Startup or new venture", "Manufacturing company", "Educational institution", "Government or public institution"] },
  { q: "What's your biggest challenge right now?", key: "pain", opts: ["Manual, repetitive work", "Disconnected systems and data", "No clear view of performance", "Old technology holding us back", "Growing without chaos"] },
  { q: "What would success look like in 12 months?", key: "goal", opts: ["Lower operating costs", "Faster, better decisions", "A new digital product launched", "More customers and revenue", "Teams working as one system"] },
  { q: "How soon do you want to start?", key: "time", opts: ["Exploring ideas", "Within 3 months", "Within 6 months", "We need help now"] },
] as const;

type Answers = Record<string, string>;

function result(a: Answers) {
  const org = a["org"] ?? "";
  const map: Record<string, { title: string; priorities: string[]; caps: string[]; product: string }> = {
    "Manufacturing company": { title: "Manufacturing", priorities: ["Production visibility", "Inventory integration", "Workflow automation", "Management reporting"], caps: ["ERP & Enterprise Systems", "AI & Business Automation", "Cloud & Infrastructure"], product: "RMG Go" },
    "Startup or new venture": { title: "Product Launch", priorities: ["Product strategy", "MVP scope", "Scalable architecture", "Growth funnel"], caps: ["Strategy & Consulting", "Software & Product Engineering", "Digital Growth"], product: "Magic Funnel" },
    "Educational institution": { title: "Digital Campus", priorities: ["Student management", "Connected learning", "Administrative automation", "Institutional reporting"], caps: ["Software & Product Engineering", "AI & Business Automation", "Design & Experience"], product: "Porashona" },
    "Government or public institution": { title: "Institutional", priorities: ["Workflow modernization", "Digital services", "Data governance", "Secure infrastructure"], caps: ["Strategy & Consulting", "Software & Product Engineering", "Cloud & Infrastructure"], product: "Future Labs" },
  };
  return map[org] ?? { title: "Business", priorities: ["Process automation", "Connected systems", "Live reporting", "Customer journeys"], caps: ["Strategy & Consulting", "AI & Business Automation", "Software & Product Engineering"], product: "Magic Funnel" };
}

export function Navigator() {
  const [i, setI] = useState(0);
  const [a, setA] = useState<Answers>({});
  const done = i >= steps.length;
  const step = steps[Math.min(i, steps.length - 1)]!;
  const r = result(a);

  if (done) {
    return (
      <div className="rounded-3xl border border-border bg-card p-8 shadow-soft md:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Your result</p>
        <h3 className="mt-3 text-3xl font-semibold md:text-4xl">Your {r.title} Transformation Path</h3>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div><p className="text-sm font-semibold">Priority areas</p><ul className="mt-3 grid gap-2">{r.priorities.map((p) => <li key={p} className="flex gap-2 text-sm text-muted-foreground"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{p}</li>)}</ul></div>
          <div><p className="text-sm font-semibold">Recommended capabilities</p><ul className="mt-3 grid gap-2">{r.caps.map((p) => <li key={p} className="flex gap-2 text-sm text-muted-foreground"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{p}</li>)}</ul></div>
          <div><p className="text-sm font-semibold">Relevant product</p><p className="mt-3 inline-block rounded-full bg-secondary px-4 py-1.5 text-sm font-semibold text-primary">{r.product}</p>
            <p className="mt-4 text-sm text-muted-foreground">Timeline: {a["time"]}</p></div>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">Discuss your transformation roadmap <ArrowUpRight className="h-4 w-4" /></Link>
          <button onClick={() => { setI(0); setA({}); }} className="rounded-full border border-border px-6 py-3 font-semibold hover:bg-secondary">Start again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-border bg-card p-8 shadow-soft md:p-12">
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">Business Transformation Navigator</span>
        <span>{i + 1} / {steps.length}</span>
      </div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-secondary"><div className="h-full bg-sky-gradient transition-all" style={{ width: `${((i + 1) / steps.length) * 100}%` }} /></div>
      <h3 className="mt-8 text-2xl font-semibold md:text-3xl">{step.q}</h3>
      <div className="mt-6 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label={step.q}>
        {step.opts.map((o) => {
          const sel = a[step.key] === o;
          return (
            <button key={o} role="radio" aria-checked={sel} onClick={() => setA({ ...a, [step.key]: o })}
              className={`rounded-2xl border px-5 py-4 text-left font-medium transition-all ${sel ? "border-primary bg-secondary text-primary" : "border-border hover:border-primary/50"}`}>{o}</button>
          );
        })}
      </div>
      <div className="mt-8 flex items-center justify-between">
        <button disabled={i === 0} onClick={() => setI(i - 1)} className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-semibold disabled:opacity-40"><ArrowLeft className="h-4 w-4" />Back</button>
        <button disabled={!a[step.key]} onClick={() => setI(i + 1)} className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground disabled:opacity-40">Continue <ArrowRight className="h-4 w-4" /></button>
      </div>
      <p className="mt-6 text-xs text-muted-foreground">Your answers help identify relevant capabilities. Nothing is sent to Business Artist.</p>
    </div>
  );
}
