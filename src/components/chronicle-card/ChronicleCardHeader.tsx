import { cn } from "cn";
import type * as React from "react";
import { useOptionalChronicleCard } from "./ChronicleCardContext";
import {
  type ChronicleCardLayout,
  type ChronicleCardTone,
  chronicleCardDividerVariants,
  chronicleCardMetaVariants,
} from "./types";

export type ChronicleCardHeaderProps = {
  readonly tone?: ChronicleCardTone;
  readonly layout?: ChronicleCardLayout;
  readonly className?: string;
  readonly children: React.ReactNode;
};

/** Top metadata row with calibrated hairline separator. */
export const ChronicleCardHeader = ({
  tone,
  layout,
  className,
  children,
}: ChronicleCardHeaderProps): React.JSX.Element => {
  const ctx = useOptionalChronicleCard();
  const resolvedTone = tone ?? ctx?.tone ?? "card";
  const resolvedLayout = layout ?? ctx?.layout ?? "timeline";

  return (
    <div
      data-slot="chronicle-card-header"
      className={cn("relative z-10 w-full px-5 pt-4 sm:px-6", className)}
    >
      <div className={chronicleCardMetaVariants({ tone: resolvedTone })}>{children}</div>
      <div
        className={chronicleCardDividerVariants({
          tone: resolvedTone,
          layout: resolvedLayout,
        })}
        aria-hidden="true"
      />
    </div>
  );
};
