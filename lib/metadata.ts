import type { Metadata } from "next";
import { site } from "@/content/site";

interface Page {
  path: string;
  title: string;
  description: string;
  image: { url: string; alt: string };
  type: "profile" | "article";
}

export function pageMetadata({ path, title, description, image, type }: Page): Metadata {
  const card = { url: image.url, width: 1200, height: 630, alt: image.alt, type: "image/png" };
  return {
    title,
    description,
    alternates: { canonical: path, types: { "text/plain": "/llms.txt" } },
    openGraph: {
      ...(type === "profile" ? { type, firstName: site.firstName, lastName: site.lastName } : { type, authors: [`${site.url}/`] }),
      url: path,
      siteName: site.name,
      title,
      description,
      locale: "en_IN",
      images: [card],
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image.url, alt: image.alt }] },
  };
}
