"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Zap } from "lucide-react";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { LogoWordmark } from "./logo";
import { Button } from "@/components/ui/button";
import { useProgress } from "@/hooks/use-progress";
import { CommandPalette } from "./command-palette";
import { cn } from "@/lib/utils";

const clerkEnabled = !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

const nav: { label: string; href: string; items?: { label: string; href: string; desc: string }[] }[] = [
  {
    label: "Learn",
    href: "/tracks",
    items: [
      { label: "Red Track", href: "/tracks/red", desc: "Offense & emulation" },
      { label: "Blue Track", href: "/tracks/blue", desc: "Defense & response" },
      { label: "Purple Track", href: "/tracks/purple", desc: "Hunting & the loop" },
      { label: "Role paths", href: "/paths", desc: "Journeys for the jobs you do" },
    ],
  },
  {
    label: "Practice",
    href: "/quiz",
    items: [
      { label: "Quiz arena", href: "/quiz", desc: "310 questions, spaced review" },
      { label: "Katas", href: "/katas", desc: "Artifact-graded exercises" },
      { label: "Games", href: "/games", desc: "Six drills: duel → budget" },
      { label: "Drill playbooks", href: "/playbooks", desc: "Runnable exercise designs" },
    ],
  },
  {
    label: "Library",
    href: "/casebook",
    items: [
      { label: "Casebook", href: "/casebook", desc: "Documented intrusions as lessons" },
      { label: "Threat intel library", href: "/intel", desc: "12 documented profiles" },
      { label: "Detection recipes", href: "/detections", desc: "The recipe book" },
      { label: "Telemetry atlas", href: "/reference/telemetry", desc: "The sensor map" },
      { label: "ATT&CK reference", href: "/reference/attack", desc: "The technique catalog" },
      { label: "Glossary", href: "/reference/glossary", desc: "The triad's vocabulary" },
      { label: "Metrics", href: "/reference/metrics", desc: "MTTD, MTTR, coverage, load" },
      { label: "Detection patterns", href: "/reference/expansion", desc: "Patterns, hunts, checkpoints" },
      { label: "Field notes", href: "/notes", desc: "Program essays" },
      { label: "Career compass", href: "/resources", desc: "Certs, ranges, reading" },
      { label: "Tools", href: "/tools", desc: "SOC calculators" },
    ],
  },
];

export function SiteHeader() {
  const pathname = usePathname();
  const progress = useProgress();
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4">
        <Link href="/" className="shrink-0" aria-label="Greymatter Cyber Triads home">
          <LogoWordmark />
        </Link>

        <nav className="hidden flex-1 items-center gap-1 md:flex" onMouseLeave={() => setOpen(null)}>
          {nav.map((group) => (
            <div key={group.label} className="relative" onMouseEnter={() => setOpen(group.label)}>
              <Link
                href={group.href}
                className={cn(
                  "flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent",
                  isActive(group.href) ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {group.label}
                {group.items && <ChevronDown className="size-3.5 opacity-60" />}
              </Link>
              {group.items && open === group.label && (
                <div className="absolute left-0 top-full z-50 mt-1 w-64 rounded-xl border bg-card p-2 shadow-xl">
                  {group.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded-lg px-3 py-2 hover:bg-accent"
                      onClick={() => setOpen(null)}
                    >
                      <div className="text-sm font-medium">{item.label}</div>
                      <div className="text-xs text-muted-foreground">{item.desc}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link
            href="/dashboard"
            className={cn(
              "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent",
              isActive("/dashboard") ? "text-foreground" : "text-muted-foreground",
            )}
          >
            Dashboard
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <CommandPalette />
          {progress.loaded && (
            <Link
              href="/dashboard"
              className="hidden items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground sm:flex"
              title={`Level ${progress.levelName} — ${progress.xp} XP`}
            >
              <Zap className="size-3.5 text-warning" />
              {progress.xp} XP · {progress.levelName}
            </Link>
          )}
          {clerkEnabled ? (
            <>
              <Show when="signed-out">
                <SignInButton mode="modal">
                  <Button variant="ghost" size="sm">Sign in</Button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <Button size="sm">Start free</Button>
                </SignUpButton>
              </Show>
              <Show when="signed-in">
                <UserButton />
              </Show>
            </>
          ) : (
            <Button size="sm" variant="secondary" asChild>
              <Link href="/dashboard">Guest progress</Link>
            </Button>
          )}
          <button
            className="rounded-md p-2 hover:bg-accent md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t bg-card px-4 py-3 md:hidden">
          {nav.map((group) => (
            <div key={group.label} className="py-2">
              <Link href={group.href} className="text-sm font-semibold" onClick={() => setMobileOpen(false)}>
                {group.label}
              </Link>
              <div className="ml-3 mt-1 space-y-1">
                {group.items?.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block text-sm text-muted-foreground"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <Link href="/dashboard" className="block py-2 text-sm font-semibold" onClick={() => setMobileOpen(false)}>
            Dashboard
          </Link>
        </div>
      )}
    </header>
  );
}
