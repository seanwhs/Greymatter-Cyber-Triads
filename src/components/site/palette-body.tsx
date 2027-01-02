"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { allLessons } from "@/content/lessons";
import { katas } from "@/content/katas";
import { intelProfiles } from "@/content/intel";
import { detectionRecipes } from "@/content/detections";
import { telemetrySources } from "@/content/telemetry";
import { attackTactics } from "@/content/attack";
import { casebook } from "@/content/casebook";
import { playbooks } from "@/content/playbooks";
import { fieldNotes } from "@/content/notes";
import { glossary } from "@/content/glossary";

interface Entry { label: string; sub: string; href: string; group: string }

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const GROUP_ORDER = ["Pages", "Tracks & lessons", "Katas", "Intel library", "Detection recipes", "Telemetry", "ATT&CK", "Casebook", "Playbooks", "Field notes", "Glossary"];

function buildIndex(): Entry[] {
  const nav: Entry[] = [
    { label: "Home", sub: "greymatter home", href: "/", group: "Pages" },
    { label: "Tracks", sub: "red · blue · purple", href: "/tracks", group: "Pages" },
    { label: "Daily drill", sub: "5 questions a day · streaks", href: "/daily", group: "Pages" },
    { label: "Quiz arena", sub: "440+ questions", href: "/quiz", group: "Pages" },
    { label: "Dashboard", sub: "your progress", href: "/dashboard", group: "Pages" },
    { label: "Leaderboard", sub: "triad rankings", href: "/leaderboard", group: "Pages" },
    { label: "Games", sub: "eight judgment drills", href: "/games", group: "Pages" },
    { label: "SOC calculators", sub: "queue · coverage · AI · PQC · debt", href: "/tools", group: "Pages" },
    { label: "Role paths", sub: "career journeys", href: "/paths", group: "Pages" },
    { label: "Threat intel library", sub: "18 documented profiles", href: "/intel", group: "Pages" },
    { label: "Detection recipes", sub: "the recipe book", href: "/detections", group: "Pages" },
    { label: "Telemetry atlas", sub: "sensor map", href: "/reference/telemetry", group: "Pages" },
    { label: "Casebook", sub: "documented intrusions", href: "/casebook", group: "Pages" },
    { label: "Drill playbooks", sub: "runnable exercises", href: "/playbooks", group: "Pages" },
    { label: "Field notes", sub: "program essays", href: "/notes", group: "Pages" },
    { label: "Career compass", sub: "certs · ranges · reading", href: "/resources", group: "Pages" },
    { label: "ATT&CK reference", sub: "tactics & techniques", href: "/reference/attack", group: "Pages" },
    { label: "Glossary", sub: "triad vocabulary", href: "/reference/glossary", group: "Pages" },
    { label: "Ethics & RoE", sub: "the charter", href: "/ethics", group: "Pages" },
    { label: "About", sub: "why the triad", href: "/about", group: "Pages" },
  ];
  return [
    ...nav,
    ...allLessons.map((l) => ({ label: l.title, sub: `${l.track} track · stage ${l.stage + 1} · ${l.minutes} min`, href: `/learn/${l.slug}`, group: "Tracks & lessons" })),
    ...katas.map((k) => ({ label: k.title, sub: `${k.track} kata`, href: `/katas/${k.slug}`, group: "Katas" })),
    ...intelProfiles.map((p) => ({ label: p.name, sub: p.origin, href: `/intel/${p.id}`, group: "Intel library" })),
    ...detectionRecipes.map((r) => ({ label: r.name, sub: `${r.tactic} · L${r.difficulty}`, href: `/detections#${r.id}`, group: "Detection recipes" })),
    ...telemetrySources.map((t) => ({ label: t.name, sub: `${t.surface} · ${t.tier}`, href: `/reference/telemetry#${t.id}`, group: "Telemetry" })),
    ...attackTactics.map((t) => ({ label: t.name, sub: `${t.id} tactic`, href: `/reference/attack#t-${t.name.replace(/\s+/g, "-")}`, group: "ATT&CK" })),
    ...attackTactics.flatMap((t) => t.techniques.map(([id, name]) => ({ label: `${id} ${name}`, sub: t.name, href: `/reference/attack#${id}`, group: "ATT&CK" }))),
    ...casebook.map((c) => ({ label: c.name, sub: String(c.year), href: `/casebook#${slug(c.name)}`, group: "Casebook" })),
    ...playbooks.map((p) => ({ label: p.name, sub: p.kind.replace("-", " "), href: `/playbooks/${p.slug}`, group: "Playbooks" })),
    ...fieldNotes.map((n) => ({ label: n.title, sub: `${n.minutes} min read`, href: `/notes/${n.slug}`, group: "Field notes" })),
    ...glossary.map((g) => ({ label: g.term, sub: g.def.slice(0, 80) + "…", href: `/reference/glossary#${slug(g.term)}`, group: "Glossary" })),
  ];
}

