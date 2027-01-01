import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <div className="font-mono text-6xl font-extrabold text-triad-purple">404</div>
      <h1 className="mt-4 text-2xl font-bold">Score 0 — no telemetry for this route</h1>
      <p className="mt-2 text-muted-foreground">
        The page you requested doesn't exist. Treat it as a coverage gap and route yourself back to
        a source that exists.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Button asChild><Link href="/">Home</Link></Button>
        <Button variant="outline" asChild><Link href="/tracks">Tracks</Link></Button>
      </div>
    </div>
  );
}
