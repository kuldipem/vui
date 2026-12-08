import { cn } from "@/lib/utils";

import { mediaCardMediaVariants } from "./types";

import type { MediaCardMediaVariantProps } from "./types";
import type * as React from "react";

export type MediaCardMediaProps = MediaCardMediaVariantProps & {
  readonly children: React.ReactNode;
  readonly className?: string;
};

export const MediaCardMedia = ({
  aspectRatio,
  className,
  children,
}: MediaCardMediaProps): React.JSX.Element => (
  <div
    data-slot="media-card-media"
    className={cn(mediaCardMediaVariants({ aspectRatio }), className)}
  >
    {children}
  </div>
);
