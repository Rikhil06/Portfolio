import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js 16 auto-generates AGENTS.md / CLAUDE.md on build; opt out to keep the repo clean.
  agentRules: false,
};

export default nextConfig;
