import { cn } from "@/lib/utils";

import type * as React from "react";

export interface MediaCardTopBarProps {
  readonly children: React.ReactNode;
  readonly className?: string;
}

export const MediaCardTopBar = ({
  children,
  className,
}: MediaCardTopBarProps): React.JSX.Element => (
  <div
    data-slot="media-card-top-bar"
    className={cn(
      "pointer-events-none absolute inset-x-3 top-3 z-10 flex items-center justify-between gap-2",
      className,
    )}
  >
    {children}
  </div>
);
