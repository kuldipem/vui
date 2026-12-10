import { cn } from "cn";

import { specimenCardRootVariants } from "./types";

import type { SpecimenCardRootVariantProps } from "./types";
import type * as React from "react";

export type SpecimenCardRootProps = SpecimenCardRootVariantProps & {
  readonly className?: string;
  readonly children: React.ReactNode;
};

/** Composable specimen card root container with CVA surface and radius variants. */
export const SpecimenCardRoot = ({
  variant = "default",
  orientation = "vertical",
  rounded = "2xl",
  className,
  children,
}: SpecimenCardRootProps): React.JSX.Element => (
  <article
    data-slot="specimen-card"
    data-variant={variant ?? "default"}
    data-orientation={orientation ?? "vertical"}
    className={cn(specimenCardRootVariants({ variant, orientation, rounded }), className)}
  >
    {children}
  </article>
);
