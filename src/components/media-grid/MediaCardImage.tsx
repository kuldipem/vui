import { cn } from "@/lib/utils";

import type * as React from "react";

export type MediaCardImageProps = Omit<React.ImgHTMLAttributes<HTMLImageElement>, "alt"> & {
  readonly alt: string;
  readonly priority?: boolean;
};

export const MediaCardImage = ({
  priority = false,
  loading,
  decoding = "async",
  fetchPriority,
  className,
  ...props
}: MediaCardImageProps): React.JSX.Element => (
  <img
    data-slot="media-card-image"
    loading={priority ? "eager" : (loading ?? "lazy")}
    decoding={decoding}
    fetchPriority={fetchPriority ?? (priority ? "high" : "auto")}
    className={cn(
      "size-full object-cover transition-transform duration-500 ease-out group-hover/media-card:scale-[1.02]",
      className,
    )}
    {...props}
  />
);
