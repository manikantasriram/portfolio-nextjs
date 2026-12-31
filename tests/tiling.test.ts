import { describe, expect, it } from "vitest";
import { layout, nextWidth, scrollToFocus } from "@/lib/tiling";

const screen = { width: 1000, gap: 10 };
const columns = ["a", "b", "c"].map((id) => ({ id, width: 500 }));

describe("scrollToFocus", () => {
  it("doesn't scroll when the column already fits", () => {
    expect(scrollToFocus(columns, 0, 0, screen)).toBe(0);
  });
  it("scrolls right just far enough", () => {
    const scroll = scrollToFocus(columns, 1, 0, screen);
    const rect = layout(columns, scroll, screen)[1]!;
    expect(rect.visible).toBe("full");
    expect(rect.x + rect.width).toBe(screen.width - screen.gap);
  });
  it("comes back to zero on the first column", () => {
    expect(scrollToFocus(columns, 0, 540, screen)).toBe(0);
  });
  it("shows the start of a column wider than the screen", () => {
    expect(scrollToFocus([{ id: "wide", width: 1600 }], 0, 300, screen)).toBe(0);
  });
  it("handles an empty strip", () => {
    expect(scrollToFocus([], 0, 100, screen)).toBe(0);
  });
});

describe("layout", () => {
  it("reports what is on screen", () => {
    expect(layout(columns, 0, screen).map((r) => r.visible)).toEqual(["full", "partial", "off"]);
  });
});

it("cycles through the three widths", () => {
  expect(nextWidth(1 / 3)).toBe(1 / 2);
  expect(nextWidth(1 / 2)).toBe(2 / 3);
  expect(nextWidth(2 / 3)).toBe(1 / 3);
});
