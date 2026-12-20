"use client";

import { useEffect, useRef } from "react";

/** Dot grid behind the hero with a spotlight that follows the pointer. */
export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0) return; // hero scrolled away
      el.style.setProperty("--mx", `${x - r.left}px`);
      el.style.setProperty("--my", `${y - r.top}px`);
    };
    const onMove = (e: PointerEvent) => {
      if (reduce.matches) return;
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    // The decorative backdrop has pointer-events: none; listen on its hero parent.
    const hero = el.closest<HTMLElement>(".hero");
    if (!hero) return;
    hero.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <div ref={ref} className="hero-grid" aria-hidden="true" />;
}

/** Atom mark: three orbits and a nucleus, drawn in currentColor. Decorative only. */
export function ReactAtom({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="-12 -12 24 24" fill="none" aria-hidden="true" focusable="false">
      <g stroke="currentColor" strokeWidth="1">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
      <circle r="1.6" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
