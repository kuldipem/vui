"use client";

import { Dialog as DialogPrimitive } from "radix-ui";
import * as React from "react";

import { DEFAULT_LIGHTBOX_LABELS, MediaLightboxProvider } from "./MediaLightboxContext";

import type { MediaLightboxItem, MediaLightboxLabels } from "./types";

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.5;

export interface MediaLightboxRootProps<TItem extends MediaLightboxItem = MediaLightboxItem> {
  readonly items: readonly TItem[];
  readonly activeIndex: number | null;
  readonly onActiveIndexChange: (index: number | null) => void;
  readonly labels?: MediaLightboxLabels;
  readonly showThumbnails?: boolean;
  readonly children: React.ReactNode;
}

export const MediaLightboxRoot = <TItem extends MediaLightboxItem = MediaLightboxItem>({
  items,
  activeIndex,
  onActiveIndexChange,
  labels,
  showThumbnails: initialShowThumbnails = true,
  children,
}: MediaLightboxRootProps<TItem>): React.JSX.Element => {
  const mergedLabels = React.useMemo(() => ({ ...DEFAULT_LIGHTBOX_LABELS, ...labels }), [labels]);
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const activeItem = isOpen ? (items[activeIndex] ?? null) : null;
  const isVideo = activeItem?.mediaType === "video" || Boolean(activeItem?.videoUrl);
  const isAudio = !isVideo && (activeItem?.mediaType === "audio" || Boolean(activeItem?.audioUrl));

  const [zoom, setZoom] = React.useState(1);
  const [showThumbs, setShowThumbs] = React.useState(initialShowThumbnails);
  const [autoplay, setAutoplay] = React.useState(false);
  const [isFullscreen, setIsFullscreen] = React.useState(false);
  const contentRef = React.useRef<HTMLDivElement>(null);

  const zoomIn = React.useCallback(() => {
    setZoom((z) => Math.min(MAX_ZOOM, z + ZOOM_STEP));
  }, []);
  const zoomOut = React.useCallback(() => {
    setZoom((z) => Math.max(MIN_ZOOM, z - ZOOM_STEP));
  }, []);
  const resetZoom = React.useCallback(() => {
    setZoom(1);
  }, []);
  const toggleZoom = React.useCallback(() => {
    setZoom((z) => (z > 1 ? 1 : 2));
  }, []);
  const toggleThumbs = React.useCallback(() => {
    setShowThumbs((prev) => !prev);
  }, []);
  const toggleAutoplay = React.useCallback(() => {
    setAutoplay((prev) => !prev);
  }, []);

  const toggleFullscreen = React.useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen?.();
      } else {
        await contentRef.current?.requestFullscreen?.();
      }
    } catch {
      // Fullscreen request rejected or unsupported in current environment
    }
  }, []);

  React.useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === contentRef.current);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  React.useEffect(
    () => () => {
      if (document.fullscreenElement && document.fullscreenElement === contentRef.current) {
        void document.exitFullscreen?.().catch(() => {});
      }
    },
    [],
  );

  const goPrev = React.useCallback(() => {
    if (activeIndex === null || items.length <= 1) {
      return;
    }
    onActiveIndexChange((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length, onActiveIndexChange]);

  const goNext = React.useCallback(() => {
    if (activeIndex === null || items.length <= 1) {
      return;
    }
    onActiveIndexChange((activeIndex + 1) % items.length);
  }, [activeIndex, items.length, onActiveIndexChange]);

  const close = React.useCallback(() => {
    onActiveIndexChange(null);
  }, [onActiveIndexChange]);

  React.useEffect(() => {
    setZoom(1);
  }, [activeIndex]);

  React.useEffect(() => {
    if (!isOpen) {
      setAutoplay(false);
      if (document.fullscreenElement && document.fullscreenElement === contentRef.current) {
        void document.exitFullscreen?.().catch(() => {});
      }
    }
  }, [isOpen]);

  React.useEffect(() => {
    if (!isOpen || !autoplay || items.length <= 1) {
      return;
    }
    const timer = window.setInterval(goNext, 4000);
    return () => {
      window.clearInterval(timer);
    };
  }, [isOpen, autoplay, items.length, goNext]);

  React.useEffect(() => {
    if (!isOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.tagName === "VIDEO" ||
          target.tagName === "AUDIO")
      ) {
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (!isVideo && !isAudio && (event.key === "+" || event.key === "=")) {
        event.preventDefault();
        zoomIn();
      } else if (!isVideo && !isAudio && event.key === "-") {
        event.preventDefault();
        zoomOut();
      } else if (!isVideo && !isAudio && event.key === "0") {
        event.preventDefault();
        resetZoom();
      } else if (event.key === "f" || event.key === "F") {
        event.preventDefault();
        void toggleFullscreen();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, isVideo, isAudio, goPrev, goNext, zoomIn, zoomOut, resetZoom, toggleFullscreen]);

  return (
    <MediaLightboxProvider
      value={{
        items,
        activeIndex,
        activeItem,
        isOpen,
        isVideo,
        isAudio,
        zoom,
        zoomIn,
        zoomOut,
        resetZoom,
        toggleZoom,
        showThumbs,
        toggleThumbs,
        autoplay,
        toggleAutoplay,
        isFullscreen,
        toggleFullscreen,
        goPrev,
        goNext,
        close,
        setActiveIndex: onActiveIndexChange,
        contentRef,
        labels: mergedLabels,
      }}
    >
      <DialogPrimitive.Root
        open={isOpen}
        onOpenChange={(open) => {
          if (!open) {
            close();
          }
        }}
      >
        {children}
      </DialogPrimitive.Root>
    </MediaLightboxProvider>
  );
};
