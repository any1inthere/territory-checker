import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Use this project folder as the root (not a parent package-lock.json in ~/)
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
