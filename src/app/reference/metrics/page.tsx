import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { metrics } from "@/content/metrics";

export const metadata: Metadata = {
  title: "Metrics",
  description: "The four SOC metrics that decide whether your detection program is working: MTTD, MTTR, ATT&CK coverage and triage load.",
};

export default function MetricsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <Badge variant="purple">Reference</Badge>
      <h1 className="mt-2 text-3xl font-extrabold">Metrics</h1>
      <p className="mt-2 text-muted-foreground">Four numbers, each with a formula and the trap that makes it lie.</p>
      <dl className="mt-8 grid gap-3 md:grid-cols-2">
        {metrics.map((m) => (
          <div key={m.name} className="rounded-lg border bg-card p-4">
            <dt className="text-sm font-bold">{m.name}</dt>
            <dd className="mt-1 text-sm text-muted-foreground"><span className="font-mono">{m.formula}</span></dd>
            <dd className="mt-2 text-sm text-muted-foreground">{m.why}</dd>
            <dd className="mt-2 text-xs text-muted-foreground">Pitfall: {m.pitfall}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
