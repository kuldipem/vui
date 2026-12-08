import { cn } from "cn";
import type * as React from "react";

export type SpecimenCardHeaderProps = {
  readonly className?: string;
  readonly children: React.ReactNode;
};

/** Metadata/badge row at the top of specimen card content. */
export const SpecimenCardHeader = ({
  className,
  children,
}: SpecimenCardHeaderProps): React.JSX.Element => (
  <div
    data-slot="specimen-card-header"
    className={cn("flex flex-wrap items-center gap-2", className)}
  >
    {children}
  </div>
);
