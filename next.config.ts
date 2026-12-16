import type { NextConfig } from "next";

const config: NextConfig = {
  // Instructions for coding agents live in CLAUDE.md, so Next.js must not generate its own file.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // Keeps search engines out until the store replaces paradoxreal.com. Remove it at launch (issue #30).
  headers: async () => [
    { source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
  ],
};

export default config;
