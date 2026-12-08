import { cn } from "cn";
import type React from "react";
import { splitTrackColumnsVariants, type SplitTrackColumnsProps } from "./types";

export const SplitTrackColumns = ({
  gap,
  className,
  children,
}: SplitTrackColumnsProps): React.JSX.Element => (
  <div className={cn(splitTrackColumnsVariants({ gap }), className)}>{children}</div>
);
