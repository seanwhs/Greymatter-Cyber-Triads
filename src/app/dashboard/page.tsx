"use client";

import Link from "next/link";
import { useState } from "react";
import { Zap, Award, BookOpen, ArrowRight, Sparkles } from "lucide-react";
import { tracks } from "@/content/tracks";
import { allLessons } from "@/content/lessons";
import { katas } from "@/content/katas";
import { badges } from "@/content/badges";
import { useProgress } from "@/hooks/use-progress";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Show, SignInButton } from "@clerk/nextjs";

const clerkEnabled = !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
const trackColors = { red: "#ef4444", blue: "#3b82f6", purple: "#a855f7" };

export default function DashboardPage() {
  const progress = useProgress();
  const [mergeNote, setMergeNote] = useState<string | null>(null);

  const nextLesson = allLessons.find((l) => !progress.isLessonDone(l.slug));
  const nextKata = katas.find((k) => !progress.isKataApproved(k.slug));

  const suggest = nextLesson
    ? { label: nextLesson.title, href: `/learn/${nextLesson.slug}`, note: `Next open lesson — ${nextLesson.track} track, stage ${nextLesson.stage + 1}` }
    : nextKata
      ? { label: nextKata.title, href: `/katas/${nextKata.slug}`, note: "All lessons open — next unapproved kata" }
      : { label: "You've closed the loop", href: "/casebook", note: "Everything open is done. Go read the casebook like a professional." };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="purple">Your progress</Badge>
          <h1 className="mt-2 text-3xl font-extrabold">
            {progress.authed && progress.handle ? `Operator ${progress.handle}` : "Operator console"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {progress.authed
              ? "Synced to your account."
              : clerkEnabled
                ? "Guest mode — progress lives in this browser. Sign in to sync and appear on the leaderboard."
                : "Guest mode (Clerk not configured) — progress lives in this browser and in the server's demo store."}
          </p>
        </div>
        {clerkEnabled && (
          <Show when="signed-out">
            <SignInButton mode="modal">
              <Button>Sign in to sync</Button>
            </SignInButton>
          </Show>
        )}
      </div>

      {/* XP + level */}
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2"><Zap className="size-5 text-warning" /> {progress.xp} XP</CardTitle>
            <CardDescription>
              Level: <b className="text-foreground">{progress.levelName}</b>
              {progress.levelNext !== null && ` — ${progress.levelNext - progress.xp} XP to next level`}
              {progress.levelNext === null && " — maxed out. The loop thanks you."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={progress.levelPct} />
            <div className="mt-4 grid grid-cols-3 gap-3 text-center text-sm">
              <div className="rounded-lg border p-2">
                <div className="font-bold">{progress.facts.completedLessons.length}<span className="text-muted-foreground">/54</span></div>
                <div className="text-xs text-muted-foreground">lessons · +15 each</div>
              </div>
              <div className="rounded-lg border p-2">
                <div className="font-bold">{progress.facts.passedQuizTopics.length}<span className="text-muted-foreground">/54</span></div>
                <div className="text-xs text-muted-foreground">quizzes passed · +10 each</div>
              </div>
              <div className="rounded-lg border p-2">
                <div className="font-bold">{progress.facts.approvedKatas.length}<span className="text-muted-foreground">/12</span></div>
                <div className="text-xs text-muted-foreground">katas · +25 each</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base"><Sparkles className="size-4 text-triad-purple" /> Next best action</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">{suggest.note}</p>
            <Button size="sm" className="mt-2 w-full" asChild>
              <Link href={suggest.href}>{suggest.label} <ArrowRight className="ml-1 size-4" /></Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Track progress */}
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {tracks.map((t) => {
          const p = progress.trackProgress(t.id);
          return (
            <Card key={t.id}>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center justify-between text-base">
                  <Link href={`/tracks/${t.id}`} className="hover:underline" style={{ color: t.color }}>{t.name}</Link>
                  <span className="text-sm text-muted-foreground">{p.done}/{p.total}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Progress value={p.pct} indicatorColor={t.color} />
                <p className="mt-2 text-xs text-muted-foreground">
                  {p.pct === 100 ? "Track complete ✓" : `${p.total - p.done} lessons to go`}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Badges */}
      <Card className="mt-6">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base"><Award className="size-4 text-warning" /> Badges ({progress.badges.length}/{badges.length})</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {badges.map((b) => {
            const earned = progress.badges.includes(b.id);
            return (
              <div key={b.id} className={`rounded-lg border p-3 text-sm ${earned ? "border-warning/50 bg-warning/5" : "opacity-50"}`}>
                <div className="font-semibold">{earned ? "🏆" : "🔒"} {b.name}</div>
                <div className="mt-0.5 text-xs text-muted-foreground">{b.how}</div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Library nudge */}
      <Card className="mt-6">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base"><Sparkles className="size-4 text-triad-purple" /> From the library</CardTitle>
          <CardDescription>Where the curriculum hands off to the working shelf.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {[
            { href: "/intel", label: "Pick a threat profile" },
            { href: "/detections", label: "Steal a detection recipe" },
            { href: "/reference/telemetry", label: "Check your sensor map" },
            { href: "/playbooks", label: "Run a drill playbook" },
            { href: "/games/attributor", label: "Play Attribution Lab" },
            { href: "/games/budget", label: "Play Breach Budget" },
            { href: "/notes", label: "Read a field note" },
            { href: "/resources", label: "Career compass" },
          ].map((l) => (
            <Link key={l.href} href={l.href} className="rounded-md border px-2.5 py-1.5 text-xs hover:bg-accent">{l.label} →</Link>
          ))}
        </CardContent>
      </Card>

      {/* Leaderboard link */}
      <Card className="mt-6">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base"><BookOpen className="size-4 text-triad-blue" /> Community</CardTitle>
          <CardDescription>XP is derived server-side and never client-supplied — the leaderboard is honest by construction.</CardDescription>
        </CardHeader>
        <CardContent className="flex gap-2">
          <Button variant="outline" asChild><Link href="/leaderboard">View leaderboard →</Link></Button>
          {mergeNote && <span className="text-sm text-success">{mergeNote}</span>}
        </CardContent>
      </Card>
    </div>
  );
}
