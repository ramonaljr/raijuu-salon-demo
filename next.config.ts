import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/salon-demo",
  images: {
    unoptimized: true,
  },
  redirects: async () => [
    {
      source: "/",
      destination: "/salon-demo",
      basePath: false,
      permanent: false,
    },
  ],
};

export default nextConfig;
