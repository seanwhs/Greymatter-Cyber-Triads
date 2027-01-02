"use client";

import { useMemo, useState } from "react";
import { RotateCcw, ShieldAlert } from "lucide-react";
import { trifectaCases } from "@/content/games";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type Call = "allow" | "flag" | "block";

const CALL_STYLES: Record<Call, string> = {
  allow: "border-success bg-success/10 text-success",
  flag: "border-warning bg-warning/10 text-warning",
  block: "border-destructive bg-destructive/10 text-destructive",
};

function shuffle(n: number, seed: number) {
  const arr = Array.from({ length: n }, (_, i) => i);
  let s = seed;
  for (let i = n - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) % 2147483648;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function AgentLockdown() {
  const order = useMemo(() => shuffle(trifectaCases.length, 20270102), []);
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<Call | null>(null);
  const [correct, setCorrect] = useState(0);
  const idx = order[step];
  const tc = trifectaCases[idx];
  const finished = step >= trifectaCases.length;

  const call = (c: Call) => {
    if (picked !== null) return;
    setPicked(c);
    if (c === tc.verdict) setCorrect((x) => x + 1);
  };

  if (finished) {
    const verdict =
      correct >= 14 ? "Runtime warden: your trifecta instinct is load-bearing" :
      correct >= 11 ? "Solid triage — the baseline-vs-anomaly line is mostly yours" :
      correct >= 8 ? "A few arms race past you — reread the session record schema" :
      "Start with b-ai-runtime: the four-field session record makes every call here mechanical";
    return (
      <Card>
        <CardHeader>
          <CardTitle>Shift complete — {correct}/{trifectaCases.length} correct calls</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{verdict}.</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Every right call came from the same query: did untrusted content meet sensitive access and reach an external destination in this session?
          </p>
          <Button className="mt-4" onClick={() => { setStep(0); setPicked(null); setCorrect(0); }}>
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
          <CardTitle className="flex items-center gap-2 text-lg"><ShieldAlert className="size-4 text-triad-blue" /> Session {step + 1} / {trifectaCases.length}</CardTitle>
          <Badge variant="secondary">call it: allow · flag · block</Badge>
        </div>
        <Progress value={(step / trifectaCases.length) * 100} className="mt-2" />
      </CardHeader>
      <CardContent>
        <p className="rounded-lg border bg-secondary/40 p-4 font-mono text-sm leading-relaxed">{tc.line}</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {(["allow", "flag", "block"] as Call[]).map((c) => (
            <button
              key={c}
              onClick={() => call(c)}
              disabled={picked !== null}
              className={cn(
                "rounded-lg border p-3 text-sm font-semibold capitalize transition-colors",
                picked === null && "hover:border-primary/60 hover:bg-accent",
                picked !== null && c === tc.verdict && CALL_STYLES[c],
                picked !== null && picked === c && c !== tc.verdict && "border-destructive bg-destructive/10 line-through",
                picked !== null && picked !== c && c !== tc.verdict && "opacity-40",
              )}
            >
              {c}
            </button>
          ))}
        </div>
        {picked !== null && (
          <p className={cn("mt-3 rounded-lg border p-3 text-xs text-muted-foreground", picked === tc.verdict ? "border-success/40 bg-success/5" : "border-destructive/40 bg-destructive/5")}>
            <b>{picked === tc.verdict ? "Correct: " : `The call was ${tc.verdict}: `}</b>{tc.why}
          </p>
        )}
        <div className="mt-4 flex justify-end">
          <Button onClick={() => { setStep((s) => s + 1); setPicked(null); }} disabled={picked === null}>
            {step + 1 < trifectaCases.length ? "Next session" : "Shift results"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
