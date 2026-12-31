"use client";

import { useEffect } from "react";

const MAX = 5; // degrees

/** Project screens lean towards the pointer. One listener for the page, nothing on touch or reduced motion. */
export function Tilt() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let current: HTMLElement | null = null;
    const rest = () => {
      current?.style.removeProperty("transform");
      current = null;
    };
    const onMove = (e: PointerEvent) => {
      const el = reduce.matches ? null : (e.target as Element).closest<HTMLElement>("[data-tilt]");
      if (el !== current) rest();
      if (!el) return;
      current = el;
      // the parent does not move, so the angle never feeds back into itself
      const box = el.parentElement!.getBoundingClientRect();
      const x = (e.clientX - box.left - el.offsetLeft) / el.offsetWidth - 0.5;
      const y = (e.clientY - box.top - el.offsetTop) / el.offsetHeight - 0.5;
      el.style.transform = `perspective(1100px) rotateX(${(-y * MAX).toFixed(2)}deg) rotateY(${(x * MAX).toFixed(2)}deg)`;
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", rest);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", rest);
      rest();
    };
  }, []);
  return null;
}
