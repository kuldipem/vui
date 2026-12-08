import { cn } from "cn";
import type React from "react";
import { sectionGroupStyles } from "../sections/types";
import { compareGridCalloutVariants, type CompareGridCalloutProps } from "./types";

export const CompareGridCallout = ({
  label,
  padding,
  className,
  children,
}: CompareGridCalloutProps): React.JSX.Element => (
  <div
    className={cn(
      compareGridCalloutVariants({ padding }),
      sectionGroupStyles.quadrantCellSurface,
      sectionGroupStyles.dividerBorder,
      sectionGroupStyles.mutedText,
      className,
    )}
  >
    <span className={cn("font-bold", sectionGroupStyles.primaryText)}>{label}</span> {children}
  </div>
);
