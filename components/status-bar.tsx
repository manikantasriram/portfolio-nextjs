"use client";

import { Check, GitBranch, ScanSearch, SquareTerminal } from "lucide-react";
import { useEffect, useRef } from "react";
import { build, shortCommit } from "@/lib/build";
import { subscribeScroll, useActiveSection } from "@/lib/scroll-store";
import { sections } from "@/lib/site";
import { toggleTool, useTool } from "@/lib/workbench";

/** Editor-style status bar (desktop only). The branch, commit and checks are those of the live build. */
export function StatusBar({ file }: { file?: string }) {
  const section = useActiveSection();
  const tool = useTool();
  const position = useRef<HTMLSpanElement>(null);
  const open = file ?? sections.find((s) => s.id === section)?.file ?? "Developer.tsx";

  // updated in the DOM directly on every scroll frame
  useEffect(
    () =>
      subscribeScroll(({ progress }) => {
        if (!position.current || window.innerWidth < 721) return;
        const label = progress <= 0 ? "Top" : progress >= 1 ? "Bot" : `${Math.round(progress * 100)}%`;
        if (position.current.textContent !== label) position.current.textContent = label;
      }),
    [],
  );

  return (
    <aside className="sb" aria-label="About this build">
      <span>
        <a
          href={build.commit ? `${build.repo}/commit/${build.commit}` : build.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="br"
        >
          <GitBranch strokeWidth={1.8} aria-hidden="true" />
          <span className="sr-only">Built from </span>
          {build.branch}
          {shortCommit && <i>{shortCommit}</i>}
          <span className="sr-only"> (opens GitHub in a new tab)</span>
        </a>
        {build.checked && (
          <span>
            <Check strokeWidth={2} aria-hidden="true" />
            types and lint pass
          </span>
        )}
      </span>
      <span>
        <span aria-hidden="true">~/{open}</span>
        <span ref={position} className="sb-at" aria-hidden="true">
          Top
        </span>
        <button type="button" aria-pressed={tool === "inspect"} onClick={() => toggleTool("inspect")}>
          <ScanSearch strokeWidth={1.8} aria-hidden="true" />
          Inspect
        </button>
        <button type="button" aria-expanded={tool === "terminal"} onClick={() => toggleTool("terminal")}>
          <SquareTerminal strokeWidth={1.8} aria-hidden="true" />
          Terminal
        </button>
      </span>
    </aside>
  );
}
