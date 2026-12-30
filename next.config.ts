// Approved YouTube poster URLs.
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow only approved YouTube poster URLs, including high-resolution
  // variants and their official fallback sizes.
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
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/SWSb0-KKYh4/maxresdefault.jpg",
        search: "",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/SWSb0-KKYh4/sddefault.jpg",
        search: "",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/CpH_TvgSc5I/maxresdefault.jpg",
        search: "",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/CpH_TvgSc5I/sddefault.jpg",
        search: "",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/hmm10HY6Nuc/maxresdefault.jpg",
        search: "",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/hmm10HY6Nuc/sddefault.jpg",
        search: "",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/9zMTrNP84nc/maxresdefault.jpg",
        search: "",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/9zMTrNP84nc/sddefault.jpg",
        search: "",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/9zMTrNP84nc/hqdefault.jpg",
        search: "",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/QxCkPkIOTUM/maxresdefault.jpg",
        search: "",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/QxCkPkIOTUM/sddefault.jpg",
        search: "",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/QxCkPkIOTUM/hqdefault.jpg",
        search: "",
      },
    ],
  },
};

export default nextConfig;
