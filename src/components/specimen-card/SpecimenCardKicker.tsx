import { cn } from "cn";
import type * as React from "react";
import { sectionGroupStyles } from "../sections/types";

export type SpecimenCardKickerProps = {
  readonly className?: string;
  readonly children: React.ReactNode;
};

/** Monospace uppercase kicker label for specimen cards. */
export const SpecimenCardKicker = ({
  className,
  children,
}: SpecimenCardKickerProps): React.JSX.Element => (
  <p
    data-slot="specimen-card-kicker"
    className={cn(
      "font-mono text-xs font-semibold tracking-wider uppercase",
      sectionGroupStyles.accentText,
      className,
    )}
  >
    {children}
  </p>
);
