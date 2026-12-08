import { cn } from "cn";
import CircleOutlineIcon from "~icons/material-symbols/circle-outline";

import {
  resolveTimelineVariant,
  timelineMarkerPulseVariants,
  timelineMarkerVariants,
} from "./types";

import type { TimelineCardMarkerProps } from "./types";
import type React from "react";

/**
 * Renders the circular center marker indicator on the timeline axis.
 * Displays an icon (when provided) or a 2-digit year short code.
 * Primary/secondary highlighted markers get an animated pulse ring.
 */
export const TimelineCardMarker = ({
  variant,
  yearShort,
  icon,
  isPrimary,
  isSecondary,
  className,
}: TimelineCardMarkerProps): React.ReactNode => {
  const resolvedVariant = resolveTimelineVariant(variant ?? undefined, isPrimary, isSecondary);

  return (
    <div
      data-slot="timeline-card-marker"
      data-variant={resolvedVariant}
      className={cn(timelineMarkerVariants({ variant: resolvedVariant }), className)}
    >
      {resolvedVariant === "default" ? null : (
        <span
          aria-hidden="true"
          className={timelineMarkerPulseVariants({ variant: resolvedVariant })}
        />
      )}

      {icon ? (
        <span className="relative flex items-center justify-center text-current" aria-hidden="true">
          {icon}
        </span>
      ) : yearShort ? (
        <span className="relative font-mono text-[11px] font-bold">{yearShort}</span>
      ) : (
        <span className="relative flex items-center justify-center text-current" aria-hidden="true">
          <CircleOutlineIcon className="size-3.5" />
        </span>
      )}
    </div>
  );
};
