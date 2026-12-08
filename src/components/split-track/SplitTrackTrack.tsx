import { cn } from "cn";
import type React from "react";

export const SplitTrackTrack = ({
  className,
  children,
}: {
  readonly className?: string;
  readonly children: React.ReactNode;
}): React.JSX.Element => <div className={cn("flex flex-col", className)}>{children}</div>;
