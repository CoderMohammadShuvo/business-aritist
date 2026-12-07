import type { ReactNode } from "react";
import { motion } from "framer-motion";

/** Believable product interfaces drawn in code. They show kinds of work, never real client data or results. */

export function Window({ title, children, dark = false, className = "" }: { title: string; children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl shadow-soft ${dark ? "glass-dark text-navy-foreground" : "border border-border bg-card"} ${className}`}>
      <div className={`flex items-center gap-2 border-b px-4 py-2.5 ${dark ? "border-navy-foreground/10" : "border-border"}`}>
        <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" /><span className="h-2.5 w-2.5 rounded-full bg-funnel/80" /><span className="h-2.5 w-2.5 rounded-full bg-rmg/80" />
        <span className={`ml-3 truncate font-mono text-[11px] ${dark ? "text-navy-foreground/60" : "text-muted-foreground"}`}>{title}</span>
      </div>
      {children}
    </div>
  );
}

const rise = (i: number) => ({ initial: { opacity: 0, y: 10 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay: 0.2 + i * 0.12, duration: 0.85, ease: [0.22, 1, 0.36, 1] as const } });

export function DesignMock() {
  return (
    <Window title="ba-design · Operations App / Dashboard" dark>
      <div className="grid grid-cols-[110px_1fr_120px] gap-0 text-[11px]">
        <div className="space-y-2 border-r border-navy-foreground/10 p-3">
          <p className="text-navy-foreground/50">Layers</p>
          {["Frame / Desktop", "Sidebar", "KPI row", "Chart", "Table"].map((l, i) => (
            <motion.p key={l} {...rise(i)} className={`truncate rounded px-1.5 py-1 ${i === 2 ? "bg-primary/40" : ""}`}>{l}</motion.p>
          ))}
        </div>
        <div className="relative grid min-h-[220px] place-items-center bg-navy-foreground/[0.03] p-5">
          <div className="grid w-full max-w-[260px] grid-cols-[40px_1fr] gap-2 rounded-lg bg-card/95 p-2 shadow-soft">
            <div className="row-span-3 rounded bg-secondary" />
            <div className="relative grid grid-cols-3 gap-1.5 rounded outline-2 outline-offset-2 outline-primary">
              {[0, 1, 2].map((k) => <div key={k} className="h-7 rounded bg-secondary" />)}
              {["-left-1 -top-1", "-right-1 -top-1", "-left-1 -bottom-1", "-right-1 -bottom-1"].map((c) => <span key={c} className={`absolute h-2 w-2 border border-primary bg-card ${c}`} />)}
            </div>
            <svg viewBox="0 0 100 40" className="h-14 w-full rounded bg-secondary/60"><motion.path d="M0 32 L18 26 L34 29 L52 15 L70 19 L100 6" fill="none" stroke="var(--primary)" strokeWidth="2" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }} /></svg>
            <div className="space-y-1">{[0, 1, 2].map((k) => <div key={k} className="h-2 rounded bg-secondary" />)}</div>
          </div>
          <motion.div {...rise(5)} className="absolute bottom-3 right-4 rounded-full bg-primary px-2 py-0.5 text-[10px] text-primary-foreground">Component · KPI card</motion.div>
        </div>
        <div className="space-y-3 border-l border-navy-foreground/10 p-3">
          <p className="text-navy-foreground/50">Fill</p>
          <div className="grid grid-cols-3 gap-1.5">{["bg-primary", "bg-primary-glow", "bg-navy", "bg-secondary", "bg-rmg", "bg-funnel"].map((c) => <span key={c} className={`h-5 rounded ${c} ring-1 ring-navy-foreground/20`} />)}</div>
          <p className="text-navy-foreground/50">Type</p>
          <p className="font-display text-sm">Syne</p>
          <p className="text-navy-foreground/50">Radius · 16</p>
        </div>
      </div>
    </Window>
  );
}

const code: [string, string][][] = [
  [["text-learn", "import"], ["", " { connect, workflow } "], ["text-learn", "from"], ["text-funnel", " \"@ba/core\""]],
  [],
  [["text-learn", "export const"], ["text-primary-glow", " operations"], ["", " = connect({"]],
  [["", "  erp: "], ["text-funnel", "\"inventory\""], ["", ", crm: "], ["text-funnel", "\"customers\""], ["", ","]],
  [["", "  finance: "], ["text-funnel", "\"ledger\""], ["", ", region: "], ["text-funnel", "\"cloud\""]],
  [["", "});"]],
  [],
  [["text-learn", "workflow"], ["", "("], ["text-funnel", "\"purchase-approval\""], ["", ")"]],
  [["", "  ."], ["text-rmg", "when"], ["", "(stock."], ["text-primary-glow", "below"], ["", "(reorderLevel))"]],
  [["", "  ."], ["text-rmg", "draft"], ["", "(purchaseOrder)"]],
  [["", "  ."], ["text-rmg", "notify"], ["", "("], ["text-funnel", "\"manager\""], ["", ");"]],
];

export function CodeMock() {
  return (
    <Window title="operations.ts — ba-platform" dark>
      <pre className="overflow-hidden p-5 font-mono text-[12px] leading-6">
        {code.map((line, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 + i * 0.09 }} className="flex">
            <span className="w-7 shrink-0 select-none text-navy-foreground/30">{i + 1}</span>
            <span>{line.map(([c, t], k) => <span key={k} className={c}>{t}</span>)}</span>
          </motion.div>
        ))}
        <motion.span className="ml-7 inline-block h-4 w-2 bg-primary-glow" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }} />
      </pre>
    </Window>
  );
}

export function AIMock() {
  const steps = ["Read late orders", "Check inventory", "Draft purchase order", "Ask manager to approve"];
  return (
    <Window title="BA Agent · Operations assistant" dark>
      <div className="space-y-4 p-5 text-[13px]">
        <motion.div {...rise(0)} className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-primary-foreground">Which orders are at risk this week, and what should we do?</motion.div>
        <motion.div {...rise(1)} className="w-fit max-w-[90%] rounded-2xl rounded-bl-sm bg-navy-foreground/10 px-4 py-3">
          <p className="mb-2 text-navy-foreground/60">Running workflow</p>
          <ul className="space-y-2">
            {steps.map((s, i) => (
              <motion.li key={s} {...rise(i + 2)} className="flex items-center gap-2">
                <span className={`grid h-4 w-4 place-items-center rounded-full ${i < 3 ? "bg-rmg" : "border border-primary-glow"}`}>{i < 3 && <span className="h-1.5 w-1.5 rounded-full bg-navy" />}</span>
                {s}{i === 3 && <motion.span className="text-primary-glow" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.4, repeat: Infinity }}>…</motion.span>}
              </motion.li>
            ))}
          </ul>
        </motion.div>
        <div className="flex gap-2 text-[11px] text-navy-foreground/60"><span className="rounded-full border border-navy-foreground/15 px-2.5 py-1">ERP</span><span className="rounded-full border border-navy-foreground/15 px-2.5 py-1">Inventory</span><span className="rounded-full border border-navy-foreground/15 px-2.5 py-1">Email</span></div>
      </div>
    </Window>
  );
}

export function DashboardMock({ dark = true }: { dark?: boolean }) {
  const bars = [40, 62, 48, 75, 58, 82, 70, 90];
  return (
    <Window title="Business overview · live" dark={dark}>
      <div className="grid gap-3 p-4">
        <div className="grid grid-cols-3 gap-3">
          {["Orders", "Production", "Cash flow"].map((k, i) => (
            <motion.div key={k} {...rise(i)} className={`rounded-xl p-3 ${dark ? "bg-navy-foreground/[0.06]" : "bg-secondary"}`}>
              <p className={`text-[10px] uppercase tracking-wider ${dark ? "text-navy-foreground/55" : "text-muted-foreground"}`}>{k}</p>
              <svg viewBox="0 0 60 18" className="mt-2 h-5 w-full"><motion.path d={["M0 14 L12 10 L24 12 L36 6 L48 8 L60 3", "M0 12 L12 13 L24 8 L36 9 L48 4 L60 5", "M0 15 L12 11 L24 9 L36 10 L48 6 L60 4"][i] ?? ""} fill="none" stroke={["var(--primary-glow)", "var(--rmg)", "var(--funnel)"][i] ?? "var(--primary)"} strokeWidth="1.8" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, delay: 0.35 + i * 0.2, ease: [0.22, 1, 0.36, 1] }} /></svg>
            </motion.div>
          ))}
        </div>
        <div className={`flex h-28 items-end gap-2 rounded-xl p-3 ${dark ? "bg-navy-foreground/[0.04]" : "bg-secondary/60"}`}>
          {bars.map((h, i) => (
            <motion.div key={i} className="flex-1 rounded-t-md bg-sky-gradient" initial={{ height: 0 }} whileInView={{ height: `${h}%` }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.25 + i * 0.08, ease: [0.22, 1, 0.36, 1] }} />
          ))}
        </div>
        <div className="grid grid-cols-[1fr_auto] items-center gap-2 text-[11px]">
          {["Sales → Finance synced", "Inventory → Production synced"].map((t) => (
            <div key={t} className="contents"><span className={dark ? "text-navy-foreground/70" : "text-muted-foreground"}>{t}</span><span className="h-2 w-2 rounded-full bg-rmg" /></div>
          ))}
        </div>
      </div>
    </Window>
  );
}

export function FunnelMock() {
  return (
    <Window title="Magic Funnel · Page builder">
      <div className="grid grid-cols-[1fr_120px] text-[11px]">
        <div className="space-y-2 bg-secondary/40 p-4">
          <div className="rounded-lg bg-card p-3 shadow-soft"><div className="h-2 w-2/3 rounded bg-funnel/70" /><div className="mt-2 h-1.5 w-full rounded bg-secondary" /><div className="mt-1 h-1.5 w-4/5 rounded bg-secondary" /><div className="mt-3 h-5 w-20 rounded-full bg-funnel" /></div>
          <div className="grid grid-cols-3 gap-2">{[0, 1, 2].map((k) => <div key={k} className="h-12 rounded-lg bg-card shadow-soft" />)}</div>
          <div className="rounded-lg border-2 border-dashed border-funnel/50 p-3 text-center text-muted-foreground">Drop a section here</div>
        </div>
        <div className="space-y-2 border-l border-border p-3">
          <p className="text-muted-foreground">Funnel</p>
          {["Landing", "Opt-in", "Offer", "Thank you"].map((s, i) => (
            <motion.div key={s} {...rise(i)} className={`rounded-md px-2 py-1.5 ${i === 0 ? "bg-funnel text-card" : "bg-secondary"}`}>{i + 1}. {s}</motion.div>
          ))}
        </div>
      </div>
    </Window>
  );
}

export function RMGMock() {
  const lines = [["Line A", 78], ["Line B", 54], ["Line C", 66], ["Line D", 40]] as const;
  return (
    <Window title="RMG Go · Production floor">
      <div className="grid gap-3 p-4 text-[11px]">
        <div className="flex gap-2">{["Buyer orders", "Cutting", "Sewing", "Finishing", "Shipment"].map((s, i) => <span key={s} className={`rounded-full px-2.5 py-1 ${i === 2 ? "bg-rmg text-card" : "bg-secondary text-muted-foreground"}`}>{s}</span>)}</div>
        {lines.map(([l, v], i) => (
          <div key={l} className="grid grid-cols-[52px_1fr] items-center gap-3">
            <span className="text-muted-foreground">{l}</span>
            <div className="h-3 overflow-hidden rounded-full bg-secondary"><motion.div className="h-full rounded-full bg-rmg" initial={{ width: 0 }} whileInView={{ width: `${v}%` }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.25 + i * 0.14, ease: [0.22, 1, 0.36, 1] }} /></div>
          </div>
        ))}
        <p className="text-muted-foreground">Sample interface — illustrative data</p>
      </div>
    </Window>
  );
}

export function LearnMock() {
  return (
    <Window title="Porashona · Study companion">
      <div className="space-y-3 p-4 text-[12px]">
        <motion.div {...rise(0)} className="ml-auto w-fit rounded-2xl rounded-br-sm bg-learn px-3 py-2 text-card">Can you explain photosynthesis simply?</motion.div>
        <motion.div {...rise(1)} className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-secondary px-3 py-2">Plants use sunlight to turn water and air into food. Want a 3-question quiz?</motion.div>
        <div className="flex gap-2">{["Yes, quiz me", "Show a diagram"].map((c) => <span key={c} className="rounded-full border border-learn/40 px-2.5 py-1 text-learn">{c}</span>)}</div>
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">Learning path<div className="h-1.5 flex-1 rounded-full bg-secondary"><motion.div className="h-full rounded-full bg-learn" initial={{ width: 0 }} whileInView={{ width: "45%" }} viewport={{ once: true }} transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }} /></div></div>
      </div>
    </Window>
  );
}
