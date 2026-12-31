"use client";

import { useEffect } from "react";

const REACH = 260;

/**
 * The hero name is set in a variable font: letters thin out as the pointer comes near and recover
 * behind it. Each letter keeps its own width, so nothing around it moves.
 */
export function NameField() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".hero");
    const allowed = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!hero || !allowed.matches) return;
    const letters = [...hero.querySelectorAll<HTMLElement>(".name b")];
    let centres: { x: number; y: number }[] = [];
    let frame = 0;
    let pointer = { x: 0, y: 0 };

    const measure = () => {
      const widths = letters.map((l) => l.getBoundingClientRect().width);
      letters.forEach((l, i) => (l.style.width = `${widths[i]}px`));
      centres = letters.map((l) => {
        const r = l.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + window.scrollY + r.height / 2 };
      });
    };
    const paint = () => {
      frame = 0;
      letters.forEach((l, i) => {
        const near = Math.max(0, 1 - Math.hypot(centres[i].x - pointer.x, centres[i].y - pointer.y) / REACH);
        l.style.fontWeight = near ? String(Math.round(700 - 500 * near * near * (3 - 2 * near))) : "";
      });
    };
    const onMove = (e: globalThis.PointerEvent) => {
      if (!centres.length) measure();
      pointer = { x: e.clientX, y: e.clientY + window.scrollY };
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      letters.forEach((l) => (l.style.fontWeight = ""));
    };
    const onResize = () => {
      onLeave();
      centres = [];
      letters.forEach((l) => (l.style.width = ""));
    };
    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize);
    return () => {
      onResize();
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return null;
}
