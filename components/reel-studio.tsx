"use client";

import { ArrowUpRight, Pause, Play, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Scene } from "@/components/reel-scenes";
import { videoEditing } from "@/lib/content";

const { reels, services } = videoEditing;
/** The range runs over every clip: 100 steps each, so one arrow key press is 1% of a clip. */
const STEPS = 100;
const TOTAL = reels.length * STEPS;
const CLIP_SECONDS = 7;
const FPS = 24;
const pad = (n: number) => String(n).padStart(2, "0");

function timecode(position: number) {
  const frames = Math.round((position / STEPS) * CLIP_SECONDS * FPS);
  return `00:00:${pad(Math.floor(frames / FPS))}:${pad(frames % FPS)}`;
}

/** Fixed heights, so the server and the browser draw the same waveform. */
const wave = Array.from({ length: 120 }, (_, i) => 22 + Math.round(Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.37)) * 74));

/**
 * reels.mov as an edit: a 9:16 monitor, the clip bin and a timeline whose four tracks are the four
 * services. The monitor shows a drawing of each technique; the real reel loads from Instagram only
 * when someone asks for it, so the page sends nothing to Instagram before that.
 */
export function ReelStudio() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [watching, setWatching] = useState(false);
  const monitor = useRef<HTMLDivElement>(null);
  const scrubber = useRef<HTMLInputElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const watchButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const position = useRef(35);
  /** Set once the visitor takes control, so scrolling back never restarts the preview. */
  const touched = useRef(false);

  const seek = useCallback((next: number) => {
    position.current = next;
    const clip = Math.min(reels.length - 1, Math.floor(next / STEPS));
    const t = Math.min(1, next / STEPS - clip);
    monitor.current?.style.setProperty("--t", t.toFixed(4));
    if (clock.current) clock.current.textContent = timecode(next);
    if (scrubber.current) {
      scrubber.current.value = String(Math.round(next));
      scrubber.current.setAttribute("aria-valuetext", `Clip ${clip + 1} of ${reels.length}, ${reels[clip]!.title}, ${Math.round(t * 100)}%`);
    }
    setActive(clip);
  }, []);

  // Play while the monitor is on screen. Reduced motion never starts by itself.
  useEffect(() => {
    const el = monitor.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (!touched.current) setPlaying(Boolean(entry?.isIntersecting)); },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || watching) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const delta = Math.min(now - last, 100);
      last = now;
      seek((position.current + (delta / 1000 / CLIP_SECONDS) * STEPS) % TOTAL);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, watching, seek]);

  const choose = (clip: number) => {
    touched.current = true;
    setWatching(false);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    seek(clip * STEPS + (still ? 70 : 0));
    setPlaying(!still);
  };
  const watch = () => {
    touched.current = true;
    setPlaying(false);
    setWatching(true);
    requestAnimationFrame(() => closeButton.current?.focus());
  };
  const close = () => {
    setWatching(false);
    requestAnimationFrame(() => watchButton.current?.focus());
  };

  const reel = reels[active]!;

  return (
    <div className="studio" data-reveal="">
      <div className="bar studio-bar" aria-hidden="true">
        <i /><i /><i />
        <span className="tab on">reels.mov</span>
        <span className="studio-clock" ref={clock}>{timecode(35)}</span>
      </div>

      <div className="studio-main">
        <div className="monitor-pane">
          <div className="monitor" ref={monitor} data-watching={watching} style={{ "--t": 0.35 } as React.CSSProperties}>
            {watching ? (
              <>
                <p className="monitor-wait">Loading from Instagram…</p>
                <iframe
                  key={reel.embedUrl}
                  src={reel.embedUrl}
                  title={`${reel.title}, Instagram reel`}
                  scrolling="no"
                  allow="encrypted-media; picture-in-picture; fullscreen"
                />
                <button type="button" className="monitor-close" ref={closeButton} onClick={close} aria-label="Close the reel">
                  <X size={18} strokeWidth={2.2} aria-hidden="true" />
                </button>
              </>
            ) : (
              <>
                <Scene kind={reel.scene} />
                <span className="monitor-tag" aria-hidden="true">illustrated preview</span>
                <button type="button" className="monitor-play" ref={watchButton} onClick={watch}>
                  <span><Play size={16} fill="currentColor" strokeWidth={0} aria-hidden="true" /> Watch the reel</span>
                  <span className="sr-only">: {reel.title}. Loads from Instagram.</span>
                </button>
              </>
            )}
          </div>
        </div>

        <ol className="bin" aria-label="Featured video edits">
          {reels.map((r, i) => (
            <li key={r.url} className="clip" data-active={i === active}>
              <button type="button" className="clip-pick" aria-pressed={i === active} onClick={() => choose(i)}>
                <span className="clip-thumb"><Scene kind={r.scene} t={r.still} /></span>
                <span className="sr-only">Preview {r.title}</span>
              </button>
              <div className="clip-text">
                <p className="clip-meta"><b>{pad(i + 1)}</b> {r.format}</p>
                <h4>{r.title}</h4>
                <p className="clip-note">{r.highlight}</p>
                <a className="reel-cta" href={r.url} target="_blank" rel="noopener noreferrer">
                  Open on Instagram<span className="sr-only">: {r.title} (opens in a new tab)</span>
                  <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="tl">
        <div className="tl-head">
          <button
            type="button"
            className="tl-toggle"
            disabled={watching}
            onClick={() => { touched.current = true; setPlaying(!playing); }}
          >
            {playing && !watching
              ? <Pause size={15} fill="currentColor" strokeWidth={0} aria-hidden="true" />
              : <Play size={15} fill="currentColor" strokeWidth={0} aria-hidden="true" />}
            {playing && !watching ? "Pause preview" : "Play preview"}
          </button>
          <p className="tl-hint" aria-hidden="true">{"// drag the playhead to scrub the edit"}</p>
        </div>
        <div className="tl-body">
          <div className="tl-names" aria-hidden="true">
            {services.map((s) => (
              <p key={s.track} data-track={s.track}><b>{s.track}</b><span>{s.short}</span></p>
            ))}
          </div>
          <div className="tl-lanes">
            {services.map((s) => (
              <div key={s.track} className="lane" data-track={s.track} aria-hidden="true">
                {s.track === "A1" ? (
                  <svg viewBox="0 0 480 100" preserveAspectRatio="none" focusable="false">
                    <path d={wave.map((h, i) => `M${i * 4 + 2} ${50 - h / 2}v${h}`).join("")} vectorEffect="non-scaling-stroke" />
                  </svg>
                ) : (
                  reels.flatMap((r, clip) =>
                    (r.edit[s.track as "V1" | "V2" | "V3"] ?? []).map(([from, to, label]) => (
                      <span
                        key={`${clip}-${from}`}
                        className="seg"
                        data-active={clip === active}
                        style={{
                          left: `${((clip + from) / reels.length) * 100}%`,
                          width: `calc(${((to - from) / reels.length) * 100}% - 2px)`,
                        }}
                      >
                        {label}
                      </span>
                    )),
                  )
                )}
              </div>
            ))}
            <input
              ref={scrubber}
              className="scrub"
              type="range"
              min={0}
              max={TOTAL - 1}
              step={1}
              defaultValue={35}
              disabled={watching}
              aria-label="Scrub the edit preview"
              onChange={(e) => {
                touched.current = true;
                setPlaying(false);
                seek(Number(e.target.value));
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
