"use client";

import {
  Images,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

import { Button } from "../ui/button";
import { useMediaLightbox } from "./MediaLightboxContext";

import type * as React from "react";

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.5;

export const MediaLightboxControls = ({
  className,
}: {
  readonly className?: string;
}): React.JSX.Element => {
  const {
    isVideo,
    isAudio,
    zoom,
    zoomIn,
    zoomOut,
    resetZoom,
    items,
    autoplay,
    toggleAutoplay,
    showThumbs,
    toggleThumbs,
    isFullscreen,
    toggleFullscreen,
    labels,
  } = useMediaLightbox();

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      {isVideo || isAudio ? null : (
        <>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={zoomOut}
            disabled={zoom <= MIN_ZOOM}
            aria-label={labels.zoomOut}
            title={labels.zoomOut}
            className="cursor-pointer text-white/80 hover:bg-white/10 hover:text-white"
          >
            <ZoomOut className="size-4" aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={zoomIn}
            disabled={zoom >= MAX_ZOOM}
            aria-label={labels.zoomIn}
            title={labels.zoomIn}
            className="cursor-pointer text-white/80 hover:bg-white/10 hover:text-white"
          >
            <ZoomIn className="size-4" aria-hidden="true" />
          </Button>
          {zoom > 1 ? (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={resetZoom}
              aria-label={labels.resetZoom}
              title={labels.resetZoom}
              className="cursor-pointer text-white/80 hover:bg-white/10 hover:text-white"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
            </Button>
          ) : null}
        </>
      )}

      {items.length > 1 ? (
        <>
          <Button
            type="button"
            variant={autoplay ? "default" : "ghost"}
            size="icon"
            onClick={toggleAutoplay}
            aria-label={labels.toggleAutoplay}
            aria-pressed={autoplay}
            title={labels.toggleAutoplay}
            className={cn(
              "cursor-pointer",
              !autoplay && "text-white/80 hover:bg-white/10 hover:text-white",
            )}
          >
            {autoplay ? (
              <Pause className="size-4" aria-hidden="true" />
            ) : (
              <Play className="size-4" aria-hidden="true" />
            )}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={toggleThumbs}
            aria-label={labels.toggleThumbnails}
            aria-pressed={showThumbs}
            title={labels.toggleThumbnails}
            className={cn(
              "cursor-pointer",
              showThumbs
                ? "bg-white/15 text-white hover:bg-white/20"
                : "text-white/80 hover:bg-white/10 hover:text-white",
            )}
          >
            <Images className="size-4" aria-hidden="true" />
          </Button>
        </>
      ) : null}

      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={() => void toggleFullscreen()}
        aria-label={isFullscreen ? labels.exitFullscreen : labels.fullscreen}
        aria-pressed={isFullscreen}
        title={isFullscreen ? labels.exitFullscreen : labels.fullscreen}
        className="cursor-pointer text-white/80 hover:bg-white/10 hover:text-white"
      >
        {isFullscreen ? (
          <Minimize2 className="size-4" aria-hidden="true" />
        ) : (
          <Maximize2 className="size-4" aria-hidden="true" />
        )}
      </Button>

      <DialogPrimitive.Close asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={labels.close}
          className="ml-1 cursor-pointer text-white/80 hover:bg-white/15 hover:text-white"
        >
          <X className="size-5" aria-hidden="true" />
        </Button>
      </DialogPrimitive.Close>
    </div>
  );
};
