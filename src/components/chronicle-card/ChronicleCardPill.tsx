import { cn } from "cn";
import type * as React from "react";
import { useOptionalChronicleCard } from "./ChronicleCardContext";
import {
  type ChronicleCardPillShape,
  type ChronicleCardTone,
  chronicleCardPillVariants,
} from "./types";

export type ChronicleCardPillProps = {
  readonly tone?: ChronicleCardTone;
  readonly shape?: ChronicleCardPillShape;
  readonly title?: string;
  readonly className?: string;
  readonly children: React.ReactNode;
};

/** Tone-aware badge/pill for counts, regional tags, or status labels. */
export const ChronicleCardPill = ({
  tone,
  shape = "pill",
  title,
  className,
  children,
}: ChronicleCardPillProps): React.JSX.Element => {
  const ctx = useOptionalChronicleCard();
  const resolvedTone = tone ?? ctx?.tone ?? "card";

  return (
    <span
      data-slot="chronicle-card-pill"
      title={title}
      className={cn(chronicleCardPillVariants({ tone: resolvedTone, shape }), className)}
    >
      {children}
    </span>
  );
};
