/** Pure geometry for a scrolling strip of columns. No DOM, so it can be tested on its own. */

export interface Column {
  id: string;
  width: number;
}

export interface Rect {
  id: string;
  /** Left edge relative to the screen. Negative means off the left side. */
  x: number;
  width: number;
  visible: "full" | "partial" | "off";
}

interface Screen {
  width: number;
  gap: number;
}

/** The three widths a column cycles through, as fractions of the screen. */
export const WIDTHS = [1 / 3, 1 / 2, 2 / 3] as const;

export function nextWidth(current: number): number {
  return WIDTHS.find((w) => w > current + 0.01) ?? WIDTHS[0];
}

function starts(columns: Column[], gap: number): number[] {
  let x = gap;
  return columns.map((column) => {
    const start = x;
    x += column.width + gap;
    return start;
  });
}

/** Scrolls as little as possible to bring the focused column fully on screen. */
export function scrollToFocus(columns: Column[], focus: number, scroll: number, screen: Screen): number {
  const column = columns[focus];
  if (!column) return 0;
  const lefts = starts(columns, screen.gap);
  const left = lefts[focus]! - screen.gap;
  const right = lefts[focus]! + column.width + screen.gap;
  const total = lefts.at(-1)! + columns.at(-1)!.width + screen.gap;

  let next = scroll;
  if (right > next + screen.width) next = right - screen.width;
  if (left < next) next = left;
  return Math.max(0, Math.min(next, Math.max(0, total - screen.width)));
}

export function layout(columns: Column[], scroll: number, screen: Screen): Rect[] {
  const lefts = starts(columns, screen.gap);
  return columns.map((column, i) => {
    const x = Math.round(lefts[i]! - scroll);
    const width = Math.round(column.width);
    const right = x + width;
    const visible = x >= 0 && right <= screen.width ? "full" : right <= 0 || x >= screen.width ? "off" : "partial";
    return { id: column.id, x, width, visible };
  });
}
