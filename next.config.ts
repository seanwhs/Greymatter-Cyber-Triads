import type { NextConfig } from "next";
import fs from "node:fs";
import path from "node:path";

// PAGES=1 produces a static export for GitHub Pages.
const pages = process.env.PAGES === "1";
const repo = process.env.PAGES_REPO ?? "";

// Dynamic API routes cannot be exported; move them aside during the Pages build.
if (pages) {
  const api = path.join(process.cwd(), "src/app/api");
  const hidden = path.join(process.cwd(), "src/app/_api_disabled_for_pages");
  if (fs.existsSync(api) && !fs.existsSync(hidden)) fs.renameSync(api, hidden);
}

const nextConfig: NextConfig = {
  ...(pages ? { output: "export" as const, basePath: repo ? `/${repo}` : "", images: { unoptimized: true } } : {}),
};

export default nextConfig;
