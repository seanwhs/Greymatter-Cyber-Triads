import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Crosshair, Shield, RefreshCcw, Clock, Target } from "lucide-react";
import { tracks, trackById } from "@/content/tracks";
import { lessonsByTrack } from "@/content/lessons";
import { quizByTopic } from "@/content/quiz";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Track } from "@/content/types";

const icons: Record<Track, typeof Crosshair> = { red: Crosshair, blue: Shield, purple: RefreshCcw };

export function generateStaticParams() {
  return tracks.map((t) => ({ track: t.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ track: string }> }): Promise<Metadata> {
  const { track } = await params;
  const t = tracks.find((x) => x.id === track);
  if (!t) return {};
  return { title: `${t.name} — ${t.codename}`, description: t.blurb };
}

export default async function TrackPage({ params }: { params: Promise<{ track: string }> }) {
  const { track } = await params;
  if (!["red", "blue", "purple"].includes(track)) notFound();
  const t = trackById[track as Track];
  const lessons = lessonsByTrack(t.id);
  const Icon = icons[t.id];
  const minutes = lessons.reduce((s, l) => s + l.minutes, 0);
  const questions = lessons.reduce((s, l) => s + (quizByTopic[l.slug]?.length ?? 0), 0);

  return (
    <div>
      <div className="border-b" style={{ background: `linear-gradient(180deg, ${t.color}14, transparent)` }}>
        <div className="mx-auto max-w-7xl px-4 py-14">
          <Badge variant={t.id}>{t.codename}</Badge>
          <h1 className="mt-3 flex items-center gap-3 text-4xl font-extrabold">
            <Icon className="size-8" style={{ color: t.color }} />
            {t.name}
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">{t.blurb}</p>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground"><b className="text-foreground">Promise:</b> {t.promise}</p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><Clock className="size-4" /> {Math.round(minutes / 60)}h {minutes % 60}m of lessons</span>
            <span className="inline-flex items-center gap-1.5"><Target className="size-4" /> {questions} quiz questions</span>
            <span className="inline-flex items-center gap-1.5"><Icon className="size-4" /> {lessons.length} lessons · 6 stages</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-12">
        {t.stages.map((stage) => (
          <section key={stage.id}>
            <div className="mb-4 flex items-baseline gap-3">
              <span className="flex size-7 items-center justify-center rounded-full text-xs font-bold" style={{ background: `${t.color}22`, color: t.color }}>
                {stage.id + 1}
              </span>
              <div>
                <h2 className="text-xl font-bold">{stage.name}</h2>
                <p className="text-sm text-muted-foreground">{stage.blurb}</p>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {lessons.filter((l) => l.stage === stage.id).map((lesson) => (
                <Card key={lesson.slug} className="group transition-colors hover:border-foreground/30">
                  <CardHeader className="pb-3">
                    <CardDescription className="font-mono text-[10px] uppercase tracking-wider">{lesson.slug}</CardDescription>
                    <CardTitle className="text-base leading-snug group-hover:underline">
                      <Link href={`/learn/${lesson.slug}`}>{lesson.title}</Link>
                    </CardTitle>
                    <CardDescription className="leading-snug">{lesson.tagline}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{lesson.minutes} min</span>
                      <span>{quizByTopic[lesson.slug]?.length ?? 0} questions</span>
                    </div>
                    <Button variant="secondary" size="sm" className="mt-3 w-full" asChild>
                      <Link href={`/learn/${lesson.slug}`}>Open lesson</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
