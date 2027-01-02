import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Content pages are fully static; API routes stay dynamic.
  // Turbopack is the default bundler on Next 16. Next 16 has no built-in
  // build-time lint pass, so type checking (tsc) is the code gate.
};

export default nextConfig;
