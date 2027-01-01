"use client";

import Link from "next/link";
import { useState } from "react";
import { RotateCcw, Crosshair } from "lucide-react";
import { attributorCards } from "@/content/games";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export function AttributionLab() {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [hits, setHits] = useState(0);
  const card = attributorCards[idx];
  const finished = idx >= attributorCards.length;

  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === card.best) setHits((h) => h + 1);
  };

  if (finished) {
    const rank =
      hits >= 11 ? "Intel lead material — you're reading clusters, not names" :
      hits >= 8 ? "Solid analyst: patterns over brands" :
      hits >= 5 ? "Getting there — study the profiles' chain sections" :
      "The Intel Library is free. The habits aren't.";
    return (
      <Card>
        <CardHeader>
          <CardTitle>Session complete — {hits}/{attributorCards.length} aligned</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{rank}. Real attribution is confidence over evidence chains — this drill builds the pattern literacy under it. Review misses in the Intel Library; every card&apos;s best profile has a link.</p>
          <Button className="mt-4" onClick={() => { setIdx(0); setPicked(null); setHits(0); }}>
            <RotateCcw className="mr-1" /> New set
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg"><Crosshair className="size-4 text-triad-red" /> Fragment {idx + 1} / {attributorCards.length} — which profile?</CardTitle>
          <Badge variant="red">{hits} aligned</Badge>
        </div>
        <Progress value={(idx / attributorCards.length) * 100} className="mt-2" />
      </CardHeader>
      <CardContent>
        <p className="rounded-lg border bg-secondary/40 p-4 font-mono text-[13px] leading-relaxed">{card.cluster}</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {card.options.map((opt, i) => (
            <button
              key={opt.id}
              onClick={() => pick(i)}
              disabled={picked !== null}
              className={cn(
                "rounded-lg border p-3 text-left text-sm font-medium transition-colors",
                picked === null && "hover:border-primary/60 hover:bg-accent",
                picked !== null && i === card.best && "border-success bg-success/10",
                picked !== null && picked === i && i !== card.best && "border-destructive bg-destructive/10",
                picked !== null && picked !== i && i !== card.best && "opacity-50",
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
        {picked !== null && (
          <div className="mt-4 space-y-2">
            <div className={cn("rounded-lg border p-3 text-sm", picked === card.best ? "border-success bg-success/5" : "border-destructive bg-destructive/5")}>
              <b>{picked === card.best ? "Aligned. " : "Mismatch. "}</b>
              <span className="text-muted-foreground">{card.why}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Correct profile: <Link className="font-semibold text-triad-blue hover:underline" href={`/intel/${card.options[card.best].id}`}>{card.options[card.best].label} → read the chain + detection notes</Link>
            </p>
          </div>
        )}
        <div className="mt-4 flex justify-end">
          <Button onClick={() => { setIdx((i) => i + 1); setPicked(null); }} disabled={picked === null}>
            {idx + 1 < attributorCards.length ? "Next fragment" : "Results"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
