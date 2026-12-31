"use client";

import { useActiveSection } from "@/lib/scroll-store";
import { sections } from "@/lib/site";

/** The open file, in the middle of the title bar on large screens. */
export function WindowTitle({ file }: { file?: string }) {
  const section = useActiveSection();
  const open = file ?? sections.find((s) => s.id === section)?.file ?? "Developer.tsx";
  return (
    <p className="wt" aria-hidden="true">
      <b key={open}>{open}</b> portfolio
    </p>
  );
}
