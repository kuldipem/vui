import { cn } from "cn";
import type React from "react";

export const SplitTrackSpecList = ({
  className,
  children,
}: {
  readonly className?: string;
  readonly children: React.ReactNode;
}): React.JSX.Element => <dl className={cn("mt-6", className)}>{children}</dl>;
