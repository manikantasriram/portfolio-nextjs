"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink } from "@/components/external-link";
import { Icon } from "@/components/icons";
import { video } from "@/content/profile";
import { site } from "@/content/site";

/** Nothing loads from Instagram until someone presses play. */
export function VideoPlayer() {
  const [playing, setPlaying] = useState<string | null>(null);
  const player = useRef<HTMLDivElement>(null);
  const reel = video.reels.find((r) => r.id === playing);

  // On small screens the player sits below the list, so bring it into view.
  useEffect(() => {
    if (playing) player.current?.scrollIntoView({ block: "nearest" });
  }, [playing]);

  return (
    <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">
        <ul>
          {video.reels.map((item) => (
            <li key={item.id} className="border-t-2 border-ink last:border-b-2">
              <button
                type="button"
                onClick={() => setPlaying(item.id)}
                aria-pressed={playing === item.id}
                className="group grid w-full grid-cols-[3rem_1fr] items-start gap-4 py-6 text-left"
              >
                <span className="grid size-12 place-items-center rounded-lg border-2 border-ink transition-colors group-hover:bg-ink group-hover:text-ground group-aria-pressed:border-(--marigold) group-aria-pressed:bg-(--marigold) group-aria-pressed:text-[#14151a]">
                  <Icon name="play" size={22} />
                </span>
                <span>
                  <span className="title block text-title">{item.title}</span>
                  <span className="mt-1 block text-mute">{item.tool}</span>
                  <span className="mt-2 block max-w-[34rem]">{item.text}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-mute lg:hidden">Videos load from Instagram, which may set its own cookies.</p>
        <p className="mt-6">
          More on Instagram:{" "}
          <ExternalLink href={site.instagram} me>
            @manikantasriram.mov
          </ExternalLink>
        </p>
      </div>

      <div
        ref={player}
        className={`mx-auto aspect-[9/16] w-full max-w-[22rem] scroll-my-20 overflow-hidden rounded-(--radius-window) bg-night text-on-night lg:col-span-5 ${reel ? "" : "max-lg:hidden"}`}
      >
        {reel ? (
          <iframe
            key={reel.id}
            src={`https://www.instagram.com/p/${reel.id}/embed/`}
            title={`${reel.title}, on Instagram`}
            className="size-full bg-white"
            allow="encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="flex h-full flex-col justify-end gap-3 p-6">
            <p className="title text-title">Pick a reel to play it here.</p>
            <p className="text-[#b9bdca]">Videos load from Instagram, which may set its own cookies.</p>
          </div>
        )}
      </div>
    </div>
  );
}
