"use client";

import { ArrowUpRight, Heart } from "lucide-react";
import { useRef, useState } from "react";
import { InstagramIcon } from "@/components/brand-icons";
import { site } from "@/lib/site";
import { photography } from "@/lib/content";

const { intro, photos, instagram } = photography;
const tags = ["all", ...new Set(photos.map(photo => photo.tag))];
const frames = photos.map((photo, index) => ({
  ...photo,
  number: String(index + 1).padStart(2, "0"),
}));

export function PhotoSheet() {
  const sheet = useRef<HTMLUListElement>(null);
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
            onClick={() => {
              sheet.current?.scrollTo({ left: 0, behavior: "instant" });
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
      <ul ref={sheet} className="photo-sheet" data-reveal="" data-mosaic={mosaic} aria-label="Photographs">
        {visible.map((photo, i) => {
          // The asset suffix is its height. Width descriptors must reflect each portrait's aspect ratio.
          const width = (height: number) => Math.round(height * photo.full.width / photo.full.height);
          const src = `/images/photos/reel/${photo.slug}`;
          const wide = mosaic && (i === 0 || i === 6);
          const desktop = !mosaic && visible.length < 3 ? 50 : wide ? 42 : 34;
          const mobile = visible.length === 1 || (mosaic ? i === 0 || i === 5 : visible.length === 3 && i === 0) ? 100 : 50;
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
      <a className="sheet-instagram" href={instagram.url} target="_blank" rel="noopener noreferrer me">
        <span className="insta-profile">
          <span className="insta-avatar">
            {/* eslint-disable-next-line @next/next/no-img-element -- shared with the About portrait */}
            <img src={site.photo} width={80} height={80} loading="lazy" alt="" />
          </span>
          <span>
            <span className="insta-label">more on Instagram</span>
            <span className="insta-handle">@{instagram.handle}</span>
          </span>
        </span>
        <span className="insta-cta">
          <InstagramIcon /> View profile <ArrowUpRight size={17} aria-hidden="true" />
        </span>
        <span className="insta-prints" aria-hidden="true">
          {["charminar", "macaw", "raja-gopuram"].map(slug => (
            // eslint-disable-next-line @next/next/no-img-element -- reuse the gallery thumbnails
            <img key={slug} src={`/images/photos/reel/${slug}-560.webp`} alt="" loading="lazy" width={120} height={150} />
          ))}
          <span className="insta-heart"><Heart fill="currentColor" strokeWidth={0} /></span>
        </span>
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </>
  );
}
