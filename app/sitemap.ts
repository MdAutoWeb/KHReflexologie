import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/localBusinessSchema";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  const routes = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "/wie-ben-ik", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/aanbod", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/info", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
