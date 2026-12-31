// Canonical public page URLs. Section anchors are not separate pages.
import type { MetadataRoute } from "next";
import { siteUrl } from "@/utils/siteMetadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    { url: `${siteUrl}/works` },
  ];
}
