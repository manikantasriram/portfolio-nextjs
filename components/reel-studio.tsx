"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { videoEditing } from "@/lib/content";

const { reels } = videoEditing;

/**
 * The reels play here, in Instagram's own player, one at a time.
 *
 * Instagram gives the page no way to pause a player, and a click inside its frame never reaches us.
 * It does move focus into the frame, though, so when a different player takes focus the previous one
 * is loaded afresh, which stops its picture and its sound.
 */
export function ReelStudio() {
  const [active, setActive] = useState(-1);
  /** Bumping a reel's count remounts its iframe. */
  const [loads, setLoads] = useState<number[]>(() => reels.map(() => 0));
  const studio = useRef<HTMLDivElement>(null);
  const current = useRef(-1);

  useEffect(() => {
    const el = studio.current;
    if (!el) return;
    const check = () => {
      const focused = document.activeElement;
      if (!(focused instanceof HTMLIFrameElement) || !el.contains(focused)) return;
      const next = Number(focused.dataset.reel);
      const previous = current.current;
      if (next === previous) return;
      current.current = next;
      setActive(next);
      if (previous >= 0) setLoads((all) => all.map((n, i) => (i === previous ? n + 1 : n)));
    };
    // Moving straight from one frame to another fires no event on this page, so look while on screen.
    let timer: number | undefined;
    const io = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (entry?.isIntersecting) timer = window.setInterval(check, 150);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return (
    <div className="studio" ref={studio} data-reveal="">
      <div className="bar" aria-hidden="true">
        <i /><i /><i />
        <span className="tab on">reels.mov</span>
        <span className="studio-note">{"// one plays at a time"}</span>
      </div>
      <ol className="reels" aria-label="Featured video edits">
        {reels.map((reel, i) => (
          <li key={reel.url} className="reel" data-active={i === active}>
            <div className="monitor">
              <p className="monitor-wait" aria-hidden="true">Loading from Instagram…</p>
              <iframe
                key={loads[i]}
                data-reel={i}
                src={reel.embedUrl}
                title={`${reel.title}, Instagram reel`}
                loading="lazy"
                scrolling="no"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              />
            </div>
            <div className="reel-text">
              <p className="reel-meta"><b>{String(i + 1).padStart(2, "0")}</b>{reel.format}</p>
              <h4>{reel.title}</h4>
              <p className="reel-note">{reel.highlight}</p>
              <a className="reel-cta" href={reel.url} target="_blank" rel="noopener noreferrer">
                Open on Instagram<span className="sr-only">: {reel.title} (opens in a new tab)</span>
                <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
