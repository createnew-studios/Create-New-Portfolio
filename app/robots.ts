// Make public portfolio pages discoverable and point crawlers to the sitemap.
import type { MetadataRoute } from "next";
import { siteUrl } from "@/utils/siteMetadata";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
