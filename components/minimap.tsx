"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { subscribeTheme } from "@/lib/theme";

const WIDTH = 56;
/** What to draw, and in which colour token. Boxes first, so text lands on top. */
const LAYERS: [selector: string, token: string, alpha: number][] = [
  [".editor, .spot, .prow, .reels, .cform, .walk, .shot, .flow", "--line", 0.55],
  [".spot-screen, .pviz, .monitor, .portrait, .shot img", "--acc", 0.35],
  [".mq", "--acc", 0.9],
  ["p, li, dt, dd, label", "--mute", 0.55],
  [".code .l", "--p", 0.8],
  ["h1, h2, h3, h4", "--ink", 0.95],
  [".btn", "--acc", 0.9],
];

/**
 * The page seen from far away, as in an editor: drawn once from the real layout, with a window you can
 * drag. It repeats what the scrollbar and the nav already do, so it is hidden from screen readers.
 */
export default function Minimap() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const view = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const surface = canvas.current;
    const ctx = surface?.getContext("2d");
    if (!el || !surface || !ctx) return;
    let timer = 0;
    let frame = 0;

    const place = () => {
      frame = 0;
      const page = document.documentElement.scrollHeight;
      if (!view.current) return;
      view.current.style.height = `${(window.innerHeight / page) * el.clientHeight}px`;
      view.current.style.transform = `translateY(${(window.scrollY / page) * el.clientHeight}px)`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(place);
    };

    const draw = () => {
      const page = document.documentElement.scrollHeight;
      const height = el.clientHeight;
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      surface.width = WIDTH * ratio;
      surface.height = height * ratio;
      ctx.scale(ratio, ratio);
      const main = document.querySelector("main");
      const wrap = main?.querySelector(".wrap")?.getBoundingClientRect();
      if (!main || !wrap) return;
      const css = getComputedStyle(document.documentElement);
      const sx = (WIDTH - 8) / wrap.width;
      const sy = height / page;
      for (const [selector, token, alpha] of LAYERS) {
        ctx.fillStyle = css.getPropertyValue(token);
        ctx.globalAlpha = alpha;
        for (const node of main.querySelectorAll(selector)) {
          const r = node.getBoundingClientRect();
          if (!r.width || !r.height || (token === "--mute" && node.querySelector("p, h3, h4, li, dt"))) continue;
          const x = Math.max(4, 4 + (r.left - wrap.left) * sx);
          const y = (r.top + window.scrollY) * sy;
          const w = Math.min(r.width * sx, WIDTH - 4 - x);
          const text = token === "--mute" || token === "--ink" || token === "--p";
          // text becomes one stroke per line, like the zoomed-out code it stands for
          const step = Math.max(2, 26 * sy);
          for (let top = 0; top < Math.max(1, r.height * sy); top += text ? step : Infinity) {
            ctx.fillRect(x, y + top, w, text ? Math.max(1, step * 0.45) : Math.max(1, r.height * sy));
          }
        }
      }
      ctx.globalAlpha = 1;
      place();
      el.dataset.ready = "";
    };
    const redraw = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(draw, 250);
    };

    draw();
    const observer = new ResizeObserver(redraw);
    observer.observe(document.body);
    const stopTheme = subscribeTheme(redraw);
    window.addEventListener("resize", redraw);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      observer.disconnect();
      stopTheme();
      window.removeEventListener("resize", redraw);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  const scrollTo = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const at = (e.clientY - box.top) / box.height;
    window.scrollTo({ top: at * document.documentElement.scrollHeight - window.innerHeight / 2, behavior: "instant" });
  };

  return (
    <div
      ref={root}
      className="mini"
      aria-hidden="true"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        // the lazy sections must have their real height before a jump lands
        delete document.documentElement.dataset.lazy;
        scrollTo(e);
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) scrollTo(e);
      }}
    >
      <canvas ref={canvas} />
      <div ref={view} />
    </div>
  );
}
