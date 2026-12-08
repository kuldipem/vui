import { cn } from "cn";
import type * as React from "react";
import { sectionGroupStyles } from "../sections/types";

export type SpecimenCardBodyProps = {
  readonly className?: string;
  readonly children: React.ReactNode;
};

/** Flexible editorial summary paragraph inside a specimen card. */
export const SpecimenCardBody = ({
  className,
  children,
}: SpecimenCardBodyProps): React.JSX.Element => (
  <div
    data-slot="specimen-card-body"
    className={cn("flex-1 text-sm leading-relaxed", sectionGroupStyles.mutedText, className)}
  >
    {children}
  </div>
);
