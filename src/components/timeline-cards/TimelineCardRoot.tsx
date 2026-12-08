import { cn } from "cn";

import type { TimelineCardRootProps } from "./types";
import type React from "react";

/**
 * Responsive layout container for an individual timeline node item.
 * Manages desktop column alternation (even/odd) and mobile stacking.
 */
export const TimelineCardRoot = ({
  isEven = true,
  marker,
  content,
  badge,
  className,
  children,
}: TimelineCardRootProps): React.ReactNode => {
  if (children) {
    return (
      <div
        data-slot="timeline-card-root"
        className={cn(
          "relative flex flex-col gap-6 md:flex-row md:items-center md:gap-0",
          className,
        )}
      >
        {marker}
        {children}
      </div>
    );
  }

  return (
    <div
      data-slot="timeline-card-root"
      className={cn("relative flex flex-col gap-6 md:flex-row md:items-center md:gap-0", className)}
    >
      {marker}

      {isEven ? (
        <>
          {content}
          <div className="order-3 pl-12 md:order-2 md:w-1/2 md:pr-0 md:pl-16">{badge}</div>
        </>
      ) : (
        <>
          <div className="order-3 pl-12 md:order-1 md:w-1/2 md:pr-16 md:pl-0 md:text-right">
            {badge}
          </div>
          {content}
        </>
      )}
    </div>
  );
};
