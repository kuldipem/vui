import { cn } from "cn";

import { sectionGroupStyles } from "../sections/types";
import { telemetryTileVariants } from "./types";

import type { TelemetryTileProps } from "./types";
import type React from "react";

/** Single telemetry milestone tile that adapts to the enclosing `PageSection` variant. */
export const TelemetryTile = ({
  code,
  value,
  label,
  subtext,
  icon,
  dividers,
  variant = "compact",
  testId,
  className,
}: TelemetryTileProps): React.JSX.Element => {
  if (variant === "archival") {
    return (
      <div
        data-slot="telemetry-tile"
        data-variant="archival"
        data-testid={testId}
        className={cn(
          telemetryTileVariants({ dividers, variant }),
          !dividers && sectionGroupStyles.dividerBorder,
          className,
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              "font-mono text-xs font-bold tracking-widest uppercase",
              sectionGroupStyles.accentText,
            )}
          >
            [{code}]
          </span>
          {icon ? (
            <span
              className={cn("inline-flex shrink-0 [&_svg]:size-4", sectionGroupStyles.mutedText)}
              aria-hidden="true"
            >
              {icon}
            </span>
          ) : null}
        </div>

        <span
          className={cn(
            "mt-4 font-mono text-2xl font-extrabold tracking-tight sm:text-3xl",
            sectionGroupStyles.primaryText,
          )}
        >
          {value}
        </span>

        <div
          className={cn(
            "mt-4 w-full flex-1 border-t pt-3 transition-colors duration-200",
            sectionGroupStyles.dividerBorder,
          )}
        >
          <span className={cn("block font-mono text-sm font-bold", sectionGroupStyles.accentText)}>
            {label}
          </span>
          {subtext ? (
            <span
              className={cn("mt-1 block text-xs leading-relaxed", sectionGroupStyles.mutedText)}
            >
              {subtext}
            </span>
          ) : null}
        </div>
      </div>
    );
  }

  if (variant === "detail") {
    return (
      <div
        data-slot="telemetry-tile"
        data-variant="detail"
        data-testid={testId}
        className={cn(
          telemetryTileVariants({ dividers, variant }),
          !dividers && sectionGroupStyles.dividerBorder,
          className,
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              "font-mono text-[11px] font-semibold tracking-wider uppercase",
              sectionGroupStyles.mutedText,
            )}
          >
            {label}
          </span>
          {icon ? (
            <span
              className={cn("inline-flex shrink-0 [&_svg]:size-4", sectionGroupStyles.accentText)}
              aria-hidden="true"
            >
              {icon}
            </span>
          ) : null}
        </div>
        <p className={cn("text-sm leading-relaxed font-medium", sectionGroupStyles.primaryText)}>
          {value}
        </p>
        {subtext ? (
          <p className={cn("text-xs leading-relaxed", sectionGroupStyles.mutedText)}>{subtext}</p>
        ) : null}
      </div>
    );
  }

  return (
    <div
      data-slot="telemetry-tile"
      data-variant="compact"
      data-testid={testId}
      className={cn(
        telemetryTileVariants({ dividers, variant }),
        sectionGroupStyles.dividerBorder,
        className,
      )}
    >
      <span
        className={cn(
          "font-mono text-[10px] font-semibold tracking-widest uppercase",
          sectionGroupStyles.mutedText,
        )}
      >
        {code}
      </span>
      <span
        className={cn(
          "font-display text-2xl font-bold tracking-tight sm:text-3xl",
          sectionGroupStyles.primaryText,
        )}
      >
        {value}
      </span>
      <span className={cn("text-sm font-medium", sectionGroupStyles.primaryText)}>{label}</span>
      {subtext ? (
        <span className={cn("text-xs", sectionGroupStyles.mutedText)}>{subtext}</span>
      ) : null}
    </div>
  );
};
