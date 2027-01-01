import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Ethics & Scope",
  description: "The safety framing of Greymatter Cyber Triads — conceptual tradecraft only.",
};

export default function EthicsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Badge variant="red">Mandatory reading</Badge>
      <h1 className="mt-2 text-3xl font-extrabold">Ethics, scope & the line</h1>
      <div className="mt-6 space-y-5 text-muted-foreground">
        <p className="leading-relaxed">
          Everything on this site is conceptual tradecraft for authorized work. Before you touch
          stage 2 of any track, read this page the way you'd read a rules-of-engagement document:
          ambiguity means no.
        </p>
        <Card>
          <CardHeader><CardTitle className="text-base">What this site teaches</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>✓ Engagement-process tradecraft: scoping, planning, logging, reporting, deconfliction.</p>
            <p>✓ Technique families as detection problems: what each behavior looks like in telemetry.</p>
            <p>✓ Phishing at campaign-design level: targets, scenarios, declared infrastructure, measurement.</p>
            <p>✓ Impairment as design-and-consequences: predicting telemetry effects, never executing them.</p>
            <p>✓ Defense, hunting and the loop — the majority of the curriculum by design.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">What this site will never teach</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>✗ Working bypass, evasion, or impairment code against named products.</p>
            <p>✗ Payload engineering, credential-theft tooling, or exploit development.</p>
            <p>✗ Attacks on systems you lack written authorization to touch — in a lab or anywhere.</p>
            <p>✗ Anything that produces real harm while teaching a concept: real data leaves, real systems break, real third parties are touched.</p>
          </CardContent>
        </Card>
        <p className="text-sm leading-relaxed">
          The non-negotiables: unauthorized access is criminal regardless of intent; your operator
          log is an evidence log; stop conditions end operations immediately; and when the defender
          can't confirm your activity, you stand down. If any exercise in your program can't run
          inside this framing, redesign the exercise — not the ethics.
        </p>
      </div>
    </div>
  );
}
