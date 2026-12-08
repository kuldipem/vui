import type * as React from "react";

import { cn } from "../../lib/utils";
import { cardGridVariants, type CardGridProps } from "./types";

/**
 * Responsive grid container with CVA-controlled column count and gap spacing.
 */
export const CardGrid = ({
  columns,
  gap,
  className,
  children,
}: CardGridProps): React.JSX.Element => (
  <div data-slot="card-grid" className={cn(cardGridVariants({ columns, gap }), className)}>
    {children}
  </div>
);
