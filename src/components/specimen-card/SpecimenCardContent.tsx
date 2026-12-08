import { cn } from "cn";
import type * as React from "react";
import { specimenCardContentVariants, type SpecimenCardContentVariantProps } from "./types";

export type SpecimenCardContentProps = SpecimenCardContentVariantProps & {
  readonly className?: string;
  readonly children: React.ReactNode;
};

/** Padded body column inside a specimen card. */
export const SpecimenCardContent = ({
  padding = "default",
  className,
  children,
}: SpecimenCardContentProps): React.JSX.Element => (
  <div
    data-slot="specimen-card-content"
    className={cn(specimenCardContentVariants({ padding }), className)}
  >
    {children}
  </div>
);
