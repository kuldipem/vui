import { cn } from "cn";
import type * as React from "react";

import { sanitizeHref } from "@vedhaslabs/hooks";

import { useOptionalChronicleCard } from "./ChronicleCardContext";
import {
  type ChronicleCardImageFit,
  type ChronicleCardTone,
  chronicleCardBackdropBlurVariants,
  chronicleCardGradientVariants,
  chronicleCardMediaBgVariants,
} from "./types";

export type ChronicleCardBackdropProps = {
  readonly src: string;
  readonly imageFit?: ChronicleCardImageFit;
  readonly tone?: ChronicleCardTone;
  readonly action?: React.ReactNode;
};

/**
 * Full-bleed right-aligned media backdrop with optional blurred ambient fill,
 * protective gradient scrim, and bottom-right interactive action slot.
 */
export const ChronicleCardBackdrop = ({
  src,
  imageFit = "contain",
  tone,
  action,
}: ChronicleCardBackdropProps): React.JSX.Element => {
  const ctx = useOptionalChronicleCard();
  const resolvedTone = tone ?? ctx?.tone ?? "card";
  const safeSrc = sanitizeHref(src);

  return (
    <div
      data-slot="chronicle-card-backdrop"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {safeSrc ? (
        <>
          {imageFit === "contain" ? (
            <img
              src={safeSrc}
              alt=""
              loading="lazy"
              decoding="async"
              className={cn(
                chronicleCardBackdropBlurVariants({ tone: resolvedTone }),
                "size-full object-cover",
              )}
              aria-hidden="true"
            />
          ) : null}
          <img
            src={safeSrc}
            alt=""
            loading="lazy"
            decoding="async"
            className={chronicleCardMediaBgVariants({ imageFit })}
            aria-hidden="true"
          />
          <div
            className={chronicleCardGradientVariants({ tone: resolvedTone })}
            aria-hidden="true"
          />
        </>
      ) : null}
      {action ? (
        <div className="pointer-events-auto absolute right-4 bottom-4 z-10">{action}</div>
      ) : null}
    </div>
  );
};
