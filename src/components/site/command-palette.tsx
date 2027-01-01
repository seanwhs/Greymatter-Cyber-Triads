"use client";

import { lazy, Suspense, useEffect, useState } from "react";
import { Search, Command } from "lucide-react";

const PaletteBody = lazy(() => import("./palette-body"));

/**
 * Global command palette: ⌘K / Ctrl+K (or "/") opens a fuzzy index over the
 * whole site — lessons, intel profiles, detection recipes, telemetry sources,
 * tactics & techniques, casebook, playbooks, notes, glossary and nav.
 * The heavy index module is lazy-loaded on first open so it costs nothing
 * until someone asks for it.
 */
export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [everOpened, setEverOpened] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
        setEverOpened(true);
      } else if (e.key === "Escape") {
        setOpen(false);
      } else if (e.key === "/" && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement)) {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag !== "SELECT" && !(e.target as HTMLElement | null)?.isContentEditable) {
          e.preventDefault();
          setOpen(true);
          setEverOpened(true);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        onClick={() => { setOpen(true); setEverOpened(true); }}
        className="hidden items-center gap-2 rounded-md border px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-accent hover:text-foreground lg:flex"
        aria-label="Open search palette"
      >
        <Search className="size-3.5" />
        Search
        <span className="flex items-center gap-0.5 rounded border bg-secondary px-1 py-0.5 font-mono text-[10px]">⌘K</span>
      </button>
      {open && everOpened && (
        <Suspense fallback={null}>
          <PaletteBody onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
