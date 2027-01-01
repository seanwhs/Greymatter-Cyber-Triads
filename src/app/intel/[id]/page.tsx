import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { intelProfiles, profileById } from "@/content/intel";
import { detectionRecipes } from "@/content/detections";
import { lessonBySlug } from "@/content/lessons";
import { attackById } from "@/content/attack";

export function generateStaticParams() {
  return intelProfiles.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = profileById[id];
  return p
    ? { title: p.name, description: p.summary.slice(0, 150) + "…" }
    : {};
}

const motiveColors: Record<string, string> = {
  espionage: "#3b82f6",
  financial: "#f59e0b",
  disruption: "#ef4444",
  mixed: "#a855f7",
};

export default async function IntelDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = profileById[id];
  if (!p) notFound();
  const recipes = detectionRecipes.filter((r) => r.profiles.includes(p.id));
  const techNames = [...new Set(recipes.flatMap((r) => r.techniques))].slice(0, 12).map((tid) => ({
    id: tid,
    label: attackById[tid]?.name ?? "",
    known: !!attackById[tid],
  }));

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <Link href="/intel" className="text-sm text-muted-foreground hover:text-foreground">← Intel Library</Link>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-extrabold">{p.name}</h1>
        <Badge variant="outline" style={{ borderColor: motiveColors[p.motive], color: motiveColors[p.motive] }}>
          {p.motive}
        </Badge>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        {p.origin} · {p.active} · {p.aka.join(", ")}
      </p>
      <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{p.summary}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {p.sectors.map((s) => (
          <span key={s} className="rounded bg-secondary px-2 py-0.5 text-[11px] text-muted-foreground">{s}</span>
        ))}
      </div>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {p.surfaces.map((s) => (
          <Badge key={s} variant="secondary" className="text-[11px]">{s.replace("-", " & ")}</Badge>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {techNames.map((t) => (
          <Link
            key={t.id}
            href="/reference/attack"
            className="rounded bg-triad-blue/10 px-2 py-0.5 font-mono text-[11px] text-triad-blue hover:bg-triad-blue/20"
            title={t.known ? t.label : "See ATT&CK reference"}
          >
            {t.id} {t.label.split(" ").slice(0, 4).join(" ")}
          </Link>
        ))}
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>The chain they run</CardTitle>
          <CardDescription>Reconstructed from public reporting — the sequence, and where each step strains the defense.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {p.tradecraft.map((step, i) => (
            <div key={i} className="flex gap-4">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary font-mono text-xs">{i + 1}</div>
              <div>
                <div className="text-sm font-semibold">{step.phase}</div>
                <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">What catches them</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
              {p.detectionNotes.map((n, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-1 size-1.5 shrink-0 rounded-full bg-triad-blue" />
                  {n}
                </li>
              ))}
            </ul>
            {recipes.length > 0 && (
              <div className="mt-4 space-y-1.5">
                <div className="text-xs font-semibold text-foreground">Recipes for this profile:</div>
                {recipes.map((r) => (
                  <Link key={r.id} href={`/detections#${r.id}`} className="block text-xs text-triad-purple hover:underline">
                    → {r.name}
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Rehearse it, safely</CardTitle>
            <CardDescription>Authorized, marked, scoped — the triad way.</CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3 text-sm text-muted-foreground">
              {p.emulationPlan.map((step, i) => (
                <li key={i}>
                  <b className="text-foreground">{i + 1}.</b> {step}
                </li>
              ))}
            </ol>
            <div className="mt-4 rounded-lg border border-triad-purple/40 bg-triad-purple/5 p-3 text-xs leading-relaxed">
              <b>Why this profile matters: </b>{p.drillValue}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-lg">Study next</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {p.lessons.map((slug) => {
              const l = lessonBySlug[slug];
              return l ? (
                <Link key={slug} href={`/learn/${slug}`} className="rounded-md border px-2.5 py-1 text-xs hover:bg-accent">
                  {l.title} <span className="text-muted-foreground">· {l.track}</span>
                </Link>
              ) : null;
            })}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-lg">In the casebook</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {p.caseLinks.length > 0 ? p.caseLinks.map((c) => (
              <Link key={c} href="/casebook" className="rounded-md border px-2.5 py-1 text-xs hover:bg-accent">
                {c}
              </Link>
            )) : <span className="text-xs text-muted-foreground">No direct casebook entry yet — read the profiles' neighbours.</span>}
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 text-xs leading-relaxed text-muted-foreground">
        <b className="text-foreground">Public reporting:</b> {p.sources.join(" · ")}
        <p className="mt-1">
          Profile summaries condense attribution statements made by governments and industry; treat names and aliases
          as the reporting's claims, not court verdicts. Nothing here is an instruction — everything here is material
          for defenders rehearsing.
        </p>
      </div>
    </div>
  );
}
