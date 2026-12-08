import { cn } from "cn";

import {
  resolveTimelineVariant,
  timelineBadgeDotVariants,
  timelineBadgeGradientVariants,
  timelineBadgeLabelVariants,
  timelineBadgeShimmerVariants,
  timelineBadgeValueVariants,
  timelineBadgeVariants,
} from "./types";

import type { TimelineCardBadgeProps } from "./types";
import type React from "react";

const DOT_INDICES = [0, 1, 2] as const;

/**
 * Stylized metadata badge card for a timeline node item.
 * Supports primary/secondary accent themes or subtle card styling with
 * decorative corner dots, shimmer sweep, and media slot for archival previews.
 */
export const TimelineCardBadge = ({
  variant,
  label,
  value,
  isPrimary,
  isSecondary,
  className,
  children,
}: TimelineCardBadgeProps): React.ReactNode => {
  const resolvedVariant = resolveTimelineVariant(variant ?? undefined, isPrimary, isSecondary);

  return (
    <div
      data-slot="timeline-card-badge"
      data-variant={resolvedVariant}
      className={cn(timelineBadgeVariants({ variant: resolvedVariant }), className)}
    >
      <div
        aria-hidden="true"
        className={timelineBadgeShimmerVariants({ variant: resolvedVariant })}
      />

      <div aria-hidden="true" className="pointer-events-none absolute top-3 right-3 flex gap-1">
        {DOT_INDICES.map((index) => (
          <span key={index} className={timelineBadgeDotVariants({ variant: resolvedVariant })} />
        ))}
      </div>

      <div
        aria-hidden="true"
        className={timelineBadgeGradientVariants({ variant: resolvedVariant })}
      />

      <span className={timelineBadgeLabelVariants({ variant: resolvedVariant })}>{label}</span>
      <span className={timelineBadgeValueVariants({ variant: resolvedVariant })}>{value}</span>

      {children}
    </div>
  );
};
