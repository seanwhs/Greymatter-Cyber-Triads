import Link from "next/link";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { hunts } from "@/content/hunts";

export const metadata: Metadata = {
  title: "Threat Hunts",
  description: "Ten ATT&CK-mapped hunt hypotheses with data sources, queries, baselines and the false positives that decide whether a hunt is trustworthy.",
};

export default function HuntsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Badge variant="purple">Practice</Badge>
      <h1 className="mt-2 text-3xl font-extrabold">Threat Hunts</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        A hunt starts with a hypothesis, not a feed. Each card below names the behaviour, the data you need, the baseline that makes it trustworthy and the false positives that will show up first.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {hunts.map((h) => (
          <Card key={h.slug} className="h-full">
            <CardHeader>
              <CardTitle className="text-base">{h.title}</CardTitle>
              <CardDescription>{h.attack} · {h.tactic}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p><span className="font-semibold">Hypothesis:</span> {h.hypothesis}</p>
              <p><span className="font-semibold">Baseline first:</span> {h.baseline}</p>
              <div>
                <span className="font-semibold">Data sources:</span>
                <ul className="mt-1 list-disc pl-5 text-muted-foreground">
                  {h.dataSources.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </div>
              <div>
                <span className="font-semibold">Expect these false positives:</span>
                <ul className="mt-1 list-disc pl-5 text-muted-foreground">
                  {h.falsePositives.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </div>
              <p className="text-xs font-medium text-triad-purple">Success: {h.successCriteria}</p>
              <Link href={`/detections`} className="text-xs underline">Related detection recipes →</Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
