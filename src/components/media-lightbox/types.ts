import { cva } from "class-variance-authority";

import type { VariantProps } from "class-variance-authority";
import type React from "react";

export const mediaLightboxContentVariants = cva(
  "fixed inset-0 z-[100] flex h-dvh w-screen max-w-none translate-x-0 translate-y-0 flex-col justify-between rounded-none border-0 bg-black/95 p-0 text-white shadow-none sm:max-w-none",
  {
    variants: {
      backdrop: {
        theater: "bg-black/95",
        solid: "bg-black",
      },
    },
    defaultVariants: {
      backdrop: "theater",
    },
  },
);

export const mediaLightboxToolbarVariants = cva(
  "z-20 flex items-center justify-between gap-3 border-b border-white/10 bg-black/60 px-4 py-2.5 backdrop-blur-md sm:px-6",
  {
    variants: {
      density: {
        compact: "py-2",
        default: "py-2.5",
      },
    },
    defaultVariants: {
      density: "default",
    },
  },
);

export const mediaLightboxHudVariants = cva(
  "z-20 border-t border-white/10 bg-black/80 px-4 py-3 backdrop-blur-xl sm:px-6 sm:py-4",
  {
    variants: {
      density: {
        compact: "py-2.5",
        default: "py-3 sm:py-4",
      },
    },
    defaultVariants: {
      density: "default",
    },
  },
);

export type MediaLightboxContentVariantProps = VariantProps<typeof mediaLightboxContentVariants>;
export type MediaLightboxToolbarVariantProps = VariantProps<typeof mediaLightboxToolbarVariants>;
export type MediaLightboxHudVariantProps = VariantProps<typeof mediaLightboxHudVariants>;

export interface MediaLightboxItem {
  readonly id: string;
  readonly title: string;
  readonly imageUrl: string;
  readonly srcSet?: string;
  readonly sizes?: string;
  readonly thumbnailUrl?: string;
  readonly videoUrl?: string | null;
  readonly audioUrl?: string | null;
  readonly mediaType?: "image" | "video" | "audio";
  readonly badge?: string;
  readonly subtitle?: string | null;
}

export interface MediaLightboxLabels {
  readonly close?: string;
  readonly previous?: string;
  readonly next?: string;
  readonly zoomIn?: string;
  readonly zoomOut?: string;
  readonly resetZoom?: string;
  readonly toggleThumbnails?: string;
  readonly toggleAutoplay?: string;
  readonly fullscreen?: string;
  readonly exitFullscreen?: string;
  readonly videoBadge?: string;
  readonly audioBadge?: string;
}

export type MediaLightboxProps<TItem extends MediaLightboxItem = MediaLightboxItem> =
  MediaLightboxContentVariantProps & {
    readonly items: readonly TItem[];
    readonly activeIndex: number | null;
    readonly onActiveIndexChange: (index: number | null) => void;
    readonly labels?: MediaLightboxLabels;
    readonly showThumbnails?: boolean;
    readonly showHud?: boolean;
    readonly className?: string;
    readonly renderHud?: (item: TItem) => React.ReactNode;
  };
