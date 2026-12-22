import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/config";
import { featuresList } from "@/content/features";
import { solutionsList } from "@/content/solutions";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const staticRoutes = ["", "/features", "/pricing", "/contact", "/login", "/signup"];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified: new Date(),
    })),
    ...featuresList.map((f) => ({
      url: `${base}/features/${f.slug}`,
      lastModified: new Date(),
    })),
    ...solutionsList.map((s) => ({
      url: `${base}/solutions/${s.slug}`,
      lastModified: new Date(),
    })),
  ];
}
