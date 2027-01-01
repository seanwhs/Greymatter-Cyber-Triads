"use client";

import { useState } from "react";
import { CheckCircle2, Layers, RotateCcw } from "lucide-react";
import { useProgress } from "@/hooks/use-progress";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Mark-complete button + flashcard toggle, wired to the progress store. */
export function LessonActions({
  slug,
  keyPoints,
  nextHref,
  nextLabel,
}: {
  slug: string;
  keyPoints: string[];
  nextHref?: string;
  nextLabel?: string;
}) {
  const progress = useProgress();
  const done = progress.isLessonDone(slug);
  const [showCards, setShowCards] = useState(false);
  const [flipped, setFlipped] = useState<number | null>(null);

  const mark = async () => {
    if (!done) await progress.markLesson(slug);
  };

  return (
    <div className="space-y-4">
      {showCards && (
        <div className="rounded-xl border bg-card p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-semibold">
              <Layers className="size-4 text-triad-purple" /> Flashcards — tap to flip
            </h3>
            <span className="text-xs text-muted-foreground">{keyPoints.length} cards</span>
          </div>
          <div className="grid gap-2 md:grid-cols-2">
            {keyPoints.map((kp, i) => (
              <button
                key={i}
                onClick={() => setFlipped(flipped === i ? null : i)}
                className={cn(
                  "rounded-lg border p-3 text-left text-sm transition-colors",
                  flipped === i ? "border-triad-purple/60 bg-triad-purple/10" : "hover:bg-accent",
                )}
              >
                <span className="mr-2 font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                {flipped === i ? <span className="text-muted-foreground">→ tap to hide</span> : <span>Recall point {i + 1}…</span>}
                {flipped === i && <div className="mt-1 font-medium">{kp}</div>}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 rounded-xl border bg-card p-4">
        <Button onClick={mark} variant={done ? "secondary" : "default"} disabled={done}>
          {done ? <><CheckCircle2 className="mr-1 text-success" /> Lesson complete (+15 XP)</> : "Mark lesson complete"}
        </Button>
        <Button variant="outline" onClick={() => setShowCards((v) => !v)}>
          {showCards ? <RotateCcw className="mr-1" /> : <Layers className="mr-1" />}
          {showCards ? "Hide flashcards" : "Flashcards"}
        </Button>
        {done && nextHref && (
          <Button variant="ghost" asChild>
            <a href={nextHref}>Next: {nextLabel} →</a>
          </Button>
        )}
        {progress.guestMode && (
          <span className="text-xs text-muted-foreground">
            Guest mode — progress is saved in your browser and merges when you sign in.
          </span>
        )}
      </div>
    </div>
  );
}
