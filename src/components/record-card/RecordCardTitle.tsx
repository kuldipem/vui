import { cn } from "cn";
import type React from "react";
import { sectionGroupStyles } from "../sections/types";

export type RecordCardTitleProps = {
  readonly className?: string;
  readonly children: React.ReactNode;
};

export const RecordCardTitle = ({
  className,
  children,
}: RecordCardTitleProps): React.JSX.Element => (
  <h3
    className={cn(
      "font-display text-lg font-bold tracking-tight sm:text-xl",
      sectionGroupStyles.primaryText,
      className,
    )}
  >
    {children}
  </h3>
);
