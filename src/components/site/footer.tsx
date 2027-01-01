import Link from "next/link";
import { Logo } from "./logo";

const cols: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Tracks",
    links: [
      { href: "/tracks/red", label: "Red — offense" },
      { href: "/tracks/blue", label: "Blue — defense" },
      { href: "/tracks/purple", label: "Purple — the loop" },
      { href: "/paths", label: "Role paths" },
    ],
  },
  {
    title: "Practice",
    links: [
      { href: "/quiz", label: "Quiz arena" },
      { href: "/katas", label: "Katas" },
      { href: "/games", label: "Games" },
      { href: "/playbooks", label: "Drill playbooks" },
      { href: "/tools", label: "SOC calculators" },
    ],
  },
  {
    title: "Library",
    links: [
      { href: "/casebook", label: "Casebook" },
      { href: "/intel", label: "Threat intel library" },
      { href: "/detections", label: "Detection recipes" },
      { href: "/reference/telemetry", label: "Telemetry atlas" },
      { href: "/reference/attack", label: "ATT&CK reference" },
      { href: "/reference/glossary", label: "Glossary" },
    ],
  },
  {
    title: "Perspectives",
    links: [
      { href: "/notes", label: "Field notes" },
      { href: "/resources", label: "Career compass" },
      { href: "/ethics", label: "Ethics & RoE" },
      { href: "/about", label: "About the triad" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t bg-card/50">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-3 lg:grid-cols-5">
        <div>
          <div className="flex items-center gap-2">
            <Logo size={24} />
            <span className="text-sm font-bold">Greymatter Cyber Triads</span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            One school for the three sides of cyber defense. Conceptual tradecraft only — every
            offensive lesson is framed by rules of engagement, and every technique by what the
            defense sees.
          </p>
        </div>
        {cols.map((col) => (
          <div key={col.title}>
            <h3 className="text-sm font-semibold">{col.title}</h3>
            <ul className="mt-3 space-y-2">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-muted-foreground hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t px-4 py-4 text-center text-xs text-muted-foreground">
        Built for the triad: red breaks, blue watches, purple closes the loop. MIT licensed.
      </div>
    </footer>
  );
}
