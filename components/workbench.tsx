"use client";

import { SquareTerminal } from "lucide-react";
import { lazy, Suspense, useEffect } from "react";
import { build } from "@/lib/build";
import { getTool, setTool, toggleTool, useTool } from "@/lib/workbench";

// Each tool downloads the first time it is opened.
const Terminal = lazy(() => import("@/components/terminal"));
const Inspector = lazy(() => import("@/components/inspector"));

/** The tools on top of the page: a terminal (Ctrl+`) and the inspector. */
export function Workbench() {
  const tool = useTool();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || e.altKey || e.shiftKey) return;
      if (!e.ctrlKey || e.code !== "Backquote") return;
      e.preventDefault();
      // the phone menu is modal, so nothing may open behind it
      if (document.querySelector("#menu[open]")) return;
      toggleTool("terminal");
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      setTool(null);
    };
  }, []);

  // A hello for anyone who opens the browser's own console.
  useEffect(() => {
    console.log(
      "%c<Engineer openToWork />%c\nYou read consoles, so we would probably get along.\nPress Ctrl+` for a terminal.\nSource: " + build.repo,
      "font: 700 18px monospace; color: #2563eb",
      "font: 13px monospace",
    );
  }, []);

  return (
    <>
      <Suspense fallback={null}>{tool === "terminal" && <Terminal />}</Suspense>
      <Suspense fallback={null}>{tool === "inspect" && <Inspector />}</Suspense>
    </>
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
