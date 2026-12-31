import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found | Manikanta Sriram", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <div className="shell grid min-h-[70svh] content-center gap-6 py-20">
      <h1 className="display text-section">This window isn&apos;t on the strip.</h1>
      <p className="text-lede text-mute">The page may have moved, or the link has a typo.</p>
      <p>
        <Link className="btn btn-solid" href="/">
          Go to the home page
        </Link>
      </p>
    </div>
  );
}
