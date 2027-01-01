import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { attackTactics, attackTechniqueCount } from "@/content/attack";

export const metadata: Metadata = {
  title: "ATT&CK Reference",
  description: "The technique catalog with telemetry notes — the triad's shared language.",
};

export default function AttackReferencePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Badge variant="purple">Reference</Badge>
      <h1 className="mt-2 text-3xl font-extrabold">ATT&CK technique catalog</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        {attackTactics.length} tactics, {attackTechniqueCount} techniques, each with the note that
        matters to the defense: what it looks like in telemetry. IDs and names follow recent
        Enterprise versions — the matrix evolves, so check the live current version when planning.
      </p>
      <div className="mt-10 space-y-8">
        {attackTactics.map((tactic) => (
          <Card key={tactic.id}>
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
                      <tr key={id} className="border-t">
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
