import Link from "next/link";
import type { Metadata } from "next";
import { Milestone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { paths } from "@/content/paths";
import { lessonBySlug } from "@/content/lessons";
import { trackById } from "@/content/tracks";

export const metadata: Metadata = {
  title: "Role Paths",
  description: "Ordered journeys through the triad for the jobs people actually do.",
};

export default function PathsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Badge variant="purple">Curriculum</Badge>
      <h1 className="mt-2 text-3xl font-extrabold">Role paths</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        {paths.length} journeys for the jobs people actually do. Each step cites the lesson and why
        it earns its slot; every path ends in a milestone artifact you can show a hiring manager.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {paths.map((path) => (
          <Card key={path.slug} className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-xl">{path.name}</CardTitle>
              <CardDescription>{path.blurb}</CardDescription>
              <CardDescription className="text-xs">For: {path.audience}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto space-y-3">
              <ol className="space-y-1.5">
                {path.steps.map((step, i) => {
                  const lesson = lessonBySlug[step.ref];
                  if (!lesson) return null;
                  const color = trackById[lesson.track].color;
                  return (
                    <li key={step.ref} className="flex items-baseline gap-2 text-sm">
                      <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                      <span className="size-2 shrink-0 translate-y-0.5 rounded-full" style={{ background: color }} />
                      <Link href={`/learn/${lesson.slug}`} className="font-medium hover:underline">{lesson.title}</Link>
                    </li>
                  );
                })}
              </ol>
              <div className="flex items-start gap-2 rounded-lg border border-triad-purple/40 bg-triad-purple/5 p-3 text-xs">
                <Milestone className="mt-0.5 size-4 shrink-0 text-triad-purple" />
                <span><b>Milestone:</b> {path.milestone}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
