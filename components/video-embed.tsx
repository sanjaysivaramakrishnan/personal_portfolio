"use client";

import { useState } from "react";
import type { Video } from "@/lib/projects";

export function VideoEmbed({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const isYouTube = video.provider === "youtube";
  const poster =
    video.provider === "youtube"
      ? `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`
      : video.poster;

  return (
    <figure className="mt-8">
      <div className="relative aspect-video overflow-hidden rounded-xl border border-line/[0.12] bg-black">
        {playing ? (
          isYouTube && video.provider === "youtube" ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : video.provider === "file" ? (
            // eslint-disable-next-line jsx-a11y/media-has-caption
            <video
              className="absolute inset-0 h-full w-full"
              src={video.src}
              poster={video.poster}
              controls
              autoPlay
              playsInline
              preload="metadata"
            />
          ) : null
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${video.title}`}
            className="group absolute inset-0 h-full w-full"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={poster}
              alt=""
              className="h-full w-full object-cover opacity-75 transition-opacity duration-300 group-hover:opacity-95"
              loading="lazy"
            />
            {isYouTube ? (
              <span className="absolute inset-0 grid place-items-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-black/55 backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="translate-x-[1px] text-white"
                  >
                    <path d="M5 3.2v9.6L13 8 5 3.2Z" fill="currentColor" />
                  </svg>
                </span>
              </span>
            ) : null}
            <span className="absolute inset-x-4 bottom-4 text-left font-mono text-[0.5938rem] uppercase tracking-[0.12em] text-white/85 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
              {video.title}
            </span>
          </button>
        )}
      </div>
      {video.caption ? (
        <figcaption className="mt-3 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-faint">
          {video.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
