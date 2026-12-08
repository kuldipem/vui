"use client";

import * as React from "react";

import type { MediaLightboxItem, MediaLightboxLabels } from "./types";

export const DEFAULT_LIGHTBOX_LABELS: Required<MediaLightboxLabels> = {
  close: "Close lightbox",
  previous: "Previous frame",
  next: "Next frame",
  zoomIn: "Zoom in",
  zoomOut: "Zoom out",
  resetZoom: "Reset zoom",
  toggleThumbnails: "Toggle thumbnails",
  toggleAutoplay: "Toggle slideshow",
  fullscreen: "Enter fullscreen",
  exitFullscreen: "Exit fullscreen",
  videoBadge: "VIDEO",
  audioBadge: "AUDIO",
};

export interface MediaLightboxContextValue<TItem extends MediaLightboxItem = MediaLightboxItem> {
  readonly items: readonly TItem[];
  readonly activeIndex: number | null;
  readonly activeItem: TItem | null;
  readonly isOpen: boolean;
  readonly isVideo: boolean;
  readonly isAudio: boolean;
  readonly zoom: number;
  readonly zoomIn: () => void;
  readonly zoomOut: () => void;
  readonly resetZoom: () => void;
  readonly toggleZoom: () => void;
  readonly showThumbs: boolean;
  readonly toggleThumbs: () => void;
  readonly autoplay: boolean;
  readonly toggleAutoplay: () => void;
  readonly isFullscreen: boolean;
  readonly toggleFullscreen: () => Promise<void>;
  readonly goPrev: () => void;
  readonly goNext: () => void;
  readonly close: () => void;
  readonly setActiveIndex: (index: number | null) => void;
  readonly contentRef: React.RefObject<HTMLDivElement | null>;
  readonly labels: Required<MediaLightboxLabels>;
}

const MediaLightboxContext = React.createContext<MediaLightboxContextValue | null>(null);

export const MediaLightboxProvider = MediaLightboxContext.Provider;

export function useMediaLightbox<
  TItem extends MediaLightboxItem = MediaLightboxItem,
>(): MediaLightboxContextValue<TItem> {
  const ctx = React.useContext(MediaLightboxContext);
  if (!ctx) {
    throw new Error("MediaLightbox subcomponents must be rendered inside <MediaLightbox.Root>");
  }
  return ctx as unknown as MediaLightboxContextValue<TItem>;
}
