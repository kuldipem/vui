import { cn } from "cn";
import type React from "react";
import { recordCardAccentTextVariants, type RecordCardVariant } from "./types";

export type RecordCardHeaderProps = {
  readonly icon?: React.ReactNode;
  readonly variant?: RecordCardVariant;
  readonly className?: string;
  readonly children: React.ReactNode;
};

export const RecordCardHeader = ({
  icon,
  variant,
  className,
  children,
}: RecordCardHeaderProps): React.JSX.Element => (
  <div className={cn("flex items-start gap-3", className)}>
    {icon ? (
      <div className={cn("mt-0.5 shrink-0", recordCardAccentTextVariants({ variant }))}>{icon}</div>
    ) : null}
    {children}
  </div>
);
