"use client";

import { useEffect, useState } from "react";
import type { ProjectCategory } from "@/lib/content";
import { useGlass } from "./glass";

interface Props {
  categories: { id: ProjectCategory; label: string; count: number }[];
  total: number;
  children: React.ReactNode;
}

/**
 * Category filter above the project cards. The cards stay server-rendered; this only sets
 * data-filter on their wrapper, and CSS hides cards whose data-cat doesn't match.
 */
export function ProjectFilter({ categories, total, children }: Props) {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");
  const options = [{ id: "all" as const, label: "All", count: total }, ...categories];
  // once the glass has loaded, the same choices become a segmented control whose selection
  // travels as a glass lens (GlassTabs: a radiogroup, arrow keys move the selection)
  const glass = useGlass();
  // the segmented control can't wrap, so narrow phones keep the wrapping buttons
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 560px)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <>
      {glass && wide ? (
        <div className="pfilter">
          <glass.GlassTabs<ProjectCategory | "all">
            aria-label="Filter projects by category"
            size="lg"
            className="pf-glass"
            highlightClassName="bg-white dark:bg-neutral-800"
            value={filter}
            onValueChange={setFilter}
            options={options.map((o) => ({
              value: o.id,
              label: (
                <>
                  {o.label} <span className="pf-count">{o.count}</span>
                </>
              ),
            }))}
          />
        </div>
      ) : (
        <div className="pfilter" role="group" aria-label="Filter projects by category">
          {options.map((o) => (
            <button
              key={o.id}
              type="button"
              className="pf-btn"
              aria-pressed={filter === o.id}
              onClick={() => setFilter(o.id)}
            >
              {o.label}
              <span aria-hidden="true">{o.count}</span>
              <span className="sr-only">
                , {o.count} {o.count === 1 ? "project" : "projects"}
              </span>
            </button>
          ))}
        </div>
      )}
      <div className="pf-list" data-filter={filter}>
        {children}
      </div>
    </>
  );
}
