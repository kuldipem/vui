import { cn } from "cn";
import type React from "react";
import { sectionGroupStyles } from "../sections/types";
import { compareGridColumnVariants, type CompareGridColumnProps } from "./types";

export const CompareGridColumn = ({
  padding,
  className,
  children,
}: CompareGridColumnProps): React.JSX.Element => (
  <div
    className={cn(
      compareGridColumnVariants({ padding }),
      sectionGroupStyles.quadrantCellSurface,
      sectionGroupStyles.dividerBorder,
      className,
    )}
  >
    {children}
  </div>
);
