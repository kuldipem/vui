"use client";

import { cn } from "@/lib/utils";

import { Badge } from "../ui/badge";
import { useMediaLightbox } from "./MediaLightboxContext";

import type * as React from "react";

export const MediaLightboxCounter = ({
  className,
}: {
  readonly className?: string;
}): React.JSX.Element => {
  const { activeIndex, items, activeItem } = useMediaLightbox();

  return (
    <div className={cn("flex items-center gap-3 font-mono text-xs text-white/80", className)}>
      {activeIndex === null ? null : (
        <Badge
          variant="secondary"
          className="border-white/10 bg-white/10 font-mono font-bold text-white tabular-nums"
        >
          {activeIndex + 1} / {items.length}
        </Badge>
      )}
      {activeItem?.badge ? (
        <span className="hidden text-white/60 uppercase sm:inline">{activeItem.badge}</span>
      ) : null}
    </div>
  );
};
