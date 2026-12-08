"use client";

import { cn } from "cn";
import { useState } from "react";
import PhotoCameraOutlineIcon from "~icons/material-symbols/photo-camera-outline";
import SmartDisplayOutlineIcon from "~icons/material-symbols/smart-display-outline";

import { Button } from "../ui/button";

import type { TimelineCardMediaProps } from "./types";
import type React from "react";

/**
 * Interactive media trigger and expandable figure for archival photos and field clips.
 * Supports controlled or uncontrolled expansion state.
 */
export const TimelineCardMedia = ({
  media,
  mediaAlt,
  mediaCaption,
  isOpen,
  onToggle,
  hideMediaLabel = "Hide media",
  watchClipLabel = "Watch clip",
  viewPhotoLabel = "View photo",
  className,
}: TimelineCardMediaProps): React.ReactNode => {
  const [internalOpen, setInternalOpen] = useState(false);
  const isExpanded = isOpen ?? internalOpen;

  const handleToggle = () => {
    if (isOpen === undefined) {
      setInternalOpen((prev) => !prev);
    }
    onToggle?.();
  };

  const isVideo = media.type === "video";

  const getMediaButtonLabel = () => {
    if (isExpanded) {
      return hideMediaLabel;
    }
    return isVideo ? watchClipLabel : viewPhotoLabel;
  };

  const caption = mediaCaption ?? media.caption;
  const altText = mediaAlt ?? media.alt ?? caption ?? "Timeline archival media";
  const buttonLabel = getMediaButtonLabel();

  return (
    <div
      data-slot="timeline-card-media"
      className={cn("mt-4 border-t border-border/60 pt-3", className)}
    >
      <Button
        type="button"
        variant={isExpanded ? "outline" : "secondary"}
        size="sm"
        className="cursor-pointer rounded-full"
        onClick={handleToggle}
        aria-expanded={isExpanded}
        aria-label={buttonLabel}
      >
        {isVideo ? (
          <SmartDisplayOutlineIcon className="size-4" aria-hidden="true" />
        ) : (
          <PhotoCameraOutlineIcon className="size-4" aria-hidden="true" />
        )}
        <span>{buttonLabel}</span>
      </Button>

      {isExpanded ? (
        <figure className="mt-3 overflow-hidden rounded-xl border border-border bg-muted/40 transition-all duration-200">
          {isVideo ? (
            <video
              src={media.src}
              poster={media.poster}
              aria-label={altText}
              controls
              playsInline
              muted
              loop
              className="aspect-video w-full object-cover"
            />
          ) : (
            <div className="relative aspect-video w-full overflow-hidden">
              <img
                src={media.src}
                alt={altText}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          )}
          {caption ? (
            <figcaption className="p-2.5 font-mono text-xs text-muted-foreground italic">
              {caption}
            </figcaption>
          ) : null}
        </figure>
      ) : null}
    </div>
  );
};
