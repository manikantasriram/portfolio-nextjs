import type { MetadataRoute } from "next";
import { photography } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: `${site.url}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      images: [`${site.url}${site.photo}`, `${site.url}${site.ogImage}`],
    },
    {
      url: `${site.url}/photography-license`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    ...photography.photos.map((p) => ({
      url: `${site.url}/photos/${p.slug}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.4,
      images: [`${site.url}/images/photos/full/${p.slug}.jpg`],
    })),
  ];
}
