import { cn } from "cn";
import type React from "react";
import { sectionGroupStyles } from "../sections/types";

export const SplitTrackTitle = ({
  className,
  children,
}: {
  readonly className?: string;
  readonly children: React.ReactNode;
}): React.JSX.Element => (
  <h3
    className={cn(
      "mt-4 font-display text-xl font-bold tracking-tight sm:text-2xl",
      sectionGroupStyles.primaryText,
      className,
    )}
  >
    {children}
  </h3>
);
