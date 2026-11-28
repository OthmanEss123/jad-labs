import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { getArticles, getProjects } from "@/lib/content";
import { SITE_URL } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (p: string) => `${SITE_URL}${p}`;
  const staticRoutes = ["/", "/projets", "/expertises", "/agence", "/le-lab", "/contact", "/mentions-legales", "/confidentialite"];
  const articles = getArticles().filter((a) => !a.demo);
  return [
    ...staticRoutes.map((p) => ({ url: url(p), changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.7 })),
    ...services.map((s) => ({ url: url(`/expertises/${s.slug}`), priority: 0.7 })),
    // Demo content is never listed.
    ...getProjects()
      .filter((p) => !p.demo)
      .map((p) => ({ url: url(`/projets/${p.slug}`), priority: 0.8 })),
    ...(articles.length ? [{ url: url("/insights"), priority: 0.6 }] : []),
    ...articles.map((a) => ({ url: url(`/insights/${a.slug}`), lastModified: a.publishedAt, priority: 0.5 })),
  ];
}
