"use client";

import { Box, Code2 } from "lucide-react";
import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { ReactAtom } from "./hero-backdrop";

const OrbitScene = lazy(() => import("./orbit-scene"));

// The optional scene must never replace the portfolio with an error page.
class SceneBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    return this.state.failed ? <ReactAtom /> : this.props.children;
  }
}

export function OrbitToggle() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  const label = open ? "Show developer code" : "Explore interactive orbit";
  return (
    <>
      <button className="orbit-toggle" type="button" ref={toggle} title={label} aria-label={label}
        aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <Code2 size={17} /> : <Box size={17} />}
      </button>
      {open && (
        <div className="orbit-stage">
          <SceneBoundary>
            <Suspense fallback={<ReactAtom />}>
              <OrbitScene />
            </Suspense>
          </SceneBoundary>
        </div>
      )}
    </>
  );
}
