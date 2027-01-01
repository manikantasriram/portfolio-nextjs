import { ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/brand-icons";
import { ReelStudio } from "@/components/reel-studio";
import { videoEditing } from "@/lib/content";

const { clientHighlight: client, instagram } = videoEditing;

export function VideoEditing() {
  return (
    <>
      <div className="reels-pitch" data-reveal="">
        <h3>{videoEditing.headline}</h3>
        <p>{videoEditing.intro}</p>
      </div>

      <ReelStudio />

      <div className="credits" data-stagger="">
        <a className="credit" href={client.url} target="_blank" rel="noopener noreferrer" data-item="">
          <span className="end-k">Client · {client.dates}</span>
          <span className="end-h">{client.name}</span>
          <span className="credit-note">{client.summary}</span>
          <span className="credit-link">@{client.handle}<span className="sr-only"> on Instagram (opens in a new tab)</span>
            <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" /></span>
        </a>
        <a className="credit credit-own" href={instagram.url} target="_blank" rel="noopener noreferrer me" data-item="">
          <span className="end-k">My edits</span>
          <span className="end-h">
            <InstagramIcon />@{instagram.handle}
          </span>
          <span className="credit-note">The rest of my reels, before-and-afters and title animations.</span>
          <span className="credit-link">Watch on Instagram<span className="sr-only"> (opens in a new tab)</span>
            <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" /></span>
        </a>
      </div>
    </>
  );
}
