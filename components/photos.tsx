"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { InstagramIcon } from "@/components/brand-icons";
import { photography } from "@/lib/content";

const { intro, photos, instagram } = photography;
const tags = ["all", ...new Set(photos.map(photo => photo.tag))];
const frames = photos.map((photo, index) => ({
  ...photo,
  number: String(index + 1).padStart(2, "0"),
}));

export function PhotoSheet() {
  const sheet = useRef<HTMLUListElement>(null);
  const island = useRef<HTMLDivElement>(null);
  const [tag, setTag] = useState("all");
  const [active, setActive] = useState(0);
  const raf = useRef(0);
  const visible = tag === "all" ? frames : frames.filter(photo => photo.tag === tag);
  const safeActive = Math.min(active, Math.max(0, visible.length - 1));

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const syncActive = useCallback(() => {
    if (raf.current) return;
    raf.current = requestAnimationFrame(() => {
      raf.current = 0;
      const el = sheet.current;
      if (!el) return;
      const children = [...el.children] as HTMLElement[];
      if (!children.length) return;
      const left = el.scrollLeft;
      let best = 0;
      let minDiff = Infinity;
      for (let i = 0; i < children.length; i++) {
        const diff = Math.abs(children[i].offsetLeft - left);
        if (diff < minDiff) {
          minDiff = diff;
          best = i;
        }
      }
      setActive(best);
    });
  }, []);

  const scrollToFrame = (index: number, focusDot = false) => {
    const el = sheet.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(index, visible.length - 1));
    const target = el.children[clamped] as HTMLElement | undefined;
    if (!target) return;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: target.offsetLeft, behavior: reduced ? "auto" : "smooth" });
    setActive(clamped);
    if (focusDot) {
      island.current?.querySelectorAll<HTMLButtonElement>(".island-dot")[clamped]?.focus();
    }
  };

  const onIslandKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollToFrame(safeActive + 1, true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToFrame(safeActive - 1, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      scrollToFrame(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      scrollToFrame(visible.length - 1, true);
    }
  };

  return (
    <>
      <p className="shots-intro">{intro}</p>
      <div className="fl" role="group" aria-label="Filter photos by subject">
        <span className="fl-cmd" aria-hidden="true">$ ls ~/photos --tag</span>
        {tags.map(subject => (
          <button key={subject} type="button" className="fl-chip" aria-pressed={tag === subject}
            onClick={() => {
              sheet.current?.scrollTo({ left: 0, behavior: "instant" });
              setActive(0);
              setTag(subject);
            }}>
            {subject}
            <sup>{subject === "all" ? frames.length : frames.filter(photo => photo.tag === subject).length}</sup>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {tag === "all" ? "Showing all photos" : `Showing ${visible.length} ${tag} photos`}
      </p>
      <ul ref={sheet} className="photo-sheet" data-reveal="" aria-label="Photographs" onScroll={syncActive}>
        {visible.map((photo) => {
          // The asset suffix is its height. Width descriptors must reflect each portrait's aspect ratio.
          const width = (height: number) => Math.round(height * photo.full.width / photo.full.height);
          const src = `/images/photos/reel/${photo.slug}`;
          const image = {
            src: `${src}-560.webp`,
            srcSet: `${src}-560.webp ${width(560)}w, ${src}-1080.webp ${width(1080)}w, /images/photos/view/${photo.slug}.webp ${photo.full.width}w`,
            sizes: `(max-width: 600px) 86vw, (max-width: 900px) 46vw, 30vw`,
            width: photo.full.width,
            height: photo.full.height,
            loading: "lazy",
            decoding: "async",
          } as const;
          return (
            <li key={photo.slug} className="shot">
              <a className="shot-link" href={`/photos/${photo.slug}`} target="_blank" rel="noopener noreferrer">
                <figure>
                  <div className="frame" data-photo={photo.slug}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- static WebP variants */}
                    <img {...image} className="frame-photo" alt={photo.alt} />
                  </div>
                  <span className="vf" aria-hidden="true"><i /><i /><i /><i /></span>
                  <figcaption>
                    <span className="cap-n">{photo.number}<span> · {photo.tag}</span></span>
                    <span className="frame-open" aria-hidden="true"><ArrowUpRight size={18} /></span>
                    <b>{photo.title}</b>
                    <span className="sr-only">(opens in a new tab)</span>
                  </figcaption>
                </figure>
              </a>
            </li>
          );
        })}
      </ul>
      {visible.length > 1 && (
        <div className="photo-island-wrap">
          <div ref={island} className="photo-island" role="group" aria-label="Gallery navigation" onKeyDown={onIslandKeyDown}>
            <button
              type="button"
              className="island-nav"
              aria-label="Previous photo"
              disabled={safeActive === 0}
              onClick={() => scrollToFrame(safeActive - 1)}
            >
              <ChevronLeft size={16} strokeWidth={2} aria-hidden="true" />
            </button>
            <div className="island-dots">
              {visible.map((photo, i) => (
                <button
                  key={photo.slug}
                  type="button"
                  className="island-dot"
                  aria-label={`View ${photo.title}`}
                  aria-current={safeActive === i ? "true" : undefined}
                  onClick={() => scrollToFrame(i)}
                />
              ))}
            </div>
            <button
              type="button"
              className="island-nav"
              aria-label="Next photo"
              disabled={safeActive >= visible.length - 1}
              onClick={() => scrollToFrame(safeActive + 1)}
            >
              <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
      <a className="sheet-instagram" href={instagram.url} aria-label={`More on Instagram · @${instagram.handle} · Photography by Manikanta Sriram (opens in a new tab)`} target="_blank" rel="noopener noreferrer me">
        <span className="insta-mark"><InstagramIcon /></span>
        <span className="insta-identity">
          <span className="end-k">more on Instagram</span>
          <span className="end-h">@{instagram.handle}</span>
        </span>
        <span className="insta-prints" aria-hidden="true">
          {["charminar", "macaw", "raja-gopuram"].map(slug => (
            // eslint-disable-next-line @next/next/no-img-element -- reuse the gallery thumbnails
            <img key={slug} src={`/images/photos/reel/${slug}-560.webp`} alt="" loading="lazy" width={56} height={68} />
          ))}
        </span>
        <span className="sr-only">(opens in a new tab)</span>
        <ArrowUpRight size={24} />
      </a>
    </>
  );
}
