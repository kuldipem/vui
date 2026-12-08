import { cn } from "cn";
import type React from "react";
import { sectionGroupStyles } from "../sections/types";

export const SplitTrackDescription = ({
  className,
  children,
}: {
  readonly className?: string;
  readonly children: React.ReactNode;
}): React.JSX.Element => (
  <p className={cn("mt-2 text-sm leading-relaxed", sectionGroupStyles.mutedText, className)}>
    {children}
  </p>
);
