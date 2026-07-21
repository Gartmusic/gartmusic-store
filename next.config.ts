import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "oemwenxmscomtemufqed.supabase.co",
      },
    ],
  },
};

export default nextConfig;