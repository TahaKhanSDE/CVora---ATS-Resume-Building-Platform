import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@truthprint/ai-skills",
    "@truthprint/contracts",
    "@truthprint/resume-schema"
  ]
};

export default nextConfig;
