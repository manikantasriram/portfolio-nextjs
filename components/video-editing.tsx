import { ArrowDownRight, ArrowUpRight, Film } from "lucide-react";
import { InstagramIcon } from "@/components/brand-icons";
import { ReelStudio } from "@/components/reel-studio";
import { videoEditing } from "@/lib/content";

const { clientHighlight: client, instagram } = videoEditing;

export function VideoEditing() {
  return (
    <>
      <p className="reels-intro">{videoEditing.intro}</p>

      <h3 className="sr-only">Featured edits on Instagram</h3>
      <ReelStudio />

      {/* the four tracks of the timeline above are the four services */}
      <ul className="tracks" data-stagger="" aria-label="Video editing services">
        {videoEditing.services.map((service) => (
          <li key={service.track} data-track={service.track} data-item="">
            <p className="track-tool"><b aria-hidden="true">{service.track}</b>{service.tool}</p>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </li>
        ))}
      </ul>

      <div className="credits" data-stagger="">
        <a className="credit" href={client.url} target="_blank" rel="noopener noreferrer" data-item="">
          <span className="end-k">Client · {client.dates}</span>
          <span className="end-h">{client.name}</span>
          <span className="credit-note">{client.summary}</span>
          <span className="credit-link">@{client.handle}<span className="sr-only"> on Instagram (opens in a new tab)</span>
            <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" /></span>
        </a>
        <a className="credit credit-own" href={instagram.url} target="_blank" rel="noopener noreferrer me" data-item="">
          <span className="end-k">More of my edits</span>
          <span className="end-h">
            <InstagramIcon />@{instagram.handle}
          </span>
          <span className="credit-note">{videoEditing.availability}</span>
          <span className="credit-link">Watch on Instagram<span className="sr-only"> (opens in a new tab)</span>
            <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" /></span>
        </a>
      </div>

      <p className="cta reels-cta" data-reveal="">
        <a className="btn main" href="#contact" data-magnetic="">
          <Film size={16} strokeWidth={2} aria-hidden="true" />
          Book a video edit
          <ArrowDownRight className="i-out" strokeWidth={2} aria-hidden="true" />
        </a>
      </p>
    </>
  );
}
