import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { fieldNotes, notesBySlug } from "@/content/notes";

export function generateStaticParams() {
  return fieldNotes.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const n = notesBySlug[slug];
  return n ? { title: n.title, description: n.dek } : {};
}

export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const n = notesBySlug[slug];
  if (!n) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <Link href="/notes" className="text-sm text-muted-foreground hover:text-foreground">← Field Notes</Link>
      <h1 className="mt-3 text-3xl font-extrabold leading-tight md:text-4xl">{n.title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{n.dek}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <span className="font-mono">{n.minutes} min read</span>
        {n.tags.map((t) => (
          <span key={t} className="rounded bg-secondary px-2 py-0.5">{t}</span>
        ))}
      </div>

      <div className="mt-8 space-y-10">
        {n.sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-xl font-bold">{s.h}</h2>
            {s.p.map((para, i) => (
              <p key={i} className="mt-4 leading-relaxed text-muted-foreground">{para}</p>
            ))}
            {s.bullets && (
              <ul className="mt-4 space-y-2">
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-triad-purple" />{b}
                  </li>
                ))}
              </ul>
            )}
            {s.table && (
              <div className="mt-4 overflow-x-auto rounded-lg border">
                <table className="w-full text-sm">
                  <thead className="bg-secondary/60">
                    <tr>{s.table.head.map((h) => <th key={h} className="px-3 py-2 text-left font-semibold">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {s.table.rows.map((row, i) => (
                      <tr key={i} className="border-t">
                        {row.map((cell, j) => <td key={j} className="px-3 py-2 text-muted-foreground">{cell}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
      </div>

      <blockquote className="mt-12 rounded-2xl border border-triad-purple/40 bg-triad-purple/5 p-6 text-center text-lg font-medium italic leading-relaxed">
        “{n.pull}”
      </blockquote>

      <div className="mt-10 text-sm text-muted-foreground">
        Related reading:{" "}
        {fieldNotes.filter((x) => x.slug !== slug).slice(0, 3).map((x, i) => (
          <span key={x.slug}>{i > 0 && " · "}<Link href={`/notes/${x.slug}`} className="text-triad-purple hover:underline">{x.title}</Link></span>
        ))}
      </div>
    </article>
  );
}
