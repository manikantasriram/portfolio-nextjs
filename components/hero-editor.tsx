"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { ReactAtom } from "@/components/hero-backdrop";
import { HeroPreview } from "@/components/hero-preview";
import { OrbitToggle } from "@/components/orbit-toggle";

/** One token of a listing: [text, syntax class]. */
type Token = readonly [text: string, cls?: string];

/** Three files of nine lines each, so switching tabs never moves the page. */
const files: { name: string; lines: Token[][] }[] = [
  {
    name: "Developer.tsx",
    lines: [
      [["// shipped: Strider · NexusFlow · Hotel Manager", "cc"]],
      [["export const ", "k"], ["Developer", "p"], [" = () => ("]],
      [["  "], ["<", "tg"], ["Engineer", "re"], [" "], ["openToWork", "p"]],
      [["    "], ["name", "p"], ["="], ['"Manikanta Sriram"', "s"]],
      [["    "], ["role", "p"], ["="], ['"React + Full Stack Python"', "s"]],
      [["    "], ["frontend", "p"], ["={["], ['"React"', "s"], [", "], ['"TypeScript"', "s"], ["]}"]],
      [["    "], ["backend", "p"], ["={["], ['"Python"', "s"], [", "], ['"FastAPI"', "s"], ["]}"]],
      [["    "], ["location", "p"], ["="], ['"Hyderabad, India"', "s"]],
      [["  "], ["/>", "tg"], [");"]],
    ],
  },
  {
    name: "tests.log",
    lines: [
      [["// what the test suites cover", "cc"]],
      [["✓ ", "s"], ["NexusFlow", "p"], ["       "], ["89", "n"], ["  pytest + vitest"]],
      [["✓ ", "s"], ["Hotel Manager", "p"], ["   "], ["37", "n"], ["  pytest + vitest"]],
      [["✓ ", "s"], ["Strider engine", "p"], [" "], ["108", "n"], ["  rust"]],
      [[" "]],
      [["// 10 requests at once, 1 room left", "cc"]],
      [["✓ ", "s"], ["1", "n"], [" booking created"]],
      [["✓ ", "s"], ["9", "n"], [" refused, none double-booked"]],
      [["  "], ["SELECT", "k"], [" … "], ["FOR UPDATE", "k"]],
    ],
  },
  {
    name: "cendyn.json",
    lines: [
      [["{"]],
      [["  "], ['"role"', "p"], [": "], ['"Software Engineer"', "s"], [","]],
      [["  "], ['"dates"', "p"], [": "], ['"Apr 2023 – Jul 2026"', "s"], [","]],
      [["  "], ['"hotelClients"', "p"], [": "], ['"about 120"', "s"], [","]],
      [["  "], ['"saasPlatforms"', "p"], [": "], ["7", "n"], [","]],
      [["  "], ['"releasesPerMonth"', "p"], [": "], ['"20+"', "s"], [","]],
      [["  "], ['"crmCodes"', "p"], [": "], ['"300+"', "s"], [","]],
      [["  "], ['"ticketsPerMonth"', "p"], [": "], ['"50 to 60"', "s"]],
      [["}"]],
    ],
  },
];

/** The hero's editor card. Three open files say who, how well tested and at what scale. */
export function HeroEditor() {
  const [open, setOpen] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent) => {
    const last = files.length - 1;
    const next = { ArrowRight: open === last ? 0 : open + 1, ArrowLeft: open === 0 ? last : open - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setOpen(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="editor">
      <OrbitToggle />
      <div className="bar">
        <i aria-hidden="true" />
        <i aria-hidden="true" />
        <i aria-hidden="true" />
        <div className="tabs" role="tablist" aria-label="Open files" onKeyDown={onKeyDown}>
          {files.map((file, i) => (
            <button
              key={file.name}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`file-${i}`}
              className={i === open ? "tab on" : "tab"}
              aria-selected={i === open}
              aria-controls={`code-${i}`}
              tabIndex={i === open ? 0 : -1}
              onClick={() => setOpen(i)}
            >
              {i === 0 && <ReactAtom className="tab-atom" />}
              {file.name}
            </button>
          ))}
        </div>
      </div>
      {files.map((file, f) => (
        <pre key={file.name} className="code" id={`code-${f}`} role="tabpanel" aria-labelledby={`file-${f}`} tabIndex={0} hidden={f !== open}>
          {f === 0 && <span className="code-highlight" />}
          {file.lines.map((tokens, i) => (
            <span key={i} className="l" data-l={f === 0 ? i : undefined} style={{ "--i": i } as CSSProperties}>
              {tokens.map(([text, cls], j) => (cls ? <b key={j} className={cls}>{text}</b> : text))}
              {i === file.lines.length - 1 && <b className="caret" />}
            </span>
          ))}
        </pre>
      ))}
      <HeroPreview file={open} />
    </div>
  );
}
