import type { MetadataRoute } from "next";
import { tracks } from "@/content/tracks";
import { allLessons } from "@/content/lessons";
import { katas } from "@/content/katas";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://greymatter-cyber-triads.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "", "/tracks", "/quiz", "/katas", "/games", "/games/duel", "/games/signal", "/games/chains", "/games/golf",
    "/casebook", "/reference/attack", "/reference/glossary", "/paths", "/tools", "/dashboard", "/leaderboard",
    "/about", "/ethics",
  ].map((p) => ({ url: `${base}${p}`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 }));

  return [
    ...staticPaths,
    ...tracks.flatMap((t) => [{ url: `${base}/tracks/${t.id}`, changeFrequency: "weekly" as const, priority: 0.8 }]),
    ...allLessons.map((l) => ({ url: `${base}/learn/${l.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 })),
    ...katas.map((k) => ({ url: `${base}/katas/${k.slug}`, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
