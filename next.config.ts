import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // 88 nas fotografias grandes: neblina e céu mostram compressão em 75.
    qualities: [75, 88],
  },
};

export default nextConfig;
