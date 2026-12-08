import { cn } from "cn";
import type * as React from "react";

import { sanitizeHref } from "@vedhaslabs/hooks";

import { sectionGroupStyles } from "../sections/types";
import { specimenCardMediaVariants, type SpecimenCardMediaVariantProps } from "./types";

export type SpecimenCardMediaProps = SpecimenCardMediaVariantProps & {
  readonly href?: string;
  readonly className?: string;
  readonly children: React.ReactNode;
};

/** Aspect-ratio media frame for specimen cards, optionally wrapped in a decorative link. */
export const SpecimenCardMedia = ({
  aspectRatio = "video",
  href,
  className,
  children,
}: SpecimenCardMediaProps): React.JSX.Element => {
  const safeHref = sanitizeHref(href);
  const frameClassName = cn(
    specimenCardMediaVariants({ aspectRatio }),
    sectionGroupStyles.dividerBorder,
    className,
  );

  if (safeHref) {
    return (
      <a
        data-slot="specimen-card-media"
        href={safeHref}
        tabIndex={-1}
        aria-hidden="true"
        className={cn(
          frameClassName,
          "block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset",
          sectionGroupStyles.focusRing,
        )}
      >
        {children}
      </a>
    );
  }

  return (
    <div data-slot="specimen-card-media" className={frameClassName}>
      {children}
    </div>
  );
};
