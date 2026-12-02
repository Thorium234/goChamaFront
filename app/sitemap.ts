import type { MetadataRoute } from "next";

import { getSiteURL } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteURL = getSiteURL();
  if (!siteURL) return [];
  return [
    {
      url: siteURL.toString(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
