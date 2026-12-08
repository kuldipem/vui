"use client";

import { Music } from "lucide-react";

import { cn } from "@/lib/utils";

import { useMediaLightbox } from "./MediaLightboxContext";

import type * as React from "react";

export const MediaLightboxThumbnails = ({
  className,
}: {
  readonly className?: string;
}): React.JSX.Element | null => {
  const { showThumbs, items, activeIndex, setActiveIndex } = useMediaLightbox();

  if (!showThumbs || items.length <= 1) {
    return null;
  }

  return (
    <div
      data-slot="media-lightbox-thumbnails"
      className={cn(
        "z-20 flex items-center gap-2 overflow-x-auto border-t border-white/10 bg-black/75 px-4 py-2 backdrop-blur-md sm:justify-center",
        className,
      )}
    >
      {items.map((item, idx) => {
        const isActive = idx === activeIndex;
        const thumbSrc = item.thumbnailUrl ?? item.imageUrl;
        const itemIsAudio =
          item.mediaType !== "video" &&
          !item.videoUrl &&
          (item.mediaType === "audio" || Boolean(item.audioUrl));
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setActiveIndex(idx);
            }}
            aria-label={item.title}
            aria-current={isActive ? "true" : undefined}
            className={cn(
              "relative h-12 w-16 shrink-0 cursor-pointer overflow-hidden rounded-md border transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              isActive
                ? "border-primary opacity-100 ring-2 ring-primary/70"
                : "border-white/15 opacity-55 hover:opacity-90",
            )}
          >
            {thumbSrc ? (
              <img
                src={thumbSrc}
                alt=""
                loading="lazy"
                decoding="async"
                className="size-full object-cover"
              />
            ) : (
              <span className="flex size-full items-center justify-center bg-white/10 text-white/80">
                <Music className="size-4" aria-hidden="true" />
              </span>
            )}
            {itemIsAudio && thumbSrc ? (
              <span className="absolute right-1 bottom-1 flex size-4 items-center justify-center rounded-full bg-black/75 text-white">
                <Music className="size-2.5" aria-hidden="true" />
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
};
