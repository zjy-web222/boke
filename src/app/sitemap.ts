import type { MetadataRoute } from "next";
import { getNoteSlugs } from "@/lib/notes";
import { siteConfig } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const noteSlugs = await getNoteSlugs();
  const lastModified = new Date();

  return [
    {
      url: siteConfig.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/notes`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.9,
    },
    ...noteSlugs.map((slug) => ({
      url: `${siteConfig.url}/notes/${slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    {
      url: `${siteConfig.url}/products`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}
