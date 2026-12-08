import { cn } from "cn";
import type React from "react";
import { sectionGroupStyles } from "../sections/types";
import type { CompareGridTone } from "./types";

export const CompareGridColumnHeader = ({
  icon,
  tone = "default",
  title,
  subtitle,
  className,
}: {
  readonly icon?: React.ReactNode;
  readonly tone?: CompareGridTone;
  readonly title: string;
  readonly subtitle?: string;
  readonly className?: string;
}): React.JSX.Element => (
  <div className={cn("border-b pb-4", sectionGroupStyles.dividerBorder, className)}>
    <div className="flex items-center gap-3">
      {icon ? (
        <div
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-xl border",
            sectionGroupStyles.quadrantCellSurface,
            tone === "destructive" ? "text-destructive" : sectionGroupStyles.accentText,
            sectionGroupStyles.dividerBorder,
          )}
        >
          {icon}
        </div>
      ) : null}
      <div>
        <h3 className={cn("font-display text-lg font-bold", sectionGroupStyles.primaryText)}>
          {title}
        </h3>
        {subtitle ? (
          <p className={cn("font-mono text-xs", sectionGroupStyles.mutedText)}>{subtitle}</p>
        ) : null}
      </div>
    </div>
  </div>
);
