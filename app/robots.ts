import type { MetadataRoute } from "next";

import { getSiteURL } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  const siteURL = getSiteURL();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/dashboard",
          "/activity",
          "/audit",
          "/api/",
          "/change-password",
          "/contributions",
          "/ledger",
          "/loans",
          "/members",
          "/notifications",
          "/payments",
          "/payouts",
          "/platform",
          "/profile",
          "/shares",
          "/statements",
        ],
      },
    ],
    ...(siteURL ? { sitemap: new URL("/sitemap.xml", siteURL).toString() } : {}),
  };
}
