import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, lastModified: site.updated, images: [`${site.url}${site.photo}`] },
    ...projects.map(({ slug }) => ({ url: `${site.url}/work/${slug}`, lastModified: site.updated })),
  ];
}
