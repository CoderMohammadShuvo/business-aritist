import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">Digital business transformation. Strategy, design, software, AI, automation and growth.</p>
        </div>
        {([
          { h: "Company", l: [["/about", "About"], ["/work", "Our work"], ["/contact", "Contact"]] },
          { h: "Transform", l: [["/services", "Services"], ["/navigator", "Navigator"], ["/contact", "Start a project"]] },
          { h: "Products", l: [["/products", "All products"], ["/products", "Magic Funnel"], ["/products", "RMG Go"]] },
        ] as const).map((c) => (
          <div key={c.h}>
            <p className="text-sm font-semibold">{c.h}</p>
            <ul className="mt-4 grid gap-2.5 text-sm text-muted-foreground">
              {c.l.map(([to, t]) => <li key={t}><Link to={to} className="hover:text-primary">{t}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Business Artist. We turn business into an art.</div>
    </footer>
  );
}
