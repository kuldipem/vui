"use client";

import { cn } from "@/lib/utils";

import { Badge } from "../ui/badge";
import { useMediaLightbox } from "./MediaLightboxContext";
import { mediaLightboxHudVariants } from "./types";

import type { MediaLightboxHudVariantProps, MediaLightboxItem } from "./types";
import type * as React from "react";

export type MediaLightboxHudProps<TItem extends MediaLightboxItem = MediaLightboxItem> =
  MediaLightboxHudVariantProps & {
    readonly className?: string;
    readonly children?: React.ReactNode | ((item: TItem) => React.ReactNode);
  };

export const MediaLightboxHud = <TItem extends MediaLightboxItem = MediaLightboxItem>({
  density,
  className,
  children,
}: MediaLightboxHudProps<TItem>): React.JSX.Element | null => {
  const { activeItem, isVideo, isAudio, labels } = useMediaLightbox<TItem>();

  if (!activeItem) {
    return null;
  }

  const mediaTypeBadge = isVideo ? labels.videoBadge : isAudio ? labels.audioBadge : null;

  const content =
    typeof children === "function"
      ? children(activeItem)
      : (children ?? (
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            {activeItem.badge ? (
              <Badge variant="default" className="font-mono text-[11px] uppercase">
                {activeItem.badge}
                {mediaTypeBadge ? ` • ${mediaTypeBadge}` : ""}
              </Badge>
            ) : null}
            <h3 className="text-sm leading-tight font-bold tracking-tight text-white sm:text-base">
              {activeItem.title}
            </h3>
            {activeItem.subtitle ? (
              <span className="text-xs text-white/70">{activeItem.subtitle}</span>
            ) : null}
          </div>
        ));

  return (
    <div
      data-slot="media-lightbox-hud"
      className={cn(mediaLightboxHudVariants({ density }), className)}
    >
      {content}
    </div>
  );
};
