"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { videoEditing } from "@/lib/content";

const { reels, services } = videoEditing;

const FRAMES = 12;
const total = reels.reduce((sum, reel) => sum + reel.seconds, 0);
const starts = reels.map((_, i) => reels.slice(0, i).reduce((sum, reel) => sum + reel.seconds, 0));
const marks = Array.from({ length: Math.floor(total / 30) + 1 }, (_, i) => i * 30);

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/** Mirrored bars, one per half second. */
const wavePath = (wave: string) =>
  [...wave].map((level, i) => `M${i + 0.5} ${10 - +level}V${10.6 + +level}`).join("");

/** Opening lines of the contact message. Kept apart so a second click can replace them, but never the visitor's own words. */
const brief = (wanted: string[], like: string) =>
  `Hi Manikanta, I'd like a quote for ${wanted.length ? wanted.join(", ").toLowerCase() : "a video edit"}.` +
  (like ? ` Something like "${like}" on your portfolio.` : "") +
  "\n\nAbout the footage: ";

/**
 * Six published reels laid out as an editing timeline. Instagram's own player sits in the monitor, and
 * there is only ever one of it: choosing another clip replaces it, so two reels can never play at once.
 * Moving a mouse along the timeline shows that moment of the reel in the monitor.
 */
export function ReelStudio() {
  const [clip, setClip] = useState(0);
  const [picked, setPicked] = useState(false);
  const [scrub, setScrub] = useState<{ clip: number; at: number } | null>(null);
  const [wanted, setWanted] = useState<string[]>([]);
  const studio = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const lastBrief = useRef("");

  // The first time the timeline is on screen, run the playhead over clip one so it is clear that it moves.
  useEffect(() => {
    const el = track.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: number | undefined;
    let step = 0;
    const stop = () => {
      window.clearInterval(timer);
      timer = undefined;
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        timer = window.setInterval(() => {
          step += 1;
          setScrub(step < FRAMES ? { clip: 0, at: step / FRAMES } : null);
          if (step >= FRAMES) stop();
        }, 130);
      },
      { threshold: 0.6 },
    );
    const take = () => {
      if (timer) setScrub(null);
      stop();
      io.disconnect();
    };
    io.observe(el);
    const root = studio.current;
    root?.addEventListener("pointerdown", take, { once: true });
    el.addEventListener("pointerenter", take, { once: true });
    return () => {
      io.disconnect();
      stop();
      root?.removeEventListener("pointerdown", take);
      el.removeEventListener("pointerenter", take);
    };
  }, []);

  function move(event: PointerEvent<HTMLButtonElement>, i: number) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    setScrub({ clip: i, at: Math.min(0.999, Math.max(0, (event.clientX - box.left) / box.width)) });
  }

  function choose(i: number, button: HTMLElement) {
    setClip(i);
    setPicked(true);
    setScrub(null);
    // on phones the timeline scrolls sideways: bring the chosen clip to the middle
    const scroller = track.current?.parentElement;
    if (!scroller || scroller.scrollWidth <= scroller.clientWidth) return;
    const shift = button.getBoundingClientRect().left - scroller.getBoundingClientRect().left;
    scroller.scrollBy({ left: shift - (scroller.clientWidth - button.offsetWidth) / 2 });
  }

  function writeBrief() {
    const field = document.querySelector<HTMLTextAreaElement>("#cf-message");
    if (!field || (field.value && field.value !== lastBrief.current)) return;
    lastBrief.current = brief(wanted, picked ? reels[clip].title : "");
    field.value = lastBrief.current;
  }

  const current = reels[clip];
  const shown = scrub ? reels[scrub.clip] : current;
  const now = scrub ? starts[scrub.clip] + scrub.at * shown.seconds : starts[clip];
  const frame = scrub ? Math.floor(scrub.at * FRAMES) : 0;

  return (
    <div className="studio" ref={studio} data-reveal="">
      <div className="bar" aria-hidden="true">
        <i /><i /><i />
        <span className="tab on">reels.mov</span>
        <span className="studio-clock"><b>{clock(now)}</b> / {clock(total)}</span>
      </div>

      <div className="studio-main">
        <div className="clip-info">
          <p className="clip-count">
            <b>{String((scrub?.clip ?? clip) + 1).padStart(2, "0")}</b>/{String(reels.length).padStart(2, "0")} {shown.format}
          </p>
          <h4>{shown.title}</h4>
          <p className="clip-note">{shown.highlight}</p>
          <dl className="clip-facts">
            {shown.client && <div><dt>client</dt><dd>{shown.client}</dd></div>}
            {shown.tools && <div><dt>tools</dt><dd>{shown.tools}</dd></div>}
            <div><dt>length</dt><dd>{Math.round(shown.seconds)} seconds</dd></div>
            <div><dt>posted</dt><dd>{shown.year}</dd></div>
          </dl>
          <a className="clip-link" href={shown.url} target="_blank" rel="noopener noreferrer">
            Open on Instagram<span className="sr-only">: {shown.title} (opens in a new tab)</span>
            <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>

        <div className="monitor" style={{ "--sheet": `url(${current.frames})` } as CSSProperties}>
          <iframe
            key={current.embedUrl}
            src={current.embedUrl}
            title={`${current.title}, Instagram reel`}
            loading="lazy"
            scrolling="no"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          />
          <div
            className="monitor-scrub"
            aria-hidden="true"
            data-on={scrub !== null}
            style={{ "--sheet": `url(${shown.frames})`, "--frame": frame } as CSSProperties}
          />
        </div>

        <div className="brief">
          <p className="brief-open"><i aria-hidden="true" />{videoEditing.availability}</p>
          <p className="brief-note">{videoEditing.offer}</p>
          <fieldset>
            <legend className="sr-only">What do you need?</legend>
            {services.map((service) => (
              <label key={service.title}>
                <input
                  type="checkbox"
                  checked={wanted.includes(service.title)}
                  onChange={(event) =>
                    setWanted((all) =>
                      event.target.checked ? [...all, service.title] : all.filter((title) => title !== service.title),
                    )
                  }
                />
                <span><b>{service.title}</b><small>{service.description}</small></span>
              </label>
            ))}
          </fieldset>
          <a className="btn main" href="#contact" onClick={writeBrief}>
            Ask for a quote
            <ArrowDownRight className="i-out" strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="timeline">
        <div className="track" ref={track} onPointerLeave={() => setScrub(null)}>
          <div className="ruler" aria-hidden="true">
            {marks.map((at) => (
              <span key={at} style={{ left: `${(at / total) * 100}%` }}>{clock(at)}</span>
            ))}
          </div>
          <ol className="clips" aria-label="Choose an edit">
            {reels.map((reel, i) => (
              <li key={reel.url} style={{ width: `${(reel.seconds / total) * 100}%` }}>
                <button
                  type="button"
                  className="clip"
                  aria-pressed={i === clip}
                  onClick={(event) => choose(i, event.currentTarget)}
                  onPointerMove={(event) => move(event, i)}
                >
                  <span className="clip-name">{reel.title}</span>
                  <span className="strip" aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={reel.frames} alt="" width={3024} height={448} loading="lazy" decoding="async" />
                  </span>
                  <svg
                    className="wave"
                    viewBox={`0 0 ${reel.wave.length} 20.6`}
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d={wavePath(reel.wave)} vectorEffect="non-scaling-stroke" />
                  </svg>
                </button>
              </li>
            ))}
          </ol>
          <span className="playhead" aria-hidden="true" style={{ "--at": now / total } as CSSProperties} />
        </div>
      </div>
    </div>
  );
}
