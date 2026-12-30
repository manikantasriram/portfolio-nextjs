import { ArrowDownRight, ArrowUpRight, Film } from "lucide-react";
import { InstagramIcon } from "@/components/brand-icons";
import { videoEditing } from "@/lib/content";

export function VideoEditing() {
  return (
    <>
      <p className="shots-intro">{videoEditing.intro}</p>

      <ol className="video-grid" data-stagger="">
        {videoEditing.services.map((service, i) => (
          <li key={service.title} className="video-card" data-item="">
            <div className="video-card-head">
              <span className="num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="video-tool">{service.tool}</span>
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </li>
        ))}
      </ol>

      <div className="video-banner" data-reveal="">
        <a
          className="sheet-instagram video-insta"
          href={videoEditing.instagram.url}
          aria-label={`Watch reels on Instagram · @${videoEditing.instagram.handle} · Freelance Video Editor (opens in a new tab)`}
          target="_blank"
          rel="noopener noreferrer me"
        >
          <span className="insta-mark">
            <InstagramIcon />
          </span>
          <span className="insta-identity">
            <span className="end-k">watch reels &amp; edits · {videoEditing.availability}</span>
            <span className="end-h">@{videoEditing.instagram.handle}</span>
          </span>
          <span className="sr-only">(opens in a new tab)</span>
          <ArrowUpRight size={24} aria-hidden="true" />
        </a>

        <div className="video-cta">
          <a className="btn main" href="#contact" data-magnetic="">
            <Film size={16} strokeWidth={2} aria-hidden="true" />
            Book a video edit
            <ArrowDownRight className="i-out" strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </>
  );
}
