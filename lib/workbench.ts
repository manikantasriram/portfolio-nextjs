"use client";

import { useSyncExternalStore } from "react";

/** The editor-like tools that sit on top of the page. Only one is open at a time. */
export type Tool = "palette" | "terminal" | "inspect" | null;

let tool: Tool = null;
const listeners = new Set<() => void>();

export function setTool(next: Tool) {
  if (next === tool) return;
  tool = next;
  listeners.forEach((listener) => listener());
}

export const getTool = () => tool;
export const toggleTool = (next: Exclude<Tool, null>) => setTool(tool === next ? null : next);

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const useTool = () => useSyncExternalStore(subscribe, getTool, () => null);

const never = () => () => {};
/** "⌘" on Apple devices, "Ctrl" elsewhere. */
export const useModKey = () =>
  useSyncExternalStore(never, () => (/Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘" : "Ctrl"), () => "Ctrl");
