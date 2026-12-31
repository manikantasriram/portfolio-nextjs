import { execFileSync } from "node:child_process";
import type { NextConfig } from "next";

/** NEXT_PUBLIC_SITE_URL, else Vercel's production domain, else the default vercel.app address. */
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://manikantasriram.vercel.app")
).replace(/\/+$/, "");

const git = (...args: string[]) => {
  try {
    return execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return "";
  }
};

const nextConfig: NextConfig = {
  // Static export to out/; headers are in vercel.json.
  output: "export",
  env: {
    NEXT_PUBLIC_SITE_URL: siteUrl,
    // shown in the status bar, see lib/build.ts
    NEXT_PUBLIC_BUILD_BRANCH: process.env.VERCEL_GIT_COMMIT_REF ?? git("branch", "--show-current"),
    NEXT_PUBLIC_BUILD_COMMIT: process.env.VERCEL_GIT_COMMIT_SHA ?? git("rev-parse", "HEAD"),
    NEXT_PUBLIC_BUILD_CHECKED: process.env.VERCEL ? "1" : "",
  },
  images: {
    // no image optimiser in a static export
    unoptimized: true,
  },
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
