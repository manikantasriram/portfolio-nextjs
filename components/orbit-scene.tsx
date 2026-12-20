"use client";

import { useEffect, useRef, useState } from "react";
import { ReactAtom } from "./hero-backdrop";

type OrbitView = { turn: () => void; dispose: () => void };

/** Load one renderer only after the visitor opens the editor's second view. */
export default function OrbitScene() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const vector = useRef<HTMLSpanElement>(null);
  const view = useRef<OrbitView | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const surface = canvas.current;
    const container = vector.current;
    if (!surface || !container) return;
    let stopped = false;
    const start = async () => {
      const gl = surface.getContext("webgl2", { alpha: true, antialias: true });
      if (gl) {
        const { createOrbit } = await import("../lib/orbit-three");
        if (stopped) return;
        return createOrbit(surface, gl);
      }
      const { createVectorOrbit } = await import("../lib/orbit-vector");
      if (!stopped) return createVectorOrbit(container);
    };
    start().then((scene) => {
      if (!scene) return;
      if (stopped) return scene.dispose();
      view.current = scene;
      setReady(true);
    }).catch(() => {
      // The static SVG stays visible if a split chunk cannot be fetched.
    });
    return () => {
      stopped = true;
      view.current?.dispose();
      view.current = null;
    };
  }, []);

  return (
    <button type="button" className="orbit-view" aria-label="Rotate orbit" disabled={!ready}
      onClick={() => view.current?.turn()}>
      {!ready && <ReactAtom />}
      <canvas ref={canvas} aria-hidden="true" />
      <span ref={vector} aria-hidden="true" />
    </button>
  );
}
