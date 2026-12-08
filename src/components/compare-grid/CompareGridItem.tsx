import { cn } from "cn";
import type React from "react";
import { sectionGroupStyles } from "../sections/types";
import {
  compareGridItemIconVariants,
  compareGridItemLabelVariants,
  compareGridItemVariants,
  type CompareGridItemProps,
} from "./types";

export const CompareGridItem = ({
  size = "sm",
  icon,
  tone = "default",
  highlight = false,
  label,
  description,
  className,
}: CompareGridItemProps): React.JSX.Element => {
  const isMd = size === "md";
  const LabelTag = isMd ? "h3" : "h4";

  return (
    <div className={cn(compareGridItemVariants({ size }), className)}>
      {icon ? (
        <div
          className={cn(
            compareGridItemIconVariants({ size, tone }),
            sectionGroupStyles.quadrantCellSurface,
            tone === "default" ? sectionGroupStyles.accentText : undefined,
            sectionGroupStyles.dividerBorder,
          )}
        >
          {icon}
        </div>
      ) : (
        <span
          className={cn(
            "mt-0.5 font-mono text-sm",
            tone === "destructive" ? "text-destructive" : sectionGroupStyles.accentText,
          )}
          aria-hidden="true"
        >
          ›
        </span>
      )}
      <div>
        {label ? (
          <LabelTag
            className={cn(compareGridItemLabelVariants({ size }), sectionGroupStyles.primaryText)}
          >
            {label}
          </LabelTag>
        ) : null}
        <p
          className={cn(
            "text-xs leading-relaxed sm:text-sm",
            highlight
              ? cn("font-medium", sectionGroupStyles.primaryText)
              : sectionGroupStyles.mutedText,
            label ? (isMd ? "mt-1.5" : "mt-1") : "",
          )}
        >
          {description}
        </p>
      </div>
    </div>
  );
};
