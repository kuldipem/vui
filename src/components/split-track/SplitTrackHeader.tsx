import { cn } from "cn";
import type React from "react";
import { sectionGroupStyles } from "../sections/types";
import type { SplitTrackHeaderProps } from "./types";

export const SplitTrackHeader = ({
  titleId,
  eyebrow,
  title,
  description,
  className,
}: SplitTrackHeaderProps): React.JSX.Element => (
  <div className={cn("mx-auto max-w-2xl text-center", className)}>
    {eyebrow ? (
      <p
        className={cn(
          "font-mono text-xs font-bold tracking-widest uppercase",
          sectionGroupStyles.accentText,
        )}
      >
        {eyebrow}
      </p>
    ) : null}
    <h2
      id={titleId}
      className={cn(
        "mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl",
        sectionGroupStyles.primaryText,
      )}
    >
      {title}
    </h2>
    {description ? (
      <p className={cn("mt-3 text-sm leading-relaxed sm:text-base", sectionGroupStyles.mutedText)}>
        {description}
      </p>
    ) : null}
  </div>
);
