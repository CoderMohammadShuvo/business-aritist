import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const groups = [
  { label: "Discover", links: [{ to: "/about", t: "About us" }, { to: "/about", t: "Our approach" }] },
  { label: "Transform", links: [{ to: "/services", t: "Services" }, { to: "/navigator", t: "Navigator" }] },
  { label: "Explore", links: [{ to: "/products", t: "Products" }, { to: "/work", t: "Our work" }] },
  { label: "Connect", links: [{ to: "/contact", t: "Contact" }] },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`sticky top-0 z-50 transition-all ${scrolled ? "border-b border-border bg-background/80 py-2 backdrop-blur-xl" : "py-4"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5">
        <Link to="/" aria-label="Business Artist home"><Logo /></Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {[{ to: "/services", t: "Services" }, { to: "/products", t: "Products" }, { to: "/work", t: "Work" }, { to: "/about", t: "About" }, { to: "/navigator", t: "Navigator" }].map((l) => (
            <Link key={l.t} to={l.to} className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground" activeProps={{ className: "text-foreground bg-secondary" }}>{l.t}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/contact" className="hidden items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5 sm:inline-flex">Let's Talk <ArrowUpRight className="h-4 w-4" /></Link>
          <button className="rounded-full p-2.5 hover:bg-secondary lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}><Menu className="h-5 w-5" /></button>
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-background p-6 lg:hidden" role="dialog" aria-label="Menu">
          <div className="flex items-center justify-between"><Logo /><button aria-label="Close menu" className="rounded-full p-2.5 hover:bg-secondary" onClick={() => setOpen(false)}><X className="h-5 w-5" /></button></div>
          <div className="mt-10 grid gap-8">
            {groups.map((g) => (
              <div key={g.label}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{g.label}</p>
                <div className="mt-3 grid gap-2">{g.links.map((l) => <Link key={l.t} to={l.to} onClick={() => setOpen(false)} className="font-display text-3xl font-semibold">{l.t}</Link>)}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
