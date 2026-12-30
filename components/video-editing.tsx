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

      <div className="video-client" data-reveal="">
        <div className="video-client-meta">
          <span className="video-tool">Client track record · {videoEditing.clientHighlight.dates}</span>
          <h3>
            {videoEditing.clientHighlight.name} — {videoEditing.clientHighlight.role}
          </h3>
          <p>{videoEditing.clientHighlight.summary}</p>
        </div>
        <a
          className="btn"
          href={videoEditing.clientHighlight.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${videoEditing.clientHighlight.name} on Instagram @${videoEditing.clientHighlight.handle} (opens in a new tab)`}
        >
          @{videoEditing.clientHighlight.handle}
          <ArrowUpRight className="i-out" strokeWidth={2} aria-hidden="true" />
        </a>
      </div>

      <h3 className="subhead" data-reveal="">
        <b aria-hidden="true">##</b> Featured edits on Instagram
      </h3>

      <ul className="reel-strip" data-stagger="" aria-label="Featured Instagram video edits">
        {videoEditing.reels.map((reel, i) => (
          <li key={reel.url} className="reel-card" data-item="">
            <div className="reel-frame">
              <div className="reel-embed">
                <iframe
                  src={reel.embedUrl}
                  title={reel.title}
                  loading="lazy"
                  scrolling="no"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
            <div className="reel-body">
              <p className="reel-meta">
                <span className="num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{reel.format}</span>
              </p>
              <h4>{reel.title}</h4>
              <p>{reel.highlight}</p>
              <a
                className="reel-cta"
                href={reel.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${reel.title} — open on Instagram (opens in a new tab)`}
              >
                Open on Instagram <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </li>
        ))}
      </ul>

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
