import Link from "next/link";
import type { Metadata } from "next";
import { tracks, trackById } from "@/content/tracks";
import { lessonsByTrack } from "@/content/lessons";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { TriadLoop } from "@/components/site/triad-loop";

export const metadata: Metadata = { title: "Tracks" };

export default function TracksPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_360px]">
        <div>
          <Badge variant="purple">Curriculum</Badge>
          <h1 className="mt-3 text-4xl font-extrabold">The three tracks</h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Each track runs six stages of three lessons. Every lesson names its ATT&CK techniques,
            carries cross-triad views ("what the other sides do with this"), and ends with a lab
            that produces a graded artifact. Pick your track — or run all three and become
            dangerous at the seams.
          </p>
        </div>
        <div className="rounded-2xl border bg-card p-4">
          <TriadLoop compact />
        </div>
      </div>

      <div className="mt-12 space-y-6">
        {tracks.map((track) => {
          const t = trackById[track.id];
          const lessons = lessonsByTrack(track.id);
          return (
            <Card key={track.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl" style={{ color: track.color }}>{t.name}</CardTitle>
                    <CardDescription className="mt-1">{t.codename}</CardDescription>
                  </div>
                  <Badge variant={t.id} >{lessons.length} lessons · 6 stages</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="mb-5 text-sm text-muted-foreground">{t.blurb}</p>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {t.stages.map((stage) => (
                    <div key={stage.id} className="rounded-lg border p-3">
                      <div className="flex items-center gap-2">
                        <span className="flex size-5 items-center justify-center rounded-full text-[10px] font-bold" style={{ background: `${track.color}22`, color: track.color }}>
                          {stage.id + 1}
                        </span>
                        <span className="text-sm font-semibold">{stage.name}</span>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">{stage.blurb}</p>
                      <ul className="mt-2 space-y-1">
                        {lessons.filter((l) => l.stage === stage.id).map((l) => (
                          <li key={l.slug}>
                            <Link href={`/learn/${l.slug}`} className="text-xs text-muted-foreground hover:text-foreground">
                              {l.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-5">
                  <Link href={`/tracks/${track.id}`} className="text-sm font-medium underline-offset-4 hover:underline" style={{ color: track.color }}>
                    Open {t.name} →
                  </Link>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
