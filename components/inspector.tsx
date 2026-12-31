"use client";

import { useEffect, useRef, useState } from "react";
import { inspect, openTab } from "@/lib/commands";
import { setTool } from "@/lib/workbench";

type Found = NonNullable<ReturnType<typeof inspect>>;

const isTool = (target: EventTarget | null) =>
  target instanceof Element && Boolean(target.closest(".sb, .ins-bar"));

/**
 * Browser devtools for visitors: point at (or tab to) any part of the page to see which component drew
 * it, and click to open that file on GitHub at the commit being viewed.
 */
export default function Inspector() {
  const [found, setFound] = useState<Found | null>(null);
  const [facts, setFacts] = useState("");
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let current: Found | null = null;
    let frame = 0;

    const place = () => {
      frame = 0;
      if (!current || !box.current) return;
      const r = current.element.getBoundingClientRect();
      Object.assign(box.current.style, {
        transform: `translate(${r.left}px, ${r.top}px)`,
        width: `${r.width}px`,
        height: `${r.height}px`,
      });
      box.current.dataset.tag = r.top < 100 ? "in" : "out";
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(place);
    };
    const show = (target: EventTarget | null) => {
      if (!(target instanceof Element) || isTool(target)) return;
      const next = inspect(target);
      if (next?.element === current?.element) return;
      current = next;
      if (next) {
        const css = getComputedStyle(next.element);
        const { width, height } = next.element.getBoundingClientRect();
        setFacts(`${Math.round(width)} × ${Math.round(height)} · ${css.display} · ${next.element.querySelectorAll("*").length} nodes`);
      }
      setFound(next);
      schedule();
    };

    const onPointer = (e: PointerEvent) => show(e.target);
    const onFocus = (e: FocusEvent) => show(e.target);
    const onClick = (e: MouseEvent) => {
      if (isTool(e.target)) return;
      e.preventDefault();
      e.stopPropagation();
      show(e.target);
      if (current) openTab(current.url);
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setTool(null);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("focusin", onFocus);
    document.addEventListener("click", onClick, true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.documentElement.dataset.inspect = "";
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      delete document.documentElement.dataset.inspect;
    };
  }, []);

  return (
    <>
      <div ref={box} className="ins-box" aria-hidden="true" hidden={!found}>
        {found && (
          <p>
            <b>&lt;{found.name} /&gt;</b> {facts}
          </p>
        )}
      </div>
      <div className="ins-bar">
        <p role="status">
          {found ? (
            <>
              <b>{found.file}</b> <span>Click to open the source</span>
            </>
          ) : (
            "Inspecting. Point at any part of the page"
          )}
        </p>
        <button type="button" onClick={() => setTool(null)}>
          Stop <kbd aria-hidden="true">esc</kbd>
        </button>
      </div>
    </>
  );
}
