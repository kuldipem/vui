import { cn } from "cn";

import { useOptionalChronicleCard } from "./ChronicleCardContext";
import { chronicleCardBodyVariants } from "./types";

import type { ChronicleCardDensity, ChronicleCardLayout } from "./types";
import type * as React from "react";

export interface ChronicleCardBodyProps {
  readonly layout?: ChronicleCardLayout;
  readonly density?: ChronicleCardDensity;
  readonly className?: string;
  readonly children: React.ReactNode;
}

/** Main content column with density-calibrated right clearance over backdrop media. */
export const ChronicleCardBody = ({
  layout,
  density,
  className,
  children,
}: ChronicleCardBodyProps): React.JSX.Element => {
  const ctx = useOptionalChronicleCard();
  const resolvedLayout = layout ?? ctx?.layout ?? "timeline";
  const resolvedDensity = density ?? ctx?.density ?? "balanced";

  return (
    <div
      data-slot="chronicle-card-body"
      className={cn(
        chronicleCardBodyVariants({
          layout: resolvedLayout,
          density: resolvedDensity,
        }),
        className,
      )}
    >
      {children}
    </div>
  );
};
