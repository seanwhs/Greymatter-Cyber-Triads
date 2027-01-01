import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Clock, Crosshair, Shield, RefreshCcw, Target, FlaskConical, MapPin, ListChecks } from "lucide-react";
import { allLessons, lessonBySlug, lessonsByTrack } from "@/content/lessons";
import { trackById } from "@/content/tracks";
import { quizByTopic } from "@/content/quiz";
import { attackById } from "@/content/attack";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { QuizBlock } from "@/components/lesson/quiz-block";
import { LessonActions } from "@/components/lesson/lesson-actions";

export function generateStaticParams() {
  return allLessons.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const lesson = lessonBySlug[slug];
  if (!lesson) return {};
  return { title: lesson.title, description: lesson.tagline };
}

const crossIcons = { red: Crosshair, blue: Shield, purple: RefreshCcw } as const;

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lesson = lessonBySlug[slug];
  if (!lesson) notFound();

  const track = trackById[lesson.track];
  const stage = track.stages[lesson.stage];
  const trackLessons = lessonsByTrack(lesson.track);
  const flatIdx = trackLessons.findIndex((l) => l.slug === lesson.slug);
  const prev = flatIdx > 0 ? trackLessons[flatIdx - 1] : null;
  const next = flatIdx < trackLessons.length - 1 ? trackLessons[flatIdx + 1] : null;
  const questions = quizByTopic[lesson.slug] ?? [];

  return (
    <article className="mx-auto max-w-4xl px-4 py-10">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
        <Link href="/tracks" className="hover:text-foreground">Tracks</Link> /
        <Link href={`/tracks/${lesson.track}`} style={{ color: track.color }} className="font-medium hover:underline">{track.name}</Link> /
        <span>Stage {lesson.stage + 1}: {stage.name}</span> /
        <span className="text-foreground">{lesson.title}</span>
      </nav>

      {/* Header */}
      <header className="mt-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={lesson.track}>{track.codename}</Badge>
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground"><Clock className="size-3.5" />{lesson.minutes} min</span>
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground"><Target className="size-3.5" />{questions.length} quiz questions</span>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">{lesson.title}</h1>
        <p className="mt-2 text-lg text-muted-foreground">{lesson.tagline}</p>
      </header>

      {/* Objectives */}
      <Card className="mt-8">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base"><MapPin className="size-4 text-triad-purple" /> Learning objectives</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <ul className="space-y-2">
            {lesson.objectives.map((o, i) => (
              <li key={i} className="flex gap-2 text-sm">
                <span className="mt-0.5 font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                {o}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Body */}
      <div className="mt-10 space-y-10">
        {lesson.sections.map((section, i) => (
          <section key={i}>
            <h2 className="text-xl font-bold tracking-tight">{section.h}</h2>
            <div className="mt-3 space-y-3">
              {section.p.map((para, j) => (
                <p key={j} className="leading-relaxed text-[15px] text-muted-foreground">{para}</p>
              ))}
            </div>
            {section.bullets && (
              <ul className="mt-4 space-y-2">
                {section.bullets.map((b, j) => (
                  <li key={j} className="flex gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full" style={{ background: track.color }} />
                    {b}
                  </li>
                ))}
              </ul>
            )}
            {section.table && (
              <div className="mt-5 overflow-x-auto rounded-lg border">
                <table className="w-full text-sm">
                  <thead className="bg-secondary/60">
                    <tr>
                      {section.table.head.map((h) => (
                        <th key={h} className="px-3 py-2 text-left font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row, r) => (
                      <tr key={r} className="border-t">
                        {row.map((cell, c) => (
                          <td key={c} className="px-3 py-2 text-muted-foreground">{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Key points */}
      <Card className="mt-10 border-triad-purple/40">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base"><ListChecks className="size-4 text-triad-purple" /> Key points</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <ul className="space-y-2">
            {lesson.keyPoints.map((kp, i) => (
              <li key={i} className="flex gap-2 text-sm">
                <span className="mt-0.5 text-triad-purple">◆</span>{kp}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* ATT&CK mapping */}
      {lesson.attack && (
        <Card className="mt-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">ATT&CK mapping</CardTitle>
            <CardDescription>Tactic: {lesson.attack.tactic} — techniques relevant to this lesson</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid gap-2 md:grid-cols-2">
              {lesson.attack.techniques.map(([id, label]) => (
                <div key={id} className="rounded-lg border p-3 text-sm">
                  <span className="font-mono text-xs text-triad-blue">{id}</span>
                  <div className="mt-0.5 font-medium">{attackById[id]?.name ?? label.split(" — ")[0]}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{label}</div>
                </div>
              ))}
            </div>
            <Link href="/reference/attack" className="mt-3 inline-block text-xs text-muted-foreground underline-offset-2 hover:underline">
              Browse the full technique catalog →
            </Link>
          </CardContent>
        </Card>
      )}

      {/* Cross-triad views */}
      <div className="mt-10">
        <h2 className="text-xl font-bold tracking-tight">The triad view</h2>
        <p className="mt-1 text-sm text-muted-foreground">What each side does with this lesson — the merging idea of the site.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {(["red", "blue", "purple"] as const).map((t) => {
            const text = lesson.cross[t];
            if (!text) return null;
            const Icon = crossIcons[t];
            const color = trackById[t].color;
            return (
              <Card key={t} className="border-t-2" style={{ borderTopColor: color }}>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2 text-sm font-bold" style={{ color }}>
                    <Icon className="size-4" /> {t.toUpperCase()}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Lab */}
      <Card className="mt-10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg"><FlaskConical className="size-5 text-triad-blue" /> Lab: {lesson.lab.title}</CardTitle>
          <CardDescription>{lesson.lab.brief}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold">Steps</h3>
            <ol className="mt-2 space-y-1.5">
              {lesson.lab.steps.map((s, i) => (
                <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                  <span className="font-mono text-xs">{i + 1}.</span>{s}
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-lg border bg-secondary/40 p-3 text-sm">
            <b>Artifact of record:</b> {lesson.lab.artifact}
          </div>
          <div>
            <h3 className="text-sm font-semibold">Grading rubric</h3>
            <ul className="mt-2 space-y-1.5">
              {lesson.lab.rubric.map((r, i) => (
                <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                  <span className="text-success">✓</span>{r}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-xs text-muted-foreground">
            Want it graded? Bring this artifact to a kata: <Link href="/katas" className="underline-offset-2 hover:underline">see the kata library</Link> for artifact-graded versions of these labs.
          </p>
        </CardContent>
      </Card>

      {/* Actions + flashcards */}
      <div className="mt-10">
        <LessonActions
          slug={lesson.slug}
          keyPoints={lesson.keyPoints}
          nextHref={next ? `/learn/${next.slug}` : undefined}
          nextLabel={next?.title}
        />
      </div>

      {/* Quiz */}
      {questions.length > 0 && (
        <div className="mt-10">
          <h2 className="mb-4 text-xl font-bold tracking-tight">Check yourself</h2>
          <QuizBlock topic={lesson.slug} questions={questions} />
        </div>
      )}

      <Separator className="my-10" />

      {/* Related */}
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Related lessons</h3>
          <ul className="mt-3 space-y-2">
            {lesson.related.filter((r) => lessonBySlug[r]).map((r) => {
              const rel = lessonBySlug[r];
              return (
                <li key={r}>
                  <Link href={`/learn/${r}`} className="group flex items-center gap-2 text-sm">
                    <span className="size-2 rounded-full" style={{ background: trackById[rel.track].color }} />
                    <span className="group-hover:underline">{rel.title}</span>
                    <span className="text-xs text-muted-foreground">({rel.track})</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="flex items-end justify-between gap-4">
          {prev && (
            <Link href={`/learn/${prev.slug}`} className="text-sm text-muted-foreground hover:text-foreground">
              ← {prev.title}
            </Link>
          )}
          {next && (
            <Link href={`/learn/${next.slug}`} className="text-right text-sm text-muted-foreground hover:text-foreground">
              {next.title} →
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
