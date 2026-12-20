import lottie from "lottie-web/build/player/lottie_light";

// Original Lottie shape layers for browsers without WebGL2.
export function createVectorOrbit(container: HTMLElement) {
  const animation = lottie.loadAnimation({
    container, renderer: "svg", autoplay: false, loop: false,
    animationData: {
      v: "5.12.0", fr: 30, ip: 0, op: 25, w: 240, h: 240, assets: [],
      layers: [[0.03, 0.57, 0.7], [0.39, 0.4, 0.95], [0.55, 0.36, 0.96]].map((color, i) => ({
        ty: 4, ind: i + 1, ip: 0, op: 25, st: 0, sr: 1,
        ks: {
          o: { k: 100 }, a: { k: [0, 0, 0] }, s: { k: [100, 100, 100] }, p: { k: [120, 120, 0] },
          r: { a: 1, k: [
            { t: 0, s: [60 * i], e: [60 * i + 180], o: { x: [0.2], y: [0.7] }, i: { x: [0.2], y: [1] } },
            { t: 24, s: [60 * i + 180] },
          ] },
        },
        shapes: [
          { ty: "el", d: 1, p: { k: [0, 0] }, s: { k: [188, 70] } },
          { ty: "st", c: { k: [...color, 1] }, w: { k: 2.5 }, o: { k: 100 }, lc: 2, lj: 2 },
        ],
      })),
    },
  });
  const turn = () => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      animation.goToAndStop(animation.currentFrame < 10 ? 12 : 0, true);
    } else animation.goToAndPlay(0, true);
  };
  turn();
  return { turn, dispose: () => animation.destroy() };
}
