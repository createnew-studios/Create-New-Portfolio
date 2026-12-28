import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow only the approved Motion Graphics poster; the existing Next Image
  // component continues to optimize it at the responsive gallery sizes.
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/CpH_TvgSc5I/hqdefault.jpg",
        search: "",
      },
    ],
  },
};

export default nextConfig;
