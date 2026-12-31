"use client";

import { Command, SquareTerminal } from "lucide-react";
import { lazy, Suspense, useEffect, useState } from "react";
import { build } from "@/lib/build";
import { getTool, setTool, toggleTool, useModKey, useTool } from "@/lib/workbench";

// Each tool downloads the first time it is opened.
const CommandPalette = lazy(() => import("@/components/command-palette"));
const Terminal = lazy(() => import("@/components/terminal"));
const Inspector = lazy(() => import("@/components/inspector"));
const Minimap = lazy(() => import("@/components/minimap"));

/** Keyboard shortcuts and the tools they open: palette (Ctrl+K), terminal (Ctrl+`), inspector, minimap. */
export function Workbench() {
  const tool = useTool();
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || e.altKey || e.shiftKey) return;
      const palette = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k";
      const terminal = e.ctrlKey && e.code === "Backquote";
      if (!palette && !terminal) return;
      e.preventDefault();
      // the phone menu is modal, so nothing may open behind it
      if (document.querySelector("#menu[open]")) return;
      toggleTool(palette ? "palette" : "terminal");
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      setTool(null);
    };
  }, []);

  // The minimap fills the empty margin of large screens, once the page has settled.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1536px) and (pointer: fine)");
    let timer = 0;
    const update = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setWide(query.matches), query.matches ? 1200 : 0);
    };
    update();
    query.addEventListener("change", update);
    return () => {
      window.clearTimeout(timer);
      query.removeEventListener("change", update);
    };
  }, []);

  // A hello for anyone who opens the browser's own console.
  useEffect(() => {
    console.log(
      "%c<Engineer openToWork />%c\nYou read consoles, so we would probably get along.\nPress Ctrl+K for commands or Ctrl+` for a terminal.\nSource: " + build.repo,
      "font: 700 18px monospace; color: #2563eb",
      "font: 13px monospace",
    );
  }, []);

  return (
    <>
      <Suspense fallback={null}>{tool === "palette" && <CommandPalette />}</Suspense>
      <Suspense fallback={null}>{tool === "terminal" && <Terminal />}</Suspense>
      <Suspense fallback={null}>{tool === "inspect" && <Inspector />}</Suspense>
      <Suspense fallback={null}>{wide && <Minimap />}</Suspense>
    </>
  );
}

export function CommandButton() {
  const mod = useModKey();
  return (
    <button
      type="button"
      className="cmdk"
      aria-haspopup="dialog"
      aria-keyshortcuts="Control+K Meta+K"
      onClick={() => setTool("palette")}
    >
      <Command size={14} strokeWidth={1.8} aria-hidden="true" />
      <span>Commands</span>
      <kbd aria-hidden="true">{mod === "⌘" ? "⌘K" : "Ctrl K"}</kbd>
    </button>
  );
}

/** For the phone menu: closes it, then opens the terminal. */
export function TerminalButton({ before }: { before: () => void }) {
  return (
    <button
      type="button"
      className="btn"
      onClick={() => {
        before();
        if (getTool() !== "terminal") setTool("terminal");
      }}
    >
      Terminal <SquareTerminal size={20} aria-hidden="true" />
    </button>
  );
}
