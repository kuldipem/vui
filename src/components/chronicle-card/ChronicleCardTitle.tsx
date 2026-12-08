import { cn } from "cn";
import type * as React from "react";
import { useOptionalChronicleCard } from "./ChronicleCardContext";
import { type ChronicleCardDensity, chronicleCardTitleVariants } from "./types";

export type ChronicleCardTitleProps = {
  readonly as?: "h2" | "h3" | "h4";
  readonly density?: ChronicleCardDensity;
  readonly className?: string;
  readonly children: React.ReactNode;
};

/** Display title adapting to the card's density variant. */
export const ChronicleCardTitle = ({
  as: Component = "h3",
  density,
  className,
  children,
}: ChronicleCardTitleProps): React.JSX.Element => {
  const ctx = useOptionalChronicleCard();
  const resolvedDensity = density ?? ctx?.density ?? "balanced";

  return (
    <Component
      data-slot="chronicle-card-title"
      className={cn(chronicleCardTitleVariants({ density: resolvedDensity }), className)}
    >
      {children}
    </Component>
  );
};
