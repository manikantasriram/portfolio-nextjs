"use client";

import { type CSSProperties, type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import { layout, nextWidth, scrollToFocus } from "@/lib/tiling";
import styles from "./desk.module.css";

interface DeskColumn {
  id: string;
  title: string;
  /** Fraction of the strip, on screens wide enough to show more than one column. */
  width: number;
  content: ReactNode;
}

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The hero: a strip of columns wider than the screen, after Strider. It is a native horizontal
 * scroller, so touch, trackpads and no-JS all work. Focus, resizing and the overview sit on top.
 */
export function Desk({ columns }: { columns: DeskColumn[] }) {
  const root = useRef<HTMLElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const travelling = useRef(false);

  const [focus, setFocus] = useState(0);
  const [widths, setWidths] = useState(() => columns.map((c) => c.width));
  const [overview, setOverview] = useState<number | null>(null);

  const measure = useCallback(() => {
    const gap = parseFloat(getComputedStyle(track.current!).columnGap) || 0;
    const items = [...track.current!.children] as HTMLElement[];
    return {
      screen: { width: strip.current!.clientWidth, gap },
      cols: items.map((el, i) => ({ id: String(i), width: el.offsetWidth })),
    };
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const { screen, cols } = measure();
      const el = strip.current!;
      const left = scrollToFocus(cols, index, el.scrollLeft, screen);
      setFocus(index);
      if (Math.abs(left - el.scrollLeft) < 2) return;
      travelling.current = true;
      el.scrollTo({ left, behavior: reducedMotion() ? "instant" : "smooth" });
    },
    [measure],
  );

  const step = useCallback(
    (by: number) => {
      const next = Math.max(0, Math.min(columns.length - 1, focus + by));
      if (overview === null) goTo(next);
      else setFocus(next);
    },
    [columns.length, focus, goTo, overview],
  );

  function closeOverview(index: number) {
    setOverview(null);
    setFocus(index);
    // Wait for the strip to scroll again before moving it.
    requestAnimationFrame(() => goTo(index));
  }

  function toggleOverview() {
    if (overview !== null) return closeOverview(focus);
    const { screen, cols } = measure();
    const total = cols.reduce((sum, c) => sum + c.width + screen.gap, screen.gap);
    strip.current!.scrollTo({ left: 0, behavior: "instant" });
    setOverview(Math.min(1, screen.width / total));
  }

  // Swiping or scrolling by hand moves focus to whatever is on screen.
  useEffect(() => {
    const el = strip.current!;
    let frame = 0;
    let idle = 0;
    const settle = () => {
      travelling.current = false;
    };
    const onScroll = () => {
      clearTimeout(idle);
      idle = window.setTimeout(settle, 140);
      if (travelling.current || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const { screen, cols } = measure();
        const rects = layout(cols, el.scrollLeft, screen);
        const shown = rects.map((r) => Math.min(r.x + r.width, screen.width) - Math.max(r.x, 0));
        setFocus((current) => {
          if (rects[current]?.visible === "full") return current;
          const full = rects.findIndex((r) => r.visible === "full");
          return full >= 0 ? full : shown.indexOf(Math.max(...shown));
        });
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      clearTimeout(idle);
    };
  }, [measure]);

  // Left and right work anywhere while the desk is on screen, unless another control has focus.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const inside = root.current!.contains(e.target as Node);
      if (!inside && e.target !== document.body) return;
      if (root.current!.getBoundingClientRect().bottom < innerHeight * 0.4) return;
      e.preventDefault();
      step(e.key === "ArrowRight" ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  useEffect(() => {
    const onResize = () => setOverview(null);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <section ref={root} className={styles.desk} aria-label="Introduction" data-region="hero">
      <div
        ref={strip}
        className={styles.strip}
        data-overview={overview !== null || undefined}
        tabIndex={0}
        role="group"
        aria-label="Tiled windows. Use the left and right arrow keys to move between them."
      >
        <div ref={track} className={styles.track} style={{ "--zoom": overview ?? 1 } as CSSProperties}>
          {columns.map((column, i) => (
            <div
              key={column.id}
              className={styles.column}
              data-focused={focus === i || undefined}
              style={{ "--w": widths[i], "--i": i } as CSSProperties}
              onPointerDown={() => overview === null && setFocus(i)}
              onTransitionEnd={(e) => e.target === e.currentTarget && e.propertyName === "flex-basis" && goTo(i)}
            >
              <div className={styles.tiles} inert={overview !== null}>
                {column.content}
              </div>
              {overview === null ? (
                <button
                  type="button"
                  className={styles.resize}
                  onClick={() => setWidths((all) => all.map((w, j) => (j === i ? nextWidth(w) : w)))}
                  aria-label={`Resize the ${column.title} column`}
                  title="Resize this column"
                >
                  <Icon name="width" size={18} />
                </button>
              ) : (
                <button
                  type="button"
                  className={styles.pick}
                  onClick={() => closeOverview(i)}
                  aria-label={`Go to ${column.title}`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.bar}>
        <button type="button" className={styles.key} onClick={() => step(-1)} disabled={focus === 0} aria-label="Previous window">
          <Icon name="left" />
        </button>
        <button
          type="button"
          className={styles.key}
          onClick={() => step(1)}
          disabled={focus === columns.length - 1}
          aria-label="Next window"
        >
          <Icon name="right" />
        </button>

        <div className={styles.map}>
          {columns.map((column, i) => (
            <button
              key={column.id}
              type="button"
              style={{ flexGrow: widths[i] }}
              onClick={() => (overview === null ? goTo(i) : closeOverview(i))}
              aria-current={focus === i || undefined}
              aria-label={`Go to ${column.title}`}
            />
          ))}
        </div>

        <button type="button" className={`${styles.key} ${styles.wide}`} onClick={toggleOverview} aria-pressed={overview !== null}>
          <Icon name="grid" />
          <span className="max-sm:sr-only">Overview</span>
        </button>
      </div>
    </section>
  );
}
