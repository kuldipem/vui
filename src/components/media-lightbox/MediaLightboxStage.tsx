"use client";

import { ChevronLeft, ChevronRight, Music } from "lucide-react";

import { cn } from "@/lib/utils";

import { Button } from "../ui/button";
import { useMediaLightbox } from "./MediaLightboxContext";

import type * as React from "react";

export const MediaLightboxStage = ({
  className,
  children,
}: {
  readonly className?: string;
  readonly children?: React.ReactNode;
}): React.JSX.Element => {
  const { items, activeItem, isVideo, isAudio, zoom, toggleZoom, goPrev, goNext, labels } =
    useMediaLightbox();

  return (
    <div
      data-slot="media-lightbox-stage"
      className={cn(
        "relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-4 py-3 sm:px-14",
        className,
      )}
    >
      {items.length > 1 ? (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={goPrev}
          aria-label={labels.previous}
          className="absolute left-3 z-20 size-10 cursor-pointer rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md hover:bg-black/85 hover:text-white sm:left-5 sm:size-11"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </Button>
      ) : null}

      {children ??
        (activeItem ? (
          isVideo && activeItem.videoUrl ? (
            <video
              key={activeItem.id}
              src={activeItem.videoUrl}
              poster={activeItem.imageUrl}
              controls
              playsInline
              className="max-h-full max-w-full rounded-lg object-contain shadow-2xl"
            />
          ) : isAudio && activeItem.audioUrl ? (
            <div className="w-full max-w-xl space-y-5 rounded-2xl border border-white/15 bg-white/5 p-6 text-white shadow-2xl backdrop-blur-md sm:p-8">
              <div className="flex items-center gap-4">
                {activeItem.imageUrl ? (
                  <img
                    src={activeItem.imageUrl}
                    alt={activeItem.title}
                    className="size-16 shrink-0 rounded-xl border border-white/15 object-cover"
                  />
                ) : (
                  <div className="flex size-16 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-primary/20 text-primary">
                    <Music className="size-7" aria-hidden="true" />
                  </div>
                )}
                <div className="min-w-0">
                  <h4 className="truncate text-base font-bold text-white sm:text-lg">
                    {activeItem.title}
                  </h4>
                  {activeItem.subtitle ? (
                    <p className="mt-0.5 truncate font-mono text-xs text-white/70">
                      {activeItem.subtitle}
                    </p>
                  ) : null}
                </div>
              </div>
              <audio
                key={activeItem.id}
                src={activeItem.audioUrl}
                controls
                preload="metadata"
                className="w-full"
              />
            </div>
          ) : (
            <div className="flex h-full w-full overflow-auto">
              <img
                src={activeItem.imageUrl}
                srcSet={activeItem.srcSet}
                sizes={activeItem.sizes ?? "100vw"}
                alt={activeItem.title}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                onDoubleClick={toggleZoom}
                style={
                  zoom > 1
                    ? { width: `${zoom * 100}%`, maxWidth: "none", maxHeight: "none" }
                    : undefined
                }
                className={cn(
                  "m-auto object-contain transition-all duration-200 select-none",
                  zoom > 1 ? "cursor-zoom-out" : "max-h-full max-w-full cursor-zoom-in",
                )}
              />
            </div>
          )
        ) : null)}

      {items.length > 1 ? (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={goNext}
          aria-label={labels.next}
          className="absolute right-3 z-20 size-10 cursor-pointer rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md hover:bg-black/85 hover:text-white sm:right-5 sm:size-11"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </Button>
      ) : null}
    </div>
  );
};
