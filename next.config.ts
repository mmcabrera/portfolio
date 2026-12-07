import type { NextConfig } from "next";

// Set by the GitHub Pages workflow; unset for local and Vercel builds.
const pages = process.env.PAGES_BASE_PATH;

const nextConfig: NextConfig = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  poweredByHeader: false,
  ...(pages !== undefined && { output: "export", basePath: pages, trailingSlash: true }),
};

export default nextConfig;
