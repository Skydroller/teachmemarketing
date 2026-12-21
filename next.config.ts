import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Keep the Next.js dev "N" badge off the sticky enroll bar.
  devIndicators: {
    position: "bottom-right",
  },
};

export default nextConfig;
