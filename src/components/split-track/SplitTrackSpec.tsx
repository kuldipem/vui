import { cn } from "cn";
import type React from "react";
import { sectionGroupStyles } from "../sections/types";
import { splitTrackSpecVariants, type SplitTrackSpecProps } from "./types";

export const SplitTrackSpec = ({
  name,
  detail,
  density,
  className,
}: SplitTrackSpecProps): React.JSX.Element => (
  <div
    className={cn(splitTrackSpecVariants({ density }), sectionGroupStyles.dividerBorder, className)}
  >
    <dt
      className={cn(
        "shrink-0 font-mono text-xs font-bold uppercase",
        sectionGroupStyles.primaryText,
      )}
    >
      {name}
    </dt>
    <dd className={cn("font-mono text-xs font-medium sm:text-right", sectionGroupStyles.mutedText)}>
      {detail}
    </dd>
  </div>
);
