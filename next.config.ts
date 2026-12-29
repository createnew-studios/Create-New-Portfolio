import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow only the approved YouTube posters; the existing Next Image
  // component continues to optimize it at the responsive gallery sizes.
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/CpH_TvgSc5I/hqdefault.jpg",
        search: "",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/rf1uyHNC8x8/hqdefault.jpg",
        search: "",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/hmm10HY6Nuc/hqdefault.jpg",
        search: "",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/SWSb0-KKYh4/hqdefault.jpg",
        search: "",
      },
    ],
  },
};

export default nextConfig;
