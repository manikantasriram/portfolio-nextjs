"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { InstitutionLink } from "@/components/institution-link";
import { PinIcon } from "@/components/pin-icon";
import { experience, type CommitType, type Role } from "@/lib/content";

type Filter = "all" | CommitType;
const filters: Filter[] = ["all", "feat", "perf", "fix", "docs"];
const allCommits = experience.flatMap((r) => r.commits);
const count = (f: Filter) =>
  f === "all" ? allCommits.length : allCommits.filter((c) => c.type === f).length;

interface Line {
  d: string;
  /** Top/bottom in px; the scroll animation draws between them. */
  top: number;
  bottom: number;
}

interface Geometry {
  width: number;
  height: number;
  /** Dashed HEAD → first commit segment. */
  pending: string;
  main: Line;
}

/** Reads node positions from the DOM and turns them into SVG paths for the commit graph. */
function measure(list: HTMLOListElement): Geometry | null {
  const nodes = [...list.querySelectorAll<HTMLElement>(".node")].map((el) => ({
    // offset* ignores transforms, so an animating node still reports its resting position
    x: el.offsetLeft + el.offsetWidth / 2,
    y: el.offsetTop + (el.offsetParent as HTMLElement).offsetTop + el.offsetHeight / 2,
  }));
  if (nodes.length < 3) return null;

  const [head, firstMain] = nodes;
  const root = nodes[nodes.length - 1];
  const x0 = head.x;

  return {
    width: list.offsetWidth,
    height: list.offsetHeight,
    pending: `M ${x0} ${head.y + 9} L ${x0} ${firstMain.y - 9}`,
    main: { d: `M ${x0} ${firstMain.y} L ${x0} ${root.y}`, top: firstMain.y, bottom: root.y },
  };
}

/** Phones show this many highlights per role until "Show more" is tapped. */
const SHORT = 3;

function RoleEntry({ role, filter }: { role: Role; filter: Filter }) {
  const [open, setOpen] = useState(false);
  const more = role.commits.length - SHORT;
  const folds = more > 1 && filter === "all";

  return (
    <li className="g-row">
      <span className="node" data-pop="" aria-hidden="true" />
      <div className="g-meta" data-reveal="">
        <span className="ref">{role.ref}</span>
        <h3>
          <InstitutionLink name={role.company} href={role.website} />
        </h3>
        {role.entity && <p className="g-entity">{role.entity}</p>}
        <h4>{role.title}</h4>
        <p className="meta">
          <time>{role.dates}</time>
          <span className="loc">
            <PinIcon className="i-loc" />
            {role.location}
          </span>
        </p>
      </div>
      <div>
        <ul className="cl" data-short={folds && !open} id={`cl-${role.ref}`} aria-label={`${role.company} highlights`} data-stagger="">
          {role.commits.map((c) => (
            <li
              key={c.hash}
              className="cmt"
              data-item=""
              data-dim={filter !== "all" && filter !== c.type}
            >
              <code className="h" aria-hidden="true">
                {c.hash}
              </code>
              <span className={`ty ${c.type}`} aria-hidden="true">
                {c.type}
              </span>
              <span className="msg">{c.text}</span>
            </li>
          ))}
        </ul>
        {folds && (
          <button
            type="button"
            className="cl-more"
            aria-expanded={open}
            aria-controls={`cl-${role.ref}`}
            onClick={() => setOpen(!open)}
          >
            {open ? "Show fewer" : `Show ${more} more`}
            <span className="sr-only"> highlights from {role.company}</span>
          </button>
        )}
      </div>
    </li>
  );
}

/** Experience as a git log --graph. The animation is the "graph" scene in scroll-scenes.ts. */
export function ExperienceGraph() {
  const [filter, setFilter] = useState<Filter>("all");
  const [geo, setGeo] = useState<Geometry | null>(null);
  const listRef = useRef<HTMLOListElement>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    // ResizeObserver fires after layout and on resize (off-screen sections have no layout yet).
    const ro = new ResizeObserver(() => setGeo(measure(list)));
    ro.observe(list);
    return () => ro.disconnect();
  }, []);

  return (
    <>
      <div className="gfilter" role="group" aria-label="Highlight commits by type" data-reveal="">
        <span className="gcmd" aria-hidden="true">
          <b>$</b> git log --grep
        </span>
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            className={`gf ${f}`}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
            <span aria-hidden="true">{count(f)}</span>
            <span className="sr-only">
              , {count(f)} {count(f) === 1 ? "commit" : "commits"}
            </span>
          </button>
        ))}
      </div>

      <ol ref={listRef} className="graph" data-scene="graph">
        {geo && (
          <svg
            className="g-svg"
            width={geo.width}
            height={geo.height}
            viewBox={`0 0 ${geo.width} ${geo.height}`}
            aria-hidden="true"
            focusable="false"
          >
            <path className="g-pending" d={geo.pending} />
            <path className="g-track" d={geo.main.d} />
            <path
              className="g-line g-main"
              d={geo.main.d}
              pathLength={1}
              data-top={geo.main.top}
              data-bottom={geo.main.bottom}
            />
          </svg>
        )}

        <li className="g-row head">
          <span className="node ghost" data-pop="" aria-hidden="true" />
          <div className="g-meta" data-reveal="">
            <span className="ref">HEAD → next</span>
            <p className="nx">
              Next: a product team where I own the interface and the API behind it.{" "}
              <a className="ext" href="#contact">
                Get in touch
              </a>
            </p>
          </div>
        </li>

        {experience.map((role) => (
          <RoleEntry key={role.company} role={role} filter={filter} />
        ))}

        <li className="g-row root">
          <span className="node" data-pop="" aria-hidden="true" />
          <p className="g-init" data-reveal="">
            init ·{" "}
            <a className="ext" href="#education">
              education.md
            </a>
          </p>
        </li>
      </ol>
    </>
  );
}
