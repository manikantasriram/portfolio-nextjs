"use client";

import { ArrowDownRight, ArrowUpRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";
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
 * Six published reels as cards, with one editing timeline underneath. The two are linked: a card plays its
 * clip and moves the playhead, and clicking the timeline plays the card from that moment. Clicking again
 * pauses. There is one video element, which sits over the chosen card, so two reels can never play at once.
 * While it is paused, moving a mouse over a card or along the timeline shows that moment of the reel.
 */
export function ReelStudio() {
  const [clip, setClip] = useState(0);
  const [picked, setPicked] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [failed, setFailed] = useState(false);
  const [muted, setMuted] = useState(false);
  const [scrub, setScrub] = useState<{ clip: number; at: number } | null>(null);
  const [wanted, setWanted] = useState<string[]>([]);
  const studio = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const playhead = useRef<HTMLSpanElement>(null);
  const time = useRef<HTMLElement>(null);
  const seekTo = useRef(0);
  const lastBrief = useRef("");

  /** Moves the playhead and the clock. Written to the DOM, so playback doesn't re-render on every frame. */
  const paint = useCallback((seconds: number) => {
    playhead.current?.style.setProperty("--at", String(seconds / total));
    if (time.current) time.current.textContent = clock(seconds);
  }, []);

  useEffect(() => {
    if (scrub) {
      paint(starts[scrub.clip] + scrub.at * reels[scrub.clip].seconds);
      return;
    }
    const position = () => starts[clip] + Math.min(video.current?.currentTime ?? 0, reels[clip].seconds);
    let frame = 0;
    const follow = () => {
      paint(position());
      frame = requestAnimationFrame(follow);
    };
    if (playing) follow();
    else if (video.current?.readyState) paint(position());
    else paint(starts[clip] + seekTo.current);
    return () => cancelAnimationFrame(frame);
  }, [scrub, playing, clip, paint]);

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
        if (!video.current?.paused) return;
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
    root?.addEventListener("keydown", take, { once: true });
    el.addEventListener("pointerenter", take, { once: true });
    return () => {
      io.disconnect();
      stop();
      root?.removeEventListener("pointerdown", take);
      root?.removeEventListener("keydown", take);
      el.removeEventListener("pointerenter", take);
    };
  }, []);

  // Scrolling the whole section away pauses it.
  useEffect(() => {
    const el = studio.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.current?.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function play(i: number, seconds: number) {
    const player = video.current;
    if (!player) return;
    setPicked(true);
    setScrub(null);
    setFailed(false);
    seekTo.current = seconds;
    if (i !== clip || player.error) {
      setClip(i);
      player.src = reels[i].video;
      reveal(i);
    }
    if (player.readyState) player.currentTime = seconds;
    // rejected when another clip is chosen before this one has loaded
    player.play().catch(() => {});
  }

  /** Play or pause where the playhead is. */
  function toggle() {
    const player = video.current;
    if (!player) return;
    if (player.paused) play(clip, player.ended ? 0 : player.readyState ? player.currentTime : seekTo.current);
    else player.pause();
  }

  /** On smaller screens the cards and the timeline scroll sideways: bring the clip to the middle of both. */
  function reveal(i: number) {
    for (const [scroller, name] of [[rail.current, ".reel"], [track.current?.parentElement, ".clip"]] as const) {
      const item = scroller?.querySelectorAll<HTMLElement>(name)[i];
      if (!scroller || !item || scroller.scrollWidth <= scroller.clientWidth) continue;
      const shift = item.getBoundingClientRect().left - scroller.getBoundingClientRect().left;
      scroller.scrollBy({ left: shift - (scroller.clientWidth - item.offsetWidth) / 2 });
    }
  }

  /** The clip and moment under the pointer. */
  function locate(x: number) {
    const box = track.current!.getBoundingClientRect();
    const seconds = Math.min(0.9999, Math.max(0, (x - box.left) / box.width)) * total;
    const i = starts.findLastIndex((start) => start <= seconds);
    return { clip: i, at: Math.min(0.99, (seconds - starts[i]) / reels[i].seconds) };
  }

  function click(event: MouseEvent<HTMLDivElement>) {
    const button = (event.target as HTMLElement).closest<HTMLElement>(".clip");
    // the keyboard has no position: play or pause the focused clip
    const spot = event.detail === 0 && button ? { clip: Number(button.dataset.clip), at: 0 } : locate(event.clientX);
    if (spot.clip === clip && (playing || event.detail === 0)) toggle();
    else play(spot.clip, spot.at * reels[spot.clip].seconds);
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && !playing) setScrub(locate(event.clientX));
  }

  function hoverCard(event: PointerEvent<HTMLElement>, i: number) {
    if (event.pointerType !== "mouse" || playing) return;
    const box = event.currentTarget.getBoundingClientRect();
    setScrub({ clip: i, at: Math.min(0.99, Math.max(0, (event.clientX - box.left) / box.width)) });
  }

  function writeBrief() {
    const field = document.querySelector<HTMLTextAreaElement>("#cf-message");
    if (!field || (field.value && field.value !== lastBrief.current)) return;
    lastBrief.current = brief(wanted, picked ? reels[clip].title : "");
    field.value = lastBrief.current;
  }

  const on = scrub?.clip ?? clip;
  const shown = reels[on];

  return (
    <div className="studio" ref={studio} data-reveal="">
      <div className="bar" aria-hidden="true">
        <i /><i /><i />
        <span className="tab on">reels.mov</span>
        <span className="studio-note">{"// one plays at a time"}</span>
      </div>

      <div className="reel-rail" ref={rail}>
        <div className="reel-player" data-wait={playing && waiting} style={{ gridColumn: clip + 1 }}>
          {/* the source of later clips is set in play(), inside the click, so browsers allow the sound */}
          <video
            ref={video}
            src={reels[0].video}
            preload="none"
            playsInline
            muted={muted}
            aria-label={`${reels[clip].title}, video reel`}
            onLoadedMetadata={(event) => {
              const player = event.currentTarget;
              if (Math.abs(player.currentTime - seekTo.current) > 0.3) player.currentTime = seekTo.current;
            }}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onWaiting={() => setWaiting(true)}
            onPlaying={() => setWaiting(false)}
            onEnded={() => clip < reels.length - 1 && play(clip + 1, 0)}
            onError={() => {
              setPlaying(false);
              setFailed(true);
            }}
          />
        </div>
        <ol aria-label="Edits">
          {reels.map((reel, i) => {
            const live = playing && i === clip;
            return (
              <li key={reel.url} className="reel" data-active={i === on}>
                <div className="monitor" onPointerMove={(event) => hoverCard(event, i)} onPointerLeave={() => setScrub(null)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={reel.cover} alt="" width={540} height={960} loading="lazy" decoding="async" />
                  {scrub?.clip === i && (
                    <span
                      className="monitor-scrub"
                      aria-hidden="true"
                      style={{ "--sheet": `url(${reel.frames})`, "--frame": Math.floor(scrub.at * FRAMES) } as CSSProperties}
                    />
                  )}
                  <button type="button" className="monitor-play" onClick={() => (i === clip ? toggle() : play(i, 0))}>
                    <span className="sr-only">{live ? "Pause" : "Play"} {reel.title}</span>
                    <span className="monitor-icon" data-on={!live} aria-hidden="true">
                      <Play strokeWidth={0} fill="currentColor" />
                    </span>
                  </button>
                </div>
                <div className="reel-text">
                  <p className="reel-meta"><b>{String(i + 1).padStart(2, "0")}</b>{reel.format}</p>
                  <h4>{reel.title}</h4>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="transport">
        <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={toggle}>
          {playing ? <Pause fill="currentColor" strokeWidth={0} aria-hidden="true" /> : <Play fill="currentColor" strokeWidth={0} aria-hidden="true" />}
        </button>
        <button type="button" aria-label="Mute" aria-pressed={muted} onClick={() => setMuted(!muted)}>
          {muted ? <VolumeX strokeWidth={2} aria-hidden="true" /> : <Volume2 strokeWidth={2} aria-hidden="true" />}
        </button>
        <p className="studio-clock"><b ref={time}>0:00</b> / {clock(total)}</p>
        <p className="transport-hint" role="status">
          {failed
            ? "This reel didn't load. You can watch it on Instagram."
            : playing ? "Click or tap the clip again to pause" : "Click or tap any moment to play it"}
        </p>
      </div>

      <div className="timeline">
        <div className="track-heads" aria-hidden="true"><span>V1</span><span>A1</span></div>
        <div className="track-scroll">
          {/* clicks are handled here so the ruler works too; keyboards use the clip buttons inside */}
          <div className="track" ref={track} onClick={click} onPointerMove={move} onPointerLeave={() => setScrub(null)}>
            <div className="ruler" aria-hidden="true">
              {marks.map((at) => (
                <span key={at} style={{ left: `${(at / total) * 100}%` }}>{clock(at)}</span>
              ))}
            </div>
            <ol className="clips" aria-label="Timeline">
              {reels.map((reel, i) => (
                <li key={reel.url} style={{ width: `${(reel.seconds / total) * 100}%` }}>
                  <button
                    type="button"
                    className="clip"
                    data-clip={i}
                    aria-current={i === clip}
                  >
                    <span className="clip-video" style={{ "--sheet": `url(${reel.frames})` } as CSSProperties}>
                      {reel.cuts?.map((at) => (
                        <i key={at} style={{ left: `${(at / reel.seconds) * 100}%` }} aria-hidden="true" />
                      ))}
                      <span className="clip-name">
                        <b aria-hidden="true">fx</b>
                        <span className="sr-only">{i === clip && playing ? "Pause" : "Play"} </span>
                        {reel.title}
                      </span>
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
            <span className="playhead" ref={playhead} aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="studio-main">
        <div className="clip-info">
          <p className="clip-count">
            <b>{String(on + 1).padStart(2, "0")}</b>/{String(reels.length).padStart(2, "0")} {shown.format}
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
    </div>
  );
}
