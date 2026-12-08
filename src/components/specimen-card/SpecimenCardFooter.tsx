import { cn } from "cn";
import type * as React from "react";

export type SpecimenCardFooterProps = {
  readonly className?: string;
  readonly children: React.ReactNode;
};

/** Action row pinned to the bottom of a specimen card. */
export const SpecimenCardFooter = ({
  className,
  children,
}: SpecimenCardFooterProps): React.JSX.Element => (
  <div
    data-slot="specimen-card-footer"
    className={cn("mt-2 flex flex-wrap items-center gap-3 pt-2", className)}
  >
    {children}
  </div>
);
