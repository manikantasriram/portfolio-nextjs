"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Walk } from "@/lib/case-studies";
import { highlight } from "@/lib/highlight";

/** A listing that stays in view while its explanation scrolls past, lighting the lines being explained. */
export function CodeWalk({ walk }: { walk: Walk }) {
  const [active, setActive] = useState(0);
  const steps = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = [...(steps.current?.children ?? [])];
    // a step is "current" while it crosses the middle of the screen
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(items.indexOf(hit.target));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((item) => io.observe(item));
    return () => io.disconnect();
  }, []);

  const [from, to] = walk.steps[active].lines;

  return (
    <article className="walk">
      <header>
        <h3>{walk.title}</h3>
        <p>{walk.intro}</p>
      </header>
      <figure className="walk-code">
        <figcaption>
          <span>{walk.file}</span>
          <a href={walk.url} target="_blank" rel="noopener noreferrer">
            Full file <span className="sr-only">on GitHub (opens in a new tab)</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </figcaption>
        <pre tabIndex={0} aria-label={`${walk.file}, shortened`}>
          <code>
            {walk.code.split("\n").map((line, i) => (
              <span key={i} className="ln" data-on={i + 1 >= from && i + 1 <= to}>
                {highlight(line, walk.lang).map(([text, cls], j) => (cls ? <b key={j} className={cls}>{text}</b> : text))}
                {"\n"}
              </span>
            ))}
          </code>
        </pre>
      </figure>
      <ol ref={steps} className="walk-steps">
        {walk.steps.map((step, i) => (
          <li key={step.title} data-on={i === active} onPointerEnter={() => setActive(i)}>
            <span className="walk-at">
              {step.lines[0] === step.lines[1] ? `line ${step.lines[0]}` : `lines ${step.lines[0]} to ${step.lines[1]}`}
            </span>
            <h4>{step.title}</h4>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </article>
  );
}
