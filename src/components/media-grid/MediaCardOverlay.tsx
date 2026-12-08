import { cn } from "@/lib/utils";

import { mediaCardOverlayVariants } from "./types";

import type { MediaCardOverlayVariantProps } from "./types";
import type * as React from "react";

export type MediaCardOverlayProps = MediaCardOverlayVariantProps & {
  readonly children: React.ReactNode;
  readonly className?: string;
};

export const MediaCardOverlay = ({
  reveal,
  className,
  children,
}: MediaCardOverlayProps): React.JSX.Element => (
  <div
    data-slot="media-card-overlay"
    className={cn(mediaCardOverlayVariants({ reveal }), className)}
  >
    <div className="translate-y-2 transform transition-transform duration-300 group-hover/media-card:translate-y-0 group-focus-visible/media-card:translate-y-0">
      {children}
    </div>
  </div>
);
