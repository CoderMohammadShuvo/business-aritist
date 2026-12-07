export function BAMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center justify-center font-display text-xl font-bold tracking-[-0.06em] ${className}`} aria-hidden="true">
      <span>B</span>
      <span className="italic text-primary-glow">A</span>
    </span>
  );
}

export function Logo() {
  return (
    <span className="group inline-flex items-baseline gap-1 font-display text-[1.35rem] leading-none tracking-[-0.045em]">
      <span className="font-bold text-foreground">Business</span>
      <span className="font-medium italic text-primary transition-colors group-hover:text-ocean">Artist</span>
      <span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-primary-glow" aria-hidden="true" />
    </span>
  );
}
