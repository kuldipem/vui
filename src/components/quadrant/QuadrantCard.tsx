import { cn } from "cn";

import { sectionGroupStyles } from "../sections/types";
import { quadrantCardMarginVariants, quadrantCardVariants } from "./types";

import type { QuadrantCardProps } from "./types";
import type React from "react";

/**
 * Quadrant card container for metrics, telemetry, and structured channel cells.
 * Adapts text, icon, surface, and divider colors to the enclosing `PageSection` variant.
 */
export const QuadrantCard = ({
  tag,
  icon,
  headerAccessory,
  children,
  footer,
  footerBorder,
  padding,
  className,
  testId,
}: QuadrantCardProps): React.ReactNode => {
  const marginClass = quadrantCardMarginVariants({ padding });

  return (
    <div
      data-slot="quadrant-card"
      data-testid={testId}
      className={cn(
        quadrantCardVariants({ padding }),
        sectionGroupStyles.quadrantCellSurface,
        className,
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <span
            className={cn(
              "font-mono text-xs font-bold tracking-widest uppercase",
              sectionGroupStyles.accentText,
            )}
          >
            {tag}
          </span>
          {headerAccessory ??
            (icon ? (
              <span
                className={cn(
                  "inline-flex items-center justify-center [&_svg]:size-5",
                  sectionGroupStyles.accentText,
                )}
                aria-hidden="true"
              >
                {icon}
              </span>
            ) : null)}
        </div>
        <div className={cn(marginClass, sectionGroupStyles.primaryText)}>{children}</div>
      </div>
      {footer ? (
        <div
          className={cn(
            marginClass,
            sectionGroupStyles.mutedText,
            footerBorder && cn("border-t pt-4", sectionGroupStyles.dividerBorder),
          )}
        >
          {footer}
        </div>
      ) : null}
    </div>
  );
};
