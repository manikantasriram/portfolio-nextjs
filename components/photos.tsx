"use client";

import { ArrowUpRight } from "lucide-react";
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
          const fullRow = visible.length === 1 || (mosaic ? i === 0 || i === 5 : visible.length === 3 && i === 0);
          const mobile = fullRow ? "100vw" : "50vw";
          const desktop = !mosaic && visible.length < 3 ? "50vw, 624px" : wide ? "42vw, 520px" : "34vw, 416px";
          return (
            <li key={photo.slug} className="shot">
              <a className="shot-link" href={`/photos/${photo.slug}`}>
                <figure>
                  <div className="frame" data-photo={photo.slug}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- static WebP variants */}
                    <img
                      src={`${src}-560.webp`}
                      srcSet={`${src}-560.webp ${width(560)}w, ${src}-1080.webp ${width(1080)}w`}
                      sizes={`(max-width: 900px) ${mobile}, (max-width: 1320px) ${desktop}`}
                      width={photo.full.width}
                      height={photo.full.height}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="cap-n"><span>{photo.number} · </span>{photo.tag}</span>
                    <span className="frame-open" aria-hidden="true">
                      <span>full size</span><ArrowUpRight size={16} />
                    </span>
                  </div>
                  <figcaption>
                    <b>{photo.title}</b>
                    <span className="cap-t"><span>{photo.caption}</span></span>
                  </figcaption>
                </figure>
              </a>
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
