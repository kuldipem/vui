import { cn } from "cn";

import { sectionGroupStyles } from "../sections/types";
import { quadrantGridVariants } from "./types";

import type { QuadrantGridProps } from "./types";
import type React from "react";

/**
 * Responsive matrix container for multi-quadrant cards with hairline dividers.
 */
export const QuadrantGrid = ({
  children,
  rounded,
  className,
  testId,
}: QuadrantGridProps): React.ReactNode => (
  <div
    data-slot="quadrant-grid"
    data-testid={testId}
    className={cn(quadrantGridVariants({ rounded }), sectionGroupStyles.hairlineGrid, className)}
  >
    {children}
  </div>
);
