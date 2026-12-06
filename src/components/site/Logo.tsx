export function BAMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <defs><linearGradient id="bag" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--primary)" /><stop offset="1" stopColor="var(--primary-glow)" /></linearGradient></defs>
      <rect width="40" height="40" rx="12" fill="url(#bag)" />
      <path d="M11 29V11h7a5 5 0 0 1 0 10h-7m7 0a4 4 0 0 1 0 8h-7" fill="none" stroke="var(--primary-foreground)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M23 29l5-17 5 17m-8-5h6" fill="none" stroke="var(--primary-foreground)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <BAMark />
      <span className="font-display text-lg font-semibold tracking-tight">Business Artist</span>
    </span>
  );
}
