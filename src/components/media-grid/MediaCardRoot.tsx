"use client";

import { sanitizeHref } from "@vedhaslabs/hooks";
import { cn } from "@/lib/utils";

import { useMediaGridContext } from "./MediaGridContext";
import { mediaCardRootVariants } from "./types";

import type { MediaCardRootVariantProps } from "./types";
import type * as React from "react";

export type MediaCardRootProps = MediaCardRootVariantProps & {
  readonly children: React.ReactNode;
  readonly onClick?: () => void;
  readonly href?: string;
  readonly ariaLabel?: string;
  readonly className?: string;
};

export const MediaCardRoot = ({
  variant,
  rounded,
  elevation,
  fit,
  onClick,
  href,
  ariaLabel,
  className,
  children,
}: MediaCardRootProps): React.JSX.Element => {
  const gridCtx = useMediaGridContext();
  const resolvedFit = fit ?? gridCtx?.layout;
  const safeHref = sanitizeHref(href);
  const classes = cn(
    mediaCardRootVariants({ variant, rounded, elevation, fit: resolvedFit }),
    (onClick ?? safeHref) && "cursor-pointer",
    className,
  );

  if (safeHref) {
    return (
      <a
        data-slot="media-card"
        href={safeHref}
        onClick={onClick}
        aria-label={ariaLabel}
        className={classes}
      >
        {children}
      </a>
    );
  }

  if (onClick) {
    return (
      <article data-slot="media-card" className={cn("relative", classes)}>
        <button
          type="button"
          onClick={onClick}
          aria-label={ariaLabel}
          className="absolute inset-0 z-10 cursor-pointer rounded-[inherit] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          {ariaLabel ? <span className="sr-only">{ariaLabel}</span> : null}
        </button>
        {children}
      </article>
    );
  }

  return (
    <article data-slot="media-card" className={classes}>
      {children}
    </article>
  );
};
