import { cn } from "cn";
import type React from "react";
import { sectionGroupStyles } from "../sections/types";
import { recordCardAccentTextVariants, type RecordCardVariant } from "./types";

export type RecordCardSidebarProps = {
  readonly index?: number | string;
  readonly period?: React.ReactNode;
  readonly kind?: React.ReactNode;
  readonly variant?: RecordCardVariant;
  readonly className?: string;
  readonly children?: React.ReactNode;
};

/** Left-column telemetry for archival sequence code, period, and category kind. */
export const RecordCardSidebar = ({
  index,
  period,
  kind,
  variant,
  className,
  children,
}: RecordCardSidebarProps): React.JSX.Element => {
  if (children) {
    return (
      <div className={cn("flex flex-wrap items-baseline gap-x-4 gap-y-1 sm:block", className)}>
        {children}
      </div>
    );
  }

  const formattedIndex = typeof index === "number" ? String(index).padStart(2, "0") : index;

  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-4 gap-y-1 sm:block", className)}>
      {formattedIndex ? (
        <p
          className={cn(
            "font-mono text-[0.6875rem] tracking-widest uppercase",
            sectionGroupStyles.mutedText,
          )}
        >
          {formattedIndex}
        </p>
      ) : null}
      {period ? (
        <p
          className={cn(
            "font-mono text-sm font-semibold sm:mt-2",
            recordCardAccentTextVariants({ variant }),
          )}
        >
          {period}
        </p>
      ) : null}
      {kind ? (
        <p
          className={cn(
            "font-mono text-[0.6875rem] tracking-widest uppercase sm:mt-2",
            sectionGroupStyles.mutedText,
          )}
        >
          {kind}
        </p>
      ) : null}
    </div>
  );
};
