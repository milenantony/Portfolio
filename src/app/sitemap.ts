import type { MetadataRoute } from "next";
import { projects } from "@/lib/data";
import { isDeployPreview, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl || isDeployPreview) return [];

  return [
    { url: siteUrl.href, priority: 1 },
    ...projects.map(({ slug }) => ({ url: new URL(`/projects/${slug}`, siteUrl).href })),
  ];
}
