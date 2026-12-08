import { cn } from "cn";

import { TelemetryTile } from "./TelemetryTile";
import { telemetryGridVariants } from "./types";

import type { TelemetryGridProps } from "./types";
import type React from "react";

/** Responsive telemetry milestones grid with CVA column, divider, and tile variants. */
export const TelemetryGrid = ({
  items,
  columns = 4,
  dividers,
  variant = "compact",
  ariaLabel,
  className,
  children,
}: TelemetryGridProps): React.JSX.Element => (
  <div
    data-slot="telemetry-grid"
    data-variant={variant ?? "compact"}
    role={ariaLabel ? "region" : undefined}
    aria-label={ariaLabel}
    className={cn(telemetryGridVariants({ columns, dividers, variant }), className)}
  >
    {items
      ? items.map((item) => (
          <TelemetryTile key={item.code} dividers={dividers} variant={variant} {...item} />
        ))
      : children}
  </div>
);
