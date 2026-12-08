import { cn } from "cn";
import type * as React from "react";

import { sanitizeHref } from "@vedhaslabs/hooks";

import { sectionGroupStyles } from "../sections/types";
import { specimenCardTitleVariants, type SpecimenCardTitleVariantProps } from "./types";

export type SpecimenCardTitleProps = SpecimenCardTitleVariantProps & {
  readonly as?: "h2" | "h3" | "h4" | "div";
  readonly href?: string;
  readonly className?: string;
  readonly children: React.ReactNode;
};

/** Display title for specimen cards with optional link and CVA size variant. */
export const SpecimenCardTitle = ({
  as: Component = "h2",
  size = "default",
  href,
  className,
  children,
}: SpecimenCardTitleProps): React.JSX.Element => {
  const safeHref = sanitizeHref(href);

  return (
    <Component
      data-slot="specimen-card-title"
      className={cn(specimenCardTitleVariants({ size }), sectionGroupStyles.primaryText, className)}
    >
      {safeHref ? (
        <a
          href={safeHref}
          className={cn(
            "cursor-pointer rounded-sm hover:underline focus-visible:outline-none focus-visible:ring-2",
            sectionGroupStyles.focusRing,
          )}
        >
          {children}
        </a>
      ) : (
        children
      )}
    </Component>
  );
};
