/** Shared scroll effects. Small touch screens load this module without desktop interactions or SplitText. */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Where the scroll "playhead" sits in the viewport while the commit graph draws. */
const PLAYHEAD = "62%";

const scrubScenes = {
  /** Ease the CSS ticker out of a fast scroll without overriding its pause control. */
  marquee(band: HTMLElement) {
    const animation = band.querySelector(".mq-track")?.getAnimations()[0];
    if (!animation) return;
    const resetSpeed = gsap.to(animation, { playbackRate: 1, duration: 0.85, ease: "power2.out", paused: true });
    ScrollTrigger.create({
      trigger: band,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        animation.playbackRate = 1 + Math.min(1.5, Math.abs(self.getVelocity()) / 1200);
        resetSpeed.invalidate().restart();
      },
    });
  },

  /** Draws the timeline with the scroll and lights up nodes as they pass. */
  graph(list: HTMLElement) {
    // data-top / data-bottom are kept in sync by experience.tsx
    list.querySelectorAll<SVGPathElement>(".g-line").forEach((path) => {
      gsap.fromTo(
        path,
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          ease: "none",
          autoRound: false, // path is 1 unit long, rounding would snap it
          scrollTrigger: {
            trigger: list,
            start: () => `top+=${path.dataset.top} ${PLAYHEAD}`,
            end: () => `top+=${path.dataset.bottom} ${PLAYHEAD}`,
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        },
      );
    });
    list.querySelectorAll(".node").forEach((node) => {
      ScrollTrigger.create({
        trigger: node,
        start: `center ${PLAYHEAD}`,
        onEnter: () => node.classList.add("on"),
        onLeaveBack: () => node.classList.remove("on"),
      });
    });
  },

  /** Words go from muted to full ink as you scroll. */
  statement(statement: HTMLElement) {
    const words = statement.querySelectorAll(".w");
    let lit = 0;
    ScrollTrigger.create({
      trigger: statement,
      start: "top 82%",
      end: "bottom 56%",
      onUpdate: (self) => {
        const next = Math.round(self.progress * words.length);
        if (next === lit) return;
        const [from, to] = next > lit ? [lit, next] : [next, lit];
        for (let i = from; i < to; i++) words[i].classList.toggle("on", next > lit);
        lit = next;
      },
    });
  },
};

export function start() {
  gsap.registerPlugin(ScrollTrigger);
  const context = gsap.context(() => {});

  // Lazy sections and web fonts both shift the layout, so re-measure when they settle.
  let timer = 0;
  let disposed = false;
  const refresh = () => {
    if (disposed) return;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => ScrollTrigger.refresh(true), 200);
  };
  const projects = document.getElementById("project-results");
  const resize = new ResizeObserver(refresh);
  if (projects) resize.observe(projects);
  document.addEventListener("contentvisibilityautostatechange", refresh, true);
  if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(refresh);

  function dispose() {
    window.clearTimeout(timer);
    document.removeEventListener("contentvisibilityautostatechange", refresh, true);
    disposed = true;
    resize.disconnect();
    context.revert();
  }

  return {
    attach(scene: keyof typeof scrubScenes, el: HTMLElement) {
      const bind = () => context.add(() => scrubScenes[scene](el));
      // A fast jump can reveal Experience before React commits its measured SVG.
      if (scene === "graph" && !el.querySelector(".g-line")) {
        const observer = new MutationObserver(() => {
          if (!el.querySelector(".g-line")) return;
          observer.disconnect();
          bind();
        });
        observer.observe(el, { childList: true });
        context.add(() => () => observer.disconnect());
      } else {
        bind();
      }
    },
    dispose,
  };
}
