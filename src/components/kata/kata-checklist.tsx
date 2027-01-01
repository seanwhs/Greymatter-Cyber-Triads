"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, PartyPopper } from "lucide-react";
import { useProgress } from "@/hooks/use-progress";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const LS_PREFIX = "gm.triads.kata.";

export function KataChecklist({
  slug,
  deliverables,
}: {
  slug: string;
  deliverables: { id: string; label: string }[];
}) {
  const progress = useProgress();
  const [done, setDone] = useState<Record<string, boolean>>(() => {
    if (typeof window === "undefined") return {};
    try {
      return JSON.parse(window.localStorage.getItem(LS_PREFIX + slug) ?? "{}");
    } catch {
      return {};
    }
  });
  const [saved, setSaved] = useState(false);

  const doneCount = useMemo(() => deliverables.filter((d) => done[d.id]).length, [done, deliverables]);
  const complete = doneCount === deliverables.length;

  const toggle = (id: string) => {
    const next = { ...done, [id]: !done[id] };
    setDone(next);
    setSaved(false);
    try {
      window.localStorage.setItem(LS_PREFIX + slug, JSON.stringify(next));
    } catch {
      /* best-effort */
    }
  };

  const submit = async () => {
    const artifacts = deliverables.map((d) => ({ id: d.id, label: d.label, done: !!done[d.id] }));
    await progress.submitKata(slug, artifacts);
    setSaved(true);
  };

  return (
    <Card className="mt-8">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Deliverables checklist</CardTitle>
          <span className="text-sm text-muted-foreground">{doneCount}/{deliverables.length}</span>
        </div>
        <Progress value={(doneCount / deliverables.length) * 100} className="mt-2" />
      </CardHeader>
      <CardContent className="space-y-2">
        {deliverables.map((d) => (
          <button
            key={d.id}
            onClick={() => toggle(d.id)}
            className={cn(
              "flex w-full items-start gap-3 rounded-lg border p-3 text-left text-sm transition-colors",
              done[d.id] ? "border-success/60 bg-success/5" : "hover:bg-accent",
            )}
          >
            <span
              className={cn(
                "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded border",
                done[d.id] ? "border-success bg-success text-white" : "border-border",
              )}
            >
              {done[d.id] && <CheckCircle2 className="size-4" />}
            </span>
            <span className={done[d.id] ? "text-muted-foreground" : ""}>{d.label}</span>
          </button>
        ))}

        {complete && (
          <div className="rounded-lg border border-success/50 bg-success/10 p-3 text-sm font-medium text-success">
            <PartyPopper className="mr-1 inline size-4" /> All artifacts present. Submit to bank +25 XP
            {progress.guestMode ? " (guest — merges on sign-in)" : ""}.
          </div>
        )}

        <div className="flex items-center gap-3 pt-2">
          <Button onClick={submit} disabled={!complete}>Submit kata for approval</Button>
          {saved && complete && <span className="text-sm text-success">✓ Approved — +25 XP</span>}
          {saved && !complete && <span className="text-sm text-warning">Saved — incomplete checklists are recorded unapproved.</span>}
        </div>
        <p className="pt-1 text-xs text-muted-foreground">
          Self-graded by design: the checklist state is evidence of your honesty with yourself. The
          grader is your own standard — the rubric tells you what "done" means for each artifact.
        </p>
      </CardContent>
    </Card>
  );
}
