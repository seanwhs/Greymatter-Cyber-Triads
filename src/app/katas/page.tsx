import Link from "next/link";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { katas } from "@/content/katas";
import { trackById } from "@/content/tracks";

export const metadata: Metadata = {
  title: "Katas",
  description: "Artifact-graded practice exercises — graded on what you produce, not opinions you hold.",
};

export default function KatasPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <Badge variant="purple">Practice</Badge>
      <h1 className="mt-2 text-3xl font-extrabold">Katas — graded on artifacts</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Each kata defines deliverables as a checklist. Mark each artifact done honestly — the
        full checklist earns +25 XP and approval. The point is producing evidence, not feeling
        productive: plans, manifests, timelines, matrices, tickets.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {katas.map((k) => {
          const track = trackById[k.track];
          return (
            <Card key={k.slug} className="flex flex-col">
              <CardHeader className="pb-3">
                <Badge variant={k.track}>{track.name}</Badge>
                <CardTitle className="mt-2 text-lg leading-snug">{k.title}</CardTitle>
                <CardDescription className="line-clamp-3">{k.scenario}</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto pt-0">
                <div className="mb-3 flex flex-wrap gap-1">
                  {k.skills.map((s) => (
                    <Badge key={s} variant="secondary" className="text-[10px]">{s}</Badge>
                  ))}
                </div>
                <div className="text-xs text-muted-foreground">{k.deliverables.length} deliverables</div>
                <Button variant="secondary" size="sm" className="mt-3 w-full" asChild>
                  <Link href={`/katas/${k.slug}`}>Open kata</Link>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
