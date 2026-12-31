"use client";

import { useState } from "react";
import { type Column, layout, nextWidth, scrollToFocus } from "@/lib/tiling";
import styles from "./demos.module.css";

/** A 1920-wide display, drawn at half the width of the stage so both sides of the strip show. */
const SCREEN = { width: 1920, gap: 24 };
const STAGE = SCREEN.width * 1.9;
const LEFT = (STAGE - SCREEN.width) / 2;
const NAMES = ["A", "B", "C", "D", "E"];

const pct = (px: number) => `${(px / STAGE) * 100}%`;
const toColumns = (fractions: number[]): Column[] => fractions.map((f, i) => ({ id: NAMES[i]!, width: f * SCREEN.width - SCREEN.gap * 1.5 }));

const FRACTIONS = [1 / 2, 1 / 2, 1 / 3, 2 / 3, 1 / 3];
const initial = { fractions: FRACTIONS, focus: 2, scroll: scrollToFocus(toColumns(FRACTIONS), 2, 0, SCREEN) };

export function TilingDemo() {
  const [state, setState] = useState(initial);
  const { fractions, focus, scroll } = state;
  const rects = layout(toColumns(fractions), scroll, SCREEN);

  function update(nextFocus: number, nextFractions = fractions) {
    setState({
      fractions: nextFractions,
      focus: nextFocus,
      scroll: scrollToFocus(toColumns(nextFractions), nextFocus, scroll, SCREEN),
    });
  }

  return (
    <figure className={styles.demo}>
      <p className={styles.head}>Layout engine, seen from outside the screen</p>
      <div className={styles.stage} aria-hidden="true">
        {rects.map((rect, i) => (
          <div
            key={rect.id}
            className={styles.pane}
            data-visible={rect.visible}
            data-focused={i === focus || undefined}
            style={{ width: pct(rect.width), transform: `translateX(${((LEFT + rect.x) / rect.width) * 100}%)` }}
          >
            {rect.id}
          </div>
        ))}
        <div className={styles.monitor} style={{ left: pct(LEFT), width: pct(SCREEN.width) }} />
      </div>
      <div className={styles.controls}>
        <button type="button" className="btn" onClick={() => update(focus - 1)} disabled={focus === 0}>
          Focus left
        </button>
        <button type="button" className="btn" onClick={() => update(focus + 1)} disabled={focus === NAMES.length - 1}>
          Focus right
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => update(focus, fractions.map((f, i) => (i === focus ? nextWidth(f) : f)))}
        >
          Change width
        </button>
      </div>
      <table className={styles.rects}>
        <caption className="sr-only">Window rectangles on a 1920 pixel wide display</caption>
        <thead>
          <tr>
            <th scope="col">window</th>
            <th scope="col">x</th>
            <th scope="col">width</th>
            <th scope="col">on screen</th>
          </tr>
        </thead>
        <tbody>
          {rects.map((rect, i) => (
            <tr key={rect.id} data-focused={i === focus || undefined}>
              <th scope="row">
                {rect.id}
                {i === focus && <span className="font-sans"> (focused)</span>}
              </th>
              <td>{rect.x}</td>
              <td>{rect.width}</td>
              <td data-visible={rect.visible}>{{ full: "yes", partial: "partly", off: "no" }[rect.visible]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className={`${styles.caption} pt-4`}>
        The engine only does this arithmetic. A separate layer moves the real windows. This is a TypeScript sketch of the idea; Strider&apos;s
        engine is in Rust.
      </figcaption>
    </figure>
  );
}
