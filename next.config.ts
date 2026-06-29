import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fewer parallel workers in dev reduces memory spikes on macOS.
  experimental: {
    cpus: Math.max(1, Math.min(2, Number(process.env.CPUS) || 2)),
  },
};

export default nextConfig;
