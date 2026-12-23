"use client";

import posthog from "posthog-js";
import { useState } from "react";
import type { ProjectCategory } from "@/lib/content";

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

  const selected = options.find((option) => option.id === filter) ?? options[0];

  return (
    <>
      <div className="pfilter" role="group" aria-label="Filter projects by category">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            className="pf-btn"
            aria-controls="project-results"
            aria-pressed={filter === o.id}
            onClick={() => {
              if (filter !== o.id) posthog.capture("project_filter_changed", { category: o.id });
              setFilter(o.id);
            }}
          >
            {o.label}
            <span aria-hidden="true">{o.count}</span>
            <span className="sr-only">
              , {o.count} {o.count === 1 ? "project" : "projects"}
            </span>
          </button>
        ))}
      </div>
      <p className="sr-only" role="status" aria-atomic="true">
        {selected.label} · {selected.count} of {total} projects
      </p>
      <div id="project-results" className="pf-list" data-filter={filter}>
        {children}
      </div>
    </>
  );
}
