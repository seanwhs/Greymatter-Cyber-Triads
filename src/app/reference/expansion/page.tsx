import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { expansionEntries } from "@/content/expansion";

export const metadata: Metadata = {
  title: "Detection patterns & hunts",
  description: "Detection patterns, hunt hypotheses and response checkpoints, each with what to watch and what to avoid.",
};

export default function ExpansionPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <Badge variant="purple">Reference</Badge>
      <h1 className="mt-2 text-3xl font-extrabold">Detection patterns &amp; hunts</h1>
      <p className="mt-2 text-muted-foreground">{expansionEntries.length} patterns, hypotheses and checkpoints, each with the trap that makes it fail.</p>
      <dl className="mt-8 grid gap-3 md:grid-cols-2">
        {expansionEntries.map((e) => (
          <div key={e.term} className="rounded-lg border bg-card p-4">
            <dt className="text-sm font-bold">{e.term}</dt>
            <dd className="mt-1 text-xs uppercase text-muted-foreground">{e.kind}</dd>
            <dd className="mt-2 text-sm text-muted-foreground">{e.summary}</dd>
            <dd className="mt-2 text-sm"><span className="font-semibold">Watch for:</span> {e.watchFor}</dd>
            <dd className="mt-2 text-xs text-muted-foreground">Avoid: {e.avoid}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
