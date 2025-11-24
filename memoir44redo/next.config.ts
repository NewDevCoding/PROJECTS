import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true, // For static export or if you have issues with image optimization
  },
};

export default nextConfig;
