# Tutorial 06 — Scaffolding the Next.js 16 app: App Router, Tailwind v4, the shadcn subset

*Part 6 of 12. The application shell.*

## Versions and the Turbopack world

Next.js 16 + React 19 + TypeScript strict. Practical notes from the build:

- **Turbopack is the default bundler** in Next 16 — the build output reads differently
  (chunk names come from source paths) but the mental model is unchanged.
- **`params` are Promises** in pages/layouts: `const { slug } = await params;`. Forgetting
  this is the classic Next-16 compile error.
- **`next.config.ts` has no `eslint` key** — Next 16 removed the build-time lint pass;
  typecheck is the gate.
- **Middleware registers as "Proxy"** — middleware.ts works; we kept it (Clerk's
  `clerkMiddleware` is agnostic to the file name).

## Tailwind v4 setup

No `tailwind.config.ts` — v4 is CSS-first. `globals.css` carries everything:

```css
@import "tailwindcss";
@import "tw-animate-css";

:root { --background: #070b14; … --triad-red: #ef4444; --triad-blue: #3b82f6; --triad-purple: #a855f7; }
@theme inline { --color-background: var(--background); … }
```

The `@theme inline` block maps CSS variables to Tailwind color utilities, which is how
`bg-card`, `text-muted-foreground`, and our triad colors (`bg-triad-red`) become real
classes. The site is dark-only by design — one palette, no toggling complexity.

## The shadcn/ui subset

We hand-vendored the components we use (`button, card, badge, progress, tabs, separator,
dialog`) rather than pulling the full registry. Each is the standard shadcn source —
radix primitives underneath, `cn()` merge, data-slots for styling. The subset rule:
**add a component when a feature needs it**, not upfront. `components.json` keeps the
shadcn CLI working if a future component is worth pulling.

Notable adaptation: the `Badge` gained triad variants (`red/blue/purple/success`) because
track tinting is everywhere. Ten lines of `cva` variants — the pattern generalizes.

## The lesson renderer (`app/learn/[slug]/page.tsx`)

The workhorse page. Structure:

1. `generateStaticParams` → all 54 slugs (prerendered).
2. Breadcrumb → header (badges, minutes, question count) → objectives card.
3. Sections loop: paragraphs, bullets, the signature table.
4. Key points card (triad-purple tinted) → ATT&CK mapping card (IDs link to the catalog).
5. **The triad view** — three track-tinted cards; the site's thesis rendered.
6. Lab card (steps, artifact-of-record callout, rubric).
7. `LessonActions` (complete button + flashcards) → `QuizBlock` → related/prev/next.

Rendering rules:

- Server component until interaction demands an island (actions, quiz).
- `generateMetadata` per lesson → real titles/descriptions for SEO and previews.
- Track color from `trackById` — the palette is data, not markup.

## Client islands pattern

Each island is a client component receiving only serializable props; global state flows
through the progress context (part 7). Example — the quiz block receives `topic` and
`questions`, runs locally, and calls `progress.recordQuiz(topic, "lesson", score, total)`.
It doesn't know whether the user is a guest or synced; the context handles both.

## Layout and the Clerk gate

`layout.tsx` wraps everything:

```tsx
function ClerkShell({ children }) {
  const clerkEnabled = !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  if (clerkEnabled) return <ClerkProvider>{children}</ClerkProvider>;
  return children;
}
```

Importing `ClerkProvider` without keys is safe; *rendering* it is not — the gate is the
whole trick that lets the same build serve guest mode and accounts. Inside, the
`ProgressProvider` mounts the progress engine, then header/main/footer.

## Header, footer, identity chrome

- **Header**: dropdown nav groups (Learn/Practice/Library), desktop XP chip
  (`{xp} XP · {level}` — a live progress advertisement), Clerk's `SignedIn/SignedOut`
  conditionally rendered, mobile menu.
- **Footer**: three link columns + the safety line ("conceptual tradecraft only…").
- **Logo**: three nodes (red/blue/purple) joined into a triangle-loop SVG; the wordmark
  does the branding so the mark can stay geometric.

## Styling decisions that stuck

- **Track color as data**: `style={{ color: track.color }}` beats class lookup tables.
- **One accent gradient** (`triad-gradient`: red→purple→blue) reserved for the hero —
  scarcity keeps it meaningful.
- **Density over decoration**: lessons are `max-w-4xl`, tables full-width, callouts tinted
  by meaning (purple = recall, blue = hands-on, red = safety).

**Next:** [Tutorial 07 — The progress engine](part-07-progress-engine.md): localStorage
mirrors, Clerk sessions, and the one-time lossless merge.