export default function PaletteBody({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const index = useMemo(buildIndex, []);

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return index.slice(0, 0);
    const scored = index
      .map((e) => {
        const label = e.label.toLowerCase();
        const sub = e.sub.toLowerCase();
        let score = 0;
        if (label === query) score = 100;
        else if (label.startsWith(query)) score = 80;
        else if (label.split(/\s+/).some((w) => w.startsWith(query))) score = 60;
        else if (label.includes(query)) score = 40;
        else if (sub.includes(query)) score = 20;
        return { e, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score || GROUP_ORDER.indexOf(a.e.group) - GROUP_ORDER.indexOf(b.e.group))
      .slice(0, 24);
    return scored.map((x) => x.e);
  }, [q, index]);

  useEffect(() => { setSel(0); }, [q]);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
      if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
      if (e.key === "Enter" && results[sel]) { onClose(); router.push(results[sel].href); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [results, sel, onClose, router]);

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-idx="${sel}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  const grouped = useMemo(() => {
    const m = new Map<string, { e: Entry; i: number }[]>();
    results.forEach((e, i) => {
      const arr = m.get(e.group) ?? [];
      arr.push({ e, i });
      m.set(e.group, arr);
    });
    return GROUP_ORDER.filter((g) => m.has(g)).map((g) => ({ group: g, items: m.get(g)! }));
  }, [results]);

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 p-4 pt-[12vh] backdrop-blur-sm" onMouseDown={onClose} role="dialog" aria-modal="true" aria-label="Site search">
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border bg-card shadow-2xl"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b px-4">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search lessons, profiles, recipes, techniques, terms…"
            className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground"
          />
          <kbd className="rounded border bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">esc</kbd>
        </div>
        <div ref={listRef} className="max-h-[55vh] overflow-y-auto p-2">
          {q.trim() === "" && (
            <p className="p-6 text-center text-xs text-muted-foreground">
              Type to search everything: 76 lessons, 18 intel profiles, recipes, telemetry, ATT&amp;CK IDs, terms.
            </p>
          )}
          {q.trim() !== "" && results.length === 0 && (
            <p className="p-6 text-center text-xs text-muted-foreground">No matches. Try a technique ID (T1055), an actor, a term.</p>
          )}
          {grouped.map(({ group, items }) => (
            <div key={group} className="mb-1">
              <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{group}</div>
              {items.map(({ e, i }) => (
                <button
                  key={e.href + i}
                  data-idx={i}
                  onMouseEnter={() => setSel(i)}
                  onClick={() => { onClose(); router.push(e.href); }}
                  className={`flex w-full items-baseline justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm ${i === sel ? "bg-accent" : ""}`}
                >
                  <span className="truncate font-medium">{e.label}</span>
                  <span className="shrink-0 text-[11px] text-muted-foreground">{e.sub}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
        <div className="border-t px-4 py-2 text-[10px] text-muted-foreground">
          ↑↓ navigate · ⏎ open · {results.length > 0 ? `${results.length} results` : "search everything"}
        </div>
      </div>
    </div>
  );
}
