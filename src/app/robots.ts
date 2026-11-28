import type { MetadataRoute } from "next";
import { DEMO_MODE, SITE_URL } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  // Demo / preview builds are never indexed.
  if (DEMO_MODE) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
