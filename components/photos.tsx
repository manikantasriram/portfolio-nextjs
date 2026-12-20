"use client";

import { ArrowUpRight, Info, X } from "lucide-react";
import { useState } from "react";
import { InstagramIcon } from "@/components/brand-icons";
import { photography } from "@/lib/content";

const { intro, photos, instagram } = photography;
const tags = ["all", ...new Set(photos.map(photo => photo.tag))];
const frames = photos.map((photo, index) => ({
  ...photo,
  number: String(index + 1).padStart(2, "0"),
}));

export function PhotoSheet() {
  const [tag, setTag] = useState("all");
  const visible = tag === "all" ? frames : frames.filter(photo => photo.tag === tag);
  const mosaic = tag === "all" && visible.length === 8;

  return (
    <>
      <p className="shots-intro">{intro}</p>
      <div className="fl" role="group" aria-label="Filter photos by subject">
        <span className="fl-cmd" aria-hidden="true">$ ls ~/photos --tag</span>
        {tags.map(subject => (
          <button key={subject} type="button" className="fl-chip" aria-pressed={tag === subject}
            onClick={() => setTag(subject)}>
            {subject}
            <sup>{subject === "all" ? frames.length : frames.filter(photo => photo.tag === subject).length}</sup>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {tag === "all" ? "Showing all photos" : `Showing ${visible.length} ${tag} photos`}
      </p>
      <ul className="photo-sheet" data-reveal="" data-mosaic={mosaic} aria-label="Photographs">
        {visible.map((photo, i) => {
          // The asset suffix is its height. Width descriptors must reflect each portrait's aspect ratio.
          const width = (height: number) => Math.round(height * photo.full.width / photo.full.height);
          const src = `/images/photos/reel/${photo.slug}`;
          const wide = mosaic && (i === 0 || i === 6);
          const desktop = !mosaic && visible.length < 3 ? 50 : wide ? 42 : 34;
          const mobile = visible.length === 1 || (mosaic ? i === 0 || i === 5 : visible.length === 3 && i === 0) ? 100 : 50;
          // Share responsive candidates so the decorative edge fill reuses the selected WebP.
          const image = {
            src: `${src}-560.webp`,
            srcSet: `${src}-560.webp ${width(560)}w, ${src}-1080.webp ${width(1080)}w, /images/photos/view/${photo.slug}.webp ${photo.full.width}w`,
            sizes: `auto, (max-width: 900px) ${mobile}vw, (max-width: 1320px) ${desktop}vw, ${Math.ceil(desktop * 12.48)}px`,
            width: photo.full.width,
            height: photo.full.height,
            loading: "lazy",
            decoding: "async",
          } as const;
          return (
            <li key={photo.slug} className="shot">
              <a className="shot-link" href={`/photos/${photo.slug}`}>
                <figure>
                  <div className="frame">
                    {/* eslint-disable-next-line @next/next/no-img-element -- static WebP variants */}
                    <img {...image} className="frame-fill" alt="" aria-hidden="true" />
                    {/* eslint-disable-next-line @next/next/no-img-element -- static WebP variants */}
                    <img {...image} className="frame-photo" alt={photo.alt} />
                  </div>
                  <span className="vf" aria-hidden="true"><i /><i /><i /><i /></span>
                  <figcaption>
                    <span className="cap-n">{photo.number}<span> · {photo.tag}</span></span>
                    <span className="frame-open" aria-hidden="true"><ArrowUpRight size={18} /></span>
                    <b>{photo.title}</b>
                    <span className="cap-t"><span>{photo.caption}</span></span>
                  </figcaption>
                </figure>
              </a>
              <button type="button" className="caption-toggle" popoverTarget={`caption-${photo.slug}`}
                aria-label={`${photo.tag} · Show caption for ${photo.title}`}>
                <Info size={18} />
              </button>
              <div className="caption-panel" popover="auto" id={`caption-${photo.slug}`}
                role="group" aria-labelledby={`title-${photo.slug}`}>
                <button type="button" aria-label="Close caption" popoverTarget={`caption-${photo.slug}`}
                  popoverTargetAction="hide"><X size={20} /></button>
                <h3 id={`title-${photo.slug}`}>{photo.title}</h3>
                <p>{photo.caption}</p>
                <a href={`/photos/${photo.slug}`}>full size <ArrowUpRight size={16} /></a>
              </div>
            </li>
          );
        })}
      </ul>
      <a className="sheet-instagram" href={instagram.url} target="_blank" rel="noopener noreferrer me">
        <InstagramIcon />
        <span>
          <span className="end-k">more on Instagram</span>
          <span className="end-h">@{instagram.handle}</span>
        </span>
        <span className="sr-only">(opens in a new tab)</span>
        <ArrowUpRight size={24} />
      </a>
    </>
  );
}
