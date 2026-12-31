"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    /** Set once the animation layer has started (read by the bootstrap script in layout.tsx). */
    __motionReady?: boolean;
  }
}

type Scenes = ReturnType<typeof import("@/lib/motion-scenes").start>;
type ScrollScenes = ReturnType<typeof import("@/lib/scroll-scenes").start>;
type EnterScene = Parameters<Scenes["enter"]>[0];
type ScrubScene = Parameters<Scenes["attach"]>[0];

const SCRUB_SCENES = ["graph", "statement", "marquee"];
// Pointer movement alone should not download GSAP; only deliberate interaction or scroll does.
const INTENT_EVENTS = ["pointerdown", "touchstart", "keydown", "wheel", "scroll"] as const;

/**
 * CSS reveals via IntersectionObserver for data-reveal / data-stagger / data-line / data-pop.
 * data-scene elements get GSAP scenes, loaded after the first interaction; until then they fall back
 * to the CSS reveal. Does nothing with reduced motion.
 */
export function Motion() {
  useEffect(() => {
    window.__motionReady = true;
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      delete root.dataset.js; // CSS only hides elements while this is set
      delete root.dataset.lazy;
      return;
    }

    // Phones keep CSS entrances and only load scroll effects on the first scroll.
    const lightweightMobile = window.matchMedia("(max-width: 600px) and (pointer: coarse)").matches;
    let scenes: Scenes | ScrollScenes | undefined;
    let requested = false;
    let stopped = false;
    const staggerTimers = new Set<ReturnType<typeof setTimeout>>();
    const waiting = new Set<HTMLElement>();

    /** Runs `run` once the page has not scrolled for a quarter of a second. */
    let settleTimer = 0;
    let onSettleScroll: (() => void) | undefined;
    const whenScrollSettles = (run: () => void) => {
      const done = () => {
        if (onSettleScroll) window.removeEventListener("scroll", onSettleScroll);
        run();
      };
      onSettleScroll = () => {
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(done, 250);
      };
      window.addEventListener("scroll", onSettleScroll, { passive: true });
      settleTimer = window.setTimeout(done, 250);
    };

    const editor = document.querySelector<HTMLElement>(".hero .code");
    const stopListeningForIntent = () => {
      INTENT_EVENTS.forEach((type) => window.removeEventListener(type, requestScenes));
      editor?.removeEventListener("pointerenter", requestScenes);
    };

    function requestScenes() {
      if (requested || stopped) return;
      requested = true;
      stopListeningForIntent();
      const load = lightweightMobile ? import("@/lib/scroll-scenes") : import("@/lib/motion-scenes");
      load
        .then((loaded) => {
          if (stopped) return;
          // Starting ScrollTrigger mid-scroll cancels a smooth nav jump, so wait until scrolling stops.
          whenScrollSettles(() => {
            if (stopped) return;
            scenes = loaded.start();
            for (const el of waiting) scenes.attach(el.dataset.scene as ScrubScene, el);
            waiting.clear();
          });
        })
        .catch(() => {
          if (stopped) return;
          delete root.dataset.js; // failed to load, just show everything
          delete root.dataset.lazy;
        });
    }
    if (lightweightMobile) {
      window.addEventListener("scroll", requestScenes, { passive: true });
      if (window.scrollY > 0) requestScenes();
    } else {
      editor?.addEventListener("pointerenter", requestScenes, { passive: true });
      INTENT_EVENTS.forEach((type) => window.addEventListener(type, requestScenes, { passive: true }));
    }

    const reveal = (el: HTMLElement) => {
      const scene = el.dataset.scene;
      if (scene && SCRUB_SCENES.includes(scene)) {
        // scroll-linked, needs GSAP
        if (scenes) scenes.attach(scene as ScrubScene, el);
        else {
          waiting.add(el);
          if (!lightweightMobile) requestScenes();
        }
      } else if (scene && scenes && "enter" in scenes) {
        scenes.enter(scene as EnterScene, el);
      } else if (el.hasAttribute("data-stagger")) {
        el.querySelectorAll<HTMLElement>("[data-item]").forEach((item, i) => {
          item.style.transitionDelay = `${i * 55}ms`;
          item.classList.add("in");
          // remove the delay so it doesn't slow down hover transitions
          const timer = setTimeout(() => {
            item.style.transitionDelay = "";
            staggerTimers.delete(timer);
          }, 1400 + i * 55);
          staggerTimers.add(timer);
        });
      } else {
        el.classList.add("in");
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          io.unobserve(entry.target);
          reveal(entry.target as HTMLElement);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document
      .querySelectorAll("[data-reveal], [data-stagger], [data-line], [data-pop], [data-scene]")
      .forEach((el) => io.observe(el));

    const ticker = document.querySelector<HTMLElement>(".mq");
    const visibility = new IntersectionObserver(([entry]) => {
      if (!stopped) ticker?.toggleAttribute("data-offscreen", !entry.isIntersecting);
    });
    if (ticker) visibility.observe(ticker);

    // Card animations play a set number of times whenever they come into view, never endlessly.
    const loops = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.toggleAttribute("data-run", e.isIntersecting)),
      { threshold: 0.4 },
    );
    document.querySelectorAll("[data-loop]").forEach((el) => loops.observe(el));

    const stop = () => {
      if (stopped) return;
      stopped = true;
      window.clearTimeout(settleTimer);
      if (onSettleScroll) window.removeEventListener("scroll", onSettleScroll);
      stopListeningForIntent();
      io.disconnect();
      visibility.disconnect();
      loops.disconnect();
      ticker?.removeAttribute("data-offscreen");
      waiting.clear();
      staggerTimers.forEach((timer) => clearTimeout(timer));
      staggerTimers.clear();
      scenes?.dispose();
    };
    // reduced motion switched on mid-visit: stop and show everything
    const onReduceChange = () => {
      if (!reduce.matches) return;
      stop();
      delete root.dataset.js;
      delete root.dataset.lazy;
    };
    reduce.addEventListener("change", onReduceChange);

    return () => {
      reduce.removeEventListener("change", onReduceChange);
      stop();
    };
  }, []);

  return null;
}
