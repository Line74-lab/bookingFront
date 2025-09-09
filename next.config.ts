import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true, // <-- This will ignore all ESLint errors/warnings on build
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
