import { cn } from "cn";
import type React from "react";
import { sectionGroupStyles } from "../sections/types";
import { Badge } from "../ui/badge";

export const SplitTrackBadge = ({
  icon,
  className,
  children,
}: {
  readonly icon?: React.ReactNode;
  readonly className?: string;
  readonly children: React.ReactNode;
}): React.JSX.Element => (
  <Badge
    variant="outline"
    className={cn(
      "gap-1.5 px-3 py-1 font-mono text-xs font-bold tracking-wider uppercase",
      sectionGroupStyles.pillBadge,
      className,
    )}
  >
    {icon}
    <span>{children}</span>
  </Badge>
);
