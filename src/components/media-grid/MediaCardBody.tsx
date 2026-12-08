import { cn } from "@/lib/utils";

import { mediaCardBodyVariants } from "./types";

import type { MediaCardBodyVariantProps } from "./types";
import type * as React from "react";

export type MediaCardBodyProps = MediaCardBodyVariantProps & {
  readonly children: React.ReactNode;
  readonly className?: string;
};

export const MediaCardBody = ({
  padding,
  className,
  children,
}: MediaCardBodyProps): React.JSX.Element => (
  <div data-slot="media-card-body" className={cn(mediaCardBodyVariants({ padding }), className)}>
    {children}
  </div>
);
