import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { glossary } from "@/content/glossary";

export const metadata: Metadata = {
  title: "Glossary",
  description: "The triad's vocabulary — one-line definitions, no filler.",
};

export default function GlossaryPage() {
  const sorted = [...glossary].sort((a, b) => a.term.localeCompare(b.term));
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <Badge variant="purple">Reference</Badge>
      <h1 className="mt-2 text-3xl font-extrabold">Glossary</h1>
      <p className="mt-2 text-muted-foreground">{glossary.length} terms, sorted A→Z.</p>
      <dl className="mt-8 grid gap-3 md:grid-cols-2">
        {sorted.map((t) => (
          <div key={t.term} id={t.term.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")} className="scroll-mt-24 rounded-lg border bg-card p-4">
            <dt className="text-sm font-bold">{t.term}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.def}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
