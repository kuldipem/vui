"use client";

import { cn } from "@/lib/utils";

import { MediaGridProvider } from "./MediaGridContext";
import { mediaGridVariants } from "./types";

import type { MediaGridProps } from "./types";
import type * as React from "react";

/**
 * Responsive media container supporting CVA-controlled masonry and uniform grid layouts.
 * Provides layout context to child `MediaCard` components.
 */
export const MediaGridRoot = ({
  layout = "masonry",
  columns = 4,
  gap = "sm",
  className,
  children,
}: MediaGridProps): React.JSX.Element => {
  const resolvedLayout = layout ?? "masonry";
  const resolvedGap = gap ?? "sm";

  return (
    <MediaGridProvider value={{ layout: resolvedLayout, gap: resolvedGap }}>
      <div
        data-slot="media-grid"
        data-layout={resolvedLayout}
        className={cn(
          mediaGridVariants({
            layout: resolvedLayout,
            columns,
            gap: resolvedGap,
          }),
          className,
        )}
      >
        {children}
      </div>
    </MediaGridProvider>
  );
};

export const MediaGrid = Object.assign(MediaGridRoot, {
  Root: MediaGridRoot,
});
