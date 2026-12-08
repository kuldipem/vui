import { Play } from "lucide-react";

import { cn } from "@/lib/utils";

import type * as React from "react";

export interface MediaCardVideoIndicatorProps {
  readonly className?: string;
}

export const MediaCardVideoIndicator = ({
  className,
}: MediaCardVideoIndicatorProps): React.JSX.Element => (
  <div
    data-slot="media-card-video-indicator"
    className={cn(
      "absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover/media-card:bg-black/40",
      className,
    )}
  >
    <div className="flex size-12 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-transform duration-300 group-hover/media-card:scale-[1.02]">
      <Play className="size-6 fill-current" aria-hidden="true" />
    </div>
  </div>
);
