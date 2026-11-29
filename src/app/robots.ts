import type { MetadataRoute } from "next";
import { isDeployPreview, siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: isDeployPreview
      ? { userAgent: "*", disallow: "/" }
      : { userAgent: "*", allow: "/" },
    sitemap: siteUrl && !isDeployPreview ? new URL("/sitemap.xml", siteUrl).href : undefined,
  };
}
