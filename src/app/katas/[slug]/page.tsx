import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { katas, kataBySlug } from "@/content/katas";
import { trackById } from "@/content/tracks";
import { Badge } from "@/components/ui/badge";
import { KataChecklist } from "@/components/kata/kata-checklist";

export function generateStaticParams() {
  return katas.map((k) => ({ slug: k.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const kata = kataBySlug[slug];
  if (!kata) return {};
  return { title: kata.title, description: kata.scenario.slice(0, 150) };
}

export default async function KataPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const kata = kataBySlug[slug];
  if (!kata) notFound();
  const track = trackById[kata.track];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Badge variant={kata.track}>{track.name}</Badge>
      <h1 className="mt-3 text-3xl font-extrabold">{kata.title}</h1>
      <p className="mt-3 rounded-xl border bg-card p-4 text-sm leading-relaxed text-muted-foreground">{kata.scenario}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {kata.skills.map((s) => (
          <Badge key={s} variant="secondary">{s}</Badge>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-triad-purple/40 bg-triad-purple/5 p-4 text-sm">
        <b>Coverage note:</b> {kata.coverage}
      </div>

      <KataChecklist slug={kata.slug} deliverables={kata.deliverables} />
    </div>
  );
}
