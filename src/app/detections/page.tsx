import Link from "next/link";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { detectionRecipes, difficultyLabels } from "@/content/detections";
import { telemetryById } from "@/content/telemetry";
import { profileById } from "@/content/intel";
import { lessonBySlug } from "@/content/lessons";
import { attackById } from "@/content/attack";

export const metadata: Metadata = {
  title: "Detection Recipes",
  description: "Twenty-eight written-out detection recipes: hypothesis, joins, pitfalls, FP budget and response sketch — the thinking behind rules, not paste-jobs.",
};

export default function DetectionsPage() {
  const tactics = [...new Set(detectionRecipes.map((r) => r.tactic))].sort();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Badge variant="blue">Library</Badge>
      <h1 className="mt-2 text-3xl font-extrabold">Detection Recipe Book</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        {detectionRecipes.length} recipes distilled from public rule commons and incident
        postmortems. Each is the full thought: the hypothesis, the events, the join that makes it
        work, where naive versions fail, the false-positive families to budget for, and the first
        response move. Write these in whatever query language you own — the logic is the product.
      </p>

      <div className="mt-6 flex flex-wrap gap-1.5">
        {tactics.map((t) => (
          <a key={t} href={`#t-${t.replace(/\s+/g, "-")}`} className="rounded-full border px-2.5 py-1 text-xs text-muted-foreground hover:border-foreground hover:text-foreground">
            {t} ({detectionRecipes.filter((r) => r.tactic === t).length})
          </a>
        ))}
      </div>

      {tactics.map((tactic) => (
        <section key={tactic} id={`t-${tactic.replace(/\s+/g, "-")}`} className="mt-10 scroll-mt-24">
          <h2 className="text-xl font-bold text-triad-blue">{tactic}</h2>
          <div className="mt-4 grid gap-5 lg:grid-cols-2">
            {detectionRecipes
              .filter((r) => r.tactic === tactic)
              .map((r) => (
                <Card key={r.id} id={r.id} className="scroll-mt-24">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-base">{r.name}</CardTitle>
                      <Badge variant={r.difficulty === 1 ? "success" : r.difficulty === 2 ? "secondary" : "destructive"} className="shrink-0 text-[10px]">
                        L{r.difficulty}
                      </Badge>
                    </div>
                    <CardDescription>{r.hypothesis}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Logic</div>
                      <ol className="mt-1 space-y-1 text-[13px] text-muted-foreground">
                        {r.logic.map((step, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="font-mono text-[11px] text-triad-blue">{i + 1}</span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>
                    <div className="rounded-lg bg-secondary/60 px-3 py-2 text-xs">
                      <b>The join:</b> {r.joins}
                    </div>
                    <div className="grid gap-2 text-xs text-muted-foreground md:grid-cols-2">
                      <div><b className="text-foreground">Pitfalls:</b> {r.pitfalls}</div>
                      <div><b className="text-foreground">FP budget:</b> {r.fpNotes}</div>
                    </div>
                    <div className="text-xs"><b className="text-foreground">First response move:</b> <span className="text-muted-foreground">{r.response}</span></div>
                    <div className="flex flex-wrap gap-1.5 border-t pt-3">
                      {r.techniques.map((t) => (
                        <Link key={t} href="/reference/attack" className="rounded bg-triad-blue/10 px-1.5 py-0.5 font-mono text-[11px] text-triad-blue hover:bg-triad-blue/20" title={attackById[t]?.name}>
                          {t}
                        </Link>
                      ))}
                      {r.sources.map((s) => (
                        <Link key={s} href="/reference/telemetry" className="rounded bg-secondary px-1.5 py-0.5 text-[11px] text-muted-foreground hover:text-foreground">
                          {telemetryById[s]?.name ?? s}
                        </Link>
                      ))}
                      {r.profiles.map((pid) => (
                        <Link key={pid} href={`/intel/${pid}`} className="rounded bg-triad-red/10 px-1.5 py-0.5 text-[11px] text-triad-red hover:bg-triad-red/20">
                          {profileById[pid]?.name ?? pid}
                        </Link>
                      ))}
                      {r.lesson && lessonBySlug[r.lesson] && (
                        <Link href={`/learn/${r.lesson}`} className="rounded bg-triad-purple/10 px-1.5 py-0.5 text-[11px] text-triad-purple hover:bg-triad-purple/20">
                          lesson ↗
                        </Link>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </section>
      ))}

      <Card className="mt-12">
        <CardHeader><CardTitle className="text-base">Difficulty legend</CardTitle></CardHeader>
        <CardContent className="grid gap-2 text-sm md:grid-cols-3">
          {[1, 2, 3].map((d) => (
            <div key={d} className="rounded-lg border p-3 text-xs">
              <b>L{d}:</b> <span className="text-muted-foreground">{difficultyLabels[d]}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Ship a rule? Prove it:{" "}
        <Link href="/playbooks/detection-regression-night" className="text-triad-purple underline underline-offset-4">
          run the regression night
        </Link>{" "}
        · Browse the sensors: <Link href="/reference/telemetry" className="text-triad-blue underline underline-offset-4">telemetry atlas</Link>
      </p>
    </div>
  );
}
