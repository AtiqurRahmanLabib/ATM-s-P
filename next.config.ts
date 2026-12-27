import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Enable `output: "export"` and `images: { unoptimized: true }` if deploying to a pure static host (pending DEP-009).
};

export default nextConfig;
