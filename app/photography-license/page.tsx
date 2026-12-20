import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Photography Licensing | ${site.name}`,
  description: `Copyright and licensing information for original photographs by ${site.name}. Contact the photographer to request permission for reuse.`,
  alternates: { canonical: "/photography-license" },
  twitter: {
    card: "summary_large_image",
    title: `Photography Licensing | ${site.name}`,
    description: `Learn how to request permission to reuse photographs by ${site.name}.`,
    images: [site.ogImage],
  },
  openGraph: {
    siteName: site.name,
    locale: "en_IN",
    title: `Photography Licensing | ${site.name}`,
    description: `Learn how to request permission to reuse photographs by ${site.name}.`,
    url: "/photography-license",
    type: "website",
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: `${site.name} photography` }],
  },
};

export default function PhotographyLicensePage() {
  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "clamp(96px, 12vw, 150px) 24px 80px", lineHeight: 1.7 }}>
      <Link href="/#photos">← Back to photography</Link>
      <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", margin: "32px 0 20px" }}>Photography licensing</h1>
      <p>Original photographs published on this website are credited to {site.name} and are protected by copyright. All rights are reserved unless a separate written agreement states otherwise.</p>
      <p>You may view the photographs and share links to their pages. Downloading a photograph does not grant permission to republish, modify, redistribute, sell, or use it commercially.</p>
      <h2 style={{ fontSize: "1.5rem", margin: "32px 0 12px" }}>Request permission</h2>
      <p>For editorial, commercial, print, or other reuse, please request written permission before using an image. Include the photograph URL, intended use, distribution channels, and duration in your request.</p>
      <p><a href={`mailto:${site.email}?subject=Photography%20licensing%20request`}>Contact {site.name} about photography licensing</a></p>
      <p>Permission and any applicable terms are considered individually. No license is granted automatically by submitting an inquiry.</p>
    </main>
  );
}
