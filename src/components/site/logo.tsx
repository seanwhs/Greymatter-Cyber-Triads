import { cn } from "@/lib/utils";

/**
 * Triad logo: three nodes (red, blue, purple) joined into a loop.
 */
export function Logo({ className, size = 28 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path d="M32 8 L54 48 L10 48 Z" stroke="url(#triad-stroke)" strokeWidth="3" strokeLinejoin="round" fill="none" />
      <circle cx="32" cy="10" r="6" fill="#ef4444" />
      <circle cx="52" cy="46" r="6" fill="#3b82f6" />
      <circle cx="12" cy="46" r="6" fill="#a855f7" />
      <circle cx="32" cy="34" r="4.5" fill="#0b1120" stroke="#a855f7" strokeWidth="2" />
      <defs>
        <linearGradient id="triad-stroke" x1="0" y1="0" x2="64" y2="64">
          <stop offset="0" stopColor="#ef4444" />
          <stop offset="0.5" stopColor="#a855f7" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function LogoWordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <Logo />
      <span className="leading-tight">
        <span className="block text-sm font-bold tracking-tight text-foreground">GREYMATTER</span>
        <span className="block text-[11px] font-semibold tracking-[0.18em] text-muted-foreground">CYBER TRIADS</span>
      </span>
    </span>
  );
}
