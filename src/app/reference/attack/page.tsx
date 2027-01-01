import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { attackTactics, attackTechniqueCount, attackCrosswalk } from "@/content/attack";

export const metadata: Metadata = {
  title: "ATT&CK Reference",
  description: "The technique catalog with telemetry notes — 15 tactics of the v19/v20 era, Stealth and Defense Impairment included, with the legacy crosswalk.",
};

export default function AttackReferencePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Badge variant="purple">Reference</Badge>
      <h1 className="mt-2 text-3xl font-extrabold">ATT&CK technique catalog</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        {attackTactics.length} tactics, {attackTechniqueCount} techniques, each with the note that
        matters to the defense: what it looks like in telemetry. The matrix evolves — always check
        the live current version when planning.
      </p>

      <Card className="mt-6 border-triad-purple/40">
        <CardHeader>
          <CardTitle className="text-base">What moved recently (ATT&amp;CK v19 → v20 era)</CardTitle>
          <CardDescription>
            v19 split the old Defense Evasion tactic into Stealth (TA0005 — concealment that leaves
            defenses intact) and the new Defense Impairment (TA0112 — breaking sensors, pipelines,
            trust). v20 put AI-adjacent behavior in Enterprise IDs (T1698/T1699 under Execution,
            T1700 via agents, T1685.007 impairment-by-poisoning, T1608.007 result poisoning).
            MITRE also shifted to agile releases between the April/October majors — pin your
            tooling to a version and schedule the re-map.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-1 text-xs md:grid-cols-2">
            {attackCrosswalk.map((c) => (
              <div key={c.from} className="flex items-center gap-2 rounded bg-secondary/60 px-2 py-1 font-mono">
                <span className="text-destructive/80 line-through">{c.from}</span> → <span className="text-success">{c.to}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Older labels still resolve on this page (marked as crosswalk entries). Deep dive:{" "}
            <Link href="/notes/attack-v19-v20" className="text-triad-purple underline underline-offset-4">
              ATT&amp;CK grew two tactics → remap without panic
            </Link>
          </p>
        </CardContent>
      </Card>
      <div className="mt-10 space-y-8">
        {attackTactics.map((tactic) => (
          <Card key={tactic.id} id={`t-${tactic.name.replace(/\s+/g, "-")}`} className="scroll-mt-24">
            <CardHeader>
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-muted-foreground">{tactic.id}</span>
                <CardTitle className="text-xl">{tactic.name}</CardTitle>
                <Badge variant="secondary" className="ml-auto">{tactic.techniques.length} techniques</Badge>
              </div>
              <CardDescription>{tactic.blurb}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto rounded-lg border">
                <table className="w-full text-sm">
                  <thead className="bg-secondary/60">
                    <tr>
                      <th className="px-3 py-2 text-left font-semibold">ID</th>
                      <th className="px-3 py-2 text-left font-semibold">Technique</th>
                      <th className="px-3 py-2 text-left font-semibold">Telemetry note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tactic.techniques.map(([id, name, note]) => (
                      <tr key={id} id={id} className="border-t scroll-mt-24">
                        <td className="px-3 py-2 font-mono text-xs text-triad-blue">{id}</td>
                        <td className="px-3 py-2 font-medium">{name}</td>
                        <td className="px-3 py-2 text-muted-foreground">{note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
