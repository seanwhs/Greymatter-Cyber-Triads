"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Flame } from "lucide-react";
import { signalCases } from "@/content/games";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export function SignalOrNoise() {
  const deck = useMemo(() => [...signalCases].sort(() => Math.random() - 0.5), []);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<"suspicious" | "benign" | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);

  const item = deck[idx];
  const finished = idx >= deck.length;

  const call = (v: "suspicious" | "benign") => {
    if (picked) return;
    setPicked(v);
    if (v === item.verdict) {
      setScore((s) => s + 1);
      setStreak((s) => {
        const ns = s + 1;
        setBest((b) => Math.max(b, ns));
        return ns;
      });
    } else {
      setStreak(0);
    }
  };

  if (finished) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Shift complete — {score}/{deck.length} correct calls, best streak {best}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            {score >= deck.length * 0.8
              ? "Sharp triage instincts — remember that real queues give you far less context than a full-width line."
              : "Review the 'why' lines: every call has a join (parent-child, baseline, first-seen) behind it. Single fields never convict."}
          </p>
          <Button className="mt-4" onClick={() => { setIdx(0); setPicked(null); setScore(0); setStreak(0); }}>
            <RotateCcw className="mr-1" /> New shift
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Event {idx + 1}/{deck.length}</CardTitle>
          <div className="flex items-center gap-2">
            {streak > 1 && <Badge variant="success"><Flame className="size-3" /> streak {streak}</Badge>}
            <Badge variant="secondary">{score} correct</Badge>
          </div>
        </div>
        <Progress value={(idx / deck.length) * 100} className="mt-2" />
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border bg-black/40 p-4">
          <code className="block break-all font-mono text-[13px] leading-relaxed text-emerald-300">{item.line}</code>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Button variant="outline" className="h-12 border-destructive/50 text-destructive hover:bg-destructive/10" onClick={() => call("suspicious")} disabled={!!picked}>
            🚩 Suspicious
          </Button>
          <Button variant="outline" className="h-12 border-success/50 text-success hover:bg-success/10" onClick={() => call("benign")} disabled={!!picked}>
            ✓ Benign
          </Button>
        </div>
        {picked && (
          <div className={cn("mt-4 rounded-lg border p-3 text-sm", picked === item.verdict ? "border-success bg-success/10" : "border-destructive bg-destructive/10")}>
            <b>{picked === item.verdict ? "Correct" : `Wrong — it was ${item.verdict}`}.</b> {item.why}
          </div>
        )}
        <div className="mt-4 flex justify-end">
          <Button onClick={() => { setIdx((i) => i + 1); setPicked(null); }} disabled={!picked}>
            {idx + 1 < deck.length ? "Next event" : "End shift"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
