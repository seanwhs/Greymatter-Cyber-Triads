import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap, Crosshair, Shield, RefreshCcw, Trophy, Target, Layers, Eye, Database, FileText, Radar } from "lucide-react";
import { tracks } from "@/content/tracks";
import { allLessons, totalMinutes } from "@/content/lessons";
import { allQuiz } from "@/content/quiz";
import { katas } from "@/content/katas";
import { casebook } from "@/content/casebook";
import { glossary } from "@/content/glossary";
import { attackTechniqueCount } from "@/content/attack";
import { intelProfiles } from "@/content/intel";
import { detectionRecipes } from "@/content/detections";
import { telemetrySources } from "@/content/telemetry";
import { playbooks } from "@/content/playbooks";
import { fieldNotes } from "@/content/notes";
import { TriadLoop } from "@/components/site/triad-loop";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const trackIcons = { red: Crosshair, blue: Shield, purple: RefreshCcw } as const;

export default function HomePage() {
  const stats = [
    { label: "Lessons", value: allLessons.length, icon: GraduationCap },
    { label: "Quiz questions", value: allQuiz.length, icon: Target },
    { label: "ATT&CK techniques", value: attackTechniqueCount, icon: Layers },
    { label: "Katas", value: katas.length, icon: BookOpen },
    { label: "Case studies", value: casebook.length, icon: BookOpen },
    { label: "Threat profiles", value: intelProfiles.length, icon: Radar },
    { label: "Detection recipes", value: detectionRecipes.length, icon: FileText },
    { label: "Telemetry sources", value: telemetrySources.length, icon: Database },
    { label: "Glossary terms", value: glossary.length, icon: Layers },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 text-center md:py-28">
          <Badge variant="purple" className="mb-4">
            Conceptual tradecraft · RoE-framed · detection-first
          </Badge>
          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight md:text-6xl">
            One school for <span className="triad-gradient">red, blue & purple</span> cyber teams
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
            Attack like the adversary, defend like an engineer, and close the loop that turns
            every engagement into durable coverage. {allLessons.length} lessons, {allQuiz.length} questions,{" "}
            {katas.length} artifact-graded katas — plus a working library — {intelProfiles.length} threat profiles,{" "}
            {detectionRecipes.length} detection recipes, a {telemetrySources.length}-source telemetry atlas, {playbooks.length} runnable drill
            playbooks — all organized around one idea: <span className="text-foreground">the loop</span>.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" asChild>
              <Link href="/tracks">Start learning <ArrowRight className="ml-1" /></Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/daily">Daily drill — 5 questions a day</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/quiz">Enter the quiz arena</Link>
            </Button>
            <Button size="lg" variant="ghost" asChild>
              <Link href="/about">Why the triad?</Link>
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Runs in guest mode — no signup needed. Sign in to sync progress to Neon Postgres.
          </p>
        </div>
      </section>

      {/* Loop diagram + pitch */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="rounded-2xl border bg-card p-6">
            <TriadLoop />
          </div>
          <div>
            <h2 className="text-3xl font-bold">The closed feedback loop</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Three silos produce three impressive reports and zero improvements. The triad
              produces one shared object: a joined timeline with coverage scores, which red reads
              as tradecraft, blue reads as backlog, and purple reads as the next simulation.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex gap-3"><span className="mt-1 size-2 shrink-0 rounded-full bg-triad-red" /><span><b>Red</b> executes authorized adversary chains and logs every action: UTC, technique ID, artifact, expected telemetry.</span></li>
              <li className="flex gap-3"><span className="mt-1 size-2 shrink-0 rounded-full bg-triad-blue" /><span><b>Blue</b> owns telemetry, detections and response — and consumes red's evidence as labeled tuning data.</span></li>
              <li className="flex gap-3"><span className="mt-1 size-2 shrink-0 rounded-full bg-triad-purple" /><span><b>Purple</b> owns the protocol: hypothesize → simulate → inspect → engineer → retest, with a coverage score of 0–4 per technique.</span></li>
            </ul>
            <div className="mt-6 flex gap-3">
              <Button variant="outline" asChild><Link href="/tracks/purple">Explore the loop</Link></Button>
            </div>
          </div>
        </div>
      </section>

      {/* Tracks */}
      <section className="border-y bg-card/40 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center text-3xl font-bold">Three tracks, one discipline</h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-muted-foreground">
            6 stages and 25+ lessons per track, each lesson carrying cross-triad views and an
            artifact-graded lab.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {tracks.map((track) => {
              const Icon = trackIcons[track.id];
              return (
                <Card key={track.id} className="relative overflow-hidden">
                  <div className="absolute inset-x-0 top-0 h-1" style={{ background: track.color }} />
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Icon className="size-5" style={{ color: track.color }} />
                      <CardTitle>{track.name}</CardTitle>
                    </div>
                    <CardDescription>{track.codename}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">{track.blurb}</p>
                    <ul className="mt-4 space-y-1.5">
                      {track.stages.slice(0, 6).map((s) => (
                        <li key={s.id} className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span className="size-1.5 rounded-full" style={{ background: track.color }} />
                          {s.name}
                        </li>
                      ))}
                    </ul>
                    <Button variant="outline" className="mt-5 w-full" asChild>
                      <Link href={`/tracks/${track.id}`}>Open track <ArrowRight className="ml-1 size-4" /></Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-9">
          {stats.map((s) => (
            <Card key={s.label} className="p-4 text-center">
              <s.icon className="mx-auto size-5 text-triad-purple" />
              <div className="mt-2 text-2xl font-extrabold">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </Card>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-muted-foreground">
          ~{Math.round(totalMinutes / 60)} hours of core curriculum · every lesson self-contained, zero prerequisites
        </p>
      </section>

      {/* Library */}
      <section className="mx-auto max-w-7xl px-4 pb-16">
        <h2 className="text-center text-3xl font-bold">The working library</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-muted-foreground">
          Everything a triad team references daily, cross-linked to the curriculum — no login, no paywall.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            { href: "/intel", icon: Radar, color: "#ef4444", title: "Threat Intel Library", desc: "18 documented profiles as training material: chain, detection notes, safe rehearsal plans." },
            { href: "/detections", icon: FileText, color: "#3b82f6", title: "Detection Recipe Book", desc: "41 written-out recipes: hypothesis, join, pitfalls, FP budget, first response move." },
            { href: "/reference/telemetry", icon: Database, color: "#a855f7", title: "Telemetry Atlas", desc: "22 sources: events worth paying for, join fields, honest costs, quiet ways they die." },
            { href: "/playbooks", icon: Target, color: "#a855f7", title: "Drill Playbooks", desc: "12 runnable exercises with timings, artifacts, and the failure modes to avoid." },
            { href: "/notes", icon: Eye, color: "#3b82f6", title: "Field Notes", desc: "Essays on the practice: dying detections, the agent you hired, the view that moved, the edge of the estate." },
            { href: "/resources", icon: Layers, color: "#64748b", title: "Career Compass", desc: "Cert ladders mapped to the triad, ranges that build real muscle, the canonical shelf." },
          ].map((c) => (
            <Link key={c.href} href={c.href} className="group">
              <Card className="h-full transition-colors group-hover:border-primary/50">
                <CardHeader>
                  <c.icon className="size-5" style={{ color: c.color }} />
                  <CardTitle className="text-lg">{c.title}</CardTitle>
                  <CardDescription>{c.desc}</CardDescription>
                </CardHeader>
                <CardContent>
                  <span className="text-xs font-medium text-triad-purple">Open →</span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Paths + games strip */}
      <section className="mx-auto max-w-7xl px-4 pb-20">
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <Trophy className="size-5 text-warning" />
              <CardTitle>9 role paths + career compass</CardTitle>
              <CardDescription>Ordered journeys from SOC analyst to AI security engineer and crypto-migration lead, each with a milestone artifact — plus the cert/range map in the Career Compass.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="ghost" className="px-0" asChild><Link href="/paths">Find your path →</Link></Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Target className="size-5 text-triad-blue" />
              <CardTitle>8 training games + daily drill</CardTitle>
              <CardDescription>Triad Duel, Signal or Noise, Chain Builder, Detection Golf, Attribution Lab, Breach Budget, Agent Lockdown and Migration Board — plus a date-seeded Daily Drill with streaks.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="ghost" className="px-0" asChild><Link href="/games">Play →</Link></Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <BookOpen className="size-5 text-triad-red" />
              <CardTitle>Casebook</CardTitle>
              <CardDescription>Documented intrusions retold as triad lessons — from XZ Utils and Salt Typhoon to the first autonomous-agent campaign.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="ghost" className="px-0" asChild><Link href="/casebook">Read the casebook →</Link></Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
