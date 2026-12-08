import { cn } from "cn";
import type * as React from "react";
import { specimenCardRootVariants, type SpecimenCardRootVariantProps } from "./types";

export type SpecimenCardRootProps = SpecimenCardRootVariantProps & {
  readonly className?: string;
  readonly children: React.ReactNode;
};

/** Composable specimen card root container with CVA surface and radius variants. */
export const SpecimenCardRoot = ({
  variant = "default",
  rounded = "2xl",
  className,
  children,
}: SpecimenCardRootProps): React.JSX.Element => (
  <article
    data-slot="specimen-card"
    data-variant={variant ?? "default"}
    className={cn(specimenCardRootVariants({ variant, rounded }), className)}
  >
    {children}
  </article>
);
