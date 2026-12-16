import type { NextConfig } from "next";

const config: NextConfig = {
  // Instructions for coding agents live in CLAUDE.md, so Next.js must not generate its own file.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default config;
