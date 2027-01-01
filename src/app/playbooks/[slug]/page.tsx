import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { playbooks, playbookBySlug, playbookKindLabels } from "@/content/playbooks";
import { lessonBySlug } from "@/content/lessons";

export function generateStaticParams() {
  return playbooks.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = playbookBySlug[slug];
  return p ? { title: p.name, description: p.brief.slice(0, 150) + "…" } : {};
}

export default async function PlaybookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = playbookBySlug[slug];
  if (!p) notFound();
  const totalMin = p.agenda.reduce((s, a) => s + a.minutes, 0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Link href="/playbooks" className="text-sm text-muted-foreground hover:text-foreground">← Playbooks</Link>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <Badge variant="purple">{playbookKindLabels[p.kind].label}</Badge>
        <Badge variant="secondary">{p.duration}</Badge>
      </div>
      <h1 className="mt-2 text-3xl font-extrabold">{p.name}</h1>
      <p className="mt-3 leading-relaxed text-muted-foreground">{p.brief}</p>
      <div className="mt-3 grid gap-2 text-sm md:grid-cols-2">
        <div className="rounded-lg border p-3"><b>Audience:</b> <span className="text-muted-foreground">{p.audience}</span></div>
        <div className="rounded-lg border p-3"><b>Participants:</b> <span className="text-muted-foreground">{p.participants}</span></div>
      </div>

      <Card className="mt-8">
        <CardHeader><CardTitle className="text-lg">Preparation</CardTitle></CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {p.prep.map((x) => (
              <li key={x} className="flex gap-2"><span className="mt-1 size-1.5 shrink-0 rounded-full bg-triad-blue" />{x}</li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-lg">Agenda</CardTitle>
          <p className="text-xs text-muted-foreground">Timed phases ({totalMin} min of room time — respect the clock; overrun kills the artifacts).</p>
        </CardHeader>
        <CardContent className="space-y-6">
          {p.agenda.map((a, i) => (
            <div key={a.phase} className="flex gap-4">
              <div className="w-24 shrink-0 text-right">
                <div className="font-mono text-xs text-triad-purple">{a.minutes}′</div>
                <div className="text-[11px] text-muted-foreground">phase {i + 1}</div>
              </div>
              <div className="flex-1 border-l-2 border-border pl-4">
                <div className="text-sm font-bold">{a.phase}</div>
                <ul className="mt-1 space-y-1 text-sm text-muted-foreground">
                  {a.actions.map((act) => <li key={act}>— {act}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Success looks like…</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            {p.successCriteria.map((c) => (
              <div key={c} className="flex gap-2"><span className="text-success">✓</span>{c}</div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Must-nots (observed failure modes)</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            {p.failureModes.map((c) => (
              <div key={c} className="flex gap-2"><span className="text-destructive">✗</span>{c}</div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader><CardTitle className="text-base">Artifacts this playbook leaves behind</CardTitle></CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {p.artifacts.map((a) => <Badge key={a} variant="secondary">{a}</Badge>)}
        </CardContent>
      </Card>

      <div className="mt-8 text-sm text-muted-foreground">
        <b className="text-foreground">Study first:</b>{" "}
        {p.lessons.map((l, i) => lessonBySlug[l] ? (
          <span key={l}>{i > 0 && " · "}
            <Link href={`/learn/${l}`} className="text-triad-purple hover:underline">{lessonBySlug[l].title}</Link>
          </span>
        ) : null)}
      </div>
    </div>
  );
}
