/** What this build was made from. next.config.ts reads it from Vercel, or from git on a laptop. */
export const build = {
  repo: "https://github.com/manikantasriram/portfolio-nextjs",
  branch: process.env.NEXT_PUBLIC_BUILD_BRANCH || "main",
  commit: process.env.NEXT_PUBLIC_BUILD_COMMIT || "",
  /** True on Vercel, where a type or lint error stops the deploy (buildCommand in vercel.json). */
  checked: process.env.NEXT_PUBLIC_BUILD_CHECKED === "1",
};

export const shortCommit = build.commit.slice(0, 7);

/** A file of this site on GitHub, at the exact commit being viewed. */
export const sourceUrl = (path: string) => `${build.repo}/blob/${build.commit || build.branch}/${path}`;
